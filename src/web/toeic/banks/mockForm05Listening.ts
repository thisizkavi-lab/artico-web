// Verified Artico TOEIC Form 05 Listening bank (Q1-Q100). Zero em dashes.
import type { ToeicMockListeningSection } from '../mocks/index.ts'

export const MOCK_FORM_05_LISTENING: ToeicMockListeningSection = {
  "part1": [
    {
      "id": "f05-p1-q01",
      "part": 1,
      "family": "f05-p1-01-baker-rolling-dough",
      "number": 1,
      "audioSrc": "audio/toeic/mock05/f05-p1-q01.mp3",
      "accents": [
        "CA"
      ],
      "voiceKey": "CA-F",
      "skill": "Active Kitchen Hand Action vs. Idle Bakery Props",
      "evidence": "Woman wearing an apron standing at a metal kitchen worktable using both hands on a wooden rolling pin to flatten dough",
      "correctKey": "B",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.1person-active-action",
      "distractorEngine": "trap.p1.associated-object-fabrication",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Visible loaves on racks and a bowl of flour tempt false verbs (slicing, pouring, pushing); lock onto what her hands are actively doing.",
      "jaL1Trap": "背後のパンや横の小麦粉のボウルが目に入り、切る・注ぐ・押すといった連想動詞に引かれやすい構図です。両手が実際に動かしている綿棒の動作に絞ります。",
      "l1TrapMarks": [
        [
          "Visible loaves on racks and a bowl of flour tempt false verbs",
          "trap"
        ],
        [
          "lock onto what her hands are actively doing",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "連想動詞に引かれやすい構図です",
          "trap"
        ],
        [
          "両手が実際に動かしている綿棒の動作に絞ります",
          "cue"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f05-01.jpg",
        "alt": "One woman wearing a dark apron over a short-sleeved shirt stands at a stainless-steel bakery worktable using both hands on a wooden rolling pin to flatten a round sheet of dough, with an untouched bowl of flour to the left and two tall wheeled racks of baked bread loaves against the tiled wall behind her.",
        "sceneType": "1-Person Bakery Action",
        "jaSceneType": "1人物のベーカリー作業",
        "credit": "Artico Original",
        "focusChecklist": [
          "Exact hand action: Both hands press a wooden rolling pin across a round sheet of dough on the stainless-steel table.",
          "Untouched side props: A bowl of flour rests to the left on the table, and baked loaves sit on racks behind her.",
          "Stationary equipment: Two wheeled metal racks stand against the tiled wall, with no doorway visible."
        ],
        "jaFocusChecklist": [
          "手元の動作: 両手で木製の綿棒を転がし、金属製の作業台の上で丸い生地を伸ばしています。",
          "未使用の小道具: 左側に小麦粉のボウルが置かれ、背後のラックにパンが並んでいますが、どちらにも触れていません。",
          "静止した設備: キャスター付きラック2台はタイル壁の前に静止しており、出入り口は写っていません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A baker is slicing loaves of bread on a counter.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Although baked loaves sit on tall racks behind her, she is not holding a knife or slicing any bread.",
          "jaExplain": "誤り: 背後のラックに焼き上がったパンは並んでいますが、包丁を持っておらずパンを切っている様子はありません。",
          "explainMarks": [
            [
              "baked loaves sit on tall racks behind her",
              "trap"
            ],
            [
              "not holding a knife or slicing any bread",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "背後のラックに焼き上がったパンは並んでいますが",
              "trap"
            ],
            [
              "パンを切っている様子はありません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A woman is rolling out dough on a kitchen worktable.",
          "aspectTag": "Key · Direct Action",
          "jaAspectTag": "正解 · 焦点動作",
          "explain": "Correct: Accurately describes the baker using both hands on a wooden rolling pin to flatten dough on the metal worktable.",
          "jaExplain": "正解: 金属製の作業台の上で、両手で綿棒を使って生地を伸ばしている動作と正確に一致します。",
          "explainMarks": [
            [
              "using both hands on a wooden rolling pin to flatten dough on the metal worktable",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "両手で綿棒を使って生地を伸ばしている動作と正確に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A woman is pouring flour from a bowl onto a tray.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: The bowl of flour sits untouched on the left side of the table, and no baking tray is being filled.",
          "jaExplain": "誤り: 小麦粉の入ったボウルは作業台の左側に置かれたままで、トレイに注いでいる動作はありません。",
          "explainMarks": [
            [
              "The bowl of flour sits untouched on the left side of the table",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "ボウルは作業台の左側に置かれたままで",
              "trap"
            ],
            [
              "トレイに注いでいる動作はありません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A baker is pushing a wheeled rack out a doorway.",
          "aspectTag": "Wrong Action & Setting Trap",
          "jaAspectTag": "動作・場所の事実違い",
          "explain": "Wrong: Both wheeled bread racks stand stationary against the tiled wall behind her, and she is facing the table rather than moving a rack.",
          "jaExplain": "誤り: キャスター付きラックは背後の壁際に置かれたままであり、女性は台に向かって作業しているため押していません。",
          "explainMarks": [
            [
              "Both wheeled bread racks stand stationary against the tiled wall behind her",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "背後の壁際に置かれたままであり",
              "trap"
            ],
            [
              "押していません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-p1-q02",
      "part": 1,
      "family": "f05-p1-02-technician-ladder-ceiling",
      "number": 2,
      "audioSrc": "audio/toeic/mock05/f05-p1-q02.mp3",
      "accents": [
        "AU"
      ],
      "voiceKey": "AU-M",
      "skill": "Elevated Posture & Overhead Reach vs. Idle Corridor Props",
      "evidence": "Male technician standing partway up an open stepladder reaching upward with both hands into a rectangular ceiling opening",
      "correctKey": "D",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.1person-posture-gaze",
      "distractorEngine": "trap.p1.associated-object-fabrication",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "A closed toolbox below the ladder and potted corridor plants invite fabricated actions; verify posture and upward hand direction.",
      "jaL1Trap": "脚立の足元にある閉じた工具箱や廊下の観葉植物から誤った動作を連想させる罠です。脚立の上の姿勢と両手が天井へ伸びている点を確認します。",
      "l1TrapMarks": [
        [
          "A closed toolbox below the ladder and potted corridor plants invite fabricated actions",
          "trap"
        ],
        [
          "verify posture and upward hand direction",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "誤った動作を連想させる罠です",
          "trap"
        ],
        [
          "脚立の上の姿勢と両手が天井へ伸びている点を確認します",
          "cue"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f05-02.jpg",
        "alt": "One male technician wearing a collared work shirt and cargo trousers stands partway up an open aluminum stepladder in a bright office hallway, looking up while reaching both hands into a rectangular ceiling opening, with a closed metal toolbox resting on a low stand beside the ladder, potted plants along the walls, and closed office doors on the right.",
        "sceneType": "1-Person Maintenance Scene",
        "jaSceneType": "1人物の設備保守作業",
        "credit": "Artico Original",
        "focusChecklist": [
          "Posture and gaze: The technician stands partway up an open stepladder, looking upward with both hands raised into a ceiling panel opening.",
          "Untouched toolbox: A closed metal toolbox rests on a low stand beside the base of the ladder; nobody is opening it.",
          "Corridor background: Potted plants sit along the hallway walls, untouched, while office doors remain shut."
        ],
        "jaFocusChecklist": [
          "姿勢と視線: 技術者は開いたアルミ脚立の途中に立ち、上を見上げながら両手を天井パネルの開口部へ伸ばしています。",
          "未使用の工具箱: 閉じた金属製の工具箱が脚立の横の低い台に置かれたままで、開けてはいません。",
          "廊下の背景: 観葉植物は廊下の壁沿いに置かれたままで、右側のオフィスドアも閉まっています。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A technician is opening a toolbox on the corridor floor.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: The metal toolbox sits closed and untouched on a low stand beside the ladder while the technician stands higher up.",
          "jaExplain": "誤り: 工具箱は脚立の横の台に閉じたまま置かれており、技術者は脚立の上で作業しているため開けていません。",
          "explainMarks": [
            [
              "The metal toolbox sits closed and untouched on a low stand beside the ladder",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "工具箱は脚立の横の台に閉じたまま置かれており",
              "trap"
            ],
            [
              "開けていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A worker is carrying a folded ladder down a bright hallway.",
          "aspectTag": "Action-Phase Trap",
          "jaAspectTag": "動作の段階ひっかけ",
          "explain": "Wrong: The aluminum stepladder is unfolded and planted firmly on the hallway floor with the worker standing on its steps.",
          "jaExplain": "誤り: 脚立は折りたたんで運んでいるのではなく、廊下に開いて設置した状態で男性がその上に立っています。",
          "explainMarks": [
            [
              "The aluminum stepladder is unfolded and planted firmly on the hallway floor",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "折りたたんで運んでいるのではなく",
              "trap"
            ],
            [
              "開いて設置した状態で男性がその上に立っています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A man is watering potted plants near an office corridor window.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: Although potted plants stand along the corridor walls, the man is up on a ladder reaching toward the ceiling instead.",
          "jaExplain": "誤り: 廊下の壁際に鉢植えの植物はありますが、男性は脚立の上で天井作業をしており水やりはしていません。",
          "explainMarks": [
            [
              "potted plants stand along the corridor walls",
              "trap"
            ],
            [
              "up on a ladder reaching toward the ceiling instead",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "廊下の壁際に鉢植えの植物はありますが",
              "trap"
            ],
            [
              "水やりはしていません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A man on a ladder is reaching into a ceiling opening.",
          "aspectTag": "Key · Posture & Reach",
          "jaAspectTag": "正解 · 姿勢と手の動き",
          "explain": "Correct: Precisely captures the technician standing partway up the open stepladder with both hands reaching into the open ceiling space.",
          "jaExplain": "正解: 開いた脚立の上に立ち、両手を天井の開口部へ伸ばしている姿勢と動作を的確に描写しています。",
          "explainMarks": [
            [
              "standing partway up the open stepladder with both hands reaching into the open ceiling space",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "開いた脚立の上に立ち",
              "answer"
            ],
            [
              "両手を天井の開口部へ伸ばしている姿勢と動作を的確に描写しています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-p1-q03",
      "part": 1,
      "family": "f05-p1-03-woman-cafe-window-laptop",
      "number": 3,
      "audioSrc": "audio/toeic/mock05/f05-p1-q03.mp3",
      "accents": [
        "US"
      ],
      "voiceKey": "US-F2",
      "skill": "Seated Counter Posture vs. Idle Notebook & Mug Traps",
      "evidence": "Woman wearing glasses sitting on a wooden stool at a narrow cafe window counter typing with both hands on an open laptop",
      "correctKey": "A",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.1person-attire-holding",
      "distractorEngine": "trap.p1.action-phase-boundary",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Distinguish seated state plus active laptop typing from untouched adjacent items (a closed spiral notebook and a resting mug).",
      "jaL1Trap": "着席状態とPCでのタイピング動作に注目します。すぐ横の閉じたリングノートやマグカップに手は触れていないため、書く・飲むの選択肢は除外します。",
      "l1TrapMarks": [
        [
          "seated state plus active laptop typing",
          "cue"
        ],
        [
          "untouched adjacent items (a closed spiral notebook and a resting mug)",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "着席状態とPCでのタイピング動作に注目します",
          "cue"
        ],
        [
          "すぐ横の閉じたリングノートやマグカップに手は触れていないため",
          "trap"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f05-03.jpg",
        "alt": "One woman wearing eyeglasses and dark long-sleeved clothing sits alone on a round wooden stool at a narrow wooden cafe window counter, typing with both hands on an open laptop while looking at its screen, with a closed spiral notebook on the left, a ceramic mug beside the laptop, an empty stool next to her, and parked cars outside the window.",
        "sceneType": "1-Person Cafe Counter Scene",
        "jaSceneType": "1人物のカフェカウンター作業",
        "credit": "Artico Original",
        "focusChecklist": [
          "Seated posture & action: She sits on a round stool at a window counter with both hands on a laptop keyboard.",
          "Idle items: A spiral notebook lies shut to the left, and a ceramic mug rests beside the laptop untouched.",
          "Attire & solitude: She wears eyeglasses and works alone beside an empty wooden stool."
        ],
        "jaFocusChecklist": [
          "着席姿勢と動作: 窓際カウンターの丸椅子に座り、開いたノートPCのキーボードを両手で打っています。",
          "未使用の物: 左のリングノートは閉じたまま、奥のマグカップも置かれたままで手にしていません。",
          "服装と人数: 眼鏡をかけた女性1人だけが座っており、隣の丸椅子は空席です。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A woman seated at a window counter is typing on a laptop.",
          "aspectTag": "Key · Seated Action",
          "jaAspectTag": "正解 · 着席と焦点動作",
          "explain": "Correct: Matches the woman seated on a stool at the narrow cafe window counter with both hands typing on an open laptop.",
          "jaExplain": "正解: 窓際のカウンターに座って、開いたノートパソコンでタイピングしている女性の姿と完全に一致します。",
          "explainMarks": [
            [
              "seated on a stool at the narrow cafe window counter with both hands typing on an open laptop",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "窓際のカウンターに座って",
              "answer"
            ],
            [
              "開いたノートパソコンでタイピングしている女性の姿と完全に一致します",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "A woman is writing notes in a spiral notebook on a counter.",
          "aspectTag": "Associated-Object Trap",
          "jaAspectTag": "写っている物からの連想ひっかけ",
          "explain": "Wrong: The spiral notebook lies completely closed to the left of the laptop, and she is not holding a pen.",
          "jaExplain": "誤り: リングノートはPCの左側に閉じたまま置かれており、ペンを持って書き込んではいません。",
          "explainMarks": [
            [
              "The spiral notebook lies completely closed to the left of the laptop",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "リングノートはPCの左側に閉じたまま置かれており",
              "trap"
            ],
            [
              "書き込んではいません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A woman is sipping from a ceramic mug while standing up.",
          "aspectTag": "Posture & Action Trap",
          "jaAspectTag": "姿勢・動作の事実違い",
          "explain": "Wrong: She is seated on a wooden stool, not standing, and the mug sits untouched on the counter beside her laptop.",
          "jaExplain": "誤り: 女性は立った状態ではなく丸椅子に座っており、マグカップもカウンターに置いたままで口にしていません。",
          "explainMarks": [
            [
              "seated on a wooden stool, not standing",
              "trap"
            ],
            [
              "the mug sits untouched on the counter",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "丸椅子に座っており",
              "trap"
            ],
            [
              "マグカップもカウンターに置いたままで口にしていません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "A cafe worker is wiping down a wooden counter by a window.",
          "aspectTag": "Wrong Role & Action Trap",
          "jaAspectTag": "人物役割・動作の事実違い",
          "explain": "Wrong: The seated woman is typing on a laptop rather than cleaning, and no cloth or cafe staff member appears.",
          "jaExplain": "誤り: 座っている女性はPC作業をしており、布巾でカウンターを拭く店員の姿はありません。",
          "explainMarks": [
            [
              "typing on a laptop rather than cleaning",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "PC作業をしており",
              "trap"
            ],
            [
              "カウンターを拭く店員の姿はありません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-p1-q04",
      "part": 1,
      "family": "f05-p1-04-electronics-counter-handoff",
      "number": 4,
      "audioSrc": "audio/toeic/mock05/f05-p1-q04.mp3",
      "accents": [
        "UK"
      ],
      "voiceKey": "UK-M2",
      "skill": "2-Person Counter Transfer vs. Background & Quantifier Traps",
      "evidence": "Male retail clerk behind a sales counter using both hands to hand a sealed cardboard box across the counter to a smiling female customer",
      "correctKey": "C",
      "remedialLessonId": "l1-photo-aspect",
      "patternId": "p1.group-interaction-transfer",
      "distractorEngine": "trap.p1.partial-truth-swap",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Check both the foreground counter handoff and the background shopper; touching display headphones is not trying them on, and only one clerk is present.",
      "jaL1Trap": "手前の受け渡し動作と奥の客の行動を正確に見分けます。棚のヘッドホンに触れているだけで試着(trying on)はしておらず、全員がレジ待ちでもありません。",
      "l1TrapMarks": [
        [
          "touching display headphones is not trying them on",
          "trap"
        ],
        [
          "only one clerk is present",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "試着(trying on)はしておらず",
          "trap"
        ],
        [
          "全員がレジ待ちでもありません",
          "cue"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f05-04.jpg",
        "alt": "Three people inside a bright electronics store: behind a sales counter on the left, a male employee in a collared shirt uses both hands to hand a sealed cardboard box across the counter to a smiling female customer reaching out for it, while in the right background a male shopper in a hooded sweatshirt looks at and touches headphones mounted on a tall vertical display stand.",
        "sceneType": "Group Retail Counter Transaction",
        "jaSceneType": "複数人の店舗カウンター接客",
        "credit": "Artico Original",
        "focusChecklist": [
          "Foreground transfer: The male clerk behind the counter passes a sealed box directly across to the female customer.",
          "Background shopper check: The man in a hoodie inspects headphones on a vertical rack with his hand, without wearing any.",
          "Quantifier check: Only 3 people appear (1 clerk + 2 shoppers), so 'two clerks' and 'all three shoppers' both fail."
        ],
        "jaFocusChecklist": [
          "手前の受け渡し: カウンター内の男性店員が両手で箱を差し出し、女性客が受け取っています。",
          "奥の来店客: パーカー姿の男性は陳列スタンドのヘッドホンを手で触って見ていますが、頭に着けて試着はしていません。",
          "人数の罠: 店員は1人だけで客は2人。two clerks や all three shoppers のような数量誇張は即除外します。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A customer is trying on a pair of headphones at a display.",
          "aspectTag": "Action-Phase Trap",
          "jaAspectTag": "動作の段階ひっかけ",
          "explain": "Wrong: The background shopper is looking at and touching headphones hanging on the stand, not wearing or trying them on.",
          "jaExplain": "誤り: 奥の男性客はスタンドに掛かったヘッドホンを見て触れているだけで、頭に装着して試着(trying on)はしていません。",
          "explainMarks": [
            [
              "touching headphones hanging on the stand",
              "trap"
            ],
            [
              "not wearing or trying them on",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "ヘッドホンを見て触れているだけで",
              "trap"
            ],
            [
              "試着(trying on)はしていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Two store clerks are restocking boxed items along the back wall together.",
          "aspectTag": "Partial-Truth & Role Swap",
          "jaAspectTag": "人数・役割の事実違い",
          "explain": "Wrong: Only one store clerk is visible behind the sales counter, and nobody is restocking the wall shelves in the back.",
          "jaExplain": "誤り: カウンター内にいる店員は1人だけで、背後の壁棚に商品を補充している人物もいません。",
          "explainMarks": [
            [
              "Only one store clerk is visible behind the sales counter",
              "trap"
            ],
            [
              "nobody is restocking the wall shelves",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "店員は1人だけで",
              "trap"
            ],
            [
              "商品を補充している人物もいません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A clerk is handing a box across a counter to a customer.",
          "aspectTag": "Key · Transfer Action",
          "jaAspectTag": "正解 · 受け渡し動作",
          "explain": "Correct: Directly matches the male employee behind the sales counter passing a sealed cardboard box to the female customer.",
          "jaExplain": "正解: カウンター越しに男性店員が女性客へ箱を手渡している中心の動作をそのまま正確に述べています。",
          "explainMarks": [
            [
              "the male employee behind the sales counter passing a sealed cardboard box to the female customer",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "カウンター越しに男性店員が女性客へ箱を手渡している中心の動作をそのまま正確に述べています",
              "answer"
            ]
          ]
        },
        {
          "key": "D",
          "text": "All three shoppers are waiting in line at a retail checkout counter.",
          "aspectTag": "Quantifier Inflation Trap",
          "jaAspectTag": "全員誇張のひっかけ",
          "explain": "Wrong: One of the three people is the employee behind the counter, and the man on the right is browsing headphones rather than queuing.",
          "jaExplain": "誤り: 3人のうち1人は店員であり、右奥の客もレジに並んでいるのではなくヘッドホン棚を見ています。",
          "explainMarks": [
            [
              "One of the three people is the employee behind the counter",
              "trap"
            ],
            [
              "browsing headphones rather than queuing",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "3人のうち1人は店員であり",
              "trap"
            ],
            [
              "ヘッドホン棚を見ています",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-p1-q05",
      "part": 1,
      "family": "f05-p1-05-empty-conference-room",
      "number": 5,
      "audioSrc": "audio/toeic/mock05/f05-p1-q05.mp3",
      "accents": [
        "CA"
      ],
      "voiceKey": "CA-M2",
      "skill": "0-Person Resultative Passive ('have been') vs. 'being' Trap",
      "evidence": "Unoccupied conference room with neat rows of empty padded chairs facing a wooden podium with a microphone and a pulled-down projection screen",
      "correctKey": "B",
      "remedialLessonId": "l1-spatial-hypernyms",
      "patternId": "p1.0person-indoor-passive-state",
      "distractorEngine": "trap.p1.being-vs-been",
      "l1TrapId": "l1.teiru-state-vs-action",
      "l1Trap": "Zero people appear in the room: accept resultative passive 'have been arranged' and immediately reject human agents and 'are being drawn'.",
      "jaL1Trap": "人物が完全に0人の会議室写真では、完了結果を表す状態受動態 have been arranged が正解となり、人物主語や進行受動態 are being drawn は即除外します。",
      "l1TrapMarks": [
        [
          "accept resultative passive 'have been arranged'",
          "cue"
        ],
        [
          "reject human agents and 'are being drawn'",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "状態受動態 have been arranged が正解となり",
          "cue"
        ],
        [
          "人物主語や進行受動態 are being drawn は即除外します",
          "trap"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f05-05.jpg",
        "alt": "A completely unoccupied conference room with neat rows of empty padded chairs separated by a center aisle facing a wooden podium with a microphone and a lowered projection screen below a ceiling projector, a cloth-draped side table with water pitchers and glasses on the left, and tall windows with open curtains on the right.",
        "sceneType": "0-Person Indoor Conference Room",
        "jaSceneType": "無人の室内会議場",
        "credit": "Artico Original",
        "focusChecklist": [
          "Person count = 0: Reject any speaker, staff member, or progressive passive ('are being + p.p.').",
          "Resultative state: Empty padded chairs have been arranged in neat rows facing the wooden podium and projection screen.",
          "Side details: Pitchers and lined-up glasses sit on the left table, while window curtains on the right hang open."
        ],
        "jaFocusChecklist": [
          "人物数0人: 話者やスタッフなどの人物主語、および動作途中の進行受動態(are being + 過去分詞)はすべて誤答。",
          "完了状態: 空の椅子が演台(podium)とスクリーンに向かって整然と並べられた状態(have been arranged)が正解。",
          "周囲の細部: 左のテーブルにピッチャーとグラスが並び、右の窓カーテンは開いた状態です。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "A speaker is adjusting a microphone at a wooden podium.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: Although a microphone is mounted on the wooden podium, the entire conference room is completely unoccupied.",
          "jaExplain": "誤り: 木製の演台にマイクは設置されていますが、室内に人は1人もおらず話者は写っていません。",
          "explainMarks": [
            [
              "a microphone is mounted on the wooden podium",
              "trap"
            ],
            [
              "completely unoccupied",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "演台にマイクは設置されていますが",
              "trap"
            ],
            [
              "室内に人は1人もおらず",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Rows of empty chairs have been arranged facing a podium.",
          "aspectTag": "Key · Resultative Passive",
          "jaAspectTag": "正解 · 完了状態受動態",
          "explain": "Correct: Uses the resultative passive 'have been arranged' to accurately describe the neat rows of unoccupied seats facing the podium.",
          "jaExplain": "正解: 無人会場で空の椅子が演台に向かって整列済みである状態を、現在完了受動態 have been arranged で正確に表しています。",
          "explainMarks": [
            [
              "resultative passive 'have been arranged'",
              "answer"
            ],
            [
              "neat rows of unoccupied seats facing the podium",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "空の椅子が演台に向かって整列済みである状態を",
              "answer"
            ],
            [
              "現在完了受動態 have been arranged で正確に表しています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Staff members are setting up chairs in neat conference rows.",
          "aspectTag": "Non-Existent Agent Trap",
          "jaAspectTag": "写っていない人物のひっかけ",
          "explain": "Wrong: The seating layout is already finished, and no staff members appear anywhere inside the room.",
          "jaExplain": "誤り: 椅子の配置はすでに完了しており、設営作業をしているスタッフの姿は一切ありません。",
          "explainMarks": [
            [
              "seating layout is already finished",
              "cue"
            ],
            [
              "no staff members appear anywhere",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "椅子の配置はすでに完了しており",
              "cue"
            ],
            [
              "スタッフの姿は一切ありません",
              "trap"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Window curtains are being drawn closed across the conference room.",
          "aspectTag": "0-Person \"being\" Trap",
          "jaAspectTag": "無人写真の being ひっかけ",
          "explain": "Wrong: Nobody is pulling the curtains ('are being drawn' requires a visible actor), and the curtains hang open at the window edges.",
          "jaExplain": "誤り: are being drawn は人が今閉めている最中を表しますが室内は無人であり、カーテンも窓の左右に開いています。",
          "explainMarks": [
            [
              "'are being drawn' requires a visible actor",
              "trap"
            ],
            [
              "curtains hang open at the window edges",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "are being drawn は人が今閉めている最中を表しますが室内は無人であり",
              "trap"
            ],
            [
              "カーテンも窓の左右に開いています",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-p1-q06",
      "part": 1,
      "family": "f05-p1-06-outdoor-market-produce-canopies",
      "number": 6,
      "audioSrc": "audio/toeic/mock05/f05-p1-q06.mp3",
      "accents": [
        "AU"
      ],
      "voiceKey": "AU-F2",
      "skill": "Uncountable Hypernym ('produce') & Outdoor Spatial Arrangement",
      "evidence": "Fresh fruit and vegetables displayed on wooden tables beneath a long row of pitched canvas canopies along a cobblestone street",
      "correctKey": "D",
      "remedialLessonId": "l1-spatial-hypernyms",
      "patternId": "p1.hypernym-umbrella",
      "distractorEngine": "trap.p1.being-vs-been",
      "l1TrapId": "l1.uncountable-business-nouns",
      "l1Trap": "Fruit and vegetables on market tables are paraphrased by the uncountable TOEIC hypernym 'produce'; reject fabricated loading and crowding.",
      "jaL1Trap": "露店の果物・野菜類は TOEIC 頻出の不可算上位語 produce（農産物）に言い換えられます。混雑や荷積みの進行形(are being loaded)を除外します。",
      "l1TrapMarks": [
        [
          "uncountable TOEIC hypernym 'produce'",
          "cue"
        ],
        [
          "reject fabricated loading and crowding",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "不可算上位語 produce（農産物）に言い換えられます",
          "cue"
        ],
        [
          "混雑や荷積みの進行形(are being loaded)を除外します",
          "trap"
        ]
      ],
      "photo": {
        "src": "assets/toeic/part1/photos/p1-f05-06.jpg",
        "alt": "An outdoor cobblestone market street in early morning light: a long row of pitched light-colored canvas canopies lines the right side with fresh fruit and vegetables displayed on wooden tables underneath, empty wooden crates and woven baskets placed beneath the tables, and a delivery van parked down the street on the left.",
        "sceneType": "Outdoor Market Spatial Scene",
        "jaSceneType": "屋外マーケットの空間配置",
        "credit": "Artico Original",
        "focusChecklist": [
          "Hypernym radar: Assorted fruits and vegetables on market tables -> uncountable 'produce' (singular verb 'is displayed').",
          "Canopy & crate state: Every canopy stands pitched upright, and empty wooden crates plus woven baskets sit underneath the tables.",
          "Street & vehicle check: The cobblestone walkway is clear of shoppers, and the distant delivery van is parked facing forward with no loading."
        ],
        "jaFocusChecklist": [
          "上位語レーダー: 台に並ぶ各種の果物と野菜は不可算名詞 produce（農産物）にまとめられ、単数動詞 is displayed と結びつきます。",
          "天幕と木箱の状態: キャンバス地の天幕(canopies)はすべて張られた状態で、空の木箱と編みかごが台の下に置かれています。",
          "通りと車両の確認: 石畳の通路に買い物客の混雑はなく、左奥のバンも停車中で荷積みは行われていません。"
        ]
      },
      "rights": {
        "rightsState": "cleared",
        "rightsRecord": "Artico Original documentary photograph (4:3, 1200x900)"
      },
      "options": [
        {
          "key": "A",
          "text": "Shoppers are crowding around outdoor stalls along a cobblestone street.",
          "aspectTag": "Fabricated Crowd Trap",
          "jaAspectTag": "写っていない混雑のひっかけ",
          "explain": "Wrong: The cobblestone walkway beside the market stalls is wide open and quiet, with no crowd of shoppers gathered.",
          "jaExplain": "誤り: 露店沿いの石畳の通路は静かに開けており、買い物客が群がっている様子はまったくありません。",
          "explainMarks": [
            [
              "The cobblestone walkway beside the market stalls is wide open and quiet",
              "cue"
            ],
            [
              "no crowd of shoppers gathered",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "石畳の通路は静かに開けており",
              "cue"
            ],
            [
              "買い物客が群がっている様子はまったくありません",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Workers are folding up canvas canopies beside a market square.",
          "aspectTag": "Wrong Action Trap",
          "jaAspectTag": "動作の事実違い",
          "explain": "Wrong: All the canvas canopies along the right side stand fully pitched and upright, with no workers dismantling them.",
          "jaExplain": "誤り: 右側の天幕はすべてしっかり張られて立っており、作業員が折りたたんでいる場面ではありません。",
          "explainMarks": [
            [
              "All the canvas canopies along the right side stand fully pitched and upright",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "天幕はすべてしっかり張られて立っており",
              "trap"
            ],
            [
              "折りたたんでいる場面ではありません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Wooden crates are being loaded into the back of a van.",
          "aspectTag": "Progressive Passive \"being\" Trap",
          "jaAspectTag": "進行受動態 being のひっかけ",
          "explain": "Wrong: The wooden crates rest stationary beneath the display tables, and the distant van is parked facing forward with no cargo loading.",
          "jaExplain": "誤り: 木箱は台の下に静止して置かれており、奥のバンも前向きに停車しているだけで荷積み(are being loaded)はしていません。",
          "explainMarks": [
            [
              "wooden crates rest stationary beneath the display tables",
              "trap"
            ],
            [
              "no cargo loading",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "木箱は台の下に静止して置かれており",
              "trap"
            ],
            [
              "荷積み(are being loaded)はしていません",
              "cue"
            ]
          ]
        },
        {
          "key": "D",
          "text": "Fresh produce is displayed on tables beneath a row of canopies.",
          "aspectTag": "Key · Hypernym + Spatial State",
          "jaAspectTag": "正解 · 上位語＋空間状態",
          "explain": "Correct: Uses the uncountable hypernym 'produce' and stative passive 'is displayed' to match the fruit and vegetables arranged under the row of canopies.",
          "jaExplain": "正解: 並ぶ天幕(canopies)の下のテーブルに果物や野菜が陳列されている状態を、不可算上位語 produce と状態受動態 is displayed で正確に描写しています。",
          "explainMarks": [
            [
              "uncountable hypernym 'produce' and stative passive 'is displayed'",
              "answer"
            ],
            [
              "arranged under the row of canopies",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "不可算上位語 produce と状態受動態 is displayed で正確に描写しています",
              "answer"
            ]
          ]
        }
      ]
    }
  ],
  "part2": [
    {
      "id": "f05-q7",
      "part": 2,
      "family": "f05-p2-07-who-reimbursement-forms",
      "number": 7,
      "audioSrc": "audio/toeic/mock05/f05-p2-q07.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "UK-M",
      "promptText": "Who is reviewing the travel reimbursement forms for the engineering division?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.who.direct",
      "evidence": "Ms. Andersen from the payroll office handles them.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "We booked round-trip flights for the whole team.",
          "trapTag": "Semantic Association (travel/flights)",
          "explain": "Trap: Associates 'travel' with booking flights instead of naming who reviews the reimbursement forms.",
          "jaExplain": "罠: travel から航空券予約を連想させた話題ずれで、確認担当者(Who)を答えていません。",
          "explainMarks": [
            [
              "Associates 'travel' with booking flights",
              "trap"
            ],
            [
              "instead of naming who reviews the reimbursement forms",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "travel から航空券予約を連想させた話題ずれで",
              "trap"
            ],
            [
              "確認担当者(Who)を答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "No, the new forms are still being printed.",
          "trapTag": "Yes/No on WH Trap + Word Echo (forms)",
          "explain": "Trap: Answers an open 'Who' question with 'No' and repeats 'forms' to mention printing status.",
          "jaExplain": "罠: Who 疑問文に No で答える定番誤答で、forms を反復して印刷状況に話をそらしています。",
          "explainMarks": [
            [
              "Answers an open 'Who' question with 'No' and repeats 'forms'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Who 疑問文に No で答える定番誤答で",
              "trap"
            ],
            [
              "forms を反復して印刷状況に話をそらしています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Ms. Andersen from the payroll office handles them.",
          "trapTag": "Key · Direct Person + Office",
          "explain": "Correct: Directly answers 'Who' by naming Ms. Andersen and her department, paraphrasing 'reviewing' with 'handles them'.",
          "jaExplain": "正解: Who に対して「給与課のアンデルセンさんが担当している(handles them)」と氏名と部署を直接答えています。",
          "explainMarks": [
            [
              "Directly answers 'Who' by naming Ms. Andersen and her department",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Who に対して「給与課のアンデルセンさんが担当している(handles them)」と氏名と部署を直接答えています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q8",
      "part": 2,
      "family": "f05-p2-08-where-spare-key-shed",
      "number": 8,
      "audioSrc": "audio/toeic/mock05/f05-p2-q08.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "AU-F",
      "promptText": "Where did you put the spare key to the rooftop storage shed?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.where.direct",
      "evidence": "It is hanging on the hook beside the stairwell.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "It is hanging on the hook beside the stairwell.",
          "trapTag": "Key · Direct Location",
          "explain": "Correct: Directly answers 'Where' by giving the exact spot ('on the hook beside the stairwell') where the spare key was placed.",
          "jaExplain": "正解: Where に対して「階段室の横のフックに掛かっている」と具体的な置き場所を直接答えています。",
          "explainMarks": [
            [
              "Directly answers 'Where' by giving the exact spot",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Where に対して「階段室の横のフックに掛かっている」と具体的な置き場所を直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "That key point came up during yesterday's budget meeting.",
          "trapTag": "Double-Meaning Word (key)",
          "explain": "Trap: Shifts the physical noun 'key' into the adjective 'key point' (important point) from a meeting.",
          "jaExplain": "罠: 物理的な鍵(key)を「重要な点(key point)」にすり替えており、置き場所に答えていません。",
          "explainMarks": [
            [
              "Shifts the physical noun 'key' into the adjective 'key point'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "物理的な鍵(key)を「重要な点(key point)」にすり替えており",
              "trap"
            ],
            [
              "置き場所に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "We have plenty of spare time after four o'clock.",
          "trapTag": "Double-Meaning Word (spare)",
          "explain": "Trap: Recycles 'spare' from 'spare key' into 'spare time' and replies with a clock time instead of a place.",
          "jaExplain": "罠: spare key の spare を「空き時間(spare time)」へすり替えて時刻を述べており、場所の質問と噛み合いません。",
          "explainMarks": [
            [
              "Recycles 'spare' from 'spare key' into 'spare time'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "spare key の spare を「空き時間(spare time)」へすり替えて時刻を述べており",
              "trap"
            ],
            [
              "場所の質問と噛み合いません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q9",
      "part": 2,
      "family": "f05-p2-09-when-plant-resume-operations",
      "number": 9,
      "audioSrc": "audio/toeic/mock05/f05-p2-q09.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "US-M",
      "promptText": "When is the packaging plant scheduled to resume normal operations?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.when.direct",
      "evidence": "Right after the inspector signs off on Thursday.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.katakana-false-friend",
      "l1Trap": "Both 'plant' (factory vs. houseplant) and 'resume' (restart vs. CV) trigger double-meaning traps on a simple 'When' prompt.",
      "jaL1Trap": "plant（工場 vs 観葉植物）と resume（再開する vs 履歴書）という多義語・カタカナ語の両方を罠に使った When 疑問文です。",
      "l1TrapMarks": [
        [
          "Both 'plant' (factory vs. houseplant) and 'resume' (restart vs. CV) trigger double-meaning traps",
          "trap"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "plant（工場 vs 観葉植物）と resume（再開する vs 履歴書）",
          "trap"
        ],
        [
          "When 疑問文です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "Yes, please send your resume to human resources.",
          "trapTag": "Double-Meaning Word (resume) + Yes/No on WH",
          "explain": "Trap: Opens with 'Yes' on a 'When' question and shifts the verb 'resume' (restart) into the noun 'resume' (CV).",
          "jaExplain": "罠: When 疑問文に Yes で答え、さらに動詞 resume（再開する）を名詞の履歴書(resume)にすり替えています。",
          "explainMarks": [
            [
              "Opens with 'Yes' on a 'When' question and shifts the verb 'resume'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "When 疑問文に Yes で答え",
              "trap"
            ],
            [
              "動詞 resume（再開する）を名詞の履歴書(resume)にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Right after the inspector signs off on Thursday.",
          "trapTag": "Key · Event & Day Timing",
          "explain": "Correct: Directly answers 'When' by linking the restart timing to Thursday's inspection sign-off.",
          "jaExplain": "正解: When に対して「木曜日に検査官の承認が下りた直後」と再開時期を具体的に答えています。",
          "explainMarks": [
            [
              "Directly answers 'When' by linking the restart timing to Thursday's inspection sign-off",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "木曜日に検査官の承認が下りた直後",
              "answer"
            ],
            [
              "再開時期を具体的に答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The indoor plants by reception need watering today.",
          "trapTag": "Double-Meaning Word (plant/plants)",
          "explain": "Trap: Turns 'packaging plant' (factory) into 'indoor plants' (potted greenery) and ignores the schedule question.",
          "jaExplain": "罠: 包装工場の plant を観葉植物の plants にすり替えており、稼働再開の時期に答えていません。",
          "explainMarks": [
            [
              "Turns 'packaging plant' (factory) into 'indoor plants'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "包装工場の plant を観葉植物の plants にすり替えており",
              "trap"
            ],
            [
              "稼働再開の時期に答えていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q10",
      "part": 2,
      "family": "f05-p2-10-how-submit-inventory-counts",
      "number": 10,
      "audioSrc": "audio/toeic/mock05/f05-p2-q10.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-M",
      "replyVoiceKey": "CA-F",
      "promptText": "How should regional managers submit their quarterly inventory counts?",
      "promptCategory": "WH-Question (How: Method)",
      "jaPromptCategory": "WH疑問文 (How: 提出方法)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.how-method.direct",
      "evidence": "Through the updated procurement portal by Friday afternoon.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.wh-how-method",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "You can count on our warehouse team completely.",
          "trapTag": "Double-Meaning Word (counts/count on)",
          "explain": "Trap: Shifts the noun 'counts' (tallies) into the phrasal verb 'count on' (rely on), avoiding the submission procedure.",
          "jaExplain": "罠: 名詞の在庫数(counts)を動詞句 count on（頼りにする）にすり替えており、提出方法に答えていません。",
          "explainMarks": [
            [
              "Shifts the noun 'counts' (tallies) into the phrasal verb 'count on'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "名詞の在庫数(counts)を動詞句 count on（頼りにする）にすり替えており",
              "trap"
            ],
            [
              "提出方法に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "About once every three months before the audit.",
          "trapTag": "WH-Mismatch (How often)",
          "explain": "Trap: Answers 'How often' (frequency triggered by 'quarterly') instead of 'How' (submission method).",
          "jaExplain": "罠: quarterly に引かれて頻度(How often)を答えており、提出手段を尋ねる How とずれています。",
          "explainMarks": [
            [
              "Answers 'How often' (frequency triggered by 'quarterly') instead of 'How'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "頻度(How often)を答えており",
              "trap"
            ],
            [
              "提出手段を尋ねる How とずれています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Through the updated procurement portal by Friday afternoon.",
          "trapTag": "Key · Direct Method",
          "explain": "Correct: Directly answers 'How' with the exact submission channel ('Through the updated procurement portal') and deadline.",
          "jaExplain": "正解: 「更新された調達ポータル経由で金曜午後までに」と、提出手段(How)を的確に答えています。",
          "explainMarks": [
            [
              "Directly answers 'How' with the exact submission channel",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "更新された調達ポータル経由で金曜午後までに",
              "answer"
            ],
            [
              "提出手段(How)を的確に答えています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q11",
      "part": 2,
      "family": "f05-p2-11-whose-sample-crate-studio",
      "number": 11,
      "audioSrc": "audio/toeic/mock05/f05-p2-q11.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-M2",
      "replyVoiceKey": "AU-F2",
      "promptText": "Whose sample crate was left outside the photography studio?",
      "promptCategory": "WH-Question (Whose)",
      "jaPromptCategory": "WH疑問文 (Whose: 所有者)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.whose.acoustic-contrast",
      "evidence": "I believe it belongs to Mr. Baker's design crew.",
      "correctKey": "A",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-which-what-whose",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.acoustic-lr-bv-nonrhotic-flap",
      "l1Trap": "'Whose' and 'Who's' sound identical; listen to the immediately following noun ('sample crate') to confirm ownership rather than identity.",
      "jaL1Trap": "Whose と Who's は同音ですが、直後に名詞 sample crate が続くことで所有者を尋ねていると判別できます。",
      "l1TrapMarks": [
        [
          "'Whose' and 'Who's' sound identical",
          "trap"
        ],
        [
          "immediately following noun ('sample crate') to confirm ownership",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "Whose と Who's は同音ですが",
          "trap"
        ],
        [
          "直後に名詞 sample crate が続くことで所有者を尋ねていると判別できます",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "I believe it belongs to Mr. Baker's design crew.",
          "trapTag": "Key · Direct Ownership",
          "explain": "Correct: Directly answers 'Whose sample crate' by naming the owner ('belongs to Mr. Baker's design crew').",
          "jaExplain": "正解: Whose に対して「ベイカー氏のデザイン班のもの(belongs to ...)」と所有者を直接答えています。",
          "explainMarks": [
            [
              "Directly answers 'Whose sample crate' by naming the owner",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "ベイカー氏のデザイン班のもの(belongs to ...)",
              "answer"
            ],
            [
              "所有者を直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "He is the senior photographer from our Montreal studio.",
          "trapTag": "Homophone Trap (Whose/Who's) + Word Echo",
          "explain": "Trap: Treats 'Whose' as 'Who is' and echoes 'photography/studio' to identify a person instead of the crate's owner.",
          "jaExplain": "罠: Whose を Who is と聞き違えさせ、studio を反復して人物紹介にそらす定番の同音異義語トラップです。",
          "explainMarks": [
            [
              "Treats 'Whose' as 'Who is' and echoes 'photography/studio'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Whose を Who is と聞き違えさせ",
              "trap"
            ],
            [
              "定番の同音異義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The studio lights were turned off at seven thirty.",
          "trapTag": "Word Echo (studio) + WH-Mismatch",
          "explain": "Trap: Echoes 'studio' and supplies an unrelated evening closing time instead of identifying ownership.",
          "jaExplain": "罠: studio を反復して消灯時刻を述べており、木箱の所有者には答えていません。",
          "explainMarks": [
            [
              "Echoes 'studio' and supplies an unrelated evening closing time",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "studio を反復して消灯時刻を述べており",
              "trap"
            ],
            [
              "木箱の所有者には答えていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q12",
      "part": 2,
      "family": "f05-p2-12-how-often-shuttle-campus",
      "number": 12,
      "audioSrc": "audio/toeic/mock05/f05-p2-q12.mp3",
      "accents": [
        "UK",
        "CA"
      ],
      "promptVoiceKey": "UK-M2",
      "replyVoiceKey": "CA-F2",
      "promptText": "How often do the shuttle buses run between the commuter rail station and campus?",
      "promptCategory": "WH-Question (How often)",
      "jaPromptCategory": "WH疑問文 (How often: 頻度)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.how-often.direct",
      "evidence": "Every fifteen minutes throughout the weekday rush hours.",
      "correctKey": "A",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.wh-how-measure",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch",
      "options": [
        {
          "key": "A",
          "text": "Every fifteen minutes throughout the weekday rush hours.",
          "trapTag": "Key · Direct Frequency",
          "explain": "Correct: Directly answers 'How often' with a clear schedule interval ('Every fifteen minutes').",
          "jaExplain": "正解: How often に対して「平日のラッシュ時間帯は15分おき」と運行頻度を的確に答えています。",
          "explainMarks": [
            [
              "Directly answers 'How often' with a clear schedule interval",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "How often に対して「平日のラッシュ時間帯は15分おき」と運行頻度を的確に答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "No, I usually take the express train instead.",
          "trapTag": "Yes/No on WH Trap + Semantic Association",
          "explain": "Trap: Begins with 'No' on a 'How often' question and drifts to personal commuting habits via 'rail station/train'.",
          "jaExplain": "罠: How often に No で答え、鉄道駅の連想から個人の通勤手段へ話題をそらしています。",
          "explainMarks": [
            [
              "Begins with 'No' on a 'How often' question",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "How often に No で答え",
              "trap"
            ],
            [
              "個人の通勤手段へ話題をそらしています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "She ran the marathon in under four hours.",
          "trapTag": "Double-Meaning Word (run/ran) + Tense Mismatch",
          "explain": "Trap: Shifts the transit verb 'run' (operate) into past-tense 'ran the marathon', completely missing bus frequency.",
          "jaExplain": "罠: バスの運行を表す run をマラソンを走る(ran)にすり替えた多義語・時制ミスマッチです。",
          "explainMarks": [
            [
              "Shifts the transit verb 'run' (operate) into past-tense 'ran the marathon'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "バスの運行を表す run をマラソンを走る(ran)にすり替えた多義語・時制ミスマッチです",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q13",
      "part": 2,
      "family": "f05-p2-13-why-acoustic-panel-postponed",
      "number": 13,
      "audioSrc": "audio/toeic/mock05/f05-p2-q13.mp3",
      "accents": [
        "CA",
        "US"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "US-M",
      "promptText": "Why was the acoustic panel installation postponed until next Wednesday?",
      "promptCategory": "WH-Question (Why)",
      "jaPromptCategory": "WH疑問文 (Why: 理由)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.why.direct-reason",
      "evidence": "Two custom mounting brackets arrived damaged during transit.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.wh-why",
      "distractorEngine": "trap.p2.semantic-association",
      "options": [
        {
          "key": "A",
          "text": "Yes, the main auditorium sounds much clearer now.",
          "trapTag": "Yes/No on WH Trap + Semantic Association",
          "explain": "Trap: Opens with 'Yes' on a 'Why' question and drifts from 'acoustic' to auditorium sound quality.",
          "jaExplain": "罠: Why 疑問文に Yes で答え、acoustic からホールの音響へ話をそらしています。",
          "explainMarks": [
            [
              "Opens with 'Yes' on a 'Why' question and drifts from 'acoustic'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Why 疑問文に Yes で答え",
              "trap"
            ],
            [
              "acoustic からホールの音響へ話をそらしています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Two custom mounting brackets arrived damaged during transit.",
          "trapTag": "Key · Direct Reason without 'Because'",
          "explain": "Correct: Supplies a clear cause (damaged mounting brackets arriving in transit) explaining why the installation was delayed, without saying 'because'.",
          "jaExplain": "正解: 「特注の取付金具2個が輸送中に破損して届いた」という明確な延期理由を、because なしで自然に答えています。",
          "explainMarks": [
            [
              "Supplies a clear cause (damaged mounting brackets arriving in transit)",
              "answer"
            ],
            [
              "without saying 'because'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "明確な延期理由を",
              "answer"
            ],
            [
              "because なしで自然に答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The installation crew finished ahead of schedule yesterday.",
          "trapTag": "Word Echo (installation) + Contradiction",
          "explain": "Trap: Echoes 'installation' while contradicting the prompt by claiming the work already finished yesterday.",
          "jaExplain": "罠: installation を反復していますが、延期されたはずの作業が昨日終わったと述べており内容が矛盾します。",
          "explainMarks": [
            [
              "Echoes 'installation' while contradicting the prompt",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "installation を反復していますが",
              "trap"
            ],
            [
              "内容が矛盾します",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q14",
      "part": 2,
      "family": "f05-p2-14-offer-carry-brochures",
      "number": 14,
      "audioSrc": "audio/toeic/mock05/f05-p2-q14.mp3",
      "accents": [
        "AU",
        "UK"
      ],
      "promptVoiceKey": "AU-F",
      "replyVoiceKey": "UK-M",
      "promptText": "Can I help you carry those boxed brochures up to the exhibition booth?",
      "promptCategory": "Offer (Can I help you...?)",
      "jaPromptCategory": "申し出 (Can I help you...?)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.offer.direct-acceptance",
      "evidence": "Thanks, I could really use an extra hand.",
      "correctKey": "C",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "That courier service carries parcels overseas every night.",
          "trapTag": "Double-Meaning Word (carry/carries)",
          "explain": "Trap: Shifts 'carry' (lift boxes by hand) into 'carries parcels' (ships freight) for an unrelated courier firm.",
          "jaExplain": "罠: 手で運ぶ carry を配送業者の輸送(carries parcels)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'carry' (lift boxes by hand) into 'carries parcels'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "手で運ぶ carry を配送業者の輸送(carries parcels)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The trade booth opened right beside the escalator.",
          "trapTag": "Word Echo (booth) + Location Drift",
          "explain": "Trap: Repeats 'booth' to describe its location without accepting or declining the offer of help.",
          "jaExplain": "罠: booth を反復して場所を述べているだけで、手伝いの申し出に対する返答になっていません。",
          "explainMarks": [
            [
              "Repeats 'booth' to describe its location",
              "trap"
            ],
            [
              "without accepting or declining the offer",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "booth を反復して場所を述べているだけで",
              "trap"
            ],
            [
              "申し出に対する返答になっていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Thanks, I could really use an extra hand.",
          "trapTag": "Key · Natural Acceptance",
          "explain": "Correct: Politely accepts the offer of physical assistance using the natural idiom 'use an extra hand'.",
          "jaExplain": "正解: Thanks に続けて「本当に人手が欲しかった(use an extra hand)」と手伝いの申し出を自然に快諾しています。",
          "explainMarks": [
            [
              "Politely accepts the offer of physical assistance using the natural idiom 'use an extra hand'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "手伝いの申し出を自然に快諾しています",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q15",
      "part": 2,
      "family": "f05-p2-15-tag-clinic-floor-layout",
      "number": 15,
      "audioSrc": "audio/toeic/mock05/f05-p2-q15.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-F2",
      "replyVoiceKey": "CA-M2",
      "promptText": "Dr. Caldwell already signed off on the clinic floor layout, didn't she?",
      "promptCategory": "Tag Question (..., didn't she?)",
      "jaPromptCategory": "付加疑問文 (..., didn't she?: 確認)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.tag.confirmation",
      "evidence": "Yes, she sent the approved blueprint this morning.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.tag-question",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "The clinic is located on the second floor.",
          "trapTag": "Word Echo (clinic / floor)",
          "explain": "Trap: Repeats 'clinic' and 'floor' to give a building level instead of confirming whether Dr. Caldwell approved the layout.",
          "jaExplain": "罠: clinic と floor を反復して階数を答えており、承認の有無を確認する質問と噛み合いません。",
          "explainMarks": [
            [
              "Repeats 'clinic' and 'floor' to give a building level",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "clinic と floor を反復して階数を答えており",
              "trap"
            ],
            [
              "承認の有無を確認する質問と噛み合いません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Yes, she sent the approved blueprint this morning.",
          "trapTag": "Key · Direct Tag Confirmation",
          "explain": "Correct: Confirms the tag question ('Yes') and paraphrases 'signed off on the floor layout' with 'sent the approved blueprint'.",
          "jaExplain": "正解: Yes で承認済みであることを確認し、signed off on the layout を「承認済みの図面(approved blueprint)を送った」と的確に言い換えています。",
          "explainMarks": [
            [
              "Confirms the tag question ('Yes')",
              "answer"
            ],
            [
              "paraphrases 'signed off on the floor layout' with 'sent the approved blueprint'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Yes で承認済みであることを確認し",
              "answer"
            ],
            [
              "承認済みの図面(approved blueprint)を送った",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Please sign your name at the front reception desk.",
          "trapTag": "Double-Meaning Word (signed off / sign)",
          "explain": "Trap: Shifts the phrasal verb 'signed off on' (approved) into signing in at reception.",
          "jaExplain": "罠: 承認を意味する signed off on を、受付での記名(sign your name)にすり替えています。",
          "explainMarks": [
            [
              "Shifts the phrasal verb 'signed off on' (approved) into signing in at reception",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "承認を意味する signed off on を",
              "trap"
            ],
            [
              "受付での記名(sign your name)にすり替えています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q16",
      "part": 2,
      "family": "f05-p2-16-which-caterer-luncheon",
      "number": 16,
      "audioSrc": "audio/toeic/mock05/f05-p2-q16.mp3",
      "accents": [
        "UK",
        "AU"
      ],
      "promptVoiceKey": "UK-F2",
      "replyVoiceKey": "AU-M2",
      "promptText": "Which caterer did the events committee choose for the shareholder luncheon?",
      "promptCategory": "WH-Question (Which)",
      "jaPromptCategory": "WH疑問文 (Which: 選択)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.wh.which.direct",
      "evidence": "They hired the bistro across from city hall.",
      "correctKey": "A",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.wh-which-what-whose",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch",
      "options": [
        {
          "key": "A",
          "text": "They hired the bistro across from city hall.",
          "trapTag": "Key · Direct Selection",
          "explain": "Correct: Directly identifies which caterer was chosen ('the bistro across from city hall') and matches 'the events committee' with 'They'.",
          "jaExplain": "正解: Which caterer に対して「市庁舎向かいのビストロと契約した」と選ばれた業者を直接答えています。",
          "explainMarks": [
            [
              "Directly identifies which caterer was chosen",
              "answer"
            ],
            [
              "matches 'the events committee' with 'They'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "市庁舎向かいのビストロと契約した",
              "answer"
            ],
            [
              "選ばれた業者を直接答えています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Lunch will be served promptly at twelve thirty.",
          "trapTag": "Word Echo (luncheon/Lunch) + WH-Mismatch",
          "explain": "Trap: Echoes 'luncheon' with 'Lunch' and answers 'When' rather than naming which caterer was selected.",
          "jaExplain": "罠: luncheon から Lunch を反復して開始時刻(When)を答えており、業者を尋ねる Which とずれています。",
          "explainMarks": [
            [
              "Echoes 'luncheon' with 'Lunch' and answers 'When'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "開始時刻(When)を答えており",
              "trap"
            ],
            [
              "業者を尋ねる Which とずれています",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, vegetarian entrees are included on the menu.",
          "trapTag": "Yes/No on WH Trap + Semantic Association",
          "explain": "Trap: Uses 'Yes' on a 'Which' question and talks about menu options instead of identifying the catering vendor.",
          "jaExplain": "罠: Which 疑問文に Yes で答え、メニュー内容へ話をそらす定番誤答です。",
          "explainMarks": [
            [
              "Uses 'Yes' on a 'Which' question and talks about menu options",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Which 疑問文に Yes で答え",
              "trap"
            ],
            [
              "メニュー内容へ話をそらす定番誤答です",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q17",
      "part": 2,
      "family": "f05-p2-17-ab-vendor-kickoff-call",
      "number": 17,
      "audioSrc": "audio/toeic/mock05/f05-p2-q17.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-M",
      "replyVoiceKey": "UK-F",
      "promptText": "Would you rather hold the vendor kickoff call on Tuesday morning or Wednesday afternoon?",
      "promptCategory": "Alternative Question (A or B)",
      "jaPromptCategory": "選択疑問文 (A or B)",
      "indirectPattern": "Indirect Pattern #5: Flexible Preference ('Either works')",
      "jaIndirectPattern": "間接応答⑤: どちらも可とする柔軟な選択",
      "skill": "part2.ab.indirect.either",
      "evidence": "Either slot works for me, so whichever suits them.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.alternative-ab",
      "distractorEngine": "trap.p2.yesno-on-wh-or-ab",
      "options": [
        {
          "key": "A",
          "text": "Yes, the vendor sent the revised price sheet.",
          "trapTag": "Yes/No on A-or-B Trap + Word Echo",
          "explain": "Trap: Answers an A-or-B scheduling choice with 'Yes' and repeats 'vendor' on an unrelated document topic.",
          "jaExplain": "罠: A or B の選択疑問文に Yes で答え、vendor を反復して価格表の話へそらしています。",
          "explainMarks": [
            [
              "Answers an A-or-B scheduling choice with 'Yes'",
              "trap"
            ],
            [
              "repeats 'vendor'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "A or B の選択疑問文に Yes で答え",
              "trap"
            ],
            [
              "vendor を反復して価格表の話へそらしています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "I held the conference line open for ten minutes.",
          "trapTag": "Double-Meaning Word (hold/held) + Tense Mismatch",
          "explain": "Trap: Shifts future 'hold a call' (host a meeting) into past-tense 'held the line open'.",
          "jaExplain": "罠: 開催する hold を「回線を繋いだまま待った(held the line)」へすり替えた過去時制の誤答です。",
          "explainMarks": [
            [
              "Shifts future 'hold a call' (host a meeting) into past-tense 'held the line open'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "開催する hold を「回線を繋いだまま待った(held the line)」へすり替えた過去時制の誤答です",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Either slot works for me, so whichever suits them.",
          "trapTag": "Key · Flexible Either/Whichever",
          "explain": "Correct: Classic TOEIC A-or-B response stating both time slots are fine ('Either slot works') and deferring to the vendor's preference.",
          "jaExplain": "正解: どちらの時間枠でも都合がつく(Either slot works)ため先方に合わせるという、選択疑問文の定番の正解パターンです。",
          "explainMarks": [
            [
              "both time slots are fine ('Either slot works')",
              "answer"
            ],
            [
              "deferring to the vendor's preference",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "どちらの時間枠でも都合がつく(Either slot works)ため先方に合わせるという",
              "answer"
            ],
            [
              "選択疑問文の定番の正解パターンです",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q18",
      "part": 2,
      "family": "f05-p2-18-who-server-vault-keycard",
      "number": 18,
      "audioSrc": "audio/toeic/mock05/f05-p2-q18.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-M2",
      "replyVoiceKey": "US-F",
      "promptText": "Who has the master keycard for the basement server vault?",
      "promptCategory": "WH-Question (Who)",
      "jaPromptCategory": "WH疑問文 (Who: 人物)",
      "indirectPattern": "Indirect Pattern #3: Delegate / Redirect to Another Person",
      "jaIndirectPattern": "間接応答③: 他担当者・管理者への案内",
      "skill": "part2.wh.who.indirect.delegate",
      "evidence": "Check with Mr. Archer; he tracks building access.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-who",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "The restaurant server brought our check right away.",
          "trapTag": "Double-Meaning Word (server)",
          "explain": "Trap: Shifts IT 'server vault' into a dining 'restaurant server' (waiter) in an unrelated past-tense remark.",
          "jaExplain": "罠: IT機器の server を飲食店の給仕係(restaurant server)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts IT 'server vault' into a dining 'restaurant server'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "IT機器の server を飲食店の給仕係(restaurant server)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "It was vaulted in the archive last autumn.",
          "trapTag": "Word Echo (vault/vaulted) + WH-Mismatch",
          "explain": "Trap: Echoes 'vault' as a past-tense verb and gives a past season instead of answering who holds the keycard.",
          "jaExplain": "罠: vault を過去形の動詞で反復して時期を述べており、カード保有者(Who)に答えていません。",
          "explainMarks": [
            [
              "Echoes 'vault' as a past-tense verb",
              "trap"
            ],
            [
              "instead of answering who holds the keycard",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "vault を過去形の動詞で反復して時期を述べており",
              "trap"
            ],
            [
              "カード保有者(Who)に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Check with Mr. Archer; he tracks building access.",
          "trapTag": "Key · Indirect Delegate Redirect",
          "explain": "Correct: Indirectly answers 'Who' by redirecting the speaker to Mr. Archer, the person who manages building access records.",
          "jaExplain": "正解: 建物の入退室管理を担当するアーチャー氏に確認するよう案内する、典型的な間接応答（他者への誘導）です。",
          "explainMarks": [
            [
              "redirecting the speaker to Mr. Archer, the person who manages building access records",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "建物の入退室管理を担当するアーチャー氏に確認するよう案内する",
              "answer"
            ],
            [
              "典型的な間接応答（他者への誘導）です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q19",
      "part": 2,
      "family": "f05-p2-19-suggestion-test-ticketing-app",
      "number": 19,
      "audioSrc": "audio/toeic/mock05/f05-p2-q19.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-M",
      "replyVoiceKey": "UK-F2",
      "promptText": "Why don't we test the mobile ticketing app before the doors open?",
      "promptCategory": "Suggestion (Why don't we...?)",
      "jaPromptCategory": "提案 (Why don't we...?)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.suggestion.acceptance",
      "evidence": "Good idea, let's scan a few sample passes now.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.suggestion",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "Because the front glass doors are still locked.",
          "trapTag": "Literal 'Why' Trap + Word Echo (doors)",
          "explain": "Trap: Mistakes the suggestion opener 'Why don't we' for a reason question ('Because...') and echoes 'doors'.",
          "jaExplain": "罠: 提案の Why don't we...? を理由質問と誤認させて Because で返し、doors を反復する定番トラップです。",
          "explainMarks": [
            [
              "Mistakes the suggestion opener 'Why don't we' for a reason question",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "提案の Why don't we...? を理由質問と誤認させて Because で返し",
              "trap"
            ],
            [
              "定番トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Good idea, let's scan a few sample passes now.",
          "trapTag": "Key · Direct Agreement + Action",
          "explain": "Correct: Enthusiastically agrees with the suggestion ('Good idea') and proposes the immediate test step ('scan a few sample passes').",
          "jaExplain": "正解: Good idea で提案に賛成し、「今サンプルパスを何枚かスキャンしてみよう」と具体的なテスト手順へ進めています。",
          "explainMarks": [
            [
              "agrees with the suggestion ('Good idea')",
              "answer"
            ],
            [
              "proposes the immediate test step",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Good idea で提案に賛成し",
              "answer"
            ],
            [
              "具体的なテスト手順へ進めています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "She passed the driving test on her first try.",
          "trapTag": "Double-Meaning Word (test)",
          "explain": "Trap: Turns the verb 'test' (check an app) into the noun 'driving test' (exam), off topic for the event.",
          "jaExplain": "罠: アプリの動作検証(test)を運転免許試験(driving test)にすり替えた無関係な選択肢です。",
          "explainMarks": [
            [
              "Turns the verb 'test' (check an app) into the noun 'driving test'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "アプリの動作検証(test)を運転免許試験(driving test)にすり替えた無関係な選択肢です",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q20",
      "part": 2,
      "family": "f05-p2-20-statement-printer-cardstock-jam",
      "number": 20,
      "audioSrc": "audio/toeic/mock05/f05-p2-q20.mp3",
      "accents": [
        "CA",
        "AU"
      ],
      "promptVoiceKey": "CA-F2",
      "replyVoiceKey": "AU-M",
      "promptText": "The color laser printer on the third floor is jamming on every thick cardstock sheet.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (機器トラブル報告)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.statement.problem-solution",
      "evidence": "Try switching to the side bypass tray instead.",
      "correctKey": "A",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "Try switching to the side bypass tray instead.",
          "trapTag": "Key · Practical Troubleshooting Fix",
          "explain": "Correct: Responds directly to the thick-paper printer jam by suggesting an alternative feed path ('the side bypass tray').",
          "jaExplain": "正解: 厚紙の紙詰まり報告に対し、「代わりに側面の手差しトレイ(side bypass tray)へ切り替えてみて」と実用的な解決策を示しています。",
          "explainMarks": [
            [
              "Responds directly to the thick-paper printer jam by suggesting an alternative feed path",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "厚紙の紙詰まり報告に対し",
              "cue"
            ],
            [
              "実用的な解決策を示しています",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Traffic was completely jammed near the highway exit.",
          "trapTag": "Double-Meaning Word (jamming/jammed)",
          "explain": "Trap: Shifts paper 'jamming' inside a printer into highway traffic congestion ('jammed').",
          "jaExplain": "罠: プリンターの紙詰まり(jamming)を高速道路の交通渋滞(jammed)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts paper 'jamming' inside a printer into highway traffic congestion",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "プリンターの紙詰まり(jamming)を高速道路の交通渋滞(jammed)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "A color brochure was mailed out last Tuesday.",
          "trapTag": "Word Echo (color) + Tense Drift",
          "explain": "Trap: Echoes 'color' in an unrelated past-tense remark about mailing brochures.",
          "jaExplain": "罠: color を反復して先週のパンフレット郵送に触れており、紙詰まりの解決になっていません。",
          "explainMarks": [
            [
              "Echoes 'color' in an unrelated past-tense remark",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "color を反復して先週のパンフレット郵送に触れており",
              "trap"
            ],
            [
              "紙詰まりの解決になっていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q21",
      "part": 2,
      "family": "f05-p2-21-statement-forgot-display-adapter",
      "number": 21,
      "audioSrc": "audio/toeic/mock05/f05-p2-q21.mp3",
      "accents": [
        "UK",
        "US"
      ],
      "promptVoiceKey": "UK-M",
      "replyVoiceKey": "US-F2",
      "promptText": "I forgot to pack the HDMI display adapter for this afternoon's client demo.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (備品忘れの相談)",
      "indirectPattern": "Indirect Pattern #3: Offering Delegate Follow-Up",
      "jaIndirectPattern": "間接応答③: 同僚への確認申し出",
      "skill": "part2.statement.indirect.offer-check",
      "evidence": "Let me ask Ms. Barton if she brought one.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.semantic-association",
      "options": [
        {
          "key": "A",
          "text": "Yes, the demo software loads much faster now.",
          "trapTag": "Word Echo (demo) + Topic Drift",
          "explain": "Trap: Repeats 'demo' to praise software loading speed while ignoring the missing display adapter.",
          "jaExplain": "罠: demo を反復してソフトの読み込み速度を褒めており、アダプター忘れの困り事に対応していません。",
          "explainMarks": [
            [
              "Repeats 'demo' to praise software loading speed",
              "trap"
            ],
            [
              "ignoring the missing display adapter",
              "cue"
            ]
          ],
          "jaExplainMarks": [
            [
              "demo を反復してソフトの読み込み速度を褒めており",
              "trap"
            ],
            [
              "アダプター忘れの困り事に対応していません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "Let me ask Ms. Barton if she brought one.",
          "trapTag": "Key · Helpful Follow-Up Offer",
          "explain": "Correct: Offers immediate help by checking whether colleague Ms. Barton brought a spare adapter ('one').",
          "jaExplain": "正解: アダプターを忘れたという発言に対し、「バートンさんが持ってきているか聞いてみるよ」と解決に向けた申し出をしています。",
          "explainMarks": [
            [
              "Offers immediate help by checking whether colleague Ms. Barton brought a spare adapter",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "バートンさんが持ってきているか聞いてみるよ",
              "answer"
            ],
            [
              "解決に向けた申し出をしています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "The packing crates were stacked near the loading ramp.",
          "trapTag": "Word Echo (pack/packing)",
          "explain": "Trap: Echoes 'pack' with 'packing crates' to mention an unrelated warehouse loading area.",
          "jaExplain": "罠: pack から packing crates を反復して倉庫の荷積み場に話をそらしています。",
          "explainMarks": [
            [
              "Echoes 'pack' with 'packing crates'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "pack から packing crates を反復して倉庫の荷積み場に話をそらしています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q22",
      "part": 2,
      "family": "f05-p2-22-when-distribution-hub-site",
      "number": 22,
      "audioSrc": "audio/toeic/mock05/f05-p2-q22.mp3",
      "accents": [
        "AU",
        "CA"
      ],
      "promptVoiceKey": "AU-F2",
      "replyVoiceKey": "CA-M",
      "promptText": "When will the board announce the final site for the regional distribution hub?",
      "promptCategory": "WH-Question (When)",
      "jaPromptCategory": "WH疑問文 (When: 時期)",
      "indirectPattern": "Indirect Pattern #1: Pending Decision / Deferral",
      "jaIndirectPattern": "間接応答①: 未決定・保留の回答",
      "skill": "part2.wh.when.indirect.pending",
      "evidence": "They haven't reached a decision on that yet.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-when",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "Board the train from platform six before noon.",
          "trapTag": "Double-Meaning Word (board)",
          "explain": "Trap: Shifts the noun 'the board' (directors) into the imperative verb 'Board the train' (get on).",
          "jaExplain": "罠: 取締役会(the board)を動詞の乗車する(Board the train)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the noun 'the board' (directors) into the imperative verb 'Board the train'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "取締役会(the board)を動詞の乗車する(Board the train)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The website layout was updated earlier this week.",
          "trapTag": "Similar Word (site/website) + Tense Mismatch",
          "explain": "Trap: Echoes 'site' (physical location) inside 'website' and reports a past web update.",
          "jaExplain": "罠: 建設用地の site を website にすり替えて過去の更新を述べており、発表時期に答えていません。",
          "explainMarks": [
            [
              "Echoes 'site' (physical location) inside 'website'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "建設用地の site を website にすり替えて過去の更新を述べており",
              "trap"
            ],
            [
              "発表時期に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "They haven't reached a decision on that yet.",
          "trapTag": "Key · Indirect Pending Decision",
          "explain": "Correct: Indirectly answers 'When' by explaining that the board ('They') has not finalized the choice yet.",
          "jaExplain": "正解: 具体的な日時を言わず「まだ結論に達していない」と未決定の状態を伝える、頻出の保留型間接応答です。",
          "explainMarks": [
            [
              "explaining that the board ('They') has not finalized the choice yet",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "まだ結論に達していない",
              "answer"
            ],
            [
              "頻出の保留型間接応答です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q23",
      "part": 2,
      "family": "f05-p2-23-yesno-implicit-conferencing-suite",
      "number": 23,
      "audioSrc": "audio/toeic/mock05/f05-p2-q23.mp3",
      "accents": [
        "US",
        "AU"
      ],
      "promptVoiceKey": "US-F",
      "replyVoiceKey": "AU-M2",
      "promptText": "Did you remember to reserve the video conferencing suite for the Tokyo briefing?",
      "promptCategory": "Yes/No Question (Did you...?)",
      "jaPromptCategory": "Yes/No疑問文 (Did you...?)",
      "indirectPattern": "Indirect Pattern #4: Implicit Yes without Saying 'Yes'",
      "jaIndirectPattern": "間接応答④: Yesを使わない完了事実の提示",
      "skill": "part2.yesno.implicit-affirmation",
      "evidence": "I booked Room Four B for nine sharp.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.yesno-implicit",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "I booked Room Four B for nine sharp.",
          "trapTag": "Key · Implicit Yes + Paraphrase",
          "explain": "Correct: Answers 'Did you reserve...?' affirmatively without saying 'Yes' by paraphrasing 'reserve' with 'booked' and giving room details.",
          "jaExplain": "正解: Yes と言わずに「4B室を9時ちょうどで予約した(booked)」と完了事実で予約済みを伝える間接肯定です。",
          "explainMarks": [
            [
              "affirmatively without saying 'Yes'",
              "answer"
            ],
            [
              "paraphrasing 'reserve' with 'booked'",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "Yes と言わずに「4B室を9時ちょうどで予約した(booked)」と完了事実で予約済みを伝える間接肯定です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The wildlife reserve closes to visitors at dusk.",
          "trapTag": "Double-Meaning Word (reserve)",
          "explain": "Trap: Shifts the verb 'reserve' (book a room) into the noun 'wildlife reserve' (nature park).",
          "jaExplain": "罠: 動詞の予約する(reserve)を名詞の自然保護区(wildlife reserve)にすり替えています。",
          "explainMarks": [
            [
              "Shifts the verb 'reserve' (book a room) into the noun 'wildlife reserve'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "動詞の予約する(reserve)を名詞の自然保護区(wildlife reserve)にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Our briefing binder is sitting on the credenza.",
          "trapTag": "Word Echo (briefing)",
          "explain": "Trap: Echoes 'briefing' to report where a binder sits instead of confirming the room reservation.",
          "jaExplain": "罠: briefing を反復してバインダーの置き場所を述べており、部屋を予約したかどうかに答えていません。",
          "explainMarks": [
            [
              "Echoes 'briefing' to report where a binder sits",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "briefing を反復してバインダーの置き場所を述べており",
              "trap"
            ],
            [
              "部屋を予約したかどうかに答えていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q24",
      "part": 2,
      "family": "f05-p2-24-embedded-freight-insurance-policy",
      "number": 24,
      "audioSrc": "audio/toeic/mock05/f05-p2-q24.mp3",
      "accents": [
        "UK",
        "CA"
      ],
      "promptVoiceKey": "UK-F",
      "replyVoiceKey": "CA-M2",
      "promptText": "Do you know whether Mr. Collins finalized the freight insurance policy?",
      "promptCategory": "Embedded Question (Do you know whether...?)",
      "jaPromptCategory": "間接疑問文 (Do you know whether...?)",
      "indirectPattern": "Indirect Pattern #3: Artifact / System Redirect",
      "jaIndirectPattern": "間接応答③: 記録システム・台帳への案内",
      "skill": "part2.embedded.indirect.artifact",
      "evidence": "The signed status should appear in the vendor log.",
      "correctKey": "B",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.embedded-indirect",
      "distractorEngine": "trap.p2.semantic-association",
      "options": [
        {
          "key": "A",
          "text": "The store return policy allows exchanges within thirty days.",
          "trapTag": "Word Echo (policy) + Context Drift",
          "explain": "Trap: Recycles 'policy' (insurance contract) into retail 'return policy', off topic from freight coverage.",
          "jaExplain": "罠: 保険証券の policy を店舗の返品規定(return policy)にすり替えており、貨物保険の進捗に答えていません。",
          "explainMarks": [
            [
              "Recycles 'policy' (insurance contract) into retail 'return policy'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "保険証券の policy を店舗の返品規定(return policy)にすり替えており",
              "trap"
            ],
            [
              "貨物保険の進捗に答えていません",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The signed status should appear in the vendor log.",
          "trapTag": "Key · Indirect System Redirect",
          "explain": "Correct: Indirectly helps answer the embedded question by pointing to where the finalized status ('signed status') can be checked.",
          "jaExplain": "正解: 直接の Yes/No を言わず、「署名済みの状況は取引先台帳(vendor log)に出ているはず」と確認先を案内する間接応答です。",
          "explainMarks": [
            [
              "pointing to where the finalized status ('signed status') can be checked",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "署名済みの状況は取引先台帳(vendor log)に出ているはず",
              "answer"
            ],
            [
              "確認先を案内する間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, the freight elevator stops on every basement level.",
          "trapTag": "Word Echo (freight)",
          "explain": "Trap: Repeats 'freight' in 'freight elevator' to describe building access rather than Mr. Collins's insurance policy.",
          "jaExplain": "罠: freight を反復して貨物用エレベーターの停止階を述べており、保険契約の確認になっていません。",
          "explainMarks": [
            [
              "Repeats 'freight' in 'freight elevator'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "freight を反復して貨物用エレベーターの停止階を述べており",
              "trap"
            ],
            [
              "保険契約の確認になっていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q25",
      "part": 2,
      "family": "f05-p2-25-where-warranty-claims-counterq",
      "number": 25,
      "audioSrc": "audio/toeic/mock05/f05-p2-q25.mp3",
      "accents": [
        "CA",
        "US"
      ],
      "promptVoiceKey": "CA-M2",
      "replyVoiceKey": "US-F",
      "promptText": "Where should I drop off the signed warranty claims from this morning's walk-ins?",
      "promptCategory": "WH-Question (Where)",
      "jaPromptCategory": "WH疑問文 (Where: 場所)",
      "indirectPattern": "Indirect Pattern #2: Counter-Question (Premise Check)",
      "jaIndirectPattern": "間接応答②: 前提を確認する逆質問",
      "skill": "part2.wh.where.indirect.counter-question",
      "evidence": "Aren't we scanning all customer claims digitally now?",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-where",
      "distractorEngine": "trap.p2.near-homophone-l1",
      "l1TrapId": "l1.katakana-false-friend",
      "l1Trap": "'Warranty claims' means formal warranty requests (not angry complaints), and the correct answer questions the paper drop-off premise.",
      "jaL1Trap": "warranty claims は苦情ではなく「保証請求書」の意味。紙の提出場所を尋ねる質問に対し、電子スキャン運用ではないかと逆質問で返しています。",
      "l1TrapMarks": [
        [
          "'Warranty claims' means formal warranty requests",
          "cue"
        ],
        [
          "questions the paper drop-off premise",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "warranty claims は苦情ではなく「保証請求書」の意味",
          "cue"
        ],
        [
          "電子スキャン運用ではないかと逆質問で返しています",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "The weather warmed up nicely after ten o'clock.",
          "trapTag": "Near-Homophone (warranty/warmed)",
          "explain": "Trap: Exploits the similar opening sound of 'warranty' and 'warmed' to comment on morning weather.",
          "jaExplain": "罠: warranty と出だしの音が似た warmed に引っ掛けた類音トラップで、天気の雑談にそらしています。",
          "explainMarks": [
            [
              "similar opening sound of 'warranty' and 'warmed'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "warranty と出だしの音が似た warmed に引っ掛けた類音トラップで",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "We walked in through the north courtyard entrance.",
          "trapTag": "Word Echo (walk-ins / walked in)",
          "explain": "Trap: Turns the noun 'walk-ins' (unscheduled customers) into the past-tense verb 'walked in'.",
          "jaExplain": "罠: 予約なし来店客を意味する walk-ins を過去形の walked in にすり替えており、提出先の質問と無関係です。",
          "explainMarks": [
            [
              "Turns the noun 'walk-ins' (unscheduled customers) into the past-tense verb 'walked in'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "予約なし来店客を意味する walk-ins を過去形の walked in にすり替えており",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Aren't we scanning all customer claims digitally now?",
          "trapTag": "Key · Counter-Question Premise Check",
          "explain": "Correct: Resolves the 'Where' question indirectly by asking whether all claims are now scanned digitally instead of dropped off on paper.",
          "jaExplain": "正解: 「今は顧客の請求書はすべて電子スキャンしていないっけ？」と逆質問し、紙の提出先が不要な可能性を示す900+定番の間接応答です。",
          "explainMarks": [
            [
              "asking whether all claims are now scanned digitally instead of dropped off on paper",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "顧客の請求書はすべて電子スキャンしていないっけ？",
              "answer"
            ],
            [
              "900+定番の間接応答です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q26",
      "part": 2,
      "family": "f05-p2-26-request-moderate-panel-constraint",
      "number": 26,
      "audioSrc": "audio/toeic/mock05/f05-p2-q26.mp3",
      "accents": [
        "AU",
        "UK"
      ],
      "promptVoiceKey": "AU-M",
      "replyVoiceKey": "UK-F",
      "promptText": "Would you mind moderating the afternoon panel on sustainable packaging?",
      "promptCategory": "Polite Request (Would you mind...?)",
      "jaPromptCategory": "丁寧な依頼 (Would you mind...?)",
      "indirectPattern": "Indirect Pattern #6: Implied Refusal via Schedule Constraint",
      "jaIndirectPattern": "間接応答⑥: 予定の制約による丁寧な辞退",
      "skill": "part2.request.indirect.constraint",
      "evidence": "I am catching a flight to Ottawa at two.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.offer-request",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "l1Trap": "'Would you mind -ing?' is often declined gracefully by stating a schedule conflict rather than saying 'Yes, I mind'.",
      "jaL1Trap": "Would you mind ...? の依頼を断る際、英語では直接 Yes/No と言わず予定の制約(2時のフライト)を挙げて丁寧に辞退するのが自然です。",
      "l1TrapMarks": [
        [
          "declined gracefully by stating a schedule conflict",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "予定の制約(2時のフライト)を挙げて丁寧に辞退するのが自然です",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "I am catching a flight to Ottawa at two.",
          "trapTag": "Key · Implied Schedule Refusal",
          "explain": "Correct: Politely declines moderating the afternoon panel by citing an unavoidable two o'clock flight departure.",
          "jaExplain": "正解: 「2時にオタワ行きの便に乗る予定がある」と時刻の制約を示すことで、午後の司会依頼を丁寧に断る間接応答です。",
          "explainMarks": [
            [
              "Politely declines moderating the afternoon panel by citing an unavoidable two o'clock flight departure",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "2時にオタワ行きの便に乗る予定がある",
              "answer"
            ],
            [
              "午後の司会依頼を丁寧に断る間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The glass panel beside the lobby entrance was cracked.",
          "trapTag": "Double-Meaning Word (panel)",
          "explain": "Trap: Turns a discussion 'panel' into an architectural 'glass panel' in the lobby.",
          "jaExplain": "罠: 討論会を意味する panel を建築部材のガラス板(glass panel)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Turns a discussion 'panel' into an architectural 'glass panel'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "討論会を意味する panel を建築部材のガラス板(glass panel)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Moderate rain is forecast across the coast tonight.",
          "trapTag": "Similar Word (moderating/Moderate)",
          "explain": "Trap: Echoes the root of 'moderating' (chairing a discussion) as the weather adjective 'Moderate rain'.",
          "jaExplain": "罠: 司会を務める moderating を天気予報の「並の雨(Moderate rain)」にすり替えています。",
          "explainMarks": [
            [
              "Echoes the root of 'moderating' (chairing a discussion) as the weather adjective 'Moderate rain'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "司会を務める moderating を天気予報の「並の雨(Moderate rain)」にすり替えています",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q27",
      "part": 2,
      "family": "f05-p2-27-negative-exhibition-floor-plan",
      "number": 27,
      "audioSrc": "audio/toeic/mock05/f05-p2-q27.mp3",
      "accents": [
        "US",
        "CA"
      ],
      "promptVoiceKey": "US-M2",
      "replyVoiceKey": "CA-F",
      "promptText": "Didn't Ms. Bishop circulate the revised exhibition floor plan yesterday?",
      "promptCategory": "Negative Question (Didn't...?)",
      "jaPromptCategory": "否定疑問文 (Didn't...?: 極性確認)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.negative.fact-polarity",
      "evidence": "No, she is still waiting on booth measurements.",
      "correctKey": "B",
      "remedialLessonId": "l2-prompt-openers",
      "patternId": "p2.negative-polarity",
      "distractorEngine": "trap.p2.tense-pronoun-wh-mismatch",
      "l1TrapId": "l1.polarity-reversal-seminegative",
      "l1Trap": "In English negative questions, 'No' matches the negative fact (she did NOT send it yet), unlike Japanese 'はい、送っていません'.",
      "jaL1Trap": "英語の否定疑問文では事実が否定なら No を使います（日本語の「はい、まだ回覧していません」に引きずられないよう注意）。",
      "l1TrapMarks": [
        [
          "'No' matches the negative fact (she did NOT send it yet)",
          "cue"
        ]
      ],
      "jaL1TrapMarks": [
        [
          "事実が否定なら No を使います",
          "cue"
        ]
      ],
      "options": [
        {
          "key": "A",
          "text": "The air circulates much better near the vents.",
          "trapTag": "Double-Meaning Word (circulate/circulates)",
          "explain": "Trap: Shifts 'circulate' (distribute a document) into airflow ('The air circulates').",
          "jaExplain": "罠: 資料を回覧する circulate を空気の循環(air circulates)にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts 'circulate' (distribute a document) into airflow",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "資料を回覧する circulate を空気の循環(air circulates)にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "No, she is still waiting on booth measurements.",
          "trapTag": "Key · Fact-Based Polarity + Reason",
          "explain": "Correct: Uses English fact polarity ('No' = she did not circulate it yet) and gives the exact reason ('still waiting on booth measurements').",
          "jaExplain": "正解: まだ回覧していないという否定事実に合わせて No で答え、「ブース寸法の連絡待ち」という理由まで自然に補っています。",
          "explainMarks": [
            [
              "English fact polarity ('No' = she did not circulate it yet)",
              "answer"
            ],
            [
              "gives the exact reason",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "否定事実に合わせて No で答え",
              "answer"
            ],
            [
              "ブース寸法の連絡待ち",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, we visited the art exhibition last weekend.",
          "trapTag": "Word Echo (exhibition) + Topic Mismatch",
          "explain": "Trap: Echoes 'exhibition' in a weekend museum visit rather than addressing the revised floor plan.",
          "jaExplain": "罠: exhibition を反復して先週末の美術展鑑賞を述べており、フロア図面の回覧とは無関係です。",
          "explainMarks": [
            [
              "Echoes 'exhibition' in a weekend museum visit",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "exhibition を反復して先週末の美術展鑑賞を述べており",
              "trap"
            ],
            [
              "フロア図面の回覧とは無関係です",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q28",
      "part": 2,
      "family": "f05-p2-28-why-compliance-briefing-moved",
      "number": 28,
      "audioSrc": "audio/toeic/mock05/f05-p2-q28.mp3",
      "accents": [
        "UK",
        "AU"
      ],
      "promptVoiceKey": "UK-M2",
      "replyVoiceKey": "AU-F",
      "promptText": "Why was the quarterly compliance briefing moved out of the boardroom?",
      "promptCategory": "WH-Question (Why)",
      "jaPromptCategory": "WH疑問文 (Why: 理由)",
      "indirectPattern": "Indirect Pattern #7: Premise Correction",
      "jaIndirectPattern": "間接応答⑦: 質問の前提を訂正する応答",
      "skill": "part2.wh.why.indirect.premise-correction",
      "evidence": "It wasn't relocated; only the start time changed.",
      "correctKey": "C",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.wh-why",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "Yes, our branch moved to a larger office.",
          "trapTag": "Yes/No on WH Trap + Word Echo (moved)",
          "explain": "Trap: Starts with 'Yes' on a 'Why' question and recycles 'moved' into a branch relocation.",
          "jaExplain": "罠: Why 疑問文に Yes で答え、moved を支店の移転にすり替えています。",
          "explainMarks": [
            [
              "Starts with 'Yes' on a 'Why' question and recycles 'moved'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "Why 疑問文に Yes で答え",
              "trap"
            ],
            [
              "moved を支店の移転にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The briefing packet is on the corner desk.",
          "trapTag": "Word Echo (briefing) + WH-Mismatch",
          "explain": "Trap: Echoes 'briefing' to answer 'Where' a packet sits rather than why the session changed.",
          "jaExplain": "罠: briefing を反復して資料の置き場所を述べており、Why の質問と噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'briefing' to answer 'Where' a packet sits",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "briefing を反復して資料の置き場所を述べており",
              "trap"
            ],
            [
              "Why の質問と噛み合いません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "It wasn't relocated; only the start time changed.",
          "trapTag": "Key · Premise Correction",
          "explain": "Correct: High-level premise correction rejecting the assumption that the room moved ('wasn't relocated') and clarifying that only the time changed.",
          "jaExplain": "正解: 会議室の移動という質問の前提自体を「会場は変わっておらず、開始時刻だけ変更された」と訂正する900+定番の応答です。",
          "explainMarks": [
            [
              "rejecting the assumption that the room moved",
              "answer"
            ],
            [
              "clarifying that only the time changed",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "会場は変わっておらず",
              "answer"
            ],
            [
              "開始時刻だけ変更された",
              "answer"
            ],
            [
              "訂正する900+定番の応答です",
              "answer"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q29",
      "part": 2,
      "family": "f05-p2-29-elliptical-municipal-permit",
      "number": 29,
      "audioSrc": "audio/toeic/mock05/f05-p2-q29.mp3",
      "accents": [
        "CA",
        "UK"
      ],
      "promptVoiceKey": "CA-F",
      "replyVoiceKey": "UK-M",
      "promptText": "Any word yet on the municipal permit for the patio renovation?",
      "promptCategory": "Elliptical Casual Question (Any word on...?)",
      "jaPromptCategory": "省略形・口語疑問文 (Any word on...?: 進捗確認)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.elliptical.status-update",
      "evidence": "The city clerk promised an answer by tomorrow.",
      "correctKey": "B",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.elliptical-casual-opener",
      "distractorEngine": "trap.p2.word-echo",
      "options": [
        {
          "key": "A",
          "text": "That document is over five hundred words long.",
          "trapTag": "Double-Meaning Word (word/words)",
          "explain": "Trap: Shifts the idiom 'Any word' (any news or update) into a literal document word count.",
          "jaExplain": "罠: 連絡・進捗を意味する慣用句 Any word を、文書の単語数(five hundred words)にすり替えています。",
          "explainMarks": [
            [
              "Shifts the idiom 'Any word' (any news or update) into a literal document word count",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "連絡・進捗を意味する慣用句 Any word を",
              "trap"
            ],
            [
              "文書の単語数(five hundred words)にすり替えています",
              "trap"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The city clerk promised an answer by tomorrow.",
          "trapTag": "Key · Direct Status Update",
          "explain": "Correct: Directly answers the casual status check ('Any word yet') by reporting when the municipal office ('city clerk') will respond.",
          "jaExplain": "正解: 市の許可(municipal permit)の進捗確認に対し、「市の担当官が明日までに回答すると約束した」と的確に状況を伝えています。",
          "explainMarks": [
            [
              "Directly answers the casual status check",
              "answer"
            ],
            [
              "reporting when the municipal office ('city clerk') will respond",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "市の担当官が明日までに回答すると約束した",
              "answer"
            ],
            [
              "的確に状況を伝えています",
              "answer"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Parking permits are issued at the security kiosk.",
          "trapTag": "Word Echo (permit/permits)",
          "explain": "Trap: Echoes 'permit' in a parking-pass context instead of giving an update on the renovation permit.",
          "jaExplain": "罠: permit を反復して駐車許可証の発行窓口を述べており、改装許可の進捗に答えていません。",
          "explainMarks": [
            [
              "Echoes 'permit' in a parking-pass context",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "permit を反復して駐車許可証の発行窓口を述べており",
              "trap"
            ],
            [
              "改装許可の進捗に答えていません",
              "cue"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q30",
      "part": 2,
      "family": "f05-p2-30-statement-downtown-traffic-banquet",
      "number": 30,
      "audioSrc": "audio/toeic/mock05/f05-p2-q30.mp3",
      "accents": [
        "AU",
        "US"
      ],
      "promptVoiceKey": "AU-F2",
      "replyVoiceKey": "US-M",
      "promptText": "I'm worried the downtown traffic will make us late for the harbor banquet.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (遅刻の懸念)",
      "indirectPattern": "Indirect Pattern #7: Premise Correction (Venue Changed)",
      "jaIndirectPattern": "間接応答⑦: 会場変更を伝える前提訂正",
      "skill": "part2.statement.indirect.premise-correction",
      "evidence": "Actually, Mr. Cooper moved dinner right next door.",
      "correctKey": "A",
      "remedialLessonId": "l2-indirect-responses",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.semantic-association",
      "options": [
        {
          "key": "A",
          "text": "Actually, Mr. Cooper moved dinner right next door.",
          "trapTag": "Key · Reassuring Premise Correction",
          "explain": "Correct: Relieves the speaker's traffic worry by updating the premise ('Actually'): Mr. Cooper relocated the banquet ('dinner') right next door.",
          "jaExplain": "正解: 渋滞による遅刻の心配に対し、「実はクーパー氏が夕食会場をすぐ隣に変更した」と前提を更新して安心させる間接応答です。",
          "explainMarks": [
            [
              "Relieves the speaker's traffic worry by updating the premise",
              "answer"
            ],
            [
              "relocated the banquet ('dinner') right next door",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "実はクーパー氏が夕食会場をすぐ隣に変更した",
              "answer"
            ],
            [
              "前提を更新して安心させる間接応答です",
              "answer"
            ]
          ]
        },
        {
          "key": "B",
          "text": "The harbor ferry runs every hour on Sundays.",
          "trapTag": "Word Echo (harbor)",
          "explain": "Trap: Echoes 'harbor' to quote a Sunday ferry timetable that does not address downtown traffic or the banquet.",
          "jaExplain": "罠: harbor を反復して日曜のフェリー時刻を述べており、晩餐会への遅刻の懸念と噛み合いません。",
          "explainMarks": [
            [
              "Echoes 'harbor' to quote a Sunday ferry timetable",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "harbor を反復して日曜のフェリー時刻を述べており",
              "trap"
            ],
            [
              "晩餐会への遅刻の懸念と噛み合いません",
              "cue"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Yes, the banquet menu featured fresh grilled salmon.",
          "trapTag": "Word Echo (banquet) + Past Tense Mismatch",
          "explain": "Trap: Repeats 'banquet' in past tense ('featured') even though the event has not happened yet.",
          "jaExplain": "罠: まだ始まっていない晩餐会に対して banquet を反復し、過去時制(featured)でメニューを語る時制の罠です。",
          "explainMarks": [
            [
              "Repeats 'banquet' in past tense ('featured') even though the event has not happened yet",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "banquet を反復し",
              "trap"
            ],
            [
              "過去時制(featured)でメニューを語る時制の罠です",
              "trap"
            ]
          ]
        }
      ]
    },
    {
      "id": "f05-q31",
      "part": 2,
      "family": "f05-p2-31-statement-extra-tote-bags",
      "number": 31,
      "audioSrc": "audio/toeic/mock05/f05-p2-q31.mp3",
      "accents": [
        "US",
        "UK"
      ],
      "promptVoiceKey": "US-F2",
      "replyVoiceKey": "UK-M2",
      "promptText": "We still have three unopened cartons of promotional tote bags left from the summit.",
      "promptCategory": "Declarative Statement",
      "jaPromptCategory": "平叙文 (余剰ノベルティの報告)",
      "indirectPattern": null,
      "jaIndirectPattern": null,
      "skill": "part2.statement.next-action-suggestion",
      "evidence": "Let's give them away at next week's open house.",
      "correctKey": "C",
      "remedialLessonId": "l2-statements-echo",
      "patternId": "p2.declarative-statement",
      "distractorEngine": "trap.p2.polysemy-false-friend",
      "options": [
        {
          "key": "A",
          "text": "My leather travel bag fits in the overhead bin.",
          "trapTag": "Word Echo (bags/bag)",
          "explain": "Trap: Echoes 'bags' in an unrelated comment about personal carry-on luggage.",
          "jaExplain": "罠: bags から個人の旅行カバン(travel bag)へ話をそらしており、余った販促品の扱いと無関係です。",
          "explainMarks": [
            [
              "Echoes 'bags' in an unrelated comment about personal carry-on luggage",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "bags から個人の旅行カバン(travel bag)へ話をそらしており",
              "trap"
            ],
            [
              "余った販促品の扱いと無関係です",
              "cue"
            ]
          ]
        },
        {
          "key": "B",
          "text": "She left the office around five thirty last night.",
          "trapTag": "Double-Meaning Word (left)",
          "explain": "Trap: Shifts the adjective 'left' (remaining in stock) into the past-tense verb 'left' (departed the office).",
          "jaExplain": "罠: 余っているという意味の left を「退社した(left the office)」にすり替えた多義語トラップです。",
          "explainMarks": [
            [
              "Shifts the adjective 'left' (remaining in stock) into the past-tense verb 'left'",
              "trap"
            ]
          ],
          "jaExplainMarks": [
            [
              "余っているという意味の left を「退社した(left the office)」にすり替えた多義語トラップです",
              "trap"
            ]
          ]
        },
        {
          "key": "C",
          "text": "Let's give them away at next week's open house.",
          "trapTag": "Key · Practical Reuse Suggestion",
          "explain": "Correct: Offers a natural business use for the leftover promotional tote bags ('give them away at next week's open house').",
          "jaExplain": "正解: 余った販促用トートバッグの活用法として「来週のオープンハウスで配ろう」と自然な提案を返しています。",
          "explainMarks": [
            [
              "Offers a natural business use for the leftover promotional tote bags",
              "answer"
            ]
          ],
          "jaExplainMarks": [
            [
              "来週のオープンハウスで配ろう",
              "answer"
            ],
            [
              "自然な提案を返しています",
              "answer"
            ]
          ]
        }
      ]
    }
  ],
  "part3": [
    {
      "id": "f05-p3-01",
      "family": "f05-p3-01-optometry-lens-prescription-error",
      "part": 3,
      "range": [
        32,
        34
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-01.mp3",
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
          "text": "Clearview Optometry, this is front desk reception. How can I help you today?"
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Hello, this is Owen Gallagher. I picked up my quarterly contact lenses yesterday, but the left-eye box feels blurry when I read."
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Let me check Dr. Evelyn Davies's chart, Mr. Gallagher. Oh, I see the issue. Our lab packed your old prescription strength instead of last month's update."
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "That explains the eyestrain. Will I need to pay for another exam before getting the right box?"
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Not at all. I am placing a rush replacement order at no charge right now. Just bring the remaining unopened packs when you collect the new lenses on Thursday."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-lookahead-speakers",
      "questions": [
        {
          "id": "f05-q32",
          "family": "f05-q32-optometry-call-purpose",
          "number": 32,
          "evidenceTurn": 1,
          "prompt": "Why is the man calling Clearview Optometry?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I picked up my quarterly contact lenses yesterday, but the left-eye box feels blurry when I read.",
          "skill": "p3.purpose",
          "skillTag": "Main Purpose",
          "jaSkillTag": "会話の主旨",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "To schedule a routine annual eye examination",
              "explain": "Wrong: He already had an updated exam last month and explicitly asks if he must pay for another one.",
              "jaExplain": "誤り: 先月すでに検査を受けており、定期検診の予約ではなくレンズの不具合を連絡しています。",
              "explainMarks": [
                [
                  "already had an updated exam last month",
                  "trap"
                ],
                [
                  "asks if he must pay for another one",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "定期検診の予約ではなく",
                  "trap"
                ],
                [
                  "レンズの不具合を連絡しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To cancel a quarterly lens delivery subscription",
              "explain": "Trap: Echoes 'quarterly contact lenses', but he wants a replacement box rather than canceling his supply.",
              "jaExplain": "罠: 四半期ごとのレンズという語を拾った誤答で、定期注文の解約は求めていません。",
              "explainMarks": [
                [
                  "Echoes 'quarterly contact lenses'",
                  "trap"
                ],
                [
                  "wants a replacement box",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "四半期ごとのレンズという語を拾った誤答",
                  "trap"
                ],
                [
                  "定期注文の解約は求めていません",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To report a problem with contact lenses",
              "explain": "Correct: Owen calls because the left-eye lenses he picked up yesterday feel blurry when he reads.",
              "jaExplain": "正解: 昨日受け取った左目用コンタクトレンズで文字がぼやける不具合を報告するために電話しています。",
              "explainMarks": [
                [
                  "left-eye lenses he picked up yesterday feel blurry",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "左目用コンタクトレンズで文字がぼやける不具合を報告するため",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To confirm Dr. Davies's Thursday office hours",
              "explain": "Wrong: Thursday is mentioned only at the end as the pickup day for the replacement order.",
              "jaExplain": "誤り: 木曜日は交換品の受け取り日として最後に出るだけで、診療時間の確認ではありません。",
              "explainMarks": [
                [
                  "mentioned only at the end as the pickup day",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換品の受け取り日として最後に出るだけ",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q33",
          "family": "f05-q33-optometry-error-cause",
          "number": 33,
          "evidenceTurn": 2,
          "prompt": "What caused the problem the man is experiencing?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Our lab packed your old prescription strength instead of last month's update.",
          "skill": "p3.detail.cause",
          "skillTag": "Cause Paraphrase",
          "jaSkillTag": "原因の言い換え",
          "patternId": "p3.detail-cause-paraphrase",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "An outdated prescription was used for his order",
              "explain": "Correct: The receptionist confirms the lab packed his old prescription strength rather than last month's update.",
              "jaExplain": "正解: 検査ラボが先月更新された度数ではなく古い処方度数を梱包したことが原因です。",
              "explainMarks": [
                [
                  "lab packed his old prescription strength",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "古い処方度数を梱包したことが原因",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "His left and right lens boxes were swapped",
              "explain": "Trap: Uses 'left-eye box' to fabricate a swap; the mistake was filling an old prescription strength.",
              "jaExplain": "罠: 左目用の箱という語から左右の入れ違いを連想させますが、実際は古い度数の誤梱包です。",
              "explainMarks": [
                [
                  "Uses 'left-eye box' to fabricate a swap",
                  "trap"
                ],
                [
                  "filling an old prescription strength",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "左右の入れ違いを連想させます",
                  "trap"
                ],
                [
                  "古い度数の誤梱包です",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A shipment of lenses arrived with torn seals",
              "explain": "Wrong: The lenses were not damaged; the woman asks him to return the remaining unopened packs.",
              "jaExplain": "誤り: 破損の事実はなく、未開封の残りパックを持参するよう求めているだけです。",
              "explainMarks": [
                [
                  "lenses were not damaged",
                  "trap"
                ],
                [
                  "return the remaining unopened packs",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "破損の事実はなく",
                  "trap"
                ],
                [
                  "未開封の残りパックを持参するよう求めているだけ",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "His medical file was missing from clinic records",
              "explain": "Wrong: She immediately pulls up Dr. Davies's chart and locates last month's updated prescription.",
              "jaExplain": "誤り: 受付はすぐにデイヴィス医師のカルテを確認できており、記録紛失ではありません。",
              "explainMarks": [
                [
                  "immediately pulls up Dr. Davies's chart",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すぐにデイヴィス医師のカルテを確認できており",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q34",
          "family": "f05-q34-optometry-return-packs",
          "number": 34,
          "evidenceTurn": 4,
          "prompt": "What does the woman ask the man to do on Thursday?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Just bring the remaining unopened packs when you collect the new lenses on Thursday.",
          "skill": "p3.next-action",
          "skillTag": "Requested Action",
          "jaSkillTag": "依頼された行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Pay an expedited fee for the rush order",
              "explain": "Trap: Reverses 'at no charge'; the replacement rush order is completely free for the patient.",
              "jaExplain": "罠: 無料(at no charge)を逆転させた誤答で、特急交換の追加料金はかかりません。",
              "explainMarks": [
                [
                  "Reverses 'at no charge'",
                  "trap"
                ],
                [
                  "completely free for the patient",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料(at no charge)を逆転させた誤答",
                  "trap"
                ],
                [
                  "追加料金はかかりません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Complete a brief vision check with Dr. Davies",
              "explain": "Wrong: When he asks about another exam, she says 'Not at all.'",
              "jaExplain": "誤り: 再検査が必要か尋ねられた際に受付が不要だと明確に否定しています。",
              "explainMarks": [
                [
                  "she says 'Not at all.'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受付が不要だと明確に否定しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Submit a signed prescription card at reception",
              "explain": "Wrong: No prescription card is requested because the clinic already has his chart on file.",
              "jaExplain": "誤り: 院内にカルテがあるため、署名入りの処方箋カード提出は求められていません。",
              "explainMarks": [
                [
                  "No prescription card is requested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "処方箋カード提出は求められていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Return the unused lens packs he still has",
              "explain": "Correct: 'bring the remaining unopened packs' directly paraphrases returning the unused lens packs.",
              "jaExplain": "正解: 未開封の残りパックを持参するよう依頼しており、未使用分の返却と一致します。",
              "explainMarks": [
                [
                  "'bring the remaining unopened packs' directly paraphrases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未開封の残りパックを持参するよう依頼しており",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-02",
      "family": "f05-p3-02-cold-storage-berry-bay-intent",
      "part": 3,
      "range": [
        35,
        37
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-02.mp3",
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
          "text": "Bad news from dispatch. Three pallets of fresh berries from Ms. Hannah Fujimoto's orchard are arriving at Northport Cold Storage two hours early."
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Oh, that is tight. Bay Four's cooling unit is in defrost calibration until noon, so we cannot store produce there yet."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Could we move the berry pallets into Bay Two for a couple of hours?"
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Bay Two holds the smoked salmon crates until four o'clock."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Good point, we definitely cannot risk mixing those smells. I'll open the overflow chiller in Annex B and text the driver the side gate code right now."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f05-q35",
          "family": "f05-q35-cold-storage-problem",
          "number": 35,
          "evidenceTurn": 1,
          "prompt": "What problem do the speakers mention about Bay Four?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Bay Four's cooling unit is in defrost calibration until noon, so we cannot store produce there yet.",
          "skill": "p3.problem",
          "skillTag": "Operational Constraint",
          "jaSkillTag": "設備の制約・問題",
          "patternId": "p3.problem-constraint",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Its loading gate has a broken keypad lock",
              "explain": "Wrong: A side gate code is mentioned later for Annex B, not a broken keypad at Bay Four.",
              "jaExplain": "誤り: 暗証番号は別棟アネックスBの搬入口用であり、第4保管庫の故障ではありません。",
              "explainMarks": [
                [
                  "side gate code is mentioned later for Annex B",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別棟アネックスBの搬入口用であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It is already filled with seafood shipments",
              "explain": "Trap: Confuses Bay Four with Bay Two, which currently holds the smoked salmon crates.",
              "jaExplain": "罠: 燻製サーモンが入っている第2保管庫と第4保管庫を取り違えた引っかけです。",
              "explainMarks": [
                [
                  "Confuses Bay Four with Bay Two",
                  "trap"
                ],
                [
                  "holds the smoked salmon crates",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第2保管庫と第4保管庫を取り違えた引っかけ",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Its floor is being repainted by maintenance staff",
              "explain": "Wrong: No painting is mentioned; the issue is the cooling unit undergoing calibration.",
              "jaExplain": "誤り: 床の塗装は一切触れられておらず、冷却装置の調整が原因です。",
              "explainMarks": [
                [
                  "No painting is mentioned",
                  "trap"
                ],
                [
                  "cooling unit undergoing calibration",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "床の塗装は一切触れられておらず",
                  "trap"
                ],
                [
                  "冷却装置の調整が原因",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Its refrigeration system is temporarily out of service",
              "explain": "Correct: 'cooling unit is in defrost calibration until noon' paraphrases the refrigeration system being temporarily unavailable.",
              "jaExplain": "正解: 冷却装置が正午まで霜取り調整中で青果を入れられない状況を正確に言い換えています。",
              "explainMarks": [
                [
                  "cooling unit is in defrost calibration until noon",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "冷却装置が正午まで霜取り調整中",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q36",
          "family": "f05-q36-cold-storage-salmon-intent",
          "number": 36,
          "evidenceTurn": 3,
          "prompt": "What does the woman imply when she says, \"Bay Two holds the smoked salmon crates until four o'clock\"?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "Bay Two holds the smoked salmon crates until four o'clock.",
          "skill": "p3.intention",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p3.implied-intention-quote",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "The seafood supplier asked to extend its lease",
              "explain": "Wrong: Four o'clock is simply the scheduled departure time of the salmon crates, not a lease extension.",
              "jaExplain": "誤り: 4時はサーモン箱の保管予定時刻であり、契約延長の話ではありません。",
              "explainMarks": [
                [
                  "scheduled departure time of the salmon crates",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保管予定時刻であり",
                  "trap"
                ],
                [
                  "契約延長の話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The berries should not be stored in Bay Two",
              "explain": "Correct: She rejects his suggestion indirectly because storing fresh fruit with smoked fish would contaminate the aroma, which he confirms ('cannot risk mixing those smells').",
              "jaExplain": "正解: 燻製魚と一緒に入れると果物に匂いが移るため、第2保管庫は使えないと遠回しに断っています。",
              "explainMarks": [
                [
                  "rejects his suggestion indirectly",
                  "answer"
                ],
                [
                  "cannot risk mixing those smells",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "果物に匂いが移るため",
                  "cue"
                ],
                [
                  "第2保管庫は使えないと遠回しに断っています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Workers should relocate the crates before four o'clock",
              "explain": "Trap: Misreads her warning as a request to move the salmon, when instead the man redirects the berries to Annex B.",
              "jaExplain": "罠: サーモンを移す提案ではなく、男性はベリー側を別棟アネックスBへ回す判断をしています。",
              "explainMarks": [
                [
                  "Misreads her warning as a request to move the salmon",
                  "trap"
                ],
                [
                  "redirects the berries to Annex B",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "サーモンを移す提案ではなく",
                  "trap"
                ],
                [
                  "ベリー側を別棟アネックスBへ回す判断",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Bay Two will remain locked for an afternoon audit",
              "explain": "Wrong: No audit or locked door is mentioned for Bay Two.",
              "jaExplain": "誤り: 第2保管庫の監査や施錠については一切述べられていません。",
              "explainMarks": [
                [
                  "No audit or locked door is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "監査や施錠については一切述べられていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q37",
          "family": "f05-q37-cold-storage-next-step",
          "number": 37,
          "evidenceTurn": 4,
          "prompt": "What will the man do next?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I'll open the overflow chiller in Annex B and text the driver the side gate code right now.",
          "skill": "p3.next-action",
          "skillTag": "Speaker Next Step",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Send access instructions to a delivery driver",
              "explain": "Correct: 'text the driver the side gate code' directly matches sending access instructions to the driver.",
              "jaExplain": "正解: ドライバーに側面ゲートの暗証番号をメッセージ送信する予定と一致します。",
              "explainMarks": [
                [
                  "'text the driver the side gate code' directly matches",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ドライバーに側面ゲートの暗証番号をメッセージ送信する予定",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call Ms. Fujimoto to delay the shipment",
              "explain": "Trap: Uses the orchard owner's name, but the truck is already arriving early and being routed to Annex B.",
              "jaExplain": "罠: 農園主の名前を混ぜた誤答で、到着を遅らせるのではなく別棟へ誘導します。",
              "explainMarks": [
                [
                  "Uses the orchard owner's name",
                  "trap"
                ],
                [
                  "being routed to Annex B",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "農園主の名前を混ぜた誤答",
                  "trap"
                ],
                [
                  "別棟へ誘導します",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Ask a technician to pause Bay Four's calibration",
              "explain": "Wrong: He leaves Bay Four's calibration untouched and uses the overflow chiller instead.",
              "jaExplain": "誤り: 第4保管庫の調整は止めず、予備冷却室を使う解決策を取ります。",
              "explainMarks": [
                [
                  "leaves Bay Four's calibration untouched",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "調整は止めず、予備冷却室を使う",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Check the temperature inside the salmon crates",
              "explain": "Wrong: Neither speaker expresses concern about the salmon crates' temperature.",
              "jaExplain": "誤り: サーモン箱の温度確認については会話で一切触れられていません。",
              "explainMarks": [
                [
                  "Neither speaker expresses concern about the salmon crates' temperature",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "温度確認については会話で一切触れられていません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-03",
      "family": "f05-p3-03-commercial-laundry-banquet-rush",
      "part": 3,
      "range": [
        38,
        40
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-03.mp3",
      "leadIn": "Questions 38 through 40 refer to the following conversation.",
      "accents": [
        "UK",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Glad I caught you before you loaded the van. Mr. Craig Ellis from the Grand Marina Hotel just called with an urgent change for his linen order."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Isn't their usual drop-off Friday morning? Did they add more guest towels?"
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Actually, they moved up a diplomatic banquet, so they need two hundred pressed cotton tablecloths delivered by three o'clock this afternoon."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "That's tight, especially with Steam Press One down while we wait on a replacement gasket. Can the pressing floor handle it in time?"
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Yes, the floor supervisor already shifted the banquet linens ahead of standard restaurant napkins on the second rotary ironer. You'll just need to hit the hotel first on your afternoon run."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-paraphrase-traps",
      "questions": [
        {
          "id": "f05-q38",
          "family": "f05-q38-laundry-workplace",
          "number": 38,
          "evidenceTurn": 3,
          "prompt": "Where do the speakers most likely work?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Steam Press One down while we wait on a replacement gasket. Can the pressing floor handle it in time?",
          "skill": "p3.location",
          "skillTag": "Workplace Inference",
          "jaSkillTag": "勤務先の推測",
          "patternId": "p3.speaker-role-location",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "At a waterfront resort hotel",
              "explain": "Trap: Grand Marina Hotel is their client receiving the linen delivery, not their own workplace.",
              "jaExplain": "罠: グランド・マリーナ・ホテルは配送先の顧客であり、2人の勤務先ではありません。",
              "explainMarks": [
                [
                  "Grand Marina Hotel is their client",
                  "trap"
                ],
                [
                  "not their own workplace",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送先の顧客であり",
                  "trap"
                ],
                [
                  "2人の勤務先ではありません",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At an industrial appliance repair shop",
              "explain": "Trap: Plays on 'replacement gasket', which is a part they are waiting for on their own steam press.",
              "jaExplain": "罠: 交換用ガスケットの語に引っかけた誤答で、自社プレス機の部品待ちの話です。",
              "explainMarks": [
                [
                  "Plays on 'replacement gasket'",
                  "trap"
                ],
                [
                  "their own steam press",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換用ガスケットの語に引っかけた誤答",
                  "trap"
                ],
                [
                  "自社プレス機の部品待ちの話",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "At a commercial laundry service",
              "explain": "Correct: Loading delivery vans with pressed hotel tablecloths, napkins, steam presses, and a rotary ironer signals a commercial laundry service.",
              "jaExplain": "正解: ホテル向けテーブルクロスやナプキンのプレス・配送を行う業務用リネン洗濯業者が正解です。",
              "explainMarks": [
                [
                  "pressed hotel tablecloths, napkins, steam presses, and a rotary ironer",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホテル向けテーブルクロスやナプキンのプレス・配送を行う業務用リネン洗濯業者",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "At an upscale catering company",
              "explain": "Wrong: They supply pressed linens for a banquet rather than preparing food or managing catering.",
              "jaExplain": "誤り: 宴会用のリネン類を納品するだけで、料理提供を行うケータリング会社ではありません。",
              "explainMarks": [
                [
                  "supply pressed linens for a banquet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "リネン類を納品するだけ",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q39",
          "family": "f05-q39-laundry-schedule-change",
          "number": 39,
          "evidenceTurn": 2,
          "prompt": "What change did Mr. Ellis request?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "they need two hundred pressed cotton tablecloths delivered by three o'clock this afternoon.",
          "skill": "p3.revision",
          "skillTag": "Schedule Revision",
          "jaSkillTag": "予定の前倒し・変更",
          "patternId": "p3.midtalk-revision",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Adding extra bath towels to Friday's shipment",
              "explain": "Trap: The man guesses this ('Did they add more guest towels?'), and the woman corrects him ('Actually...').",
              "jaExplain": "罠: 男性の推測を女性が Actually で訂正しており、タオルの追加注文ではありません。",
              "explainMarks": [
                [
                  "The man guesses this",
                  "trap"
                ],
                [
                  "the woman corrects him",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "男性の推測を女性が Actually で訂正",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Receiving pressed tablecloths earlier than scheduled",
              "explain": "Correct: Instead of the usual Friday morning drop-off, the hotel now needs 200 pressed tablecloths by 3:00 PM today.",
              "jaExplain": "正解: 通常の金曜朝ではなく、本日午後3時までにテーブルクロス200枚を前倒し納品する要望です。",
              "explainMarks": [
                [
                  "Instead of the usual Friday morning drop-off",
                  "cue"
                ],
                [
                  "needs 200 pressed tablecloths by 3:00 PM today",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通常の金曜朝ではなく",
                  "cue"
                ],
                [
                  "本日午後3時までにテーブルクロス200枚を前倒し納品する要望",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Switching his hotel order to linen napkins",
              "explain": "Wrong: Restaurant napkins belong to other standard orders that were moved behind the banquet linens.",
              "jaExplain": "誤り: レストラン用ナプキンは後回しにされた通常注文であり、注文変更の内容ではありません。",
              "explainMarks": [
                [
                  "moved behind the banquet linens",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "後回しにされた通常注文",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Delivering linens to a different hotel entrance",
              "explain": "Wrong: The woman asks the driver to visit the hotel first on his route, not to use a new entrance.",
              "jaExplain": "誤り: 配送順を最初にする指示はありますが、ホテルの搬入口変更は出ていません。",
              "explainMarks": [
                [
                  "visit the hotel first on his route",
                  "cue"
                ],
                [
                  "not to use a new entrance",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ホテルの搬入口変更は出ていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q40",
          "family": "f05-q40-laundry-equipment-issue",
          "number": 40,
          "evidenceTurn": 3,
          "prompt": "Why is one of the pressing machines unavailable?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "with Steam Press One down while we wait on a replacement gasket.",
          "skill": "p3.detail.cause",
          "skillTag": "Specific Detail",
          "jaSkillTag": "詳細の聞き取り",
          "patternId": "p3.detail-cause-paraphrase",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "It is undergoing a monthly safety inspection",
              "explain": "Wrong: No safety inspection is mentioned; the press is awaiting a part.",
              "jaExplain": "誤り: 月例安全点検ではなく、交換部品の到着待ちで停止しています。",
              "explainMarks": [
                [
                  "No safety inspection is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月例安全点検ではなく",
                  "trap"
                ],
                [
                  "交換部品の到着待ちで停止しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It is being cleaned after an oil leak",
              "explain": "Wrong: Neither an oil leak nor cleaning is mentioned in the conversation.",
              "jaExplain": "誤り: オイル漏れや清掃については一切言及されていません。",
              "explainMarks": [
                [
                  "Neither an oil leak nor cleaning is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オイル漏れや清掃については一切言及されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It is reserved exclusively for restaurant napkins",
              "explain": "Trap: The second rotary ironer is handling both workloads, while Steam Press One is broken.",
              "jaExplain": "罠: 2台目のローラーアイロンで処理順を変えた話であり、1号機は故障停止中です。",
              "explainMarks": [
                [
                  "second rotary ironer is handling both workloads",
                  "trap"
                ],
                [
                  "Steam Press One is broken",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2台目のローラーアイロンで処理順を変えた話",
                  "trap"
                ],
                [
                  "1号機は故障停止中",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It is waiting for a replacement component",
              "explain": "Correct: 'wait on a replacement gasket' directly paraphrases waiting for a replacement component.",
              "jaExplain": "正解: 交換用ガスケット待ち(wait on a replacement gasket)を部品待ちと言い換えています。",
              "explainMarks": [
                [
                  "'wait on a replacement gasket' directly paraphrases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換用ガスケット待ち(wait on a replacement gasket)を部品待ちと言い換えています",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-04",
      "family": "f05-p3-04-lighting-retrofit-3spk",
      "part": 3,
      "range": [
        41,
        43
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock05/f05-p3-04.mp3",
      "leadIn": "Questions 41 through 43 refer to the following conversation with three speakers.",
      "accents": [
        "US",
        "CA",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Woman 1 (Valerie)",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Thanks for meeting, Callum and Mona. LumenCraft Lighting Co. needs to finalize the fixture plan for Mr. Victor Hoffman's historic courthouse atrium, and the ceiling beams cannot hold heavy transformer boxes."
        },
        {
          "speaker": "Man (Callum)",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "If overhead weight is an issue, Valerie, what about installing recessed floor uplights along the stone columns?"
        },
        {
          "speaker": "Woman 2 (Mona)",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "We checked the preservation board rules yesterday. Drilling into the original limestone tiles is strictly prohibited."
        },
        {
          "speaker": "Woman 1 (Valerie)",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Good thing you verified that, Mona. Any lightweight ceiling alternative?"
        },
        {
          "speaker": "Woman 2 (Mona)",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "Yes, slim magnetic rail lights can hang directly from the existing iron brackets with remote power packs hidden in the closet."
        },
        {
          "speaker": "Man (Callum)",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "Smart workaround. I'll send the revised wiring diagram to the electrical contractor this afternoon."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-lookahead-speakers",
      "questions": [
        {
          "id": "f05-q41",
          "family": "f05-q41-lighting-topic",
          "number": 41,
          "evidenceTurn": 0,
          "prompt": "What project are the speakers discussing?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "finalize the fixture plan for Mr. Victor Hoffman's historic courthouse atrium",
          "skill": "p3.topic",
          "skillTag": "Main Topic",
          "jaSkillTag": "会話の主題",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Updating lighting inside a historic building",
              "explain": "Correct: Valerie opens by stating they must finalize the lighting fixture plan for a historic courthouse atrium.",
              "jaExplain": "正解: 歴史的建造物である旧裁判所アトリウムの照明器具計画を確定する打ち合わせです。",
              "explainMarks": [
                [
                  "finalize the lighting fixture plan for a historic courthouse atrium",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "歴史的建造物である旧裁判所アトリウムの照明器具計画",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Restoring damaged limestone floors in a lobby",
              "explain": "Trap: Limestone tiles are mentioned only as an area where drilling is prohibited, not as a floor restoration job.",
              "jaExplain": "罠: 石灰岩タイルは穴あけ禁止の対象として出ただけで、床の修復工事ではありません。",
              "explainMarks": [
                [
                  "only as an area where drilling is prohibited",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "穴あけ禁止の対象として出ただけ",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Reinforcing wooden ceiling beams in a museum",
              "explain": "Wrong: They work around the beams' weight limit with lighter fixtures rather than reinforcing beams.",
              "jaExplain": "誤り: 梁を補強するのではなく、軽量照明器具で重量制限を回避する相談をしています。",
              "explainMarks": [
                [
                  "work around the beams' weight limit with lighter fixtures",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "梁を補強するのではなく",
                  "trap"
                ],
                [
                  "軽量照明器具で重量制限を回避",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Selecting iron display brackets for an exhibit",
              "explain": "Wrong: Existing iron brackets are already installed and will support the new rail lights.",
              "jaExplain": "誤り: 既存の鉄製金具を流用するだけで、展示用金具を新しく選定する話ではありません。",
              "explainMarks": [
                [
                  "Existing iron brackets are already installed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "既存の鉄製金具を流用するだけ",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q42",
          "family": "f05-q42-lighting-rejected-uplights",
          "number": 42,
          "evidenceTurn": 2,
          "prompt": "Why is the man's suggestion rejected?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Drilling into the original limestone tiles is strictly prohibited.",
          "skill": "p3.rejected-suggestion",
          "skillTag": "Rejected Suggestion",
          "jaSkillTag": "却下された提案の理由",
          "patternId": "p3.rejected-suggestion-resolution",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Floor fixtures would exceed the client's budget",
              "explain": "Wrong: Cost or budget is never raised as an objection to Callum's floor uplight idea.",
              "jaExplain": "誤り: 予算超過については誰も触れておらず、文化財保存規定が却下理由です。",
              "explainMarks": [
                [
                  "Cost or budget is never raised",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予算超過については誰も触れておらず",
                  "trap"
                ],
                [
                  "文化財保存規定が却下理由",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The stone columns block too much light",
              "explain": "Trap: Echoes 'stone columns', but the objection is drilling into the historic floor tiles.",
              "jaExplain": "罠: 石柱という語を使った誤答で、光量不足ではなく床への穴あけ禁止が理由です。",
              "explainMarks": [
                [
                  "Echoes 'stone columns'",
                  "trap"
                ],
                [
                  "drilling into the historic floor tiles",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "石柱という語を使った誤答",
                  "trap"
                ],
                [
                  "床への穴あけ禁止が理由",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Preservation rules forbid altering the original flooring",
              "explain": "Correct: Mona explains that preservation board rules strictly prohibit drilling into the original limestone tiles.",
              "jaExplain": "正解: 保存委員会の規則により、オリジナルの石灰岩タイルへの穴あけ加工が厳禁とされています。",
              "explainMarks": [
                [
                  "preservation board rules strictly prohibit drilling into the original limestone tiles",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保存委員会の規則により、オリジナルの石灰岩タイルへの穴あけ加工が厳禁",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The electrical closet lacks space for transformers",
              "explain": "Wrong: Mona actually plans to hide remote power packs in the closet for the approved rail system.",
              "jaExplain": "誤り: クローゼットはむしろ採用案の電源パック設置場所として活用されます。",
              "explainMarks": [
                [
                  "plans to hide remote power packs in the closet",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "採用案の電源パック設置場所として活用",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q43",
          "family": "f05-q43-lighting-3spk-next",
          "number": 43,
          "evidenceTurn": 5,
          "prompt": "What does Callum offer to do this afternoon?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I'll send the revised wiring diagram to the electrical contractor this afternoon.",
          "skill": "p3.three-speaker",
          "skillTag": "3-Speaker Tracking",
          "jaSkillTag": "3人会話の話者追跡",
          "patternId": "p3.three-speaker-tracking",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Review preservation guidelines with Mr. Hoffman",
              "explain": "Trap: Mona already checked the preservation board rules yesterday; Callum is not reviewing them.",
              "jaExplain": "罠: 保存規則を確認したのはモナで、昨日すでに済ませており、カラムの担当ではありません。",
              "explainMarks": [
                [
                  "Mona already checked the preservation board rules",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保存規則を確認したのはモナ",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Forward updated electrical plans to a contractor",
              "explain": "Correct: Callum says he will send the revised wiring diagram to the electrical contractor this afternoon.",
              "jaExplain": "正解: カラムが今日の午後に改訂版配線図を電気工事業者へ送ると申し出ています。",
              "explainMarks": [
                [
                  "send the revised wiring diagram to the electrical contractor",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "改訂版配線図を電気工事業者へ送ると申し出ています",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Inspect the iron brackets inside the atrium",
              "explain": "Wrong: Mona mentions using the existing iron brackets, and no site inspection is scheduled.",
              "jaExplain": "誤り: 既存の鉄製金具を活用する案はモナが出したもので、現場点検の予定は出ていません。",
              "explainMarks": [
                [
                  "no site inspection is scheduled",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現場点検の予定は出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Order magnetic rail fixtures from a supplier",
              "explain": "Wrong: Callum will email the wiring diagram to the contractor rather than placing a fixture order.",
              "jaExplain": "誤り: カラムが行うのは業者への配線図送付であり、器具の発注ではありません。",
              "explainMarks": [
                [
                  "email the wiring diagram to the contractor",
                  "cue"
                ],
                [
                  "rather than placing a fixture order",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "業者への配線図送付であり",
                  "cue"
                ],
                [
                  "器具の発注ではありません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-05",
      "family": "f05-p3-05-auditorium-standing-room-intent",
      "part": 3,
      "range": [
        44,
        46
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-05.mp3",
      "leadIn": "Questions 44 through 46 refer to the following conversation.",
      "accents": [
        "AU",
        "US"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Every seat at Riverton Civic Auditorium is already claimed for Prof. Tariq Ibrahim's evening lecture on urban bridges."
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "No surprise after that front-page newspaper interview yesterday. People are still calling the box office for passes."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Should we open the side aisles for about fifty standing-room guests?"
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "The fire marshal inspected our aisles just last week."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Right, better not take any chances with compliance. What if we stream the live video feed into the adjacent recital hall instead?"
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "That gives us eighty seated spots right away. I'll wheel over the spare projector and test the sound link."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f05-q44",
          "family": "f05-q44-auditorium-demand-cause",
          "number": 44,
          "evidenceTurn": 1,
          "prompt": "According to the woman, why is demand for the lecture so high?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "No surprise after that front-page newspaper interview yesterday.",
          "skill": "p3.detail.cause",
          "skillTag": "Cause Paraphrase",
          "jaSkillTag": "理由の言い換え",
          "patternId": "p3.detail-cause-paraphrase",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Admission tickets are being offered free of charge",
              "explain": "Wrong: Ticket pricing is never mentioned; she attributes the surge to media coverage.",
              "jaExplain": "誤り: チケット料金については触れられておらず、新聞記事の反響が理由です。",
              "explainMarks": [
                [
                  "Ticket pricing is never mentioned",
                  "trap"
                ],
                [
                  "surge to media coverage",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "チケット料金については触れられておらず",
                  "trap"
                ],
                [
                  "新聞記事の反響が理由",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A city engineering conference is meeting nearby",
              "explain": "Wrong: Although the talk covers urban bridges, no nearby engineering conference is mentioned.",
              "jaExplain": "誤り: 講演テーマは都市の橋梁ですが、近隣での学会開催は話に出ていません。",
              "explainMarks": [
                [
                  "no nearby engineering conference is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "近隣での学会開催は話に出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The auditorium recently renovated its balcony seating",
              "explain": "Wrong: No renovation or balcony change is mentioned in the conversation.",
              "jaExplain": "誤り: 客席の改装については会話の中で一切触れられていません。",
              "explainMarks": [
                [
                  "No renovation or balcony change is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "客席の改装については会話の中で一切触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The speaker was recently featured in a newspaper",
              "explain": "Correct: 'front-page newspaper interview yesterday' directly matches the speaker being recently featured in a newspaper.",
              "jaExplain": "正解: 昨日の新聞1面にインタビュー記事が掲載されたこと(front-page newspaper interview)と一致します。",
              "explainMarks": [
                [
                  "'front-page newspaper interview yesterday' directly matches",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昨日の新聞1面にインタビュー記事が掲載されたこと",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q45",
          "family": "f05-q45-auditorium-marshal-intent",
          "number": 45,
          "evidenceTurn": 3,
          "prompt": "What does the woman mean when she says, \"The fire marshal inspected our aisles just last week\"?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "The fire marshal inspected our aisles just last week.",
          "skill": "p3.intention",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p3.implied-intention-quote",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Allowing standing guests in the aisles is unsafe",
              "explain": "Correct: She reminds him of last week's fire inspection to warn that blocking side aisles with standing guests would breach safety compliance.",
              "jaExplain": "正解: 先週消防検査があったばかりなので、通路に立ち見客を入れるのは安全規則違反になると暗に却下しています。",
              "explainMarks": [
                [
                  "blocking side aisles with standing guests would breach safety compliance",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通路に立ち見客を入れるのは安全規則違反になる",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The hall passed inspection and can hold extra crowds",
              "explain": "Trap: Reverses her warning; the man immediately replies 'better not take any chances with compliance.'",
              "jaExplain": "罠: 警告の意図を逆に捉えた誤答で、直後に男性も規則順守を優先すると応じています。",
              "explainMarks": [
                [
                  "Reverses her warning",
                  "trap"
                ],
                [
                  "'better not take any chances with compliance.'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "警告の意図を逆に捉えた誤答",
                  "trap"
                ],
                [
                  "規則順守を優先すると応じています",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Another safety check is scheduled before tonight's talk",
              "explain": "Wrong: The inspection happened last week, and no second visit is scheduled tonight.",
              "jaExplain": "誤り: 検査は先週行われたものであり、今夜さらに検査があるわけではありません。",
              "explainMarks": [
                [
                  "inspection happened last week",
                  "cue"
                ],
                [
                  "no second visit is scheduled",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今夜さらに検査があるわけではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Aisle lighting still needs repairs before doors open",
              "explain": "Wrong: Neither speaker mentions any problem with aisle lighting.",
              "jaExplain": "誤り: 通路照明の故障や修理については全く言及されていません。",
              "explainMarks": [
                [
                  "Neither speaker mentions any problem with aisle lighting",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通路照明の故障や修理については全く言及されていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q46",
          "family": "f05-q46-auditorium-overflow-resolution",
          "number": 46,
          "evidenceTurn": 4,
          "prompt": "How do the speakers decide to accommodate additional attendees?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "What if we stream the live video feed into the adjacent recital hall instead?",
          "skill": "p3.resolution",
          "skillTag": "Problem Resolution",
          "jaSkillTag": "解決策の特定",
          "patternId": "p3.rejected-suggestion-resolution",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "By booking Prof. Ibrahim for a second evening",
              "explain": "Wrong: No second lecture date is proposed; they solve overflow for tonight's talk.",
              "jaExplain": "誤り: 別日の追加公演ではなく、今夜の講演の同時中継で対応します。",
              "explainMarks": [
                [
                  "No second lecture date is proposed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "別日の追加公演ではなく",
                  "trap"
                ],
                [
                  "今夜の講演の同時中継で対応",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By placing folding chairs along the side walls",
              "explain": "Wrong: Adding seating inside the full hall is not proposed; they open an adjacent room.",
              "jaExplain": "誤り: ホール内に折り畳み椅子を並べるのではなく、隣のリサイタルホールを使います。",
              "explainMarks": [
                [
                  "not proposed",
                  "trap"
                ],
                [
                  "open an adjacent room",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "折り畳み椅子を並べるのではなく",
                  "trap"
                ],
                [
                  "隣のリサイタルホールを使います",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By broadcasting the lecture in a neighboring room",
              "explain": "Correct: Streaming the live video feed into the adjacent recital hall with a projector provides 80 seated spots.",
              "jaExplain": "正解: 隣接するリサイタルホールへ映像をライブ配信して80席を確保する案で合意しています。",
              "explainMarks": [
                [
                  "Streaming the live video feed into the adjacent recital hall",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "隣接するリサイタルホールへ映像をライブ配信して80席を確保",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By posting a recorded video on the website",
              "explain": "Wrong: They stream a live feed inside the adjacent recital hall rather than posting an online recording later.",
              "jaExplain": "誤り: 録画の後日公開ではなく、隣室へのライブ映像投影で今夜の来場者を受け入れます。",
              "explainMarks": [
                [
                  "rather than posting an online recording later",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "録画の後日公開ではなく",
                  "trap"
                ],
                [
                  "隣室へのライブ映像投影",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-06",
      "family": "f05-p3-06-bakery-catering-allergen-update",
      "part": 3,
      "range": [
        47,
        49
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-06.mp3",
      "leadIn": "Questions 47 through 49 refer to the following conversation.",
      "accents": [
        "CA",
        "US"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Hold off on glazing the almond croissants for Bramble Hearth Bakery's corporate breakfast order. Ms. Laura Jarvis sent an updated guest list an hour ago."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "She booked one hundred twenty almond croissants for tomorrow's board meeting, right? Did the total headcount drop?"
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "No, the headcount is still one hundred twenty, but thirty attendees requested nut-free pastries, so we need to replace thirty croissants with another item."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Good thing I hadn't topped the second batch yet. I can bake thirty spiced pear danishes in our separate allergen-free prep room, where we keep zero tree nuts."
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "That works wonderfully. I'll print individual ingredient cards for every serving tray before the morning courier arrives."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-paraphrase-traps",
      "questions": [
        {
          "id": "f05-q47",
          "family": "f05-q47-bakery-order-change",
          "number": 47,
          "evidenceTurn": 2,
          "prompt": "How did Ms. Jarvis revise her catering order?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "thirty attendees requested nut-free pastries, so we need to replace thirty croissants with another item.",
          "skill": "p3.revision",
          "skillTag": "Order Revision",
          "jaSkillTag": "注文内容の変更",
          "patternId": "p3.midtalk-revision",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "She reduced the total number of pastries ordered",
              "explain": "Trap: The man asks if the headcount dropped, and the woman explicitly replies 'No, the headcount is still one hundred twenty.'",
              "jaExplain": "罠: 人数が減ったのかという男性の問いに、女性は120人のままだと否定しています。",
              "explainMarks": [
                [
                  "the woman explicitly replies 'No, the headcount is still one hundred twenty.'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "女性は120人のままだと否定しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She asked to substitute part of the order",
              "explain": "Correct: Thirty of the 120 almond croissants must be replaced with nut-free pastries for guests with dietary requests.",
              "jaExplain": "正解: 120個のうち30個をナッツ不使用のペストリーに差し替えるよう変更依頼がありました。",
              "explainMarks": [
                [
                  "Thirty of the 120 almond croissants must be replaced with nut-free pastries",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "30個をナッツ不使用のペストリーに差し替えるよう変更依頼",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "She moved the courier pickup to later tomorrow",
              "explain": "Wrong: No delivery time change is mentioned; the courier is still coming in the morning.",
              "jaExplain": "誤り: 配送時刻の変更は出ておらず、朝の配送便に合わせて準備します。",
              "explainMarks": [
                [
                  "No delivery time change is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送時刻の変更は出ておらず",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She added spiced pear danishes for every guest",
              "explain": "Trap: Only 30 guests receive pear danishes, and the chef suggests them rather than Ms. Jarvis ordering them for all 120 guests.",
              "jaExplain": "罠: 洋梨デニッシュは30人分の代替案であり、全員分に追加されたわけではありません。",
              "explainMarks": [
                [
                  "Only 30 guests receive pear danishes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "30人分の代替案であり",
                  "trap"
                ],
                [
                  "全員分に追加されたわけではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q48",
          "family": "f05-q48-bakery-prep-room-attribute",
          "number": 48,
          "evidenceTurn": 3,
          "prompt": "What does the man say about the bakery's separate prep room?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "in our separate allergen-free prep room, where we keep zero tree nuts.",
          "skill": "p3.attribute",
          "skillTag": "Stated Feature",
          "jaSkillTag": "述べられた特徴",
          "patternId": "p3.attribute-what-is-said",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "No tree nuts are stored inside it",
              "explain": "Correct: He describes it as their allergen-free prep room 'where we keep zero tree nuts.'",
              "jaExplain": "正解: 木の実類を一切置かないアレルゲン対応調理室(where we keep zero tree nuts)だと述べています。",
              "explainMarks": [
                [
                  "'where we keep zero tree nuts.'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木の実類を一切置かないアレルゲン対応調理室",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It uses a smaller commercial deck oven",
              "explain": "Wrong: Oven size is never discussed in the conversation.",
              "jaExplain": "誤り: オーブンの大きさについては会話で触れられていません。",
              "explainMarks": [
                [
                  "Oven size is never discussed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オーブンの大きさについては会話で触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It requires extra cleaning before tomorrow morning",
              "explain": "Wrong: Because it is already maintained as allergen-free, he can bake the danishes there right away.",
              "jaExplain": "誤り: すでに専用室として管理されており、追加清掃の必要は述べられていません。",
              "explainMarks": [
                [
                  "already maintained as allergen-free",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "追加清掃の必要は述べられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It is normally reserved for wedding cakes",
              "explain": "Wrong: Wedding cakes are not mentioned anywhere in the dialogue.",
              "jaExplain": "誤り: ウェディングケーキについては一切言及されていません。",
              "explainMarks": [
                [
                  "Wedding cakes are not mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ウェディングケーキについては一切言及されていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q49",
          "family": "f05-q49-bakery-woman-next",
          "number": 49,
          "evidenceTurn": 4,
          "prompt": "What does the woman offer to do before the delivery leaves?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I'll print individual ingredient cards for every serving tray before the morning courier arrives.",
          "skill": "p3.next-action",
          "skillTag": "Speaker Next Step",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "E-mail Ms. Jarvis to confirm pastry pricing",
              "explain": "Wrong: Pricing is never discussed; she focuses on labeling the serving trays.",
              "jaExplain": "誤り: 料金確認メールではなく、各トレイ用の原材料カード印刷を申し出ています。",
              "explainMarks": [
                [
                  "Pricing is never discussed",
                  "trap"
                ],
                [
                  "labeling the serving trays",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "料金確認メールではなく",
                  "trap"
                ],
                [
                  "各トレイ用の原材料カード印刷",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Glaze the remaining batch of almond croissants",
              "explain": "Trap: Baking and glazing the croissants is the man's job, not what the woman offers to do.",
              "jaExplain": "罠: クロワッサンの仕上げは男性シェフの担当で、女性の申し出ではありません。",
              "explainMarks": [
                [
                  "glazing the croissants is the man's job",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "男性シェフの担当で",
                  "trap"
                ],
                [
                  "女性の申し出ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Arrange a second courier van for tomorrow",
              "explain": "Wrong: She refers to 'the morning courier' already scheduled, not booking an extra van.",
              "jaExplain": "誤り: 既存の朝の配送便に間に合わせる話であり、2台目の手配はしていません。",
              "explainMarks": [
                [
                  "not booking an extra van",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2台目の手配はしていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Prepare printed ingredient labels for the trays",
              "explain": "Correct: 'print individual ingredient cards for every serving tray' directly paraphrases preparing printed ingredient labels.",
              "jaExplain": "正解: 各トレイに添える原材料カードを印刷する(print individual ingredient cards)と一致します。",
              "explainMarks": [
                [
                  "'print individual ingredient cards for every serving tray' directly paraphrases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "各トレイに添える原材料カードを印刷する",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-07",
      "family": "f05-p3-07-textile-mill-flax-yarn-3spk",
      "part": 3,
      "range": [
        50,
        52
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock05/f05-p3-07.mp3",
      "leadIn": "Questions 50 through 52 refer to the following conversation with three speakers.",
      "accents": [
        "UK",
        "AU",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Man 1 (Gareth)",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Priya and Kenji, I just tested the undyed flax yarn shipment at Millbrook Loom Works before setting up the sample bolts for Ms. Marta Kowalski's autumn line."
        },
        {
          "speaker": "Woman (Priya)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "How did the batch look, Gareth? Are we ready to start warping Loom Three?"
        },
        {
          "speaker": "Man 1 (Gareth)",
          "accent": "UK",
          "voiceKey": "UK-M2",
          "text": "Not yet. The fiber moisture reading came back three percent above spec, and running damp yarn through high-speed shuttles risks snapping the warp threads."
        },
        {
          "speaker": "Woman (Priya)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Then let's rest the spools in our climate-controlled drying room for twelve hours so the tension stabilizes cleanly."
        },
        {
          "speaker": "Man 2 (Kenji)",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "That pushes weaving into tomorrow morning. I'll run the dye-absorption strip test right after the spools dry and email Ms. Kowalski a revised sample dispatch date."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-lookahead-speakers",
      "questions": [
        {
          "id": "f05-q50",
          "family": "f05-q50-textile-moisture-problem",
          "number": 50,
          "evidenceTurn": 2,
          "prompt": "What problem did Gareth find with the flax yarn shipment?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "The fiber moisture reading came back three percent above spec, and running damp yarn through high-speed shuttles risks snapping the warp threads.",
          "skill": "p3.problem",
          "skillTag": "Quality Constraint",
          "jaSkillTag": "品質・作業上の問題",
          "patternId": "p3.problem-constraint",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Several spools arrived dyed the wrong shade",
              "explain": "Trap: Gareth explicitly calls it 'undyed flax yarn'; the dye test happens only after the spools dry.",
              "jaExplain": "罠: 届いたのは未染色の亜麻糸(undyed flax yarn)であり、色違いではありません。",
              "explainMarks": [
                [
                  "calls it 'undyed flax yarn'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未染色の亜麻糸(undyed flax yarn)",
                  "trap"
                ],
                [
                  "色違いではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The supplier delivered fewer spools than ordered",
              "explain": "Wrong: Quantity shortage is never mentioned; the concern is excess moisture in the fibers.",
              "jaExplain": "誤り: 数量不足ではなく、繊維の水分量が高すぎる点が問題です。",
              "explainMarks": [
                [
                  "Quantity shortage is never mentioned",
                  "trap"
                ],
                [
                  "excess moisture in the fibers",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "数量不足ではなく",
                  "trap"
                ],
                [
                  "繊維の水分量が高すぎる点が問題",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Its moisture level is too high for weaving",
              "explain": "Correct: Moisture tested 3% above spec, and running damp yarn through the shuttles risks snapping the warp threads.",
              "jaExplain": "正解: 水分値が基準を3%上回っており、湿ったまま織ると経糸が切れる恐れがあります。",
              "explainMarks": [
                [
                  "Moisture tested 3% above spec",
                  "answer"
                ],
                [
                  "risks snapping the warp threads",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水分値が基準を3%上回っており",
                  "answer"
                ],
                [
                  "湿ったまま織ると経糸が切れる恐れ",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Its packaging labels did not match the invoice",
              "explain": "Wrong: No shipping labels or invoices are mentioned in the discussion.",
              "jaExplain": "誤り: 梱包ラベルや請求書の不一致については一切触れられていません。",
              "explainMarks": [
                [
                  "No shipping labels or invoices are mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "梱包ラベルや請求書の不一致については一切触れられていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q51",
          "family": "f05-q51-textile-priya-recommendation",
          "number": 51,
          "evidenceTurn": 3,
          "prompt": "What does Priya recommend doing?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "let's rest the spools in our climate-controlled drying room for twelve hours so the tension stabilizes cleanly.",
          "skill": "p3.three-speaker",
          "skillTag": "3-Speaker Tracking",
          "jaSkillTag": "3人会話の話者追跡",
          "patternId": "p3.three-speaker-tracking",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Lowering the operating speed on Loom Three",
              "explain": "Trap: Plays on 'high-speed shuttles' and 'Loom Three', but Priya recommends drying the spools rather than slowing the loom.",
              "jaExplain": "罠: 高速シャトルや3号織機の語に引っかけた誤答で、減速ではなく乾燥室で休ませる提案です。",
              "explainMarks": [
                [
                  "Plays on 'high-speed shuttles' and 'Loom Three'",
                  "trap"
                ],
                [
                  "recommends drying the spools",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "減速ではなく",
                  "trap"
                ],
                [
                  "乾燥室で休ませる提案",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Conditioning the yarn in a drying room",
              "explain": "Correct: Priya suggests resting the spools in the climate-controlled drying room for 12 hours to stabilize tension.",
              "jaExplain": "正解: プリヤは糸巻きを空調管理された乾燥室に12時間置いて張力を安定させることを勧めています。",
              "explainMarks": [
                [
                  "resting the spools in the climate-controlled drying room for 12 hours",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "空調管理された乾燥室に12時間置いて張力を安定させる",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Requesting a replacement batch from the vendor",
              "explain": "Wrong: They do not reject or return the yarn; they simply dry it in-house overnight.",
              "jaExplain": "誤り: 仕入先へ交換を求めるのではなく、自社乾燥室で一晩調整します。",
              "explainMarks": [
                [
                  "do not reject or return the yarn",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "仕入先へ交換を求めるのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Running a dye test before drying starts",
              "explain": "Trap: Kenji plans to run the dye-absorption strip test AFTER the spools dry, not before.",
              "jaExplain": "罠: 染色テストを行うのはケンジで、しかも乾燥の「後」に実施します。",
              "explainMarks": [
                [
                  "Kenji plans to run the dye-absorption strip test AFTER the spools dry",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "乾燥の「後」に実施します",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q52",
          "family": "f05-q52-textile-kenji-next",
          "number": 52,
          "evidenceTurn": 4,
          "prompt": "What will Kenji send to Ms. Kowalski?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "email Ms. Kowalski a revised sample dispatch date.",
          "skill": "p3.next-action",
          "skillTag": "Speaker Next Step",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A moisture inspection report for the yarn",
              "explain": "Wrong: Gareth measured the moisture, and Kenji is not sending the moisture test log.",
              "jaExplain": "誤り: 水分検査を行ったのはガレスで、検査報告書の送付ではありません。",
              "explainMarks": [
                [
                  "Gareth measured the moisture",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "検査報告書の送付ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "An invoice covering the autumn fabric line",
              "explain": "Wrong: No billing or invoice is mentioned anywhere in the conversation.",
              "jaExplain": "誤り: 請求書の発行については会話の中で触れられていません。",
              "explainMarks": [
                [
                  "No billing or invoice is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求書の発行については会話の中で触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A photo of the completed sample bolts",
              "explain": "Wrong: Weaving cannot even begin until tomorrow morning, so no completed sample bolts exist yet.",
              "jaExplain": "誤り: 製織自体が明朝にずれ込むため、完成サンプルの写真はまだ撮れません。",
              "explainMarks": [
                [
                  "Weaving cannot even begin until tomorrow morning",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "製織自体が明朝にずれ込むため",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "An updated shipping date for fabric samples",
              "explain": "Correct: 'revised sample dispatch date' directly paraphrases an updated shipping date for the fabric samples.",
              "jaExplain": "正解: 改訂後のサンプル発送日(revised sample dispatch date)をメール連絡すると述べています。",
              "explainMarks": [
                [
                  "'revised sample dispatch date' directly paraphrases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "改訂後のサンプル発送日(revised sample dispatch date)をメール連絡",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-08",
      "family": "f05-p3-08-college-workshop-fellowship-intent",
      "part": 3,
      "range": [
        53,
        55
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-08.mp3",
      "leadIn": "Questions 53 through 55 refer to the following conversation.",
      "accents": [
        "US",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Registration just closed at Oakridge Community College for Dr. Simon Drummond's Saturday spreadsheet automation workshop, and twenty-eight residents signed up."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Wait, Computer Lab B only has twenty-two desktop stations. Could we split the class across two consecutive Saturdays?"
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Dr. Drummond flies out for a month-long fellowship on Monday."
        },
        {
          "speaker": "Man",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Ah, so this weekend is our only window. Let's move the workshop to Lecture Room 104, which seats forty, and ask participants to bring personal laptops."
        },
        {
          "speaker": "Woman",
          "accent": "US",
          "voiceKey": "US-F2",
          "text": "Good call. We also have six loaner laptops at the library desk in case anyone doesn't own one. I'll send the room update email before noon."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f05-q53",
          "family": "f05-q53-college-capacity-problem",
          "number": 53,
          "evidenceTurn": 1,
          "prompt": "What problem do the speakers identify with Saturday's workshop?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "twenty-eight residents signed up... Computer Lab B only has twenty-two desktop stations.",
          "skill": "p3.problem",
          "skillTag": "Resource Constraint",
          "jaSkillTag": "収容人数・設備の制約",
          "patternId": "p3.problem-constraint",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Too few residents enrolled before registration closed",
              "explain": "Trap: Reverses the enrollment issue; 28 people signed up, exceeding the 22 computers in Lab B.",
              "jaExplain": "罠: 申込不足ではなく、22台しかない実習室に対して28人が申し込んだ定員超過が問題です。",
              "explainMarks": [
                [
                  "Reverses the enrollment issue",
                  "trap"
                ],
                [
                  "exceeding the 22 computers in Lab B",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "申込不足ではなく",
                  "trap"
                ],
                [
                  "定員超過が問題",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Spreadsheet software failed to install in Lab B",
              "explain": "Wrong: No software installation failure is mentioned; the lab simply lacks enough stations.",
              "jaExplain": "誤り: ソフトの不具合ではなく、パソコン台数の不足が課題です。",
              "explainMarks": [
                [
                  "No software installation failure is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ソフトの不具合ではなく",
                  "trap"
                ],
                [
                  "パソコン台数の不足が課題",
                  "cue"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The library has run out of loaner laptops",
              "explain": "Wrong: The woman notes the library still has six loaner laptops available.",
              "jaExplain": "誤り: 図書館には貸出用ノートPCが6台残っていると女性が述べています。",
              "explainMarks": [
                [
                  "library still has six loaner laptops available",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貸出用ノートPCが6台残っている",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The scheduled computer lab lacks enough workstations",
              "explain": "Correct: Twenty-eight people registered for a workshop assigned to Computer Lab B, which holds only 22 desktop stations.",
              "jaExplain": "正解: 受講者28人に対して予定していたB実習室の端末が22台しかなく不足しています。",
              "explainMarks": [
                [
                  "Twenty-eight people registered",
                  "cue"
                ],
                [
                  "holds only 22 desktop stations",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受講者28人に対して",
                  "cue"
                ],
                [
                  "端末が22台しかなく不足しています",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q54",
          "family": "f05-q54-college-fellowship-intent",
          "number": 54,
          "evidenceTurn": 2,
          "prompt": "What does the woman imply when she says, \"Dr. Drummond flies out for a month-long fellowship on Monday\"?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "Dr. Drummond flies out for a month-long fellowship on Monday.",
          "skill": "p3.intention",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p3.implied-intention-quote",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Saturday's class must end earlier than planned",
              "explain": "Wrong: He leaves on Monday, not Saturday afternoon, so Saturday's schedule stays intact.",
              "jaExplain": "誤り: 出発は月曜であり、土曜日の講座時間を短縮する話ではありません。",
              "explainMarks": [
                [
                  "He leaves on Monday, not Saturday afternoon",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "出発は月曜であり",
                  "trap"
                ],
                [
                  "講座時間を短縮する話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Another instructor should teach this Saturday's session",
              "explain": "Wrong: Dr. Drummond is still teaching this Saturday; he only cannot teach the following Saturday.",
              "jaExplain": "誤り: 今週土曜はドラモンド博士が担当可能で、代講を探す話ではありません。",
              "explainMarks": [
                [
                  "Dr. Drummond is still teaching this Saturday",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代講を探す話ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Adding a second Saturday session is not possible",
              "explain": "Correct: Because he departs Monday for a month, splitting the class across two consecutive Saturdays is ruled out, as the man confirms ('so this weekend is our only window').",
              "jaExplain": "正解: 月曜から1か月不在になるため2週連続の分割開催は不可能だと伝えており、男性も今週末しか機会がないと納得しています。",
              "explainMarks": [
                [
                  "splitting the class across two consecutive Saturdays is ruled out",
                  "answer"
                ],
                [
                  "'so this weekend is our only window'",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "2週連続の分割開催は不可能だと伝えており",
                  "answer"
                ],
                [
                  "今週末しか機会がないと納得しています",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The college should cancel next month's computer courses",
              "explain": "Wrong: She mentions his month-long fellowship only to explain why next Saturday is unavailable for this workshop.",
              "jaExplain": "誤り: 来月の他講座を中止する提案ではなく、次週土曜に分割できない理由を述べています。",
              "explainMarks": [
                [
                  "only to explain why next Saturday is unavailable",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来月の他講座を中止する提案ではなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q55",
          "family": "f05-q55-college-relocation-synthesis",
          "number": 55,
          "evidenceTurn": 4,
          "prompt": "How will attendees without personal laptops participate in Lecture Room 104?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "We also have six loaner laptops at the library desk in case anyone doesn't own one.",
          "skill": "p3.synthesis",
          "skillTag": "Cross-Turn Synthesis",
          "jaSkillTag": "複数発話の統合",
          "patternId": "p3.cross-turn-synthesis",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "By borrowing computers from the campus library",
              "explain": "Correct: The woman points out that six loaner laptops are available at the library desk for attendees who do not own one.",
              "jaExplain": "正解: ノートPCを持っていない受講者向けに図書館カウンターに貸出機が6台あると説明しています。",
              "explainMarks": [
                [
                  "six loaner laptops are available at the library desk",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "図書館カウンターに貸出機が6台ある",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "By sharing desktop stations in Computer Lab B",
              "explain": "Trap: They are moving the entire workshop out of Lab B into Lecture Room 104.",
              "jaExplain": "罠: 講座全体がB実習室から104講義室へ移動するため、実習室の端末は使いません。",
              "explainMarks": [
                [
                  "moving the entire workshop out of Lab B",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "104講義室へ移動するため",
                  "trap"
                ],
                [
                  "実習室の端末は使いません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "By following printed handouts from Dr. Drummond",
              "explain": "Wrong: Printed handouts are never mentioned in the conversation.",
              "jaExplain": "誤り: 配布資料を使って受講するという話は出ていません。",
              "explainMarks": [
                [
                  "Printed handouts are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配布資料を使って受講するという話は出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "By watching a live demonstration with another student",
              "explain": "Wrong: Pairing students to watch a demo is never proposed; individual loaner laptops are available.",
              "jaExplain": "誤り: 他の受講者と画面を共有するのではなく、図書館の貸出PCを利用できます。",
              "explainMarks": [
                [
                  "individual loaner laptops are available",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "他の受講者と画面を共有するのではなく",
                  "trap"
                ],
                [
                  "図書館の貸出PCを利用できます",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-09",
      "family": "f05-p3-09-bikeshare-brake-pad-swap",
      "part": 3,
      "range": [
        56,
        58
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-09.mp3",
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
          "text": "We have a headache ahead of Tuesday's station inspection for Mr. Neil Evans. Fifteen electric bikes came back from the riverside dock with worn brake calipers after all that heavy rain."
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Can MetroCycle Operations repair them over the weekend? Riverside is our busiest commuter hub."
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Not all fifteen. Replacement calipers are backordered from the distributor until Wednesday morning."
        },
        {
          "speaker": "Woman",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Then let's pull fifteen freshly serviced electric bikes from the university campus rack. Ridership there always dips by half during midterm exam week."
        },
        {
          "speaker": "Man",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Good idea. I'll load the transfer trailer after lunch and log every swapped serial number in the fleet tracker before Tuesday."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l3-paraphrase-traps",
      "questions": [
        {
          "id": "f05-q56",
          "family": "f05-q56-bikeshare-industry",
          "number": 56,
          "evidenceTurn": 1,
          "prompt": "What kind of organization do the speakers work for?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Fifteen electric bikes came back from the riverside dock... MetroCycle Operations... commuter hub.",
          "skill": "p3.role-location",
          "skillTag": "Organization Inference",
          "jaSkillTag": "組織・業種の推測",
          "patternId": "p3.speaker-role-location",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A university campus security office",
              "explain": "Trap: The university campus rack is just one docking station in their network, not their employer.",
              "jaExplain": "罠: 大学キャンパスの駐輪ラックは拠点の一つであり、大学の警備部署ではありません。",
              "explainMarks": [
                [
                  "just one docking station in their network",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "拠点の一つであり",
                  "trap"
                ],
                [
                  "大学の警備部署ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A municipal bicycle-sharing service",
              "explain": "Correct: Managing docked electric bikes across commuter hubs, station inspections, and a fleet tracker indicates a bicycle-sharing service.",
              "jaExplain": "正解: 川沿いドックや大学ラックで電動自転車を運用・整備するシェアサイクル事業者です。",
              "explainMarks": [
                [
                  "Managing docked electric bikes across commuter hubs",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電動自転車を運用・整備するシェアサイクル事業者",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A bicycle parts wholesale distributor",
              "explain": "Trap: They are waiting on parts from a distributor rather than operating as the distributor.",
              "jaExplain": "罠: 部品卸売業者からの入荷待ちをしている側であり、卸売業者自身ではありません。",
              "explainMarks": [
                [
                  "waiting on parts from a distributor",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部品卸売業者からの入荷待ちをしている側",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A commuter ferry terminal operator",
              "explain": "Trap: Plays on 'riverside dock' and 'commuter hub', which refer to a bicycle docking station beside the river.",
              "jaExplain": "罠: 川沿いドックや通勤拠点の語からフェリーを連想させますが、自転車ドックの話です。",
              "explainMarks": [
                [
                  "Plays on 'riverside dock' and 'commuter hub'",
                  "trap"
                ],
                [
                  "bicycle docking station",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フェリーを連想させますが",
                  "trap"
                ],
                [
                  "自転車ドックの話",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q57",
          "family": "f05-q57-bikeshare-repair-delay",
          "number": 57,
          "evidenceTurn": 2,
          "prompt": "Why can the riverside bikes not be repaired before Tuesday's inspection?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Replacement calipers are backordered from the distributor until Wednesday morning.",
          "skill": "p3.detail.cause",
          "skillTag": "Cause Paraphrase",
          "jaSkillTag": "原因の言い換え",
          "patternId": "p3.detail-cause-paraphrase",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Needed brake parts will arrive too late",
              "explain": "Correct: Replacement brake calipers are backordered until Wednesday morning, one day after Tuesday's inspection.",
              "jaExplain": "正解: 交換用ブレーキキャリパーの入荷が水曜朝まで遅れており、火曜の点検に間に合いません。",
              "explainMarks": [
                [
                  "Replacement brake calipers are backordered until Wednesday morning",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "交換用ブレーキキャリパーの入荷が水曜朝まで遅れており",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Heavy rain flooded the repair workshop",
              "explain": "Trap: Heavy rain wore down the brakes on the bikes, rather than flooding the workshop.",
              "jaExplain": "罠: 大雨はブレーキ摩耗の原因であり、整備工場の浸水ではありません。",
              "explainMarks": [
                [
                  "Heavy rain wore down the brakes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大雨はブレーキ摩耗の原因であり",
                  "trap"
                ],
                [
                  "整備工場の浸水ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Mechanics are off duty over the weekend",
              "explain": "Wrong: Weekend staffing is not the barrier; the missing backordered parts are.",
              "jaExplain": "誤り: 週末の整備士不在ではなく、交換部品の欠品が理由です。",
              "explainMarks": [
                [
                  "Weekend staffing is not the barrier",
                  "trap"
                ],
                [
                  "missing backordered parts",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "週末の整備士不在ではなく",
                  "trap"
                ],
                [
                  "交換部品の欠品が理由",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "The transfer trailer is scheduled for maintenance",
              "explain": "Wrong: The man plans to load the transfer trailer right after lunch today.",
              "jaExplain": "誤り: 搬送トレーラーは昼食後にすぐ使う予定で、整備中ではありません。",
              "explainMarks": [
                [
                  "plans to load the transfer trailer right after lunch",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "昼食後にすぐ使う予定",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q58",
          "family": "f05-q58-bikeshare-campus-swap",
          "number": 58,
          "evidenceTurn": 3,
          "prompt": "Why does the woman suggest taking bikes from the university station?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Ridership there always dips by half during midterm exam week.",
          "skill": "p3.synthesis",
          "skillTag": "Detail Synthesis",
          "jaSkillTag": "理由の統合把握",
          "patternId": "p3.cross-turn-synthesis",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "It sits closest to the riverside dock",
              "explain": "Wrong: Distance between stations is never mentioned; she cites lower student ridership.",
              "jaExplain": "誤り: 距離の近さではなく、中間試験週間で利用率が半減する点が理由です。",
              "explainMarks": [
                [
                  "Distance between stations is never mentioned",
                  "trap"
                ],
                [
                  "lower student ridership",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "距離の近さではなく",
                  "trap"
                ],
                [
                  "中間試験週間で利用率が半減する点",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Its docking bays are closed for paving",
              "explain": "Wrong: The campus station remains open; it simply has lower demand during exams.",
              "jaExplain": "誤り: 大学ステーションの閉鎖や舗装工事は一切言及されていません。",
              "explainMarks": [
                [
                  "remains open",
                  "trap"
                ],
                [
                  "lower demand during exams",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "閉鎖や舗装工事は一切言及されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Demand there drops significantly during exam week",
              "explain": "Correct: 'Ridership there always dips by half during midterm exam week' directly paraphrases a sharp drop in demand.",
              "jaExplain": "正解: 中間試験週間は利用数がいつもの半分に落ち込む(dips by half)ため、車両を融通できます。",
              "explainMarks": [
                [
                  "'Ridership there always dips by half during midterm exam week'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "利用数がいつもの半分に落ち込む(dips by half)",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Mr. Evans will not inspect campus stations",
              "explain": "Wrong: Which stations Mr. Evans will inspect is not what makes the university rack a good source of spare bikes.",
              "jaExplain": "誤り: エヴァンス氏の点検対象外だからではなく、試験期間中で需要が減るためです。",
              "explainMarks": [
                [
                  "not what makes the university rack a good source",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "点検対象外だからではなく",
                  "trap"
                ],
                [
                  "需要が減るため",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-10",
      "family": "f05-p3-10-courier-sample-rate-table",
      "part": 3,
      "range": [
        59,
        61
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-10.mp3",
      "leadIn": "Questions 59 through 61 refer to the following conversation and table.",
      "accents": [
        "AU",
        "CA"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "I need to dispatch Dr. Claire Fleming's refrigerated soil specimens to the provincial testing facility today using Apex BioTransit Logistics."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "Sure, I have their rate sheet right here. Do these specimens require continuous digital temperature logging during transit?"
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Yes, Dr. Fleming's certification audit requires a complete thermal readout, so any option without temperature logging is out."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "That narrows it down to two plans. Does the testing lab need the crate by midafternoon, or earlier?"
        },
        {
          "speaker": "Woman",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Their intake window closes sharply at ten o'clock tomorrow morning, so afternoon delivery won't work."
        },
        {
          "speaker": "Man",
          "accent": "CA",
          "voiceKey": "CA-M2",
          "text": "Understood, only one tier fits both requirements. I'll book that courier pickup and print the biohazard customs label now."
        }
      ],
      "graphic": {
        "type": "table",
        "badge": "PART 3 GRAPHIC · COURIER RATE TABLE",
        "title": "Apex BioTransit Logistics - Next-Day Shipping Tiers",
        "subtitle": "Insulated Specimen Transport · Regional Routes",
        "headers": [
          "Service Tier",
          "Temp Logging",
          "Delivery By",
          "Rate"
        ],
        "rows": [
          [
            "Economy Ground",
            "Not Included",
            "5:00 PM Next Day",
            "$75"
          ],
          [
            "Express Van",
            "Not Included",
            "9:00 AM Next Day",
            "$115"
          ],
          [
            "Chilled Priority",
            "Included",
            "9:00 AM Next Day",
            "$145"
          ],
          [
            "Standard Cold-Chain",
            "Included",
            "3:00 PM Next Day",
            "$120"
          ]
        ],
        "highlightRow": 2,
        "footnote": "All rates include insulated gel packs and chain-of-custody signature receipts.",
        "bridgeNote": "The specimens require included digital temperature logging (eliminating Economy Ground and Express Van) and delivery before the 10:00 AM intake cutoff (eliminating Standard Cold-Chain at 3:00 PM). Only Chilled Priority (Included, 9:00 AM Next Day) satisfies both constraints, and 'Chilled Priority' is never spoken.",
        "jaBridgeNote": "温度ログ必須（Economy GroundとExpress Vanを除外）かつ翌朝10時前の到着必須（3:00 PMのStandard Cold-Chainを除外）の2条件を満たすのは、音声未発話の Chilled Priority のみです。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f05-q59",
          "family": "f05-q59-courier-purpose",
          "number": 59,
          "evidenceTurn": 0,
          "prompt": "Why are the speakers reviewing a shipping rate sheet?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "dispatch Dr. Claire Fleming's refrigerated soil specimens to the provincial testing facility today",
          "skill": "p3.purpose",
          "skillTag": "Main Purpose",
          "jaSkillTag": "会話の主旨",
          "patternId": "p3.main-purpose-topic",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "To compare prices from two rival couriers",
              "explain": "Wrong: They only examine tiers from a single courier, Apex BioTransit Logistics.",
              "jaExplain": "誤り: 競合2社の比較ではなく、1社の配送プラン表から条件に合う便を選んでいます。",
              "explainMarks": [
                [
                  "only examine tiers from a single courier",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "競合2社の比較ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To dispute a billing charge on last month's audit",
              "explain": "Trap: Plays on 'certification audit', which requires temperature logging rather than disputing a bill.",
              "jaExplain": "罠: 認証監査(certification audit)という語からの連想で、請求書への異議ではありません。",
              "explainMarks": [
                [
                  "Plays on 'certification audit'",
                  "trap"
                ],
                [
                  "requires temperature logging",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "請求書への異議ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To order insulated gel packs for lab storage",
              "explain": "Trap: Gel packs appear only in the table footnote as an included shipping feature.",
              "jaExplain": "罠: 保冷剤は表の脚注にある付帯内容であり、備品発注が目的ではありません。",
              "explainMarks": [
                [
                  "appear only in the table footnote",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "表の脚注にある付帯内容",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To select a transport plan for laboratory samples",
              "explain": "Correct: They are choosing an Apex BioTransit shipping tier to dispatch Dr. Fleming's refrigerated soil specimens.",
              "jaExplain": "正解: フレミング博士の冷蔵土壌サンプルを検査機関へ送る配送プランを選ぶためです。",
              "explainMarks": [
                [
                  "choosing an Apex BioTransit shipping tier to dispatch Dr. Fleming's refrigerated soil specimens",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "冷蔵土壌サンプルを検査機関へ送る配送プランを選ぶため",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q60",
          "family": "f05-q60-courier-graphic-tier",
          "number": 60,
          "evidenceTurn": 4,
          "prompt": "Look at the graphic. Which service tier will the speakers book?",
          "correctKey": "C",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "any option without temperature logging is out... intake window closes sharply at ten o'clock tomorrow morning",
          "skill": "p3.graphic",
          "skillTag": "Table Cross-Reference",
          "jaSkillTag": "図表照合（料金表）",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Economy Ground",
              "explain": "Wrong: Economy Ground neither includes temperature logging nor arrives before 10:00 AM.",
              "jaExplain": "誤り: Economy Ground は温度記録が含まれず、到着も翌夕方5時で両条件に反します。",
              "explainMarks": [
                [
                  "neither includes temperature logging nor arrives before 10:00 AM",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "温度記録が含まれず",
                  "trap"
                ],
                [
                  "両条件に反します",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Express Van",
              "explain": "Trap: Express Van arrives by 9:00 AM, but temperature logging is Not Included.",
              "jaExplain": "罠: 翌朝9時到着は満たしますが、温度ログが対象外(Not Included)のため不適です。",
              "explainMarks": [
                [
                  "arrives by 9:00 AM",
                  "cue"
                ],
                [
                  "temperature logging is Not Included",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "温度ログが対象外(Not Included)のため不適",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Chilled Priority",
              "explain": "Correct: Only Chilled Priority includes temperature logging and delivers by 9:00 AM next day, ahead of the 10:00 AM cutoff.",
              "jaExplain": "正解: 温度ログ付きで、受付締切の翌朝10時より前の9時までに届くのは Chilled Priority だけです。",
              "explainMarks": [
                [
                  "includes temperature logging and delivers by 9:00 AM next day",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "温度ログ付きで、受付締切の翌朝10時より前の9時までに届くのは Chilled Priority だけ",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Standard Cold-Chain",
              "explain": "Trap: Includes temperature logging, but its 3:00 PM next-day delivery misses the 10:00 AM intake deadline.",
              "jaExplain": "罠: 温度ログは含まれますが、翌午後3時着では翌朝10時の受付締切に間に合いません。",
              "explainMarks": [
                [
                  "3:00 PM next-day delivery misses the 10:00 AM intake deadline",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "翌午後3時着では翌朝10時の受付締切に間に合いません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q61",
          "family": "f05-q61-courier-man-next",
          "number": 61,
          "evidenceTurn": 5,
          "prompt": "What does the man say he will do next?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I'll book that courier pickup and print the biohazard customs label now.",
          "skill": "p3.next-action",
          "skillTag": "Speaker Next Step",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Schedule a pickup and print shipping paperwork",
              "explain": "Correct: He says he will book the courier pickup and print the biohazard customs label right away.",
              "jaExplain": "正解: 集荷を手配し、バイオハザード通関ラベルを印刷すると最後に述べています。",
              "explainMarks": [
                [
                  "book the courier pickup and print the biohazard customs label",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "集荷を手配し、バイオハザード通関ラベルを印刷する",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Call Dr. Fleming to request a budget increase",
              "explain": "Wrong: Neither speaker questions the $145 rate or mentions calling Dr. Fleming.",
              "jaExplain": "誤り: 予算増額の確認やフレミング博士への連絡は話に出ていません。",
              "explainMarks": [
                [
                  "Neither speaker questions the $145 rate",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フレミング博士への連絡は話に出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Drive the specimen crate to the testing facility",
              "explain": "Wrong: They are booking a commercial courier pickup rather than driving the samples themselves.",
              "jaExplain": "誤り: 自分で運転して運ぶのではなく、専門業者の集荷を予約します。",
              "explainMarks": [
                [
                  "booking a commercial courier pickup",
                  "cue"
                ],
                [
                  "rather than driving the samples themselves",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自分で運転して運ぶのではなく",
                  "trap"
                ],
                [
                  "専門業者の集荷を予約します",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Check the calibration of a thermal readout sensor",
              "explain": "Wrong: Temperature logging is provided by the courier service, not calibrated by the man.",
              "jaExplain": "誤り: 温度記録は配送業者のサービスに含まれる機能で、男性が調整するのではありません。",
              "explainMarks": [
                [
                  "provided by the courier service",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配送業者のサービスに含まれる機能",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-11",
      "family": "f05-p3-11-studio-lease-floorplan",
      "part": 3,
      "range": [
        62,
        64
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-11.mp3",
      "leadIn": "Questions 62 through 64 refer to the following conversation and floor plan.",
      "accents": [
        "US",
        "UK"
      ],
      "turns": [
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Welcome to Foundry Quarter Workspace. Here is the floor layout for Ms. Rosa Guzman's podcast studio."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Thanks. As her audio engineer, my top priority is built-in acoustic panels so we avoid installing portable foam."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Two units on this floor already have studio-grade acoustic panels."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Great, though we must stay away from the elevator bank. Lift vibration bleeds into sensitive vocal microphones."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Easy choice, then, since only one paneled unit sits clear of the lifts. All second-floor leases also include twenty-four-hour keycard access and gigabit fiber Internet."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Perfect. Let's inspect that room now, and I'll ask Ms. Guzman to sign before Friday."
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 3 GRAPHIC · SECOND-FLOOR LAYOUT",
        "title": "Foundry Quarter Workspace - Floor 2 Studios",
        "subtitle": "Available Units & Interior Finishes",
        "columns": 3,
        "cells": [
          {
            "code": "Suite 201",
            "label": "Street Front · Glass Wall"
          },
          {
            "code": "Suite 202",
            "label": "Beside Elevator · Acoustic Panels"
          },
          {
            "code": "Elevator Bank",
            "label": "Passenger & Freight Lifts"
          },
          {
            "code": "Suite 203",
            "label": "South Hall · Standard Drywall"
          },
          {
            "code": "Suite 205",
            "label": "North Courtyard · Acoustic Panels"
          },
          {
            "code": "Suite 206",
            "label": "North Courtyard · Open Desk"
          }
        ],
        "highlightCell": 4,
        "footnote": "All Floor 2 studios include 24-hour keycard access and gigabit fiber Internet.",
        "bridgeNote": "The engineer requires built-in Acoustic Panels (eliminating Suite 201, Suite 203, and Suite 206) and must stay away from the Elevator Bank due to motor vibration (eliminating Suite 202). Only Suite 205 (North Courtyard · Acoustic Panels) qualifies, and 'Suite 205' is never spoken.",
        "jaBridgeNote": "吸音パネル(Acoustic Panels)付き（201・203・206除外）かつエレベーター横を避ける（202除外）条件をフロア図と照合すると、音声未発話の Suite 205 が唯一の正解になります。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f05-q62",
          "family": "f05-q62-studio-woman-role",
          "number": 62,
          "evidenceTurn": 1,
          "prompt": "Who most likely is the woman?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "As her audio engineer, my top priority is built-in acoustic panels",
          "skill": "p3.role",
          "skillTag": "Speaker Role",
          "jaSkillTag": "話者の職業・立場",
          "patternId": "p3.speaker-role-location",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "A commercial real estate leasing agent",
              "explain": "Trap: Reverses speaker roles; the man welcoming her to Foundry Quarter Workspace is the leasing agent.",
              "jaExplain": "罠: 話者の立場を逆にした誤答で、物件を案内している男性側が賃貸担当者です。",
              "explainMarks": [
                [
                  "Reverses speaker roles",
                  "trap"
                ],
                [
                  "the man welcoming her",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "話者の立場を逆にした誤答",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A sound engineer for a podcast",
              "explain": "Correct: She explicitly identifies herself as Ms. Guzman's audio engineer evaluating studio acoustics for a weekly podcast.",
              "jaExplain": "正解: グズマン氏のポッドキャスト番組を担当する音響エンジニア(audio engineer)だと自己紹介しています。",
              "explainMarks": [
                [
                  "identifies herself as Ms. Guzman's audio engineer",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "音響エンジニア(audio engineer)だと自己紹介",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An acoustic panel installation contractor",
              "explain": "Trap: Echoes 'acoustic panels', but she wants a room that already has panels so her team does not have to install foam.",
              "jaExplain": "罠: 吸音パネルの語を拾った誤答で、施工業者ではなく施工済みの部屋を探す利用者側です。",
              "explainMarks": [
                [
                  "Echoes 'acoustic panels'",
                  "trap"
                ],
                [
                  "already has panels",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "施工業者ではなく",
                  "trap"
                ],
                [
                  "施工済みの部屋を探す利用者側",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A technician inspecting passenger lifts",
              "explain": "Wrong: She mentions the elevator bank only to avoid motor hum near her vocal microphones.",
              "jaExplain": "誤り: エレベーターの動作音を避けたいだけで、昇降機の点検技師ではありません。",
              "explainMarks": [
                [
                  "only to avoid motor hum",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動作音を避けたいだけ",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q63",
          "family": "f05-q63-studio-graphic-suite",
          "number": 63,
          "evidenceTurn": 3,
          "prompt": "Look at the graphic. Which studio will the woman inspect?",
          "correctKey": "D",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "built-in acoustic panels... stay away from the elevator bank.",
          "skill": "p3.graphic",
          "skillTag": "Floorplan Cross-Reference",
          "jaSkillTag": "図表照合（見取り図）",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Suite 201",
              "explain": "Wrong: Suite 201 has a glass wall rather than built-in acoustic panels.",
              "jaExplain": "誤り: Suite 201 はガラス壁仕様であり、必須の吸音パネルがありません。",
              "explainMarks": [
                [
                  "glass wall rather than built-in acoustic panels",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "必須の吸音パネルがありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Suite 202",
              "explain": "Trap: Suite 202 has acoustic panels, but it sits Beside Elevator, which she rules out due to lift vibration.",
              "jaExplain": "罠: 吸音パネルはありますがエレベーター横(Beside Elevator)のため、振動を嫌う条件に合いません。",
              "explainMarks": [
                [
                  "sits Beside Elevator",
                  "trap"
                ],
                [
                  "rules out due to lift vibration",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "エレベーター横(Beside Elevator)のため",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Suite 203",
              "explain": "Wrong: Suite 203 has standard drywall with no studio acoustic paneling.",
              "jaExplain": "誤り: Suite 203 は通常の石膏ボード壁で、吸音パネルが設置されていません。",
              "explainMarks": [
                [
                  "standard drywall with no studio acoustic paneling",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "吸音パネルが設置されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Suite 205",
              "explain": "Correct: Only Suite 205 combines built-in Acoustic Panels with a North Courtyard location clear of the Elevator Bank.",
              "jaExplain": "正解: 吸音パネル付きかつエレベーターから離れた北中庭側の部屋は Suite 205 のみです。",
              "explainMarks": [
                [
                  "combines built-in Acoustic Panels with a North Courtyard location clear of the Elevator Bank",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "吸音パネル付きかつエレベーターから離れた北中庭側の部屋は Suite 205 のみ",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q64",
          "family": "f05-q64-studio-lease-perks",
          "number": 64,
          "evidenceTurn": 4,
          "prompt": "What does the man say is included with second-floor leases?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "all second-floor leases include twenty-four-hour keycard access and gigabit fiber Internet.",
          "skill": "p3.attribute",
          "skillTag": "Stated Inclusion",
          "jaSkillTag": "付帯条件の確認",
          "patternId": "p3.attribute-what-is-said",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "Reserved underground parking passes",
              "explain": "Wrong: Parking is never mentioned in the conversation or floor plan.",
              "jaExplain": "誤り: 地下駐車場のパスについては会話でも図表でも触れられていません。",
              "explainMarks": [
                [
                  "Parking is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地下駐車場のパスについては会話でも図表でも触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Complimentary studio vocal microphones",
              "explain": "Trap: The woman mentions sensitive vocal microphones as her own equipment, not something included in the lease.",
              "jaExplain": "罠: ボーカルマイクは女性側の機材であり、賃貸契約の付帯品ではありません。",
              "explainMarks": [
                [
                  "her own equipment, not something included in the lease",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "賃貸契約の付帯品ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Round-the-clock entry and fast Internet",
              "explain": "Correct: 'twenty-four-hour keycard access and gigabit fiber Internet' directly paraphrases round-the-clock entry and fast Internet.",
              "jaExplain": "正解: 24時間カードキー入室とギガビット光回線が賃貸契約に含まれると説明しています。",
              "explainMarks": [
                [
                  "'twenty-four-hour keycard access and gigabit fiber Internet' directly paraphrases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "24時間カードキー入室とギガビット光回線が賃貸契約に含まれる",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Free custom installation of foam tiles",
              "explain": "Wrong: The woman specifically wants built-in panels so they avoid installing portable foam altogether.",
              "jaExplain": "誤り: スポンジ吸音材を貼らなくて済む部屋を探しており、無料施工の特典はありません。",
              "explainMarks": [
                [
                  "avoid installing portable foam altogether",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料施工の特典はありません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-12",
      "family": "f05-p3-12-atrium-planters-coupon-3spk",
      "part": 3,
      "range": [
        65,
        67
      ],
      "spoken_questions": true,
      "threeSpeakers": true,
      "audioSrc": "audio/toeic/mock05/f05-p3-12.mp3",
      "leadIn": "Questions 65 through 67 refer to the following conversation with three speakers and coupon.",
      "accents": [
        "CA",
        "US",
        "AU"
      ],
      "turns": [
        {
          "speaker": "Woman 1 (Tessa)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Devon and Amina, I'm ordering lobby plants from Verdant Atrium Supply Co. for Mr. Philip Hale's newly tiled reception: four ceramic floor planters at three twenty and two wall trellis panels at two forty."
        },
        {
          "speaker": "Man (Devon)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Wait, Tessa. They sent a spring client voucher, and checkout accepts one promo code per purchase."
        },
        {
          "speaker": "Woman 2 (Amina)",
          "accent": "AU",
          "voiceKey": "AU-F2",
          "text": "Three twenty plus two forty totals five hundred sixty dollars, clearing the five-hundred-dollar threshold for the flat ninety-dollar discount across the entire order."
        },
        {
          "speaker": "Woman 1 (Tessa)",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Nice catch, Amina. Ninety dollars off easily beats ten percent off planters or fifteen percent off trellises."
        },
        {
          "speaker": "Man (Devon)",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Once you apply that code and pay, send me the tracking link so I can reserve the freight elevator for the installer."
        }
      ],
      "graphic": {
        "type": "coupon",
        "badge": "PART 3 GRAPHIC · CLIENT VOUCHER",
        "title": "Verdant Atrium Supply Co. - Spring Voucher",
        "subtitle": "Enter One Code at Checkout · Valid Through June 30",
        "lines": [
          "VERDANT ATRIUM SUPPLY · SPRING CLIENT VOUCHER",
          "10% OFF Ceramic Floor Planters (Code: CLAY10)",
          "15% OFF Wall Trellis Panels (Code: VINE15)",
          "FREE Potting Soil Bags on Accessories (Code: SOIL00)",
          "$90 OFF Any Order of $500 or More (Code: GREEN90)"
        ],
        "highlightLine": 4,
        "footnote": "Limit one code per purchase. Minimum subtotal calculated before tax and delivery.",
        "bridgeNote": "Tessa's order totals $320 (planters) + $240 (trellises) = $560, clearing the $500 minimum for the flat $90 discount across the entire order (Code GREEN90), which beats 10% off planters ($32) and 15% off trellises ($36). 'GREEN90' is never spoken.",
        "jaBridgeNote": "プランター320ドル＋トレリス240ドル＝合計560ドルで500ドル以上の条件を満たし、個別割引（32ドル／36ドル）よりお得な一律90ドル引きのコード GREEN90（音声未発話）が正解になります。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f05-q65",
          "family": "f05-q65-planters-3spk-items",
          "number": 65,
          "evidenceTurn": 0,
          "prompt": "What is Tessa purchasing for the reception lobby?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "four ceramic floor planters at three twenty and two wall trellis panels at two forty.",
          "skill": "p3.three-speaker",
          "skillTag": "3-Speaker Tracking",
          "jaSkillTag": "3人会話の話者追跡",
          "patternId": "p3.three-speaker-tracking",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Ceramic planters and wall trellis panels",
              "explain": "Correct: Tessa explicitly lists four ceramic floor planters ($320) and two wall trellis panels ($240) for Mr. Hale's lobby.",
              "jaExplain": "正解: テッサは陶器製フロアプランター4個と壁掛けトレリスパネル2枚を注文しています。",
              "explainMarks": [
                [
                  "four ceramic floor planters ($320) and two wall trellis panels ($240)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "陶器製フロアプランター4個と壁掛けトレリスパネル2枚を注文",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Floor tiles and potting soil bags",
              "explain": "Trap: The lobby was already newly tiled, and potting soil bags appear only on an unused coupon line.",
              "jaExplain": "罠: タイル張りは施工済みで、培養土は使わないクーポン行の記載にすぎません。",
              "explainMarks": [
                [
                  "lobby was already newly tiled",
                  "trap"
                ],
                [
                  "unused coupon line",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "使わないクーポン行の記載にすぎません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Reception desks and wall trellis panels",
              "explain": "Wrong: Reception desks are never mentioned; she is ordering greenery fixtures.",
              "jaExplain": "誤り: 受付デスクの購入は出ておらず、植物用のプランターとトレリスを購入します。",
              "explainMarks": [
                [
                  "Reception desks are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "受付デスクの購入は出ておらず",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Ceramic planters and indoor irrigation pumps",
              "explain": "Wrong: No irrigation pumps are included in Tessa's order.",
              "jaExplain": "誤り: 灌水ポンプは注文内容に含まれていません。",
              "explainMarks": [
                [
                  "No irrigation pumps are included",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "灌水ポンプは注文内容に含まれていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q66",
          "family": "f05-q66-planters-graphic-code",
          "number": 66,
          "evidenceTurn": 2,
          "prompt": "Look at the graphic. Which promotional code will Tessa enter at checkout?",
          "correctKey": "B",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "clears the five-hundred-dollar threshold for the flat ninety-dollar discount across the entire order.",
          "skill": "p3.graphic",
          "skillTag": "Coupon Cross-Reference",
          "jaSkillTag": "図表照合（クーポン）",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "CLAY10",
              "explain": "Trap: 10% off $320 planters saves only $32, which Tessa notes is beaten by the $90 flat discount.",
              "jaExplain": "罠: プランター10%引きは32ドル割引にとどまり、90ドル引きより割引額が小さく却下されます。",
              "explainMarks": [
                [
                  "saves only $32",
                  "trap"
                ],
                [
                  "beaten by the $90 flat discount",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "32ドル割引にとどまり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "GREEN90",
              "explain": "Correct: Their $560 subtotal qualifies for the $90 off orders of $500 or more offer, which maps to code GREEN90 on the voucher.",
              "jaExplain": "正解: 合計560ドルで500ドル以上対象の一律90ドル割引が適用でき、クーポン上のコード GREEN90 に一致します。",
              "explainMarks": [
                [
                  "$90 off orders of $500 or more offer, which maps to code GREEN90",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一律90ドル割引が適用でき、クーポン上のコード GREEN90 に一致します",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "VINE15",
              "explain": "Trap: 15% off $240 trellises saves only $36, far less than the $90 order-wide discount.",
              "jaExplain": "罠: トレリス15%引きは36ドル割引にしかならず、全体90ドル引きの方がお得です。",
              "explainMarks": [
                [
                  "saves only $36",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "36ドル割引にしかならず",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "SOIL00",
              "explain": "Wrong: SOIL00 gives free potting soil on accessories, which is neither discussed nor more valuable than $90 off.",
              "jaExplain": "誤り: SOIL00 は小物購入時の培養土無料特典で、会話で選ばれた90ドル割引とは異なります。",
              "explainMarks": [
                [
                  "free potting soil on accessories",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "選ばれた90ドル割引とは異なります",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q67",
          "family": "f05-q67-planters-devon-next",
          "number": 67,
          "evidenceTurn": 4,
          "prompt": "What does Devon plan to arrange once he receives the tracking link?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "send me the delivery tracking link so I can reserve the freight elevator for the installer.",
          "skill": "p3.next-action",
          "skillTag": "Speaker Next Step",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Payment approval from Mr. Hale's office",
              "explain": "Wrong: Tessa is paying at checkout right now; Devon does not need payment approval.",
              "jaExplain": "誤り: 決済はテッサがこの場で行うため、ヘイル氏からの支払い承認手配ではありません。",
              "explainMarks": [
                [
                  "Tessa is paying at checkout right now",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "支払い承認手配ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A walk-through with the tile contractor",
              "explain": "Wrong: The lobby is already newly tiled, and no tile contractor is scheduled.",
              "jaExplain": "誤り: ロビーのタイル工事はすでに完了しており、施工業者との立ち会いは不要です。",
              "explainMarks": [
                [
                  "lobby is already newly tiled",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タイル工事はすでに完了しており",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An extra voucher from the plant vendor",
              "explain": "Wrong: They already applied the best single code from the spring voucher.",
              "jaExplain": "誤り: すでに最適なコードを適用するため、追加クーポンを手配する話はありません。",
              "explainMarks": [
                [
                  "already applied the best single code",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "追加クーポンを手配する話はありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Freight elevator access for the installer",
              "explain": "Correct: Devon explicitly asks for the tracking link so he can reserve the freight elevator for the installer.",
              "jaExplain": "正解: 設置業者のために貨物用エレベーターを予約する(reserve the freight elevator)予定だと述べています。",
              "explainMarks": [
                [
                  "reserve the freight elevator for the installer",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "設置業者のために貨物用エレベーターを予約する",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p3-13",
      "family": "f05-p3-13-appliance-turnaround-barchart",
      "part": 3,
      "range": [
        68,
        70
      ],
      "spoken_questions": true,
      "threeSpeakers": false,
      "audioSrc": "audio/toeic/mock05/f05-p3-13.mp3",
      "leadIn": "Questions 68 through 70 refer to the following conversation and chart.",
      "accents": [
        "UK",
        "US"
      ],
      "turns": [
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "I pulled our first-quarter warranty turnaround chart for Mr. Kenzo Ito's review at HomeGrid Appliance Systems."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Three of our four appliance lines stayed comfortably below our thirty-six-hour target."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "Yes, but one outlier climbed past forty-eight hours. Field techs waited nearly three days whenever they needed replacement power control boards from the overseas factory."
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "No wonder customer callbacks spiked there. If we keep forty spare control boards at our regional parts depot, turnaround drops under a day."
        },
        {
          "speaker": "Woman",
          "accent": "UK",
          "voiceKey": "UK-F2",
          "text": "Exactly my pitch for Mr. Ito. Could you draft the bulk parts purchase order before our two o'clock briefing?"
        },
        {
          "speaker": "Man",
          "accent": "US",
          "voiceKey": "US-M2",
          "text": "Sure. I'll send the draft order and supplier lead times to your inbox within the hour."
        }
      ],
      "graphic": {
        "type": "barchart",
        "badge": "PART 3 GRAPHIC · Q1 SERVICE TURNAROUND",
        "title": "HomeGrid Appliance Systems - Warranty Repair Speed",
        "subtitle": "Regional Average Hours From Ticket to Completion (Q1)",
        "unit": "Average turnaround hours per warranty ticket",
        "maxValue": 60,
        "bars": [
          {
            "label": "Dishwashers",
            "value": 24
          },
          {
            "label": "Washing Machines",
            "value": 31
          },
          {
            "label": "Induction Ranges",
            "value": 52
          },
          {
            "label": "Refrigerators",
            "value": 28
          }
        ],
        "highlightBar": 2,
        "footnote": "Company service benchmark: 36 hours or less across all major appliance categories.",
        "bridgeNote": "Three appliance categories stayed well below the 36-hour benchmark (Dishwashers 24, Refrigerators 28, Washing Machines 31), while only one outlier climbed past 48 hours due to delayed power control boards. On the chart, only Induction Ranges (52 hours) exceeds 48, and 'Induction Ranges' is never spoken.",
        "jaBridgeNote": "3製品群が基準の36時間未満である一方、海外からの制御基板待ちで48時間を超えた唯一の製品群が最優先対策対象です。グラフ上で48超は Induction Ranges (52) のみで、音声では一度も発音されません。"
      },
      "remedialLessonId": "l3-intention-graphics",
      "questions": [
        {
          "id": "f05-q68",
          "family": "f05-q68-appliance-delay-cause",
          "number": 68,
          "evidenceTurn": 2,
          "prompt": "According to the woman, what caused the long repair turnaround in one category?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Field techs waited nearly three days whenever they needed replacement power control boards from the overseas factory.",
          "skill": "p3.detail.cause",
          "skillTag": "Cause Paraphrase",
          "jaSkillTag": "原因の言い換え",
          "patternId": "p3.detail-cause-paraphrase",
          "remedialLessonId": "l3-paraphrase-traps",
          "options": [
            {
              "key": "A",
              "text": "A shortage of certified field repair technicians",
              "explain": "Wrong: Field technicians were available, but they had to wait nearly three days for imported parts.",
              "jaExplain": "誤り: 技術者不足ではなく、海外工場からの部品到着待ちが遅延の原因です。",
              "explainMarks": [
                [
                  "wait nearly three days for imported parts",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "技術者不足ではなく",
                  "trap"
                ],
                [
                  "海外工場からの部品到着待ちが遅延の原因",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Incomplete customer warranty forms at intake",
              "explain": "Wrong: Warranty paperwork is never mentioned as a bottleneck.",
              "jaExplain": "誤り: 保証書類の不備については会話の中で触れられていません。",
              "explainMarks": [
                [
                  "Warranty paperwork is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保証書類の不備については会話の中で触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Slow shipments of replacement circuit boards",
              "explain": "Correct: Technicians waited nearly three days for replacement power control boards shipped from an overseas factory.",
              "jaExplain": "正解: 海外工場からの交換用電源制御基板の取り寄せに約3日かかっていたことが原因です。",
              "explainMarks": [
                [
                  "replacement power control boards shipped from an overseas factory",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "海外工場からの交換用電源制御基板の取り寄せに約3日かかっていた",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A computer outage at the regional depot",
              "explain": "Wrong: The regional depot is their proposed solution for stocking spare boards, not the site of an outage.",
              "jaExplain": "誤り: 地域部品倉庫は今後予備基板を保管する解決策であり、障害発生源ではありません。",
              "explainMarks": [
                [
                  "proposed solution for stocking spare boards",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "障害発生源ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q69",
          "family": "f05-q69-appliance-graphic-category",
          "number": 69,
          "evidenceTurn": 2,
          "prompt": "Look at the graphic. For which appliance category will the company stock spare control boards?",
          "correctKey": "A",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "one outlier climbed past forty-eight hours... keep forty spare control boards at our regional parts depot",
          "skill": "p3.graphic",
          "skillTag": "Bar Chart Cross-Reference",
          "jaSkillTag": "図表照合（棒グラフ）",
          "patternId": "p3.graphic-crossref",
          "remedialLessonId": "l3-intention-graphics",
          "options": [
            {
              "key": "A",
              "text": "Induction Ranges",
              "explain": "Correct: On the bar chart, Induction Ranges is the only category exceeding 48 hours (at 52 hours), identifying the delayed outlier.",
              "jaExplain": "正解: 棒グラフで48時間を超えている唯一の製品群は Induction Ranges（52時間）であり、予備基板を配備する対象です。",
              "explainMarks": [
                [
                  "only category exceeding 48 hours (at 52 hours)",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "48時間を超えている唯一の製品群は Induction Ranges（52時間）",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Washing Machines",
              "explain": "Trap: Washing Machines is the second-highest bar (31 hours), still comfortably below the 36-hour benchmark.",
              "jaExplain": "罠: 2番目に高い31時間ですが、36時間目標を十分に下回っています。",
              "explainMarks": [
                [
                  "comfortably below the 36-hour benchmark",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "36時間目標を十分に下回っています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Refrigerators",
              "explain": "Wrong: Refrigerators averaged 28 hours, well under the 36-hour service target.",
              "jaExplain": "誤り: Refrigerators は平均28時間で、36時間の社内目標を余裕でクリアしています。",
              "explainMarks": [
                [
                  "averaged 28 hours, well under the 36-hour service target",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "36時間の社内目標を余裕でクリアしています",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Dishwashers",
              "explain": "Wrong: Dishwashers had the fastest turnaround on the chart at just 24 hours.",
              "jaExplain": "誤り: Dishwashers は24時間で4製品群のうち最も迅速に完了しています。",
              "explainMarks": [
                [
                  "fastest turnaround on the chart at just 24 hours",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最も迅速に完了しています",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q70",
          "family": "f05-q70-appliance-man-next",
          "number": 70,
          "evidenceTurn": 5,
          "prompt": "What will the man e-mail the woman within an hour?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "I'll send the draft order and supplier lead times to your inbox within the hour.",
          "skill": "p3.next-action",
          "skillTag": "Speaker Next Step",
          "jaSkillTag": "話者の次の行動",
          "patternId": "p3.speaker-attribution-next",
          "remedialLessonId": "l3-lookahead-speakers",
          "options": [
            {
              "key": "A",
              "text": "Customer callback logs from the first quarter",
              "explain": "Trap: He mentions customer callbacks spiking, but he is emailing a purchase order draft rather than callback logs.",
              "jaExplain": "罠: 顧客からの再連絡増加に触れていますが、送付するのは発注書案と納期情報です。",
              "explainMarks": [
                [
                  "mentions customer callbacks spiking",
                  "trap"
                ],
                [
                  "emailing a purchase order draft",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "送付するのは発注書案と納期情報",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A draft parts order and delivery estimates",
              "explain": "Correct: 'draft order and supplier lead times' directly paraphrases a draft parts order and delivery estimates.",
              "jaExplain": "正解: 部品の一括発注書案と仕入先のリードタイム(supplier lead times)を1時間以内に送ると述べています。",
              "explainMarks": [
                [
                  "'draft order and supplier lead times' directly paraphrases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "部品の一括発注書案と仕入先のリードタイム(supplier lead times)を1時間以内に送る",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Updated technician schedules for regional branches",
              "explain": "Wrong: Technician scheduling is never discussed in the conversation.",
              "jaExplain": "誤り: 技術者のシフト変更については会話で一切触れられていません。",
              "explainMarks": [
                [
                  "Technician scheduling is never discussed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "技術者のシフト変更については会話で一切触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Presentation slides for Mr. Ito's briefing",
              "explain": "Wrong: The briefing is at two o'clock, and she asked him specifically for the bulk parts purchase order, not slides.",
              "jaExplain": "誤り: 2時の会議に間に合わせるよう頼まれたのは発注書案であり、発表スライドではありません。",
              "explainMarks": [
                [
                  "specifically for the bulk parts purchase order, not slides",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "発表スライドではありません",
                  "trap"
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
      "id": "f05-p4-01",
      "family": "f05-p4-01-framing-studio-voicemail-intent",
      "part": 4,
      "range": [
        71,
        73
      ],
      "spoken_questions": true,
      "genre": "p4.genre.voicemail",
      "audioSrc": "audio/toeic/mock05/f05-p4-01.mp3",
      "leadIn": "Questions 71 through 73 refer to the following telephone message.",
      "accents": [
        "CA"
      ],
      "turns": [
        {
          "speaker": "Natalie Jordan",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Hello Mr. David Kwon, this is Natalie Jordan at Cedarline Framing Studio calling about the six oak-framed botanical prints you ordered for your clinic's waiting room."
        },
        {
          "speaker": "Natalie Jordan",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Five frames are finished and wrapped, but our glass cutter noticed a tiny scratch on the last glare-resistant pane this morning. We are replacing that sheet at no cost to you once the new glass arrives tomorrow."
        },
        {
          "speaker": "Natalie Jordan",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Because of the replacement, the complete set will be ready Wednesday afternoon instead of Tuesday. Please call back to confirm whether Wednesday works."
        },
        {
          "speaker": "Natalie Jordan",
          "accent": "CA",
          "voiceKey": "CA-F",
          "text": "Also, our delivery van already passes your block every Wednesday at two o'clock, so just let me know if you prefer not to drive across town."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f05-q71",
          "family": "f05-q71-framing-call-purpose",
          "number": 71,
          "evidenceTurn": 2,
          "prompt": "Why is the speaker calling Mr. Kwon?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "the complete set will be ready Wednesday afternoon instead of Tuesday.",
          "skill": "p4.purpose",
          "skillTag": "Talk Purpose",
          "jaSkillTag": "留守電の主旨",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To inform him of a one-day order delay",
              "explain": "Correct: Natalie explains that because one glass pane is being replaced, his complete framed set will be ready Wednesday afternoon instead of Tuesday.",
              "jaExplain": "正解: ガラス1枚の交換により、完成が火曜から水曜午後に1日遅れることを知らせる連絡です。",
              "explainMarks": [
                [
                  "ready Wednesday afternoon instead of Tuesday",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "火曜から水曜午後に1日遅れることを知らせる連絡",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To confirm his selection of oak frame wood",
              "explain": "Wrong: Five oak frames are already finished and wrapped; she is not asking him to choose wood.",
              "jaExplain": "誤り: オーク材の額縁は5点すでに仕上がっており、木材の選定確認ではありません。",
              "explainMarks": [
                [
                  "Five oak frames are already finished and wrapped",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木材の選定確認ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To request payment for glare-resistant glass panes",
              "explain": "Trap: Reverses 'at no cost to you'; the studio is absorbing the replacement cost.",
              "jaExplain": "罠: 無料交換(at no cost to you)を逆転させた誤答で、追加請求の電話ではありません。",
              "explainMarks": [
                [
                  "Reverses 'at no cost to you'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料交換(at no cost to you)を逆転させた誤答",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To schedule an appointment at his medical clinic",
              "explain": "Trap: Mentions his clinic's waiting room only as where the botanical prints will hang.",
              "jaExplain": "罠: クリニック待合室は額縁を飾る場所として出ただけで、診察予約の連絡ではありません。",
              "explainMarks": [
                [
                  "only as where the botanical prints will hang",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "診察予約の連絡ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q72",
          "family": "f05-q72-framing-defect-compensation",
          "number": 72,
          "evidenceTurn": 1,
          "prompt": "What problem did the studio staff discover this morning?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "our glass cutter noticed a tiny scratch on the last glare-resistant pane this morning.",
          "skill": "p4.problem",
          "skillTag": "Problem & Remedy",
          "jaSkillTag": "不具合と補償対応",
          "patternId": "p4.problem-apology-compensation",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "One botanical print arrived with faded colors",
              "explain": "Wrong: The prints themselves are fine; the flaw was on the protective glass pane.",
              "jaExplain": "誤り: 植物画の色あせではなく、最後の反射防止ガラス面の傷が問題です。",
              "explainMarks": [
                [
                  "flaw was on the protective glass pane",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "植物画の色あせではなく",
                  "trap"
                ],
                [
                  "反射防止ガラス面の傷が問題",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "The studio ran short of oak frame molding",
              "explain": "Wrong: No shortage of oak wood is mentioned; only one glass sheet had to be reordered.",
              "jaExplain": "誤り: オーク材の不足ではなく、ガラス1枚に傷が見つかったことが原因です。",
              "explainMarks": [
                [
                  "No shortage of oak wood is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オーク材の不足ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A glass pane had a surface scratch",
              "explain": "Correct: 'noticed a tiny scratch on the last glare-resistant pane' directly matches a surface scratch on a glass pane.",
              "jaExplain": "正解: 最後の反射防止ガラス板に小さな傷(a tiny scratch)が見つかったと述べています。",
              "explainMarks": [
                [
                  "'noticed a tiny scratch on the last glare-resistant pane'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最後の反射防止ガラス板に小さな傷(a tiny scratch)が見つかった",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Five wrapped frames were damaged during transit",
              "explain": "Trap: Five frames are completely finished and wrapped safely; only the sixth pane had a scratch.",
              "jaExplain": "罠: 梱包済みの5点は無事に完了しており、輸送中の破損は起きていません。",
              "explainMarks": [
                [
                  "Five frames are completely finished and wrapped safely",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "梱包済みの5点は無事に完了しており",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q73",
          "family": "f05-q73-framing-van-intent",
          "number": 73,
          "evidenceTurn": 3,
          "prompt": "Why does the speaker say, \"our delivery van already passes your block every Wednesday at two o'clock\"?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "our delivery van already passes your block every Wednesday at two o'clock, so just let me know if you prefer not to drive across town.",
          "skill": "p4.intention",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p4.implied-intention-quote",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To warn him about heavy afternoon traffic",
              "explain": "Wrong: She is not warning about traffic; she is proposing convenient van delivery.",
              "jaExplain": "誤り: 渋滞の注意喚起ではなく、配達バンでの届け先配送を提案しています。",
              "explainMarks": [
                [
                  "proposing convenient van delivery",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "渋滞の注意喚起ではなく",
                  "trap"
                ],
                [
                  "配達バンでの届け先配送を提案",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To explain why the shop closes at two",
              "explain": "Wrong: Two o'clock is when the van passes his street, not the studio's closing time.",
              "jaExplain": "誤り: 2時は配達バンが通りを通過する時刻であり、閉店時刻ではありません。",
              "explainMarks": [
                [
                  "not the studio's closing time",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "閉店時刻ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To ask him to meet the driver outside",
              "explain": "Wrong: She invites him to let her know if he wants delivery rather than instructing him to wait outside.",
              "jaExplain": "誤り: 外で待つよう指示しているのではなく、来店の代わりに配達を利用できると申し出ています。",
              "explainMarks": [
                [
                  "rather than instructing him to wait outside",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "外で待つよう指示しているのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To offer to deliver the framed prints directly",
              "explain": "Correct: Mentioning that the van passes his block at 2:00 PM if he prefers not to drive across town is a polite offer to deliver the frames to his clinic.",
              "jaExplain": "正解: 車で取りに来なくても済むよう、水曜2時に通る配達バンで額装品を直接届けられることを提案しています。",
              "explainMarks": [
                [
                  "polite offer to deliver the frames to his clinic",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "配達バンで額装品を直接届けられることを提案しています",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-02",
      "family": "f05-p4-02-conservatory-orchid-relocation",
      "part": 4,
      "range": [
        74,
        76
      ],
      "spoken_questions": true,
      "genre": "p4.genre.announcement",
      "audioSrc": "audio/toeic/mock05/f05-p4-02.mp3",
      "leadIn": "Questions 74 through 76 refer to the following announcement.",
      "accents": [
        "AU"
      ],
      "turns": [
        {
          "speaker": "Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "May I have your attention, visitors to Bayside Botanical Conservatory. Because sudden coastal wind gusts have closed the outdoor glasshouse terrace for the rest of the afternoon, we have one program update."
        },
        {
          "speaker": "Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Dr. Miriam Delgado's two o'clock native orchid grafting demonstration has been moved from the terrace pavilion into the Indoor Palm Rotunda, located just past the central fountain."
        },
        {
          "speaker": "Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Guests who pre-purchased home potting kits online may collect them at the west ticket kiosk before the talk by showing their printed or mobile receipt."
        },
        {
          "speaker": "Announcer",
          "accent": "AU",
          "voiceKey": "AU-M",
          "text": "Finally, stop by the conservatory gift shop before closing at five, where every seedling purchase today includes a complimentary canvas tote bag."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-monologue-zones",
      "questions": [
        {
          "id": "f05-q74",
          "family": "f05-q74-conservatory-venue-change",
          "number": 74,
          "evidenceTurn": 1,
          "prompt": "Why has Dr. Delgado's demonstration been relocated?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Because sudden coastal wind gusts have closed the outdoor glasshouse terrace for the rest of the afternoon",
          "skill": "p4.revision",
          "skillTag": "Schedule/Venue Change",
          "jaSkillTag": "会場変更の理由",
          "patternId": "p4.midtalk-revision",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Too many visitors registered for the terrace",
              "explain": "Wrong: Attendance size is not mentioned; weather forced the outdoor terrace to close.",
              "jaExplain": "誤り: 来場者数ではなく、突然の突風で屋外テラスが閉鎖されたためです。",
              "explainMarks": [
                [
                  "weather forced the outdoor terrace to close",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "来場者数ではなく",
                  "trap"
                ],
                [
                  "突然の突風で屋外テラスが閉鎖された",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Strong winds forced the outdoor area closed",
              "explain": "Correct: 'sudden coastal wind gusts have closed the outdoor glasshouse terrace' directly explains the move indoors.",
              "jaExplain": "正解: 海からの突然の突風(sudden coastal wind gusts)により屋外テラスが閉鎖されたため屋内へ移りました。",
              "explainMarks": [
                [
                  "'sudden coastal wind gusts have closed the outdoor glasshouse terrace'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "海からの突然の突風(sudden coastal wind gusts)により屋外テラスが閉鎖された",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "The central fountain is undergoing emergency repairs",
              "explain": "Trap: The central fountain is mentioned only as a landmark to locate the Indoor Palm Rotunda.",
              "jaExplain": "罠: 中央噴水は屋内ロタンダへの目印として案内されただけで、修理中ではありません。",
              "explainMarks": [
                [
                  "mentioned only as a landmark",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "目印として案内されただけ",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Orchid specimens require warm indoor humidity today",
              "explain": "Wrong: The speaker cites wind gusts closing the terrace, not plant humidity requirements.",
              "jaExplain": "誤り: ランの湿度管理ではなく、強風による屋外エリア閉鎖が変更理由です。",
              "explainMarks": [
                [
                  "not plant humidity requirements",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "強風による屋外エリア閉鎖が変更理由",
                  "cue"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q75",
          "family": "f05-q75-conservatory-kit-pickup",
          "number": 75,
          "evidenceTurn": 2,
          "prompt": "What must listeners show to collect a pre-purchased potting kit?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "collect them at the west ticket kiosk before the talk by showing their printed or mobile receipt.",
          "skill": "p4.listener-action",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手に求められる行動",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Proof of their online order receipt",
              "explain": "Correct: Guests who pre-purchased kits online must show their printed or mobile receipt at the west ticket kiosk.",
              "jaExplain": "正解: 印刷またはスマートフォン画面の領収書(printed or mobile receipt)を西側キオスクで提示する必要があります。",
              "explainMarks": [
                [
                  "show their printed or mobile receipt",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "領収書(printed or mobile receipt)を西側キオスクで提示",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A conservatory membership card with photo",
              "explain": "Wrong: Membership cards and photo identification are never mentioned.",
              "jaExplain": "誤り: 会員証や写真付き身分証の提示は求められていません。",
              "explainMarks": [
                [
                  "Membership cards and photo identification are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "会員証や写真付き身分証の提示は求められていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A numbered ticket from the gift shop",
              "explain": "Trap: Mixes the gift shop (tote promotion) with the west ticket kiosk where receipts are checked.",
              "jaExplain": "罠: 売店の特典と西側チケットキオスクでの受取手順を混ぜた誤答です。",
              "explainMarks": [
                [
                  "Mixes the gift shop (tote promotion) with the west ticket kiosk",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "売店の特典と西側チケットキオスクでの受取手順を混ぜた誤答",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A coupon handed out by Dr. Delgado",
              "explain": "Wrong: No coupon from Dr. Delgado is mentioned anywhere in the announcement.",
              "jaExplain": "誤り: デルガド博士がクーポンを配るという内容は一切出ていません。",
              "explainMarks": [
                [
                  "No coupon from Dr. Delgado is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "クーポンを配るという内容は一切出ていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q76",
          "family": "f05-q76-conservatory-shop-offer",
          "number": 76,
          "evidenceTurn": 3,
          "prompt": "What special offer is available at the conservatory gift shop today?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "every seedling purchase today includes a complimentary canvas tote bag.",
          "skill": "p4.offer",
          "skillTag": "Offer / Benefit",
          "jaSkillTag": "特典・サービス内容",
          "patternId": "p4.offer-feature-benefit",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Discounted admission passes for future visits",
              "explain": "Wrong: No discounted future admission passes are announced.",
              "jaExplain": "誤り: 次回入場券の割引ではなく、苗購入時の無料トートバッグ特典です。",
              "explainMarks": [
                [
                  "No discounted future admission passes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "次回入場券の割引ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Free potting soil with any orchid book",
              "explain": "Wrong: Neither orchid books nor free soil is offered at the gift shop.",
              "jaExplain": "誤り: 専門書や無料の培養土は案内されていません。",
              "explainMarks": [
                [
                  "Neither orchid books nor free soil is offered",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "専門書や無料の培養土は案内されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A free canvas bag with seedling purchases",
              "explain": "Correct: 'every seedling purchase today includes a complimentary canvas tote bag' directly matches a free canvas bag.",
              "jaExplain": "正解: 本日苗を購入すると無料のキャンバストートバッグが付く(complimentary canvas tote bag)と案内しています。",
              "explainMarks": [
                [
                  "'every seedling purchase today includes a complimentary canvas tote bag'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料のキャンバストートバッグが付く",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Extended shopping hours past five o'clock",
              "explain": "Trap: The announcer says 'before closing at five', showing closing time is unchanged at 5:00 PM.",
              "jaExplain": "罠: 午後5時の閉店前に立ち寄るよう案内しており、営業時間延長ではありません。",
              "explainMarks": [
                [
                  "closing time is unchanged at 5:00 PM",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "営業時間延長ではありません",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-03",
      "family": "f05-p4-03-commuter-rail-radio-broadcast",
      "part": 4,
      "range": [
        77,
        79
      ],
      "spoken_questions": true,
      "genre": "p4.genre.broadcast",
      "audioSrc": "audio/toeic/mock05/f05-p4-03.mp3",
      "leadIn": "Questions 77 through 79 refer to the following radio broadcast.",
      "accents": [
        "UK"
      ],
      "turns": [
        {
          "speaker": "Radio Host",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "You are listening to Westshire Transit Radio's eight o'clock commuter update. Passengers riding northbound coastal trains should expect twenty-minute delays following a power fault inside the signal box near Alderbridge Junction."
        },
        {
          "speaker": "Radio Host",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Rail operations spokesperson Mr. Colin Everett told reporters that repair engineers are already on site and expect normal signaling to resume before nine thirty."
        },
        {
          "speaker": "Radio Host",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "In the meantime, express shuttle buses are departing every ten minutes from Platform Four's east forecourt. Commuters holding a monthly rail pass may also board municipal bay ferries at no extra fare until noon."
        },
        {
          "speaker": "Radio Host",
          "accent": "UK",
          "voiceKey": "UK-F",
          "text": "Stay tuned: right after a brief word from our sponsor, meteorologist updates will bring you the weekend coastal weather forecast."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-stamina-accents",
      "questions": [
        {
          "id": "f05-q77",
          "family": "f05-q77-broadcast-delay-cause",
          "number": 77,
          "evidenceTurn": 0,
          "prompt": "What caused the delays on northbound coastal trains?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "following a power fault inside the signal box near Alderbridge Junction.",
          "skill": "p4.detail",
          "skillTag": "Detail Paraphrase",
          "jaSkillTag": "原因の言い換え",
          "patternId": "p4.detail-paraphrase",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Scheduled track maintenance near the bay",
              "explain": "Wrong: This is an unexpected electrical fault rather than scheduled maintenance.",
              "jaExplain": "誤り: 予定された保線工事ではなく、信号所の電源障害が原因です。",
              "explainMarks": [
                [
                  "unexpected electrical fault rather than scheduled maintenance",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "予定された保線工事ではなく",
                  "trap"
                ],
                [
                  "信号所の電源障害が原因",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Heavy fog affecting coastal train visibility",
              "explain": "Trap: Weather is mentioned only at the end for the upcoming weekend forecast, not as today's delay cause.",
              "jaExplain": "罠: 天気予報は番組後半のコーナー予告であり、遅延の原因ではありません。",
              "explainMarks": [
                [
                  "upcoming weekend forecast, not as today's delay cause",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "遅延の原因ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "An electrical failure affecting rail signals",
              "explain": "Correct: 'a power fault inside the signal box' directly paraphrases an electrical failure affecting rail signals.",
              "jaExplain": "正解: オルダーブリッジ分岐点近くの信号所での電源障害(power fault inside the signal box)と一致します。",
              "explainMarks": [
                [
                  "'a power fault inside the signal box' directly paraphrases",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "信号所での電源障害(power fault inside the signal box)",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A stalled shuttle bus blocking Platform Four",
              "explain": "Wrong: Shuttle buses are running normally every ten minutes to help stranded train riders.",
              "jaExplain": "誤り: シャトルバスは代替輸送として10分おきに正常運行しています。",
              "explainMarks": [
                [
                  "running normally every ten minutes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "代替輸送として10分おきに正常運行",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q78",
          "family": "f05-q78-broadcast-ferry-condition",
          "number": 78,
          "evidenceTurn": 2,
          "prompt": "Who can ride municipal bay ferries without paying an extra fare until noon?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Commuters holding a monthly rail pass may also board municipal bay ferries at no extra fare until noon.",
          "skill": "p4.conditional",
          "skillTag": "Conditional Rule",
          "jaSkillTag": "対象条件の確認",
          "patternId": "p4.conditional-exception",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Any passenger arriving at Platform Four",
              "explain": "Trap: Overgeneralizes the eligibility; only monthly rail pass holders qualify for free ferry boarding.",
              "jaExplain": "罠: 4番ホームの全員ではなく、月間鉄道定期券の所持者に限定された特例です。",
              "explainMarks": [
                [
                  "Overgeneralizes the eligibility",
                  "trap"
                ],
                [
                  "only monthly rail pass holders qualify",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月間鉄道定期券の所持者に限定",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Residents who pre-booked shuttle bus seats",
              "explain": "Wrong: Shuttle buses do not require pre-booking and are separate from the ferry benefit.",
              "jaExplain": "誤り: シャトルバスの事前予約は言及されておらず、フェリー無料対象とは無関係です。",
              "explainMarks": [
                [
                  "separate from the ferry benefit",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フェリー無料対象とは無関係",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Engineers traveling toward Alderbridge Junction",
              "explain": "Wrong: Repair engineers are already on site fixing the signal box, not riding bay ferries.",
              "jaExplain": "誤り: 修理技師はすでに現場で復旧作業中で、対象条件ではありません。",
              "explainMarks": [
                [
                  "already on site fixing the signal box",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに現場で復旧作業中",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Travelers carrying a monthly rail pass",
              "explain": "Correct: Only commuters holding a monthly rail pass can board the municipal bay ferries at no extra fare until noon.",
              "jaExplain": "正解: 月間鉄道定期券を持つ通勤客(Commuters holding a monthly rail pass)が正午まで追加料金なしで乗船できます。",
              "explainMarks": [
                [
                  "commuters holding a monthly rail pass",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "月間鉄道定期券を持つ通勤客(Commuters holding a monthly rail pass)",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q79",
          "family": "f05-q79-broadcast-next-segment",
          "number": 79,
          "evidenceTurn": 3,
          "prompt": "What will listeners hear right after the sponsor message?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "right after a brief word from our sponsor, meteorologist updates will bring you the weekend coastal weather forecast.",
          "skill": "p4.sequence",
          "skillTag": "Next Segment",
          "jaSkillTag": "次の番組内容",
          "patternId": "p4.speaker-next-sequence",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "An interview with Mr. Colin Everett",
              "explain": "Trap: Mr. Everett's statement was already summarized earlier in the broadcast, not scheduled next.",
              "jaExplain": "罠: エヴァレット氏の発言は先ほど紹介済みで、CM後に続くコーナーではありません。",
              "explainMarks": [
                [
                  "already summarized earlier in the broadcast",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "先ほど紹介済みで",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A forecast for the weekend weather",
              "explain": "Correct: Right after the brief sponsor message, listeners will hear the weekend coastal weather forecast.",
              "jaExplain": "正解: スポンサー告知の直後に週末の沿岸部天気予報が放送されます。",
              "explainMarks": [
                [
                  "weekend coastal weather forecast",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "週末の沿岸部天気予報が放送されます",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Updated departure times for bay ferries",
              "explain": "Wrong: No ferry timetable broadcast is promised after the commercial.",
              "jaExplain": "誤り: CM後にフェリー時刻表を放送するとは言われていません。",
              "explainMarks": [
                [
                  "No ferry timetable broadcast is promised",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フェリー時刻表を放送するとは言われていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Live traffic reports from highway bridges",
              "explain": "Wrong: Highway traffic is not mentioned; the next segment is the weather forecast.",
              "jaExplain": "誤り: 高速道路の交通情報ではなく、週末の天気予報が続きます。",
              "explainMarks": [
                [
                  "next segment is the weather forecast",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "高速道路の交通情報ではなく",
                  "trap"
                ],
                [
                  "週末の天気予報が続きます",
                  "cue"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-04",
      "family": "f05-p4-04-solar-roof-cleaning-ad-intent",
      "part": 4,
      "range": [
        80,
        82
      ],
      "spoken_questions": true,
      "genre": "p4.genre.advertisement",
      "audioSrc": "audio/toeic/mock05/f05-p4-04.mp3",
      "leadIn": "Questions 80 through 82 refer to the following advertisement.",
      "accents": [
        "US"
      ],
      "turns": [
        {
          "speaker": "Announcer",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Attention warehouse directors and commercial property managers: spring pollen and airborne grime can cut your rooftop solar output by nearly twenty percent before summer arrives."
        },
        {
          "speaker": "Announcer",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Suncrest Solar Maintenance Group restores peak energy generation using deionized soft-brush washes that never scratch protective glass coatings, paired with aerial thermal drone scans that detect failing inverters early."
        },
        {
          "speaker": "Announcer",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Book a commercial roof service before May thirty-first and mention code ROOF20 to receive a complimentary baseline output report worth three hundred dollars."
        },
        {
          "speaker": "Announcer",
          "accent": "US",
          "voiceKey": "US-M",
          "text": "Visit our website today to book your roof inspection. Why pay full utility rates for sunlight you already captured?"
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f05-q80",
          "family": "f05-q80-solar-ad-audience",
          "number": 80,
          "evidenceTurn": 0,
          "prompt": "Who is the primary audience for this advertisement?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Attention warehouse directors and commercial property managers",
          "skill": "p4.audience",
          "skillTag": "Target Audience",
          "jaSkillTag": "対象となる聞き手",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Managers overseeing commercial buildings and warehouses",
              "explain": "Correct: The ad opens directly by addressing 'warehouse directors and commercial property managers.'",
              "jaExplain": "正解: 冒頭で倉庫責任者や商業不動産管理者(warehouse directors and commercial property managers)へ呼びかけています。",
              "explainMarks": [
                [
                  "'warehouse directors and commercial property managers.'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "倉庫責任者や商業不動産管理者",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Homeowners planning to buy rooftop panels",
              "explain": "Trap: Targets commercial properties that already have solar panels, not residential first-time buyers.",
              "jaExplain": "罠: 個人宅の新規購入者ではなく、すでにパネルを設置済みの商業施設・倉庫の管理者が対象です。",
              "explainMarks": [
                [
                  "already have solar panels, not residential first-time buyers",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "個人宅の新規購入者ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Engineers designing protective glass coatings",
              "explain": "Wrong: Protective coatings are mentioned only to assure clients that the soft brushes will not scratch panels.",
              "jaExplain": "誤り: 保護コーティングは清掃で傷つけないという安心材料であり、設計者向けではありません。",
              "explainMarks": [
                [
                  "only to assure clients that the soft brushes will not scratch panels",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "設計者向けではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Executives working at regional electric utilities",
              "explain": "Trap: Echoes 'utility rates', which listeners are trying to avoid paying more of.",
              "jaExplain": "罠: 電気料金(utility rates)の語からの連想で、電力会社幹部への広告ではありません。",
              "explainMarks": [
                [
                  "Echoes 'utility rates'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電力会社幹部への広告ではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q81",
          "family": "f05-q81-solar-ad-promo",
          "number": 81,
          "evidenceTurn": 2,
          "prompt": "What do customers receive if they mention code ROOF20 before May 31?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "mention code ROOF20 to receive a complimentary baseline output report worth three hundred dollars.",
          "skill": "p4.offer",
          "skillTag": "Promotional Offer",
          "jaSkillTag": "キャンペーン特典",
          "patternId": "p4.offer-feature-benefit",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Twenty percent off their annual service contract",
              "explain": "Trap: Pairs 'ROOF20' with 'twenty percent' from the opening sentence about pollen output loss, not a 20% price discount.",
              "jaExplain": "罠: コード名ROOF20と冒頭の発電量20%低下を結びつけた引っかけで、20%割引ではありません。",
              "explainMarks": [
                [
                  "Pairs 'ROOF20' with 'twenty percent'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "発電量20%低下を結びつけた引っかけ",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A free report measuring baseline power output",
              "explain": "Correct: Mentioning ROOF20 before May 31 grants a complimentary baseline output report valued at $300.",
              "jaExplain": "正解: 5月31日までにコードROOF20を伝えると、300ドル相当の基準発電量レポートが無料になります。",
              "explainMarks": [
                [
                  "complimentary baseline output report valued at $300",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "300ドル相当の基準発電量レポートが無料",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Free replacement of a faulty rooftop inverter",
              "explain": "Wrong: Drone scans detect failing inverters early, but free inverter replacement is not offered.",
              "jaExplain": "誤り: ドローンで故障インバーターを早期発見するだけで、無料交換の特典ではありません。",
              "explainMarks": [
                [
                  "free inverter replacement is not offered",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料交換の特典ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A three-hundred-dollar credit toward utility bills",
              "explain": "Trap: $300 is the stated value of the complimentary output report, not a cash credit toward electric bills.",
              "jaExplain": "罠: 300ドルは無料レポートの評価額であり、電気代のキャッシュバックではありません。",
              "explainMarks": [
                [
                  "stated value of the complimentary output report",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "無料レポートの評価額であり",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q82",
          "family": "f05-q82-solar-ad-closing-intent",
          "number": 82,
          "evidenceTurn": 3,
          "prompt": "What does the speaker imply by asking, \"Why pay full utility rates for sunlight you already captured?\"",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "Why pay full utility rates for sunlight you already captured?",
          "skill": "p4.intention",
          "skillTag": "Rhetorical Intention",
          "jaSkillTag": "修辞疑問の意図",
          "patternId": "p4.implied-intention-quote",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Local power companies recently raised summer electricity prices",
              "explain": "Wrong: The ad does not report a recent utility rate hike; it highlights wasted savings from dirty solar panels.",
              "jaExplain": "誤り: 電力会社の値上げ報道ではなく、汚れたパネルを放置する損を指摘しています。",
              "explainMarks": [
                [
                  "does not report a recent utility rate hike",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電力会社の値上げ報道ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Property owners should install larger solar batteries",
              "explain": "Wrong: Batteries are never mentioned; the company provides panel cleaning and thermal inspection.",
              "jaExplain": "誤り: 蓄電池の導入は触れられておらず、パネル洗浄と点検の利用を促しています。",
              "explainMarks": [
                [
                  "Batteries are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "蓄電池の導入は触れられておらず",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Neglecting solar panel maintenance wastes money on electricity",
              "explain": "Correct: The rhetorical question underscores that letting grime cut solar output forces owners to buy grid power unnecessarily, encouraging them to book cleaning.",
              "jaExplain": "正解: パネルの汚れを放置して発電効率を落とすと無駄な電気代を払うことになると訴え、保守サービスの利用を促しています。",
              "explainMarks": [
                [
                  "letting grime cut solar output forces owners to buy grid power unnecessarily",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "パネルの汚れを放置して発電効率を落とすと無駄な電気代を払うことになる",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Suncrest Solar can negotiate cheaper commercial utility contracts",
              "explain": "Wrong: Suncrest cleans panels and inspects inverters rather than negotiating utility contracts.",
              "jaExplain": "誤り: 電力契約の交渉代行会社ではなく、ソーラー設備の清掃・点検会社です。",
              "explainMarks": [
                [
                  "rather than negotiating utility contracts",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "電力契約の交渉代行会社ではなく",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-05",
      "family": "f05-p4-05-aquarium-behind-scenes-tour",
      "part": 4,
      "range": [
        83,
        85
      ],
      "spoken_questions": true,
      "genre": "p4.genre.tour-guide",
      "audioSrc": "audio/toeic/mock05/f05-p4-05.mp3",
      "leadIn": "Questions 83 through 85 refer to the following tour guide's remarks.",
      "accents": [
        "AU"
      ],
      "turns": [
        {
          "speaker": "Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "Welcome to the behind-the-scenes filtration gallery at Port Kelvin Marine Aquarium. This walkway overlooks twin sand filters recycling four hundred thousand liters of chilled seawater hourly without chemicals."
        },
        {
          "speaker": "Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "As we pass the open nursery tanks on your right, please keep your phone camera flash switched off. Bright bursts of light startle the juvenile seahorses resting near the surface."
        },
        {
          "speaker": "Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "In about ten minutes, head marine biologist Ms. Ingrid Farrell will host a live diver feeding session from the upper observation deck, explaining how staff balance reef diets."
        },
        {
          "speaker": "Tour Guide",
          "accent": "AU",
          "voiceKey": "AU-F",
          "text": "To hear her commentary clearly over the pumps, pick up a wireless audio headset from the rack beside the stairwell before heading upstairs."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-stamina-accents",
      "questions": [
        {
          "id": "f05-q83",
          "family": "f05-q83-aquarium-tour-location",
          "number": 83,
          "evidenceTurn": 0,
          "prompt": "Where is the tour group currently located?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Welcome everyone to the behind-the-scenes filtration gallery at Port Kelvin Marine Aquarium.",
          "skill": "p4.location",
          "skillTag": "Setting Identification",
          "jaSkillTag": "場所の特定",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "On the upper observation deck",
              "explain": "Trap: The upper observation deck is their next destination in ten minutes, not where they stand now.",
              "jaExplain": "罠: 上部展望デッキは10分後に移動する次の場所であり、現在地ではありません。",
              "explainMarks": [
                [
                  "their next destination in ten minutes",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10分後に移動する次の場所",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "At a coastal seawater pumping pier",
              "explain": "Wrong: They are indoors on an elevated walkway inside the aquarium's filtration gallery.",
              "jaExplain": "誤り: 屋外の取水桟橋ではなく、水族館内のバックヤードろ過ギャラリーにいます。",
              "explainMarks": [
                [
                  "indoors on an elevated walkway",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "屋外の取水桟橋ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Inside a marine biology research lab",
              "explain": "Wrong: Although head biologist Ms. Farrell will speak later, the group is currently in the filtration gallery.",
              "jaExplain": "誤り: 海洋生物学者の名前は出ますが、現在の見学場所はろ過設備のギャラリーです。",
              "explainMarks": [
                [
                  "currently in the filtration gallery",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "現在の見学場所はろ過設備のギャラリー",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "In an aquarium water-filtration area",
              "explain": "Correct: The guide welcomes the group to 'the behind-the-scenes filtration gallery at Port Kelvin Marine Aquarium.'",
              "jaExplain": "正解: 冒頭でポート・ケルビン海洋水族館のバックヤードろ過ギャラリーへようこそと案内しています。",
              "explainMarks": [
                [
                  "'the behind-the-scenes filtration gallery at Port Kelvin Marine Aquarium.'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "バックヤードろ過ギャラリーへようこそと案内",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q84",
          "family": "f05-q84-aquarium-flash-rule",
          "number": 84,
          "evidenceTurn": 1,
          "prompt": "What are visitors asked to do near the nursery tanks?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "please keep your phone camera flash switched off. Bright bursts of light startle the juvenile seahorses",
          "skill": "p4.listener-action",
          "skillTag": "Listener Instruction",
          "jaSkillTag": "聞き手への指示",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Turn off their camera flashes",
              "explain": "Correct: Visitors are asked to keep their phone camera flash switched off so bright light does not startle the juvenile seahorses.",
              "jaExplain": "正解: 稚魚(タツノオトシゴの幼魚)を驚かせないよう、スマホのカメラフラッシュをオフにするよう求めています。",
              "explainMarks": [
                [
                  "keep their phone camera flash switched off",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "カメラフラッシュをオフにするよう求めています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Leave all mobile phones in lockers",
              "explain": "Wrong: Phones are allowed as long as the flash stays switched off.",
              "jaExplain": "誤り: 携帯電話の預け入れではなく、フラッシュ発光を切るだけの指示です。",
              "explainMarks": [
                [
                  "Phones are allowed as long as the flash stays switched off",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "フラッシュ発光を切るだけの指示",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Avoid leaning over the walkway railings",
              "explain": "Wrong: Railings are never mentioned in the tour guide's safety reminder.",
              "jaExplain": "誤り: 手すりから身を乗り出さないようにという注意は出ていません。",
              "explainMarks": [
                [
                  "Railings are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "手すりから身を乗り出さないようにという注意は出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Return audio headsets to the stairwell",
              "explain": "Trap: Guests are told to pick up (not return) headsets beside the stairwell before going upstairs.",
              "jaExplain": "罠: 階段横のラックからはヘッドセットを返却するのではなく受け取ります。",
              "explainMarks": [
                [
                  "pick up (not return) headsets",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "返却するのではなく受け取ります",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q85",
          "family": "f05-q85-aquarium-next-event",
          "number": 85,
          "evidenceTurn": 2,
          "prompt": "What will take place in about ten minutes?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "In about ten minutes, head marine biologist Ms. Ingrid Farrell will host a live diver feeding session",
          "skill": "p4.sequence",
          "skillTag": "Upcoming Event",
          "jaSkillTag": "次に行われる予定",
          "patternId": "p4.speaker-next-sequence",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "A water-testing demo at the sand filters",
              "explain": "Wrong: The sand filters are explained right now; the upcoming event is a diver feeding session.",
              "jaExplain": "誤り: 砂ろ過装置の説明は現在行われている内容で、10分後はダイバー給餌会です。",
              "explainMarks": [
                [
                  "upcoming event is a diver feeding session",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10分後はダイバー給餌会",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A live feeding session with commentary",
              "explain": "Correct: In ten minutes, Ms. Ingrid Farrell will host a live diver feeding session and explain how staff balance reef diets.",
              "jaExplain": "正解: 約10分後にファレル氏が解説付きでダイバーによるライブ給餌セッションを行います。",
              "explainMarks": [
                [
                  "host a live diver feeding session and explain how staff balance reef diets",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "解説付きでダイバーによるライブ給餌セッションを行います",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A release of juvenile seahorses into reefs",
              "explain": "Trap: Echoes 'juvenile seahorses', which are resting in the nursery tanks rather than being released.",
              "jaExplain": "罠: タツノオトシゴの幼魚という語を流用した誤答で、放流イベントではありません。",
              "explainMarks": [
                [
                  "Echoes 'juvenile seahorses'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "放流イベントではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "A scheduled shutdown of the filtration pumps",
              "explain": "Wrong: The pumps keep running (which is why headsets help listeners hear over pump noise).",
              "jaExplain": "誤り: ポンプは稼働し続けるため、聞き取りやすいようヘッドセットの着用を勧めています。",
              "explainMarks": [
                [
                  "pumps keep running",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ポンプは稼働し続けるため",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-06",
      "family": "f05-p4-06-optics-factory-calibration-briefing-intent",
      "part": 4,
      "range": [
        86,
        88
      ],
      "spoken_questions": true,
      "genre": "p4.genre.meeting-excerpt",
      "audioSrc": "audio/toeic/mock05/f05-p4-06.mp3",
      "leadIn": "Questions 86 through 88 refer to the following excerpt from a meeting.",
      "accents": [
        "CA"
      ],
      "turns": [
        {
          "speaker": "Floor Supervisor",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Good morning, assembly team. Ahead of Monday's quality audit at Clearpath Optics Manufacturing led by Ms. Joanne Greer, we are changing how laser micrometer calibration logs are filed."
        },
        {
          "speaker": "Floor Supervisor",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "Starting today, every technician must sign the digital tablet log before turning on a workstation, instead of dropping paper sheets into the binder at Friday's close."
        },
        {
          "speaker": "Floor Supervisor",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "I know a few folks worried the extra badge scan adds friction to morning setup. Still, one unsigned calibration log can hold up an entire export shipment for ten days."
        },
        {
          "speaker": "Floor Supervisor",
          "accent": "CA",
          "voiceKey": "CA-M",
          "text": "I am passing around updated barcode lanyards now. Please test your bench tablet scanner before the eight o'clock shift bell and flag me if any login fails."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f05-q86",
          "family": "f05-q86-optics-procedure-change",
          "number": 86,
          "evidenceTurn": 1,
          "prompt": "What procedure change is the speaker announcing?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "every technician must sign the digital tablet log before turning on a workstation, instead of dropping paper sheets into the binder at Friday's close.",
          "skill": "p4.revision",
          "skillTag": "Procedure Revision",
          "jaSkillTag": "手順変更の内容",
          "patternId": "p4.midtalk-revision",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Quality audits will occur every Friday afternoon",
              "explain": "Trap: Friday's close was the old deadline for paper binders, not a weekly audit schedule.",
              "jaExplain": "罠: 金曜終業時は旧来の紙記録の提出期限であり、毎週監査を行うわけではありません。",
              "explainMarks": [
                [
                  "old deadline for paper binders",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "旧来の紙記録の提出期限であり",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Workstations will run automatic calibrations overnight",
              "explain": "Wrong: Technicians still sign off before turning on each workstation rather than automating calibrations overnight.",
              "jaExplain": "誤り: 夜間の自動校正ではなく、始業前にデジタル記録へ署名する手順への変更です。",
              "explainMarks": [
                [
                  "sign off before turning on each workstation",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "夜間の自動校正ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Calibration records must be signed digitally daily",
              "explain": "Correct: Technicians must now sign the digital tablet log before turning on a workstation each shift instead of filing paper sheets on Friday.",
              "jaExplain": "正解: 金曜に紙を綴じる方式を改め、毎シフト起動前にタブレットでデジタル署名するルールに変わりました。",
              "explainMarks": [
                [
                  "sign the digital tablet log before turning on a workstation",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タブレットでデジタル署名するルールに変わりました",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Export shipments will leave through new couriers",
              "explain": "Wrong: Export shipments are mentioned only as what could be delayed if a log goes unsigned.",
              "jaExplain": "誤り: 輸出便は未署名時に遅延するリスクの例であり、運送会社変更ではありません。",
              "explainMarks": [
                [
                  "only as what could be delayed if a log goes unsigned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "未署名時に遅延するリスクの例",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q87",
          "family": "f05-q87-optics-delay-warning-intent",
          "number": 87,
          "evidenceTurn": 2,
          "prompt": "Why does the speaker say, \"one unsigned calibration log can hold up an entire export shipment for ten days\"?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": true,
          "evidence": "one unsigned calibration log can hold up an entire export shipment for ten days.",
          "skill": "p4.intention",
          "skillTag": "Speaker Intention",
          "jaSkillTag": "発言の意図",
          "patternId": "p4.implied-intention-quote",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "To announce that an export shipment was postponed",
              "explain": "Wrong: He speaks hypothetically ('can hold up') to prevent delays, not to report a current postponement.",
              "jaExplain": "誤り: すでに輸出が延期された報告ではなく、未署名のリスクを示す仮定の警告です。",
              "explainMarks": [
                [
                  "speaks hypothetically ('can hold up')",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "すでに輸出が延期された報告ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To blame technicians for an error last week",
              "explain": "Wrong: No past mistake is blamed on staff; he is addressing hesitation about the new login step.",
              "jaExplain": "誤り: 先週のミスを責めているのではなく、新手順への不満に対して必要性を説いています。",
              "explainMarks": [
                [
                  "No past mistake is blamed on staff",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "先週のミスを責めているのではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To explain why Ms. Greer extended the audit",
              "explain": "Wrong: Ms. Greer's audit is scheduled for Monday and has not been extended.",
              "jaExplain": "誤り: グリア氏の監査延長については一切述べられていません。",
              "explainMarks": [
                [
                  "has not been extended",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "監査延長については一切述べられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To emphasize why the extra step is essential",
              "explain": "Correct: After acknowledging complaints about login friction, he cites the ten-day shipping risk to show why completing the quick digital sign-off matters.",
              "jaExplain": "正解: 手間が増えるという懸念に対し、未署名が10日間の出荷停止を招く重大さを示して新手順の重要性を強調しています。",
              "explainMarks": [
                [
                  "cites the ten-day shipping risk to show why completing the quick digital sign-off matters",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "10日間の出荷停止を招く重大さを示して新手順の重要性を強調",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q88",
          "family": "f05-q88-optics-scanner-test",
          "number": 88,
          "evidenceTurn": 3,
          "prompt": "What are listeners instructed to do before 8:00 A.M.?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Please test your bench tablet scanner before the eight o'clock shift bell and flag me if any login fails.",
          "skill": "p4.listener-action",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手に求められる行動",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Verify that their tablet scanners work properly",
              "explain": "Correct: He hands out updated barcode lanyards and asks everyone to test their bench tablet scanner before the 8:00 AM shift bell.",
              "jaExplain": "正解: 8時の始業ベル前に作業台のタブレットスキャナーをテストして動作確認するよう指示しています。",
              "explainMarks": [
                [
                  "test their bench tablet scanner before the 8:00 AM shift bell",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "タブレットスキャナーをテストして動作確認するよう指示",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Turn in Friday's paper binders to Ms. Greer",
              "explain": "Wrong: Paper binders are being phased out, and no one is instructed to hand binders to Ms. Greer before 8:00 AM.",
              "jaExplain": "誤り: 紙バインダーは廃止される旧方式で、グリア氏への提出指示はありません。",
              "explainMarks": [
                [
                  "Paper binders are being phased out",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "紙バインダーは廃止される旧方式",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Recalibrate every laser micrometer at the bench",
              "explain": "Wrong: He asks them to test the tablet scanner login before the shift bell, not to recalibrate all instruments.",
              "jaExplain": "誤り: 全機器の再校正ではなく、タブレットのスキャナーログイン確認が指示内容です。",
              "explainMarks": [
                [
                  "test the tablet scanner login",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "全機器の再校正ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Print new barcode badges in the office",
              "explain": "Trap: The supervisor is already passing around the updated barcode lanyards right now.",
              "jaExplain": "罠: 新しいバーコード付きストラップは監督者がその場で配布しており、印刷する必要はありません。",
              "explainMarks": [
                [
                  "already passing around the updated barcode lanyards",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "監督者がその場で配布しており",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-07",
      "family": "f05-p4-07-urban-forestry-keynote-intro",
      "part": 4,
      "range": [
        89,
        91
      ],
      "spoken_questions": true,
      "genre": "p4.genre.speech-intro",
      "audioSrc": "audio/toeic/mock05/f05-p4-07.mp3",
      "leadIn": "Questions 89 through 91 refer to the following introduction.",
      "accents": [
        "UK"
      ],
      "turns": [
        {
          "speaker": "Conference Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Welcome back to the afternoon session of the Greenbelt Urban Forum. It is a real privilege to introduce our keynote speaker, Dr. Nadia Henriksson."
        },
        {
          "speaker": "Conference Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Over the past five years, Dr. Henriksson's municipal shade-corridor initiative planted eighteen thousand drought-tolerant street trees across six industrial districts, cutting peak summer pavement heat by four degrees."
        },
        {
          "speaker": "Conference Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Long before entering city planning, she spent a decade advising highway civil engineers on storm-water soil drainage, experience that helped her retrofit concrete boulevards without uprooting underground utilities."
        },
        {
          "speaker": "Conference Host",
          "accent": "UK",
          "voiceKey": "UK-M",
          "text": "Immediately after her talk, signed copies of her municipal planting field manual will be distributed in the atrium. Just remember to show your conference badge at the table to receive a complimentary copy."
        }
      ],
      "graphic": null,
      "remedialLessonId": "l4-stamina-accents",
      "questions": [
        {
          "id": "f05-q89",
          "family": "f05-q89-keynote-project-result",
          "number": 89,
          "evidenceTurn": 1,
          "prompt": "What measurable outcome did Dr. Henriksson's municipal project achieve?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "planted eighteen thousand drought-tolerant street trees across six industrial districts, cutting peak summer pavement heat by four degrees.",
          "skill": "p4.detail",
          "skillTag": "Detail Paraphrase",
          "jaSkillTag": "実績の詳細言い換え",
          "patternId": "p4.detail-paraphrase",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "It reduced municipal water bills by half",
              "explain": "Wrong: Although the street trees are drought-tolerant, no water bill percentage is cited.",
              "jaExplain": "誤り: 耐乾燥性の街路樹を植えたとありますが、水道代半減の数値は出ていません。",
              "explainMarks": [
                [
                  "no water bill percentage is cited",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "水道代半減の数値は出ていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "It lowered summer road-surface temperatures noticeably",
              "explain": "Correct: 'cutting peak summer pavement heat by four degrees' directly paraphrases lowering summer road-surface temperatures.",
              "jaExplain": "正解: 真夏の舗装路面の最高温度を4度下げた(cutting peak summer pavement heat by four degrees)成果と一致します。",
              "explainMarks": [
                [
                  "'cutting peak summer pavement heat by four degrees'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "真夏の舗装路面の最高温度を4度下げた",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "It replaced underground pipes across six districts",
              "explain": "Trap: Reverses 'without uprooting underground utilities'; she avoided disturbing buried utilities.",
              "jaExplain": "罠: 地下インフラを掘り起こさずに施工した(without uprooting)内容を逆に解釈した誤答です。",
              "explainMarks": [
                [
                  "Reverses 'without uprooting underground utilities'",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地下インフラを掘り起こさずに施工した",
                  "cue"
                ]
              ]
            },
            {
              "key": "D",
              "text": "It added bike lanes along concrete boulevards",
              "explain": "Wrong: Bike lanes are never mentioned; the project planted street trees along concrete boulevards.",
              "jaExplain": "誤り: 自転車レーン増設ではなく、並木の日陰回廊を整備した事業です。",
              "explainMarks": [
                [
                  "Bike lanes are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "自転車レーン増設ではなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q90",
          "family": "f05-q90-keynote-career-inference",
          "number": 90,
          "evidenceTurn": 2,
          "prompt": "What can be inferred about Dr. Henriksson's earlier work?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "she spent a decade advising highway civil engineers on storm-water soil drainage, experience that helped her retrofit concrete boulevards without uprooting underground utilities.",
          "skill": "p4.inference",
          "skillTag": "Unquoted Inference",
          "jaSkillTag": "文脈からの推測",
          "patternId": "p4.unquoted-inference",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "She taught landscape design at a university",
              "explain": "Wrong: University teaching is never mentioned; she worked as an advisor to highway civil engineers.",
              "jaExplain": "誤り: 大学での指導歴は出ておらず、高速道路の土木技術者へ助言していた経歴です。",
              "explainMarks": [
                [
                  "University teaching is never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "大学での指導歴は出ておらず",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "She founded a commercial tree nursery business",
              "explain": "Wrong: Running a commercial nursery is not suggested by her highway drainage background.",
              "jaExplain": "誤り: 商業苗木農園の創業については一切示唆されていません。",
              "explainMarks": [
                [
                  "not suggested by her highway drainage background",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "一切示唆されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Her drainage expertise proved useful in cities",
              "explain": "Correct: Advising highway engineers on storm-water soil drainage directly enabled her to plant trees along concrete city boulevards without disturbing underground utilities.",
              "jaExplain": "正解: 雨水土壌排水の専門知識が、地下埋設物を傷めずに都市大通りへ植樹する事業に役立ちました。",
              "explainMarks": [
                [
                  "enabled her to plant trees along concrete city boulevards without disturbing underground utilities",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "雨水土壌排水の専門知識が、地下埋設物を傷めずに都市大通りへ植樹する事業に役立ちました",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "She drafted national building codes for bridges",
              "explain": "Wrong: Neither national building codes nor bridges are mentioned in her biography.",
              "jaExplain": "誤り: 橋梁の建築基準法規作成については話に出ていません。",
              "explainMarks": [
                [
                  "Neither national building codes nor bridges are mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "建築基準法規作成については話に出ていません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q91",
          "family": "f05-q91-keynote-book-condition",
          "number": 91,
          "evidenceTurn": 3,
          "prompt": "What must attendees do to receive a free copy of the field manual?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "show your conference badge at the table to receive a complimentary copy.",
          "skill": "p4.conditional",
          "skillTag": "Conditional Requirement",
          "jaSkillTag": "無料受取の条件",
          "patternId": "p4.conditional-exception",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Submit a question during the afternoon session",
              "explain": "Wrong: Submitting a question is not required; attendees simply show their badge in the atrium.",
              "jaExplain": "誤り: 質問の提出は条件ではなく、アトリウムで参加バッジを提示するだけです。",
              "explainMarks": [
                [
                  "Submitting a question is not required",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "質問の提出は条件ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Sign up on a mailing list online",
              "explain": "Wrong: No online sign-up or mailing list is mentioned in the host's closing note.",
              "jaExplain": "誤り: オンラインのメーリングリスト登録は求められていません。",
              "explainMarks": [
                [
                  "No online sign-up or mailing list is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "メーリングリスト登録は求められていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Purchase a ticket for the evening reception",
              "explain": "Wrong: No evening reception or ticket purchase is mentioned.",
              "jaExplain": "誤り: 夜の懇親会チケット購入については言及されていません。",
              "explainMarks": [
                [
                  "No evening reception or ticket purchase is mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "懇親会チケット購入については言及されていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Present their conference badge in the atrium",
              "explain": "Correct: Attendees must show their conference badge at the atrium table to receive a complimentary signed copy.",
              "jaExplain": "正解: アトリウムの受付テーブルで会議バッジを提示すると無料でもらえます。",
              "explainMarks": [
                [
                  "show their conference badge at the atrium table",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "アトリウムの受付テーブルで会議バッジを提示",
                  "answer"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-08",
      "family": "f05-p4-08-library-lending-desk-table",
      "part": 4,
      "range": [
        92,
        94
      ],
      "spoken_questions": true,
      "genre": "p4.genre.recorded-instructions",
      "audioSrc": "audio/toeic/mock05/f05-p4-08.mp3",
      "leadIn": "Questions 92 through 94 refer to the following recorded message and table.",
      "accents": [
        "US"
      ],
      "turns": [
        {
          "speaker": "Recorded Message",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Thank you for calling Crestview Public Library's upgraded Tool and Media Lending Desk. Cardholders may reserve specialty equipment up to fourteen days ahead through our online catalog."
        },
        {
          "speaker": "Recorded Message",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "Please note one temporary service update: our seven-day lending kit that requires no security deposit is offline for firmware testing until Monday morning."
        },
        {
          "speaker": "Recorded Message",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "All other kits remain available for immediate pickup at their listed branches. Remember that refundable deposits must be paid by debit or credit card at the front counter, as we cannot accept cash."
        },
        {
          "speaker": "Recorded Message",
          "accent": "US",
          "voiceKey": "US-F",
          "text": "If you need help matching a kit to your home project, press three to leave a message for media coordinator Mr. Dennis Ishikawa, who returns calls each weekday afternoon."
        }
      ],
      "graphic": {
        "type": "table",
        "badge": "PART 4 GRAPHIC · EQUIPMENT LENDING DESK",
        "title": "Crestview Public Library - Specialty Media Kits",
        "subtitle": "Standard Loan Terms & Pickup Branches",
        "headers": [
          "Equipment Kit",
          "Loan Period",
          "Security Deposit",
          "Pickup Branch"
        ],
        "rows": [
          [
            "Studio Condenser Mic",
            "3 Days",
            "$0",
            "North Branch"
          ],
          [
            "4K Camcorder Kit",
            "7 Days",
            "$50",
            "Central Branch"
          ],
          [
            "Archival Film Scanner",
            "7 Days",
            "$0",
            "Central Branch"
          ],
          [
            "Thermal Leak Camera",
            "14 Days",
            "$25",
            "West Branch"
          ]
        ],
        "highlightRow": 2,
        "footnote": "Valid library card required. Refundable deposits are accepted by debit or credit card only.",
        "bridgeNote": "The unavailable kit has a 7-day loan period (eliminating Studio Condenser Mic at 3 Days and Thermal Leak Camera at 14 Days) and requires no security deposit ($0, eliminating 4K Camcorder Kit at $50). Only Archival Film Scanner (7 Days, $0) matches, and 'Archival Film Scanner' is never spoken.",
        "jaBridgeNote": "貸出期間7日間（3日のマイクと14日のカメラを除外）かつ保証金0ドル（50ドルのビデオカメラを除外）の2条件を表で照合すると、音声未発話の Archival Film Scanner が唯一の該当機材になります。"
      },
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f05-q92",
          "family": "f05-q92-library-desk-purpose",
          "number": 92,
          "evidenceTurn": 0,
          "prompt": "What service is described in the recorded message?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Crestview Public Library's upgraded Tool and Media Lending Desk. Cardholders may reserve specialty equipment",
          "skill": "p4.purpose",
          "skillTag": "Service Overview",
          "jaSkillTag": "サービス概要の把握",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Borrowing specialty equipment from a public library",
              "explain": "Correct: The message explains how Crestview Public Library cardholders reserve and borrow specialty media and tool kits.",
              "jaExplain": "正解: クレストビュー公立図書館のカード保持者向け特別機材貸出デスクの案内です。",
              "explainMarks": [
                [
                  "reserve and borrow specialty media and tool kits",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "特別機材貸出デスクの案内",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Purchasing refurbished cameras at a city auction",
              "explain": "Wrong: Kits are borrowed temporarily for 3 to 14 days rather than sold at an auction.",
              "jaExplain": "誤り: オークション販売ではなく、図書館の貸出サービスの案内です。",
              "explainMarks": [
                [
                  "borrowed temporarily for 3 to 14 days",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "オークション販売ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Registering for evening video editing workshops",
              "explain": "Wrong: Workshops are never mentioned; listeners are reserving lending kits via the online catalog.",
              "jaExplain": "誤り: 動画編集ワークショップの申込案内ではありません。",
              "explainMarks": [
                [
                  "Workshops are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "動画編集ワークショップの申込案内ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Booking private study rooms at Central Branch",
              "explain": "Wrong: Central Branch is listed as a pickup location for media kits, not for study room bookings.",
              "jaExplain": "誤り: 中央分館は機材の受取場所であり、学習室の予約サービスではありません。",
              "explainMarks": [
                [
                  "pickup location for media kits",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "学習室の予約サービスではありません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q93",
          "family": "f05-q93-library-graphic-unavailable-kit",
          "number": 93,
          "evidenceTurn": 1,
          "prompt": "Look at the graphic. Which equipment kit is temporarily unavailable until Monday?",
          "correctKey": "C",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "our seven-day lending kit that requires no security deposit is offline for firmware testing until Monday morning.",
          "skill": "p4.graphic",
          "skillTag": "Table Cross-Reference",
          "jaSkillTag": "図表照合（一覧表）",
          "patternId": "p4.graphic-crossref",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Studio Condenser Mic",
              "explain": "Trap: Requires $0 deposit, but its loan period is 3 Days rather than 7 Days.",
              "jaExplain": "罠: 保証金は0ドルですが、貸出期間が3日間のため7日間の条件に合いません。",
              "explainMarks": [
                [
                  "loan period is 3 Days rather than 7 Days",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貸出期間が3日間のため",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "4K Camcorder Kit",
              "explain": "Trap: Has a 7-day loan period, but requires a $50 security deposit rather than $0.",
              "jaExplain": "罠: 貸出期間は7日間ですが、保証金が50ドル必要なため0ドルの条件に合いません。",
              "explainMarks": [
                [
                  "requires a $50 security deposit rather than $0",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "保証金が50ドル必要なため",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Archival Film Scanner",
              "explain": "Correct: Only Archival Film Scanner combines a 7-day loan period with a $0 security deposit on the table.",
              "jaExplain": "正解: 表の中で貸出期間7日間かつ保証金0ドルを満たすのは Archival Film Scanner だけです。",
              "explainMarks": [
                [
                  "combines a 7-day loan period with a $0 security deposit",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貸出期間7日間かつ保証金0ドルを満たすのは Archival Film Scanner だけ",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Thermal Leak Camera",
              "explain": "Wrong: Has a 14-day loan period and a $25 security deposit, matching neither spoken condition.",
              "jaExplain": "誤り: 貸出期間14日間・保証金25ドルであり、どちらの条件にも該当しません。",
              "explainMarks": [
                [
                  "matching neither spoken condition",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "どちらの条件にも該当しません",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q94",
          "family": "f05-q94-library-press-three-action",
          "number": 94,
          "evidenceTurn": 3,
          "prompt": "Why should a caller press three?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "If you need help matching a kit to your home project, press three to leave a message for media coordinator Mr. Dennis Ishikawa",
          "skill": "p4.listener-action",
          "skillTag": "Menu Action",
          "jaSkillTag": "音声案内の操作指示",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "To pay a security deposit by card",
              "explain": "Wrong: Deposits are paid in person by debit or credit card at the front counter, not by phone.",
              "jaExplain": "誤り: 保証金は窓口カウンターでのカード払いであり、電話の3番ではありません。",
              "explainMarks": [
                [
                  "paid in person by debit or credit card at the front counter",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "窓口カウンターでのカード払い",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "To get advice on choosing a kit",
              "explain": "Correct: Callers press three to leave a message for Mr. Dennis Ishikawa if they need help matching a kit to their home project.",
              "jaExplain": "正解: 自宅プロジェクトに合う機材選びの相談をしたい場合、3番を押してイシカワ氏へ伝言を残します。",
              "explainMarks": [
                [
                  "need help matching a kit to their home project",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "機材選びの相談をしたい場合、3番を押してイシカワ氏へ伝言",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "To extend a current loan past Monday",
              "explain": "Wrong: Loan extensions are never mentioned; Monday is when firmware testing finishes.",
              "jaExplain": "誤り: 貸出延長の窓口ではなく、機材選定の相談用メッセージ受付です。",
              "explainMarks": [
                [
                  "Loan extensions are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "貸出延長の窓口ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "To transfer an item to West Branch",
              "explain": "Wrong: Branch transfers are not mentioned; kits are picked up at their listed branches.",
              "jaExplain": "誤り: 西分館への取り寄せ依頼ではなく、各分館での直接受取です。",
              "explainMarks": [
                [
                  "Branch transfers are not mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "取り寄せ依頼ではなく",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-09",
      "family": "f05-p4-09-grocery-coop-growth-barchart",
      "part": 4,
      "range": [
        95,
        97
      ],
      "spoken_questions": true,
      "genre": "p4.genre.meeting-excerpt",
      "audioSrc": "audio/toeic/mock05/f05-p4-09.mp3",
      "leadIn": "Questions 95 through 97 refer to the following excerpt from a meeting and chart.",
      "accents": [
        "CA"
      ],
      "turns": [
        {
          "speaker": "Operations Director",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Thanks for joining today's quarterly review for Meadowbrook Co-op Markets. Please look at the third-quarter prepared-food sales growth chart across our eight neighborhood branches."
        },
        {
          "speaker": "Operations Director",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "While three categories posted steady gains under fifteen percent, one category surged past twenty-five percent after purchasing lead Mr. Brendan Jensen partnered with regional farms for seasonal fillings."
        },
        {
          "speaker": "Operations Director",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Because evening commuters frequently clear out that top-performing line before six o'clock, executive leadership approved adding an extra chilled display case for it in every branch next month."
        },
        {
          "speaker": "Operations Director",
          "accent": "CA",
          "voiceKey": "CA-F2",
          "text": "Before we adjourn, branch managers should review aisle clearances and upload revised refrigerated shelf diagrams to the shared portal by Thursday afternoon."
        }
      ],
      "graphic": {
        "type": "barchart",
        "badge": "PART 4 GRAPHIC · Q3 PREPARED FOODS",
        "title": "Meadowbrook Co-op Markets - Q3 Sales Growth",
        "subtitle": "Prepared-Food Categories Across 8 Branches",
        "unit": "% year-over-year sales growth",
        "maxValue": 35,
        "bars": [
          {
            "label": "Grain Bowls",
            "value": 12
          },
          {
            "label": "Artisan Wraps",
            "value": 14
          },
          {
            "label": "Savory Pies",
            "value": 28
          },
          {
            "label": "Cold Noodles",
            "value": 9
          }
        ],
        "highlightBar": 2,
        "footnote": "Data compares Q3 revenue against the same period last year across all eight co-op branches.",
        "bridgeNote": "Three categories stayed under 15% growth (Cold Noodles 9%, Grain Bowls 12%, Artisan Wraps 14%), while one surged past 25% and will receive an extra chilled display case. Only Savory Pies (28%) exceeds 25%, and 'Savory Pies' is never spoken.",
        "jaBridgeNote": "3品目が15%未満の伸びにとどまる一方、25%超の急成長を記録して来月冷蔵ケースが増設されるのは、棒グラフ上で28%を示す Savory Pies（音声未発話）のみです。"
      },
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f05-q95",
          "family": "f05-q95-coop-growth-driver",
          "number": 95,
          "evidenceTurn": 1,
          "prompt": "What helped drive strong sales growth in the top-performing food category?",
          "correctKey": "D",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "after purchasing lead Mr. Brendan Jensen partnered with regional farms for seasonal fillings.",
          "skill": "p4.detail",
          "skillTag": "Cause Paraphrase",
          "jaSkillTag": "成長要因の言い換え",
          "patternId": "p4.detail-paraphrase",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Lower evening prices for commuter shoppers",
              "explain": "Trap: Evening commuters are mentioned as buying out stock before 6:00 PM, not receiving evening price discounts.",
              "jaExplain": "罠: 夕方の通勤客が6時前に買い尽くす話であり、夕方の値下げ販売ではありません。",
              "explainMarks": [
                [
                  "buying out stock before 6:00 PM",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "夕方の値下げ販売ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Opening two additional neighborhood grocery branches",
              "explain": "Wrong: The chart measures year-over-year growth across the existing eight neighborhood branches.",
              "jaExplain": "誤り: 新店舗の開業ではなく、既存の8店舗における前年比成長率の話です。",
              "explainMarks": [
                [
                  "existing eight neighborhood branches",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "新店舗の開業ではなく",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Replacing paper packaging with clear containers",
              "explain": "Wrong: Packaging changes are never discussed in the operations director's remarks.",
              "jaExplain": "誤り: 包装容器の変更については一切触れられていません。",
              "explainMarks": [
                [
                  "Packaging changes are never discussed",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "包装容器の変更については一切触れられていません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Sourcing seasonal ingredients from local farms",
              "explain": "Correct: Growth surged past 25% after Mr. Brendan Jensen partnered with regional farms for seasonal fillings.",
              "jaExplain": "正解: ジェンセン氏が地元農家と提携して旬の具材(seasonal fillings)を調達したことが急成長につながりました。",
              "explainMarks": [
                [
                  "partnered with regional farms for seasonal fillings",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "地元農家と提携して旬の具材(seasonal fillings)を調達した",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q96",
          "family": "f05-q96-coop-graphic-category",
          "number": 96,
          "evidenceTurn": 2,
          "prompt": "Look at the graphic. Which category will receive an extra chilled display case next month?",
          "correctKey": "A",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "one category surged past twenty-five percent... approved adding an extra chilled display case for it in every branch next month.",
          "skill": "p4.graphic",
          "skillTag": "Bar Chart Cross-Reference",
          "jaSkillTag": "図表照合（棒グラフ）",
          "patternId": "p4.graphic-crossref",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Savory Pies",
              "explain": "Correct: On the bar chart, only Savory Pies (28%) surged past 25% growth, identifying the category getting an extra display case.",
              "jaExplain": "正解: 棒グラフで成長率25%超を達成している唯一の品目は Savory Pies（28%）で、冷蔵ケース増設の対象です。",
              "explainMarks": [
                [
                  "only Savory Pies (28%) surged past 25% growth",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "成長率25%超を達成している唯一の品目は Savory Pies（28%）",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Artisan Wraps",
              "explain": "Trap: Artisan Wraps is second highest at 14%, still among the three categories below 15%.",
              "jaExplain": "罠: 2位の14%ですが、15%未満のグループに入ります。",
              "explainMarks": [
                [
                  "still among the three categories below 15%",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "15%未満のグループに入ります",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Grain Bowls",
              "explain": "Wrong: Grain Bowls posted 12% growth, well under the 25% threshold.",
              "jaExplain": "誤り: Grain Bowls は12%成長であり、25%超の対象ではありません。",
              "explainMarks": [
                [
                  "posted 12% growth",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "25%超の対象ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Cold Noodles",
              "explain": "Wrong: Cold Noodles had the lowest Q3 sales growth on the chart at 9%.",
              "jaExplain": "誤り: Cold Noodles は9%で4品目の中で最も低い成長率です。",
              "explainMarks": [
                [
                  "lowest Q3 sales growth on the chart at 9%",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最も低い成長率です",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q97",
          "family": "f05-q97-coop-manager-action",
          "number": 97,
          "evidenceTurn": 3,
          "prompt": "What are branch managers asked to submit by Thursday afternoon?",
          "correctKey": "C",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "upload revised refrigerated shelf diagrams to the shared portal by Thursday afternoon.",
          "skill": "p4.listener-action",
          "skillTag": "Listener Action",
          "jaSkillTag": "聞き手に求められる行動",
          "patternId": "p4.listener-action",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Contacts for regional farm suppliers",
              "explain": "Wrong: Mr. Jensen already handles farm supplier partnerships; managers are updating shelf layouts.",
              "jaExplain": "誤り: 農家提携はジェンセン氏の担当で、店長に求められたのは棚割図の提出です。",
              "explainMarks": [
                [
                  "managers are updating shelf layouts",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "店長に求められたのは棚割図の提出",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Evening inventory counts after six o'clock",
              "explain": "Trap: Six o'clock is mentioned only as when commuters clear out the popular line, not an inventory submission.",
              "jaExplain": "罠: 6時は売れ筋商品が売り切れる時間帯として出ただけで、在庫報告の指示ではありません。",
              "explainMarks": [
                [
                  "not an inventory submission",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "在庫報告の指示ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Updated layouts for refrigerated shelving",
              "explain": "Correct: 'upload revised refrigerated shelf diagrams to the shared portal' directly paraphrases submitting updated layouts for refrigerated shelving.",
              "jaExplain": "正解: 改訂版の冷蔵棚配置図(revised refrigerated shelf diagrams)を木曜午後までに共有ポータルへ提出するよう指示しています。",
              "explainMarks": [
                [
                  "'upload revised refrigerated shelf diagrams to the shared portal'",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "改訂版の冷蔵棚配置図(revised refrigerated shelf diagrams)を木曜午後までに共有ポータルへ提出",
                  "answer"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Fourth-quarter revenue forecasts by department",
              "explain": "Wrong: Financial forecasts are not requested; managers need to submit aisle-checked shelf diagrams.",
              "jaExplain": "誤り: 部門別の第4四半期売上予測ではなく、通路幅を確認した棚割図の提出です。",
              "explainMarks": [
                [
                  "Financial forecasts are not requested",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "第4四半期売上予測ではなく",
                  "trap"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "f05-p4-10",
      "family": "f05-p4-10-maritime-pavilion-floorplan-tour",
      "part": 4,
      "range": [
        98,
        100
      ],
      "spoken_questions": true,
      "genre": "p4.genre.tour-guide",
      "audioSrc": "audio/toeic/mock05/f05-p4-10.mp3",
      "leadIn": "Questions 98 through 100 refer to the following tour guide's remarks and floor plan.",
      "accents": [
        "AU"
      ],
      "turns": [
        {
          "speaker": "Museum Guide",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Good afternoon, architects, and welcome to the restored Boatbuilding Pavilion at Cove Maritime Heritage Center. This timber hall was built in nineteen twelve using reclaimed jarrah beams from decommissioned piers."
        },
        {
          "speaker": "Museum Guide",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Before we explore the archive maps, we will start our walk-through in the exhibit space facing the harbor slipway that houses an active woodworking bench."
        },
        {
          "speaker": "Museum Guide",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Right now, master shipwright Ms. Felicity Koster is steam-bending oak ribs for a heritage whaleboat there. Please stay behind the braided safety rope while her tools are in use."
        },
        {
          "speaker": "Museum Guide",
          "accent": "AU",
          "voiceKey": "AU-M2",
          "text": "Our walk wraps up at four o'clock, when refreshments and architectural blueprints of the hall's roof trusses will wait for everyone at the East Pier cafe courtyard."
        }
      ],
      "graphic": {
        "type": "floorplan",
        "badge": "PART 4 GRAPHIC · PAVILION FLOOR PLAN",
        "title": "Cove Maritime Heritage Center - Boatbuilding Pavilion",
        "subtitle": "Exhibit Bays & Waterfront Access",
        "columns": 3,
        "cells": [
          {
            "code": "Bay 1",
            "label": "Street Entrance · Model Hulls"
          },
          {
            "code": "Bay 2",
            "label": "Harbor Slipway · Sail Loft"
          },
          {
            "code": "Bay 3",
            "label": "Street Entrance · Woodworking Bench"
          },
          {
            "code": "Bay 4",
            "label": "Central Courtyard · Archive Maps"
          },
          {
            "code": "Bay 5",
            "label": "Harbor Slipway · Woodworking Bench"
          },
          {
            "code": "Bay 6",
            "label": "East Pier · Cafe Courtyard"
          }
        ],
        "highlightCell": 4,
        "footnote": "Please observe braided safety ropes around all live restoration demonstrations.",
        "bridgeNote": "The first stop faces the Harbor Slipway (eliminating Bay 1, Bay 3, Bay 4, and Bay 6) and houses an active Woodworking Bench (eliminating Bay 2, which is the Sail Loft). Only Bay 5 (Harbor Slipway · Woodworking Bench) matches both clues, and 'Bay 5' is never spoken.",
        "jaBridgeNote": "「ハーバー・スリップウェイ(Harbor Slipway)に面している（1・3・4・6除外）」＋「木工作業台(Woodworking Bench)がある（帆作業場の2除外）」の2条件を満たすのは、音声未発話の Bay 5 のみです。"
      },
      "remedialLessonId": "l4-graphic-intention",
      "questions": [
        {
          "id": "f05-q98",
          "family": "f05-q98-maritime-tour-audience",
          "number": 98,
          "evidenceTurn": 0,
          "prompt": "Who is most likely attending this tour?",
          "correctKey": "B",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "Good afternoon, architects... architectural blueprints of the hall's roof trusses",
          "skill": "p4.audience",
          "skillTag": "Audience Identification",
          "jaSkillTag": "聞き手の属性特定",
          "patternId": "p4.purpose-audience-speaker",
          "remedialLessonId": "l4-stamina-accents",
          "options": [
            {
              "key": "A",
              "text": "Apprentice wooden-boat builders",
              "explain": "Trap: Master shipwright Ms. Koster is demonstrating boatbuilding, while the visiting guests are addressed directly as architects.",
              "jaExplain": "罠: 木造船職人は実演する側であり、冒頭で建築家(architects)に向けて挨拶しています。",
              "explainMarks": [
                [
                  "visiting guests are addressed directly as architects",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "冒頭で建築家(architects)に向けて挨拶",
                  "cue"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A visiting group of architects",
              "explain": "Correct: The guide greets them directly as 'architects' and notes that architectural blueprints of the roof trusses await them afterward.",
              "jaExplain": "正解: 冒頭で建築家の皆さん(architects)と挨拶し、最後に屋根トラスの建築図面を用意していると案内しています。",
              "explainMarks": [
                [
                  "greets them directly as 'architects'",
                  "answer"
                ],
                [
                  "architectural blueprints of the roof trusses",
                  "cue"
                ]
              ],
              "jaExplainMarks": [
                [
                  "建築家の皆さん(architects)と挨拶",
                  "answer"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Commercial harbor pier inspectors",
              "explain": "Wrong: Decommissioned piers are mentioned only as the historical source of the 1912 timber beams.",
              "jaExplain": "誤り: 旧桟橋は1912年建築時の古材出どころとして出ただけで、桟橋点検員ではありません。",
              "explainMarks": [
                [
                  "historical source of the 1912 timber beams",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "桟橋点検員ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Local maritime museum donors",
              "explain": "Wrong: Donors are never mentioned; the visitors are specifically architects viewing the restored hall.",
              "jaExplain": "誤り: 寄付者向けではなく、修復された木造ホールを見学する建築家グループです。",
              "explainMarks": [
                [
                  "Donors are never mentioned",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "寄付者向けではなく",
                  "trap"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q99",
          "family": "f05-q99-maritime-graphic-bay",
          "number": 99,
          "evidenceTurn": 1,
          "prompt": "Look at the graphic. Where will the tour group begin its walk-through?",
          "correctKey": "D",
          "isGraphic": true,
          "isIntention": false,
          "evidence": "start our walk-through in the exhibit space facing the harbor slipway that houses an active woodworking bench.",
          "skill": "p4.graphic",
          "skillTag": "Floorplan Cross-Reference",
          "jaSkillTag": "図表照合（見取り図）",
          "patternId": "p4.graphic-crossref",
          "remedialLessonId": "l4-graphic-intention",
          "options": [
            {
              "key": "A",
              "text": "Bay 2",
              "explain": "Trap: Bay 2 faces the Harbor Slipway, but it is the Sail Loft rather than a woodworking bench.",
              "jaExplain": "罠: Bay 2 はスリップウェイに面していますが帆作業場(Sail Loft)で、木工作業台ではありません。",
              "explainMarks": [
                [
                  "Sail Loft rather than a woodworking bench",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "木工作業台ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "B",
              "text": "Bay 3",
              "explain": "Trap: Bay 3 has a Woodworking Bench, but it faces the Street Entrance instead of the Harbor Slipway.",
              "jaExplain": "罠: Bay 3 には木工作業台がありますが、通り側入口(Street Entrance)に面しています。",
              "explainMarks": [
                [
                  "faces the Street Entrance instead of the Harbor Slipway",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "通り側入口(Street Entrance)に面しています",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "Bay 4",
              "explain": "Wrong: Bay 4 holds Archive Maps, which the guide explicitly says they will visit AFTER the first stop.",
              "jaExplain": "誤り: Bay 4 の古地図アーカイブは最初の見学場所の後(Before we explore...)に回る場所です。",
              "explainMarks": [
                [
                  "visit AFTER the first stop",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "最初の見学場所の後(Before we explore...)に回る場所",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Bay 5",
              "explain": "Correct: Only Bay 5 faces the Harbor Slipway AND contains a Woodworking Bench where Ms. Koster is bending oak ribs.",
              "jaExplain": "正解: ハーバー・スリップウェイに面し、かつ木工作業台があるのは見取り図上の Bay 5 だけです。",
              "explainMarks": [
                [
                  "faces the Harbor Slipway AND contains a Woodworking Bench",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "ハーバー・スリップウェイに面し、かつ木工作業台があるのは見取り図上の Bay 5 だけ",
                  "answer"
                ]
              ]
            }
          ]
        },
        {
          "id": "f05-q100",
          "family": "f05-q100-maritime-four-oclock-next",
          "number": 100,
          "evidenceTurn": 3,
          "prompt": "What will be available for guests at 4:00 P.M.?",
          "correctKey": "A",
          "isGraphic": false,
          "isIntention": false,
          "evidence": "at four o'clock, when refreshments and architectural blueprints of the hall's roof trusses will be waiting for everyone at the East Pier cafe courtyard.",
          "skill": "p4.sequence",
          "skillTag": "Closing Sequence",
          "jaSkillTag": "終了後の予定",
          "patternId": "p4.speaker-next-sequence",
          "remedialLessonId": "l4-monologue-zones",
          "options": [
            {
              "key": "A",
              "text": "Refreshments and roof-truss blueprints",
              "explain": "Correct: At 4:00 PM at the East Pier cafe courtyard, refreshments and architectural blueprints of the hall's roof trusses will be waiting.",
              "jaExplain": "正解: 午後4時に東桟橋カフェ中庭で軽食と屋根トラスの建築図面が用意されています。",
              "explainMarks": [
                [
                  "refreshments and architectural blueprints of the hall's roof trusses",
                  "answer"
                ]
              ],
              "jaExplainMarks": [
                [
                  "軽食と屋根トラスの建築図面が用意されています",
                  "answer"
                ]
              ]
            },
            {
              "key": "B",
              "text": "A lecture by Ms. Felicity Koster",
              "explain": "Wrong: Ms. Koster is doing a live woodworking demonstration right now, not giving a 4:00 PM lecture.",
              "jaExplain": "誤り: コスター氏は現在実演中であり、4時の講演予定ではありません。",
              "explainMarks": [
                [
                  "not giving a 4:00 PM lecture",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "4時の講演予定ではありません",
                  "trap"
                ]
              ]
            },
            {
              "key": "C",
              "text": "A harbor cruise aboard a whaleboat",
              "explain": "Trap: The heritage whaleboat is currently under restoration (oak ribs being steam-bent), not taking guests on a cruise.",
              "jaExplain": "罠: 捕鯨船は今まさに肋材を曲げて修復中であり、クルーズ運航ではありません。",
              "explainMarks": [
                [
                  "currently under restoration",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "今まさに肋材を曲げて修復中",
                  "trap"
                ]
              ]
            },
            {
              "key": "D",
              "text": "Souvenir jarrah timber samples",
              "explain": "Wrong: Reclaimed jarrah beams form the 1912 hall structure; no timber souvenirs are offered.",
              "jaExplain": "誤り: ジャラ材は1912年建築の構造梁であり、記念品の配布はありません。",
              "explainMarks": [
                [
                  "no timber souvenirs are offered",
                  "trap"
                ]
              ],
              "jaExplainMarks": [
                [
                  "記念品の配布はありません",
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
