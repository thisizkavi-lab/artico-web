// Auto-compiled verified Artico TOEIC bank module. Zero em dashes.
export const FORM = {
  "id": "diagnostic-30",
  "code": "DIAG-30",
  "title": "30-Question First-Session Diagnostic",
  "jaTitle": "30問 初回診断チェック",
  "listening": {
    "part1": [
      {
        "id": "diag-p1-q01",
        "part": 1,
        "family": "diag-p1-01-office-laptop-typing",
        "number": 1,
        "audioSrc": "audio/toeic/diag30/diag-p1-q01.m4a",
        "accents": [
          "US"
        ],
        "voiceKey": "US-F",
        "skill": "Active Action vs. Action-Phase & Associated-Object Traps",
        "evidence": "Single woman seated on a blue bench typing with both hands on a keyboard on a small round white table",
        "correctKey": "C",
        "remedialLessonId": "l1-photo-aspect",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-diag-01.jpg",
          "alt": "A woman in a black long-sleeved collared shirt and black pants seated on a blue bench beside two patterned cushions, typing with both hands on a laptop keyboard on a small round white table in a bright sunlit office with tall windows and an empty teal armchair on the left.",
          "credit": "Photo: wocintechchat.com (CC BY 2.0, Wikimedia Commons)",
          "sceneType": "1-Person Office Action",
          "jaSceneType": "1人物のオフィス動作",
          "focusChecklist": [
            "People count: Only 1 woman is in the bright office; the teal chair by the window is empty.",
            "Hands and action: Both hands are actively typing on the blue keyboard of a tablet-laptop on the round table.",
            "Attire state: She is already wearing a black shirt and wristwatch (putting on = false; no coffee mug or phone in hand)."
          ],
          "jaFocusChecklist": [
            "人物数: 明るいオフィス内に女性は1人だけ。窓際の青い椅子は空席です。",
            "手元の動作: 丸いテーブル上のキーボードを両手で入力中。カップや電話は持っていません。",
            "着用状態: 黒いシャツと腕時計はすでに着用済み（putting on ではなく wearing）。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Wocintech_(microsoft)_-_15.jpg (CC BY 2.0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "A woman is putting on a black shirt beside a window.",
            "aspectTag": "Action-Phase Trap",
            "jaAspectTag": "動作の段階ひっかけ",
            "explain": "Wrong: 'Putting on' describes the action of getting dressed, whereas she is already wearing the black shirt and typing at the table.",
            "jaExplain": "誤り: putting on は「今まさに袖を通している（身につける）動作」。黒いシャツはすでに着用済み(wearing)で、両手はキーボードの上にあります。"
          },
          {
            "key": "B",
            "text": "Two coworkers are reviewing a document on a bench.",
            "aspectTag": "Non-Existent Agent Trap",
            "jaAspectTag": "写っていない人物のひっかけ",
            "explain": "Wrong: The woman is working completely alone on the blue bench, and no printed document appears on the table.",
            "jaExplain": "誤り: 青いベンチに座っているのは女性1人だけで、同僚も紙の書類も写っていません。"
          },
          {
            "key": "C",
            "text": "A woman is typing on a keyboard at a round table.",
            "aspectTag": "Key · Active Action",
            "jaAspectTag": "正解 · 焦点動作",
            "explain": "Correct: Matches the seated woman using both hands to type on the keyboard resting on the small round white table.",
            "jaExplain": "正解: 丸い白いテーブルの上のキーボードを両手で打っている女性の姿と正確に一致します。"
          },
          {
            "key": "D",
            "text": "A woman is holding a coffee mug near an armchair.",
            "aspectTag": "Associated-Object Trap",
            "jaAspectTag": "写っている物からの連想ひっかけ",
            "explain": "Wrong: Although an empty teal armchair stands near the windows on the left, there is no coffee mug anywhere in the room.",
            "jaExplain": "誤り: 左奥に空のアームチェアは見えますが、コーヒーカップは写真のどこにもなく、女性はベンチで入力作業中です。"
          }
        ]
      },
      {
        "id": "diag-p1-q02",
        "part": 1,
        "family": "diag-p1-02-empty-conference-room",
        "number": 2,
        "audioSrc": "audio/toeic/diag30/diag-p1-q02.m4a",
        "accents": [
          "UK"
        ],
        "voiceKey": "UK-M",
        "skill": "0-Person 'being' Trap vs. Resultative Passive State",
        "evidence": "Empty sunlit conference room with matching dark chairs neatly lined up along both sides of a long white table and zero people",
        "correctKey": "B",
        "remedialLessonId": "l1-photo-aspect",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-diag-02.jpg",
          "alt": "An empty sunlit modern conference room with hardwood floors, a long white rectangular table down the center, ten dark upholstered chairs neatly arranged along both sides, a round black-rimmed tray holding a small potted plant and a cup of pencils in the middle, three tall dark-framed back windows looking onto a brick building, and a white storage cabinet with a potted plant in the right corner.",
          "credit": "Photo: Breather breather (CC0, Wikimedia Commons)",
          "sceneType": "0-Person Empty Scene",
          "jaSceneType": "人物ゼロの室内写真",
          "focusChecklist": [
            "People count: ZERO people in the room or outside the windows -> reject any 'are being + p.p.' statement immediately.",
            "Furniture state: Dark chairs are already lined up neatly on both sides of the long white table.",
            "Tabletop and windows: Only a round tray with a tiny plant and pencils sits on the table; all windows are bare with no pulled blinds."
          ],
          "jaFocusChecklist": [
            "人物数: 0人。無人写真では「are being + 過去分詞」が聞こえた瞬間に除外します。",
            "家具の状態: 長い白いテーブルの両側に黒い椅子が整然とすでに並んでいます（have been arranged）。",
            "机上と窓の確認: 机の上にあるのは中央のトレイ（小鉢と鉛筆立て）のみで、PCはなく窓にブラインドも下りていません。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Minimalist_meeting_room_(Unsplash).jpg (CC0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "Chairs are being arranged around a conference table.",
            "aspectTag": "0-Person \"being\" Trap",
            "jaAspectTag": "無人写真の being ひっかけ",
            "explain": "Wrong: 'Are being arranged' requires visible human workers moving chairs right now, yet zero people appear anywhere in the room.",
            "jaExplain": "誤り: 無人写真で最頻出の進行受動態トラップ。are being arranged は人が今まさに並べている最中を表すため、誰もいない写真では不正解です。"
          },
          {
            "key": "B",
            "text": "Chairs have been arranged along both sides of a long table.",
            "aspectTag": "Key · Resultative Passive",
            "jaAspectTag": "正解 · 完了受動態（状態）",
            "explain": "Correct: Present perfect passive 'have been arranged' accurately captures the completed, orderly rows of dark chairs along both sides of the white table.",
            "jaExplain": "正解: 完了受動態 have been arranged により、人物がいなくても「長いテーブルの両側に椅子が整然と配置された状態」を正確に表しています。"
          },
          {
            "key": "C",
            "text": "Window blinds have been pulled down across the glass.",
            "aspectTag": "Background Distortion",
            "jaAspectTag": "背景の事実違い",
            "explain": "Wrong: All three tall back windows and the right-side window are completely uncovered, showing bright daylight and the brick building outside.",
            "jaExplain": "誤り: 奥の3枚の大きな窓にも右側の窓にもブラインドは下ろされておらず、外のレンガ造りの建物が見えています。"
          },
          {
            "key": "D",
            "text": "Laptops have been set out at every seat in the room.",
            "aspectTag": "Object Fabrication Trap",
            "jaAspectTag": "写っていない物のひっかけ",
            "explain": "Wrong: The long white tabletop is bare except for the central black-rimmed tray holding a small plant and a cup of pencils.",
            "jaExplain": "誤り: テーブルの上には中央のトレイ（小さな鉢植えと鉛筆立て）が置かれているだけで、ノートPCは1台も置かれていません。"
          }
        ]
      }
    ],
    "part2": [
      {
        "id": "diag-q03",
        "family": "diag-p2-billing-rollout-indirect",
        "number": 3,
        "part": 2,
        "skill": "p2.indirect-reply",
        "skillTag": "WH-Question Indirect Deferral",
        "jaSkillTag": "WH疑問文に対する間接応答（別担当者への案内）",
        "errorTag": "Indirect Deferral Response",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/diagnostic/diag-q03.m4a",
        "promptText": "When will the upgraded billing software go live on the accounting terminals?",
        "promptAccent": "US",
        "promptVoiceKey": "US-F",
        "replyVoiceKey": "UK-M",
        "accents": [
          "US",
          "UK"
        ],
        "promptCategory": "WH-Question (When)",
        "jaPromptCategory": "WH疑問文 (When: 時期)",
        "indirectPattern": "Defer to Decision-Maker",
        "jaIndirectPattern": "担当者への確認案内（間接回答）",
        "evidence": "When will the upgraded billing software go live -> Check with Raj in IT; he pushed back the rollout this morning.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The commuter rail leaves from Terminal Four.",
            "trapTag": "Polysemy Echo (terminal)",
            "explain": "Trap: Repeats 'terminal' in its transit-station meaning, whereas the prompt asks about computer accounting terminals.",
            "jaExplain": "罠: 質問の accounting terminals（会計端末）の terminal を駅のターミナルにすり替えた多義語エコー罠です。"
          },
          {
            "key": "B",
            "text": "Check with Raj in IT; he pushed back the rollout this morning.",
            "trapTag": "Key · Indirect Deferral",
            "explain": "Correct: Indirectly answers the 'When' question by directing the speaker to the IT lead who just rescheduled the software launch.",
            "jaExplain": "正解: 稼働時期の質問に対し、今朝スケジュールを延期したIT担当のRajに確認するよう案内する自然な間接応答です。"
          },
          {
            "key": "C",
            "text": "Yes, all the invoices have been billed already.",
            "trapTag": "Yes/No on WH + Root Echo (bill)",
            "explain": "Trap: Answers a 'When' question with 'Yes' and echoes 'billing' as 'billed' about invoices rather than software timing.",
            "jaExplain": "罠: Whenの疑問文にYesで答えているうえ、billingと同語源のbilledを使って請求書処理の話にずらしています。"
          }
        ]
      },
      {
        "id": "diag-q04",
        "family": "diag-p2-lease-negative-polarity",
        "number": 4,
        "part": 2,
        "skill": "p2.negative-polarity",
        "skillTag": "Negative Question Fact Polarity",
        "jaSkillTag": "否定疑問文の事実ベース極性 (No = まだ)",
        "errorTag": "Negative Question L1 Polarity Trap",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/diagnostic/diag-q04.m4a",
        "promptText": "Didn't the courier drop off the signed lease agreement before noon?",
        "promptAccent": "AU",
        "promptVoiceKey": "AU-F",
        "replyVoiceKey": "CA-M",
        "accents": [
          "AU",
          "CA"
        ],
        "promptCategory": "Negative Question (Didn't...)",
        "jaPromptCategory": "否定疑問文 (Didn't...)",
        "indirectPattern": "Negative Fact Starts With No",
        "jaIndirectPattern": "否定の事実はNoで応答",
        "evidence": "Didn't the courier drop off the signed lease -> No, bridge traffic held up the van until two.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Yes, it still has not arrived at reception.",
            "trapTag": "Japanese L1 Polarity Trap",
            "explain": "Trap: Pairs 'Yes' with a negative outcome ('has not arrived'), mimicking Japanese 'hai, mada desu' instead of English fact-based polarity.",
            "jaExplain": "罠: 日本語の「はい、まだ届いていません」を直訳した極性ミス。英語では未着という否定の事実には必ずNoを使います。"
          },
          {
            "key": "B",
            "text": "He signed up for the afternoon fitness class.",
            "trapTag": "Morphological Echo (signed / signed up)",
            "explain": "Trap: Echoes 'signed' inside the unrelated phrasal verb 'signed up for' about a gym class rather than a lease contract.",
            "jaExplain": "罠: signed lease（署名済み賃貸契約）のsignedを、フィットネス講座の申し込み(signed up)にすり替えた誤答です。"
          },
          {
            "key": "C",
            "text": "No, bridge traffic held up the van until two.",
            "trapTag": "Key · Fact-Based Polarity",
            "explain": "Correct: Begins with 'No' because the courier did NOT arrive before noon, and explains the traffic delay until 2:00 P.M.",
            "jaExplain": "正解: 正午までに届かなかったという否定の事実に対してNoで正しく答え、橋の渋滞で2時まで遅れた理由を添えています。"
          }
        ]
      },
      {
        "id": "diag-q05",
        "family": "diag-p2-reception-alternative",
        "number": 5,
        "part": 2,
        "skill": "p2.alternative-question",
        "skillTag": "Alternative Question Functional Criterion",
        "jaSkillTag": "選択疑問文 (A or B) の条件基準による応答",
        "errorTag": "Alternative Question Yes/No Trap",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/diagnostic/diag-q05.m4a",
        "promptText": "Would you rather book the courtyard terrace or the mezzanine lounge for Friday's client reception?",
        "promptAccent": "UK",
        "promptVoiceKey": "UK-M",
        "replyVoiceKey": "US-F",
        "accents": [
          "UK",
          "US"
        ],
        "promptCategory": "Alternative Question (A or B)",
        "jaPromptCategory": "選択疑問文 (A or B)",
        "indirectPattern": "Selection by Requirement",
        "jaIndirectPattern": "条件による選択（要件を満たす方を指定）",
        "evidence": "courtyard terrace or the mezzanine lounge -> Whichever space has a built-in sound system for the welcome remarks.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Whichever space has a built-in sound system for the welcome remarks.",
            "trapTag": "Key · Criterion-Based Choice",
            "explain": "Correct: Resolves the A-or-B venue choice naturally by naming the practical requirement (built-in audio) that decides between the two rooms.",
            "jaExplain": "正解: 2つの会場候補に対し「挨拶用の音響設備が備わっている方」という明確な選定基準で答える自然な応答です。"
          },
          {
            "key": "B",
            "text": "Yes, I finished reading that book over the weekend.",
            "trapTag": "Yes/No Trap + Polysemy (book)",
            "explain": "Trap: Both wrongly uses 'Yes' for an A-or-B choice and twists the verb 'book' (reserve) into the noun 'book' (reading material).",
            "jaExplain": "罠: 選択疑問文にYesで答えたうえ、動詞のbook（予約する）を名詞の「本」にすり替えた二重トラップです。"
          },
          {
            "key": "C",
            "text": "The reception desk closes every evening at six.",
            "trapTag": "Word-Meaning Shift (reception)",
            "explain": "Trap: Shifts 'client reception' (a hosted networking event) to 'reception desk' (a front office counter).",
            "jaExplain": "罠: 顧客レセプション（懇親会）のreceptionを、ビルの受付カウンター(reception desk)にすり替えています。"
          }
        ]
      },
      {
        "id": "diag-q06",
        "family": "diag-p2-manual-statement-echo",
        "number": 6,
        "part": 2,
        "skill": "p2.statement-response",
        "skillTag": "Declarative Statement Problem-Action Reply",
        "jaSkillTag": "平叙文の問題提起に対する解決アクション応答",
        "errorTag": "Statement Homophone & Echo Trap",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/diagnostic/diag-q06.m4a",
        "promptText": "The binder of laboratory safety rules on the breakroom counter is completely out of date.",
        "promptAccent": "CA",
        "promptVoiceKey": "CA-F",
        "replyVoiceKey": "US-M",
        "accents": [
          "CA",
          "US"
        ],
        "promptCategory": "Declarative Statement",
        "jaPromptCategory": "平叙文（問題指摘）",
        "indirectPattern": "Offer Immediate Remediation",
        "jaIndirectPattern": "問題解決の申し出による応答",
        "evidence": "binder of laboratory safety rules ... out of date -> I'll print the revised April edition right after lunch.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "We counted fourteen chairs around the conference table.",
            "trapTag": "Near-Homophone Echo (counter / counted)",
            "explain": "Trap: Plays on the sound similarity between 'counter' (surface) and 'counted' (tallied) with an unrelated furniture count.",
            "jaExplain": "罠: counter（カウンター）と音の似たcounted（数えた）で引っかける、会議室の椅子に関する無関係な応答です。"
          },
          {
            "key": "B",
            "text": "The dinner date was moved to next Saturday.",
            "trapTag": "Idiom Fragment Echo (out of date / date)",
            "explain": "Trap: Pulls 'date' out of the idiom 'out of date' (obsolete) and turns it into a social calendar appointment.",
            "jaExplain": "罠: out of date（古くなった・最新ではない）という熟語のdateだけを切り取り、食事の日程変更の話にすり替えています。"
          },
          {
            "key": "C",
            "text": "I'll print the revised April edition right after lunch.",
            "trapTag": "Key · Practical Fix",
            "explain": "Correct: Directly resolves the outdated safety binder by offering to print the newly revised April version after lunch.",
            "jaExplain": "正解: 古くなった安全規定バインダーの問題を受け、昼食後に4月改訂版を印刷すると申し出る自然な応答です。"
          }
        ]
      }
    ],
    "part3": [
      {
        "id": "diag-p3-01",
        "family": "diag-p3-signage-reprint-courier",
        "part": 3,
        "range": [
          7,
          9
        ],
        "audioSrc": "audio/toeic/diagnostic/diag-p3-01.m4a",
        "accents": [
          "US",
          "UK",
          "AU"
        ],
        "spoken_questions": true,
        "leadIn": "Listen to the following three-speaker workplace conversation and refer to the freight rate table for questions 7 through 9.",
        "remedialLessonId": "l3-intention-graphics",
        "turns": [
          {
            "speaker": "Diane",
            "accent": "US",
            "voiceKey": "US-F",
            "text": "Callum and Sonia, thanks for stepping away from the press floor. We have an urgent reprint for the Maplewood Hotel lobby directory panels. Their property manager just renamed the conference mezzanine after our proofs were approved.",
            "note": "Q7 cause: Maplewood Hotel changed floor/mezzanine naming after proof approval.",
            "jaNote": "Q7根拠: 校正承認後にホテル側が会議用中二階（メザニン）の名称を変更したため再印刷が必要。"
          },
          {
            "speaker": "Callum",
            "accent": "UK",
            "voiceKey": "UK-M",
            "text": "I can swap the digital file and etch the aluminum plates right now, Diane. The tricky part is the courier deadline if the hotel expects them today.",
            "note": "Sets up Diane's question on same-day dispatch.",
            "jaNote": "当日発送の締切が課題である伏線。"
          },
          {
            "speaker": "Diane",
            "accent": "US",
            "voiceKey": "US-F",
            "text": "Wait, if you finish etching by ten thirty, can we still catch the one o'clock same-day pickup?",
            "note": "Prompts Callum's intention utterance in Turn 4.",
            "jaNote": "午後1時の当日便に間に合うか確認する質問。"
          },
          {
            "speaker": "Callum",
            "accent": "UK",
            "voiceKey": "UK-M",
            "text": "The protective clear sealant alone takes three hours to cure.",
            "note": "Q8 Intention: 10:30 + 3 hours = 1:30 P.M., missing the 1:00 P.M. cutoff.",
            "jaNote": "Q8意図問題根拠: 10時半に終わっても保護剤の乾燥に3時間かかるため、午後1時の当日締切には間に合わないという婉曲な否定。"
          },
          {
            "speaker": "Sonia",
            "accent": "AU",
            "voiceKey": "AU-F",
            "text": "That rules out same-day delivery then. Let me check the Keystone Express chart. Once the four aluminum panels are crated, the package weighs forty-eight kilograms, and the hotel's installation crew arrives at nine sharp tomorrow morning.",
            "note": "Q9 Graphic Bridge: 48 kg (fits 60 kg max) + needed before 9:00 A.M. tomorrow -> KX-20 (cutoff 3:30 P.M., Next Day by 8:30 A.M., NEVER spoken!).",
            "jaNote": "Q9図表照合根拠: 梱包後48kgで翌朝9時着工に間に合わせる必要があるため、3:30締切・60kgまで・翌朝8:30着のKX-20（音声未発話）が唯一適合。"
          },
          {
            "speaker": "Diane",
            "accent": "US",
            "voiceKey": "US-F",
            "text": "Book the overnight tier that gets there before nine, Sonia, and I'll call the hotel manager to confirm the early-morning handoff.",
            "note": "Confirms booking the pre-9:00 A.M. overnight service.",
            "jaNote": "翌朝9時前到着の翌日便手配を確定。"
          }
        ],
        "graphic": {
          "type": "table",
          "badge": "PART 3 GRAPHIC · COMMERCIAL FREIGHT TIERS",
          "title": "Keystone Express - Regional Freight Rate Sheet",
          "subtitle": "Crated Signage & Industrial Panels (Pickup from Workshop)",
          "headers": [
            "Service Code",
            "Pickup Cutoff",
            "Max Weight",
            "Delivery Window"
          ],
          "rows": [
            [
              "KX-10",
              "1:00 P.M.",
              "25 kg",
              "Same Day by 6:00 P.M."
            ],
            [
              "KX-20",
              "3:30 P.M.",
              "60 kg",
              "Next Day by 8:30 A.M."
            ],
            [
              "KX-30",
              "5:00 P.M.",
              "120 kg",
              "Next Day by Noon"
            ],
            [
              "KX-40",
              "6:30 P.M.",
              "200 kg",
              "Two Business Days"
            ]
          ],
          "highlightRow": 1,
          "footnote": "All rates include padded pallet strapping and electronic delivery confirmation.",
          "bridgeNote": "Same-day KX-10 (1:00 P.M. cutoff, 25 kg max) is ruled out by the 3-hour sealant cure and 48 kg crate weight. Because the hotel crew arrives at 9:00 A.M. tomorrow, KX-30 (by Noon) is too late, leaving KX-20 (60 kg max, Next Day by 8:30 A.M.).",
          "jaBridgeNote": "保護剤の3時間乾燥と梱包重量48kgで当日便KX-10は除外。翌朝9時開始の設置作業に間に合うのは翌朝8:30着・上限60kgのKX-20のみです（音声では番号未発話）。"
        },
        "questions": [
          {
            "id": "diag-q07",
            "family": "diag-p3-signage-cause",
            "number": 7,
            "skill": "p3.three-speaker",
            "skillTag": "3-Speaker Problem Cause",
            "jaSkillTag": "3名会話の問題原因把握",
            "errorTag": "Detail Cause Paraphrase",
            "remedialLessonId": "l3-lookahead-speakers",
            "prompt": "Why must the workshop reprint the hotel directory panels?",
            "isGraphic": false,
            "isIntention": false,
            "evidence": "Their property manager just renamed the conference mezzanine after our proofs were approved.",
            "correctKey": "D",
            "options": [
              {
                "key": "A",
                "text": "The aluminum sheets arrived scratched from the supplier.",
                "explain": "Wrong: No supplier defect is mentioned; Callum has aluminum plates ready to etch.",
                "jaExplain": "誤り: アルミ板の傷や仕入先不良の話は出ておらず、今すぐ加工できる状態です。"
              },
              {
                "key": "B",
                "text": "A typesetting error appeared on the first proof.",
                "explain": "Wrong: The original proofs had already been approved without error before the client changed a room name.",
                "jaExplain": "誤り: 最初の校正は承認済みであり、印刷所側の誤植ではありません。"
              },
              {
                "key": "C",
                "text": "Keystone Express misplaced the initial crate in transit.",
                "explain": "Wrong: The panels have not been shipped yet; Sonia is selecting a freight tier now.",
                "jaExplain": "誤り: 運送業者の紛失ではなく、今から配送便を選ぶ段階です。"
              },
              {
                "key": "D",
                "text": "The client changed a space name after approving the design.",
                "explain": "Correct: Paraphrases Diane's opening statement that the hotel property manager renamed the conference mezzanine after proof approval.",
                "jaExplain": "正解: 校正承認後にホテル側が会議用中二階（メザニン）の名称を変更したというDianeの説明の言い換えです。"
              }
            ]
          },
          {
            "id": "diag-q08",
            "family": "diag-p3-sealant-intention",
            "number": 8,
            "skill": "p3.speaker-intention",
            "skillTag": "Speaker Intention Implication",
            "jaSkillTag": "話者の意図問題（間接否定の読み取り）",
            "errorTag": "Speaker Intention Misread",
            "remedialLessonId": "l3-intention-graphics",
            "prompt": "What does Callum mean when he says, \"The protective clear sealant alone takes three hours to cure\"?",
            "isGraphic": false,
            "isIntention": true,
            "evidence": "if you finish etching by ten thirty, can we still catch the one o'clock same-day pickup? -> The protective clear sealant alone takes three hours to cure.",
            "correctKey": "A",
            "options": [
              {
                "key": "A",
                "text": "The panels will not be ready in time for the 1:00 P.M. pickup.",
                "explain": "Correct: Finishing etching at 10:30 plus three hours of curing reaches at least 1:30 P.M., indirectly telling Diane they will miss the 1:00 P.M. same-day cutoff.",
                "jaExplain": "正解: 10時半にエッチングを終えても乾燥だけで3時間かかるため（早くても午後1時半完了）、午後1時の当日集荷には間に合わないと婉曲に伝えています。"
              },
              {
                "key": "B",
                "text": "The studio should skip applying sealant to save time.",
                "explain": "Wrong: Callum states the mandatory drying constraint rather than proposing to omit the protective coat.",
                "jaExplain": "誤り: 保護コーティングを省略する提案ではなく、工程上どうしても必要な乾燥時間を示しています。"
              },
              {
                "key": "C",
                "text": "Sonia needs to purchase a faster-drying coating today.",
                "explain": "Wrong: Neither Callum nor Sonia mentions buying new materials; Sonia immediately shifts to overnight shipping.",
                "jaExplain": "誤り: 新しい速乾剤を買う話にはならず、Soniaはすぐ翌日便の検討へ切り替えています。"
              },
              {
                "key": "D",
                "text": "Etching the metal plates will take longer than expected.",
                "explain": "Wrong: Callum specifically cites the sealant curing stage after etching, not a delay in etching itself.",
                "jaExplain": "誤り: 時間を要するのはエッチング自体ではなく、その後の保護剤乾燥工程です。"
              }
            ]
          },
          {
            "id": "diag-q09",
            "family": "diag-p3-keystone-graphic-link",
            "number": 9,
            "skill": "p3.graphic-link",
            "skillTag": "Table Cross-Reference (Weight & Delivery Time)",
            "jaSkillTag": "図表照合（重量上限と到着時刻の二条件）",
            "errorTag": "Graphic Cross-Column Error",
            "remedialLessonId": "l3-intention-graphics",
            "prompt": "Look at the graphic. Which service code will Sonia most likely book?",
            "isGraphic": true,
            "isIntention": false,
            "evidence": "forty-eight kilograms, and the hotel's installation crew arrives at nine sharp tomorrow morning -> KX-20 (60 kg, Next Day by 8:30 A.M.)",
            "correctKey": "B",
            "options": [
              {
                "key": "A",
                "text": "KX-10",
                "explain": "Trap: KX-10 has a 1:00 P.M. cutoff (missed due to curing) and a 25 kg weight limit (exceeded by the 48 kg crate).",
                "jaExplain": "罠: KX-10は午後1時締切（乾燥で間に合わない）かつ上限25kg（梱包後48kgで超過）のため不可です。"
              },
              {
                "key": "B",
                "text": "KX-20",
                "explain": "Correct: Meets all constraints: 3:30 P.M. pickup cutoff, 60 kg capacity (handles 48 kg), and delivery by 8:30 A.M. tomorrow before the 9:00 A.M. installation crew.",
                "jaExplain": "正解: 3:30締切・上限60kg（48kg対応）・翌朝8:30着（9時設置に間に合う）の全条件を満たす唯一のコードです。"
              },
              {
                "key": "C",
                "text": "KX-30",
                "explain": "Trap: Handles 48 kg easily, but delivers by Noon tomorrow, which is three hours too late for the 9:00 A.M. installation.",
                "jaExplain": "罠: 重量は収まりますが翌日の正午到着となるため、朝9時の設置作業に間に合いません。"
              },
              {
                "key": "D",
                "text": "KX-40",
                "explain": "Wrong: Two-business-day transit misses tomorrow morning's installation completely.",
                "jaExplain": "誤り: 2営業日かかる便では翌朝9時の設置に間に合いません。"
              }
            ]
          }
        ]
      }
    ],
    "part4": [
      {
        "id": "diag-p4-01",
        "family": "diag-p4-refrigeration-schedule-pivot",
        "part": 4,
        "range": [
          10,
          12
        ],
        "audioSrc": "audio/toeic/diagnostic/diag-p4-01.m4a",
        "accents": [
          "CA"
        ],
        "spoken_questions": true,
        "leadIn": "Listen to the following voicemail message and refer to the service schedule for questions 10 through 12.",
        "remedialLessonId": "l4-graphic-intention",
        "turns": [
          {
            "speaker": "Trevor Brooks",
            "accent": "CA",
            "voiceKey": "CA-M",
            "text": "Good morning, Ms. Hayashi. This is Trevor Brooks calling from the dispatch desk at Frostguard Mechanical Services about your Thursday preventive maintenance lineup at Pinecrest Market.",
            "note": "Q10 Opening: Dispatch update for Thursday maintenance at Pinecrest Market.",
            "jaNote": "Q10根拠: 冷凍設備業者から木曜の定期点検スケジュール変更を伝える留守電。"
          },
          {
            "speaker": "Trevor Brooks",
            "accent": "CA",
            "voiceKey": "CA-M",
            "text": "We have to adjust two slots on the printed schedule we emailed earlier this week. First, because our morning technician was pulled away for an emergency leak at a regional hospital kitchen, we need to postpone the Produce Cooler humidity-valve check until Friday morning at eight thirty.",
            "note": "Pivot 1: Produce Cooler (R. Patel) moved to Friday morning.",
            "jaNote": "変更1: Produce Cooler の点検は金曜朝8時半へ延期。"
          },
          {
            "speaker": "Trevor Brooks",
            "accent": "CA",
            "voiceKey": "CA-M",
            "text": "On the bright side, the specialist assigned to replace the door gasket seal on your Bakery Freezer wrapped up his earlier job ahead of schedule. He can now arrive two hours earlier than listed, at eleven o'clock sharp.",
            "note": "Q11 Graphic Bridge: Bakery Freezer / Door Gasket Seal arrives at 11:00 A.M. -> L. Okafor (NEVER spoken aloud!).",
            "jaNote": "Q11図表照合根拠: Bakery Freezer（Door Gasket Seal）担当が2時間早まり11時到着 -> 表からL. Okaforを逆引き（音声未発話）。"
          },
          {
            "speaker": "Trevor Brooks",
            "accent": "CA",
            "voiceKey": "CA-M",
            "text": "Before ten forty-five, could your floor staff please clear any stacked delivery cartons out of the rear corridor so he can wheel his diagnostic cart straight up to the freezer doors? Please text our dispatch line to confirm that eleven works for you. Thanks.",
            "note": "Q12 Closing Request: Clear stacked delivery cartons from the rear corridor before 10:45 A.M.",
            "jaNote": "Q12根拠: 10時45分までに裏通路に積まれた配送用段ボールを片付けておくよう依頼。"
          }
        ],
        "graphic": {
          "type": "table",
          "badge": "PART 4 GRAPHIC · SERVICE SCHEDULE",
          "title": "Frostguard Mechanical - Thursday Inspection Lineup",
          "subtitle": "Client Site: Pinecrest Market (Original Schedule)",
          "headers": [
            "Time Slot",
            "Equipment Bay",
            "Inspection Task",
            "Lead Technician"
          ],
          "rows": [
            [
              "8:30 A.M.",
              "Produce Cooler",
              "Humidity Valves",
              "R. Patel"
            ],
            [
              "10:15 A.M.",
              "Dairy Case",
              "Thermostat Calibration",
              "D. Kowalski"
            ],
            [
              "1:00 P.M.",
              "Bakery Freezer",
              "Door Gasket Seal",
              "L. Okafor"
            ],
            [
              "3:15 P.M.",
              "Loading Dock Chiller",
              "Compressor Belt",
              "S. Navarro"
            ]
          ],
          "highlightRow": 2,
          "footnote": "Please allow clear 1.5-meter floor access in front of each refrigeration unit.",
          "bridgeNote": "Audio states that the specialist assigned to the 'Bakery Freezer' ('door gasket seal') will arrive two hours earlier than listed (1:00 P.M. -> 11:00 A.M.). Matching that row on the table identifies L. Okafor, whose name is never spoken.",
          "jaBridgeNote": "音声では Bakery Freezer（door gasket seal）担当が予定（午後1時）より2時間早く午前11時に到着すると案内。表の3行目から音声未発話の L. Okafor を特定します。"
        },
        "questions": [
          {
            "id": "diag-q10",
            "family": "diag-p4-voicemail-purpose",
            "number": 10,
            "skill": "p4.monologue-purpose",
            "skillTag": "Voicemail Opening Purpose",
            "jaSkillTag": "留守電メッセージ冒頭の目的把握",
            "errorTag": "Opening Purpose Misread",
            "remedialLessonId": "l4-monologue-zones",
            "prompt": "Why is Trevor Brooks calling Ms. Hayashi?",
            "isGraphic": false,
            "isIntention": false,
            "evidence": "adjust two slots on the printed schedule we emailed earlier this week",
            "correctKey": "C",
            "options": [
              {
                "key": "A",
                "text": "To report an emergency leak inside Pinecrest Market",
                "explain": "Trap: The emergency leak happened at a regional hospital kitchen, not at Pinecrest Market.",
                "jaExplain": "罠: 緊急の漏れが発生したのは地域の病院の厨房であり、Pinecrest Marketではありません。"
              },
              {
                "key": "B",
                "text": "To confirm payment for a replacement freezer unit",
                "explain": "Wrong: The message covers routine preventive maintenance and a gasket seal replacement, not buying a new freezer.",
                "jaExplain": "誤り: 新規冷凍庫の購入代金ではなく、定期点検とパッキン交換の日程変更連絡です。"
              },
              {
                "key": "C",
                "text": "To inform her of changes to Thursday's maintenance schedule",
                "explain": "Correct: Paraphrases Trevor's opening announcement that Frostguard must adjust two time slots on Thursday's preventive maintenance lineup.",
                "jaExplain": "正解: 木曜日の定期点検スケジュールから2枠の時間を変更する連絡という趣旨と一致します。"
              },
              {
                "key": "D",
                "text": "To ask for directions to the rear loading dock",
                "explain": "Wrong: Trevor already knows the layout and asks staff to clear the rear corridor before arrival.",
                "jaExplain": "誤り: 道順を尋ねているのではなく、裏通路の荷物を片付けておくよう依頼しています。"
              }
            ]
          },
          {
            "id": "diag-q11",
            "family": "diag-p4-schedule-revision",
            "number": 11,
            "skill": "p4.schedule-revision",
            "skillTag": "Schedule Revision + Table Lookup",
            "jaSkillTag": "予定変更の聞き取りと表照合",
            "errorTag": "Graphic Outdated-Row Trap",
            "remedialLessonId": "l4-graphic-intention",
            "prompt": "Look at the graphic. Which technician will arrive at 11:00 A.M. on Thursday?",
            "isGraphic": true,
            "isIntention": false,
            "evidence": "door gasket seal on your Bakery Freezer ... arrive two hours earlier than listed, at eleven o'clock sharp -> L. Okafor",
            "correctKey": "C",
            "options": [
              {
                "key": "A",
                "text": "R. Patel",
                "explain": "Trap: R. Patel handles the Produce Cooler humidity valves, which were postponed until Friday at 8:30 A.M.",
                "jaExplain": "罠: R. Patel担当のProduce Coolerは金曜朝8時30分に延期されました。"
              },
              {
                "key": "B",
                "text": "D. Kowalski",
                "explain": "Wrong: D. Kowalski is listed for the 10:15 A.M. Dairy Case slot, which was not moved to 11:00 A.M.",
                "jaExplain": "誤り: D. Kowalskiは10:15のDairy Case担当で、11時への変更対象ではありません。"
              },
              {
                "key": "C",
                "text": "L. Okafor",
                "explain": "Correct: The table assigns L. Okafor to the Bakery Freezer door gasket seal at 1:00 P.M., and audio moves that exact slot two hours earlier to 11:00 A.M.",
                "jaExplain": "正解: 表のBakery Freezer（Door Gasket Seal）担当であるL. Okaforが、1時から2時間前倒しされ11時に到着します。"
              },
              {
                "key": "D",
                "text": "S. Navarro",
                "explain": "Wrong: S. Navarro is scheduled at 3:15 P.M. for the Loading Dock Chiller compressor belt.",
                "jaExplain": "誤り: S. Navarroは3:15のLoading Dock Chiller担当で、変更の対象として挙げられていません。"
              }
            ]
          },
          {
            "id": "diag-q12",
            "family": "diag-p4-corridor-action",
            "number": 12,
            "skill": "p4.closing-action",
            "skillTag": "Closing Listener Action Request",
            "jaSkillTag": "末尾の聞き手への依頼事項",
            "errorTag": "Closing Instruction Miss",
            "remedialLessonId": "l4-monologue-zones",
            "prompt": "What does the speaker ask store staff to do before 10:45 A.M.?",
            "isGraphic": false,
            "isIntention": false,
            "evidence": "clear any stacked delivery cartons out of the rear corridor so he can wheel his diagnostic cart straight up to the freezer doors",
            "correctKey": "A",
            "options": [
              {
                "key": "A",
                "text": "Move boxes out of a back hallway",
                "explain": "Correct: Paraphrases 'clear any stacked delivery cartons out of the rear corridor' so the technician can roll in his diagnostic cart.",
                "jaExplain": "正解: 裏通路に積まれた配送用段ボール(stacked delivery cartons)を片付けるよう頼んでいる内容の言い換えです。"
              },
              {
                "key": "B",
                "text": "Unload perishable bakery goods from the freezer",
                "explain": "Wrong: Trevor asks for floor clearance outside the freezer doors, not emptying the items inside.",
                "jaExplain": "誤り: 冷凍庫の中身を空にする指示ではなく、扉前の通路スペースを空ける依頼です。"
              },
              {
                "key": "C",
                "text": "Email a revised copy of the maintenance schedule",
                "explain": "Trap: Frostguard emailed the original schedule earlier this week; Ms. Hayashi is asked to send a text confirmation, not email a schedule.",
                "jaExplain": "罠: 今週初めに予定表をメールしたのは業者側であり、Hayashi氏への依頼はテキストでの確認返信と通路の片付けです。"
              },
              {
                "key": "D",
                "text": "Unlock the hospital delivery entrance",
                "explain": "Trap: Echoes 'hospital' from the explanation of the morning technician's emergency job.",
                "jaExplain": "罠: 病院は別の緊急対応先であり、自店の施錠とは無関係です。"
              }
            ]
          }
        ]
      }
    ]
  },
  "reading": {
    "part5": [
      {
        "id": "diag-q13",
        "family": "diag-p5-wordform-reliability",
        "number": 13,
        "part": 5,
        "skill": "p5.word-form",
        "skillTag": "Noun Slot After Article + Adjective",
        "jaSkillTag": "冠詞＋形容詞の後ろの名詞選択（品詞問題）",
        "errorTag": "Word-Form Suffix Confusion",
        "remedialLessonId": "r5-clause-skeleton",
        "sentence": "Commuter surveys praised the regional rail operator for the consistent ------- of its winter express timetable.",
        "l1Trap": "The determiner 'the' plus adjective 'consistent' before 'of' strictly opens a NOUN slot. Do not stop at the adjective 'reliable' just because it sounds familiar with 'consistent'.",
        "jaL1Trap": "冠詞 the ＋形容詞 consistent の後ろで前置詞 of の前に置けるのは名詞のみ。consistent に釣られて形容詞 reliable や副詞 reliably を選ばないよう品詞枠を確認します。",
        "evidence": "for the consistent ------- of its winter express timetable",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "Commuter surveys"
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "本動詞",
            "text": "praised"
          },
          {
            "role": "object",
            "label": "Object",
            "jaLabel": "目的語",
            "text": "the regional rail operator"
          },
          {
            "role": "modifier",
            "label": "Prep + Det + Adj",
            "jaLabel": "前置詞＋冠詞＋形容詞",
            "text": "for the consistent"
          },
          {
            "role": "blank",
            "label": "Noun Slot",
            "jaLabel": "名詞スロット",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Of-Phrase",
            "jaLabel": "of句",
            "text": "of its winter express timetable."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "reliable",
            "tag": "Adjective Trap",
            "explain": "Wrong: An adjective leaves the noun phrase 'the consistent ___ of ...' without a head noun.",
            "jaExplain": "誤り: 形容詞 reliable では the consistent の後ろに中心となる名詞が欠落します。"
          },
          {
            "key": "B",
            "text": "reliably",
            "tag": "Adverb Trap",
            "explain": "Wrong: An adverb cannot serve as the object of the preposition 'for' or be modified by 'the consistent'.",
            "jaExplain": "誤り: 副詞 reliably は冠詞＋形容詞に続けて前置詞 for の目的語に置けません。"
          },
          {
            "key": "C",
            "text": "reliability",
            "tag": "Key · Noun",
            "explain": "Correct: Abstract noun completing 'the consistent reliability of its winter express timetable'.",
            "jaExplain": "正解: 「一貫した信頼性」という名詞句を完成させる抽象名詞 reliability が適切です。"
          },
          {
            "key": "D",
            "text": "rely",
            "tag": "Verb Trap",
            "explain": "Wrong: Base verb cannot occupy a noun slot after 'the consistent'.",
            "jaExplain": "誤り: 動詞原形 rely は名詞スロットには入れられません。"
          }
        ]
      },
      {
        "id": "diag-q14",
        "family": "diag-p5-conj-vs-prep-although",
        "number": 14,
        "part": 5,
        "skill": "p5.connector",
        "skillTag": "Subordinating Conjunction (+ S+V) vs. Preposition (+ NP)",
        "jaSkillTag": "従属接続詞 (+S+V) と前置詞 (+名詞句) の識別",
        "errorTag": "Preposition vs. Conjunction Trap",
        "remedialLessonId": "r5-prep-conj-matrix",
        "sentence": "------- an unexpected shortage of packaging timber delayed outbound pallets, regional depots still fulfilled ninety-six percent of retail orders on time.",
        "l1Trap": "Because 'Although' and 'Despite' share the same Japanese meaning, scan for a finite verb first: 'shortage ... delayed' is a full S+V clause, so prepositions ('Despite', 'Regardless of', 'Because of') are syntactically impossible.",
        "jaL1Trap": "Although と Despite は訳が似ていますが、直後に主語 an unexpected shortage と本動詞 delayed を含む完全な節があるため、前置詞3つは文法的に不可となり接続詞 Although が確定します。",
        "evidence": "an unexpected shortage of packaging timber delayed outbound pallets",
        "chunks": [
          {
            "role": "blank",
            "label": "Conjunction Slot",
            "jaLabel": "接続詞スロット",
            "text": "-------"
          },
          {
            "role": "subject",
            "label": "Subordinate S + V",
            "jaLabel": "従属節 S+V",
            "text": "an unexpected shortage of packaging timber delayed outbound pallets,"
          },
          {
            "role": "subject",
            "label": "Main Subject",
            "jaLabel": "主節の主語",
            "text": "regional depots"
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "主節の動詞",
            "text": "still fulfilled"
          },
          {
            "role": "object",
            "label": "Object + Time",
            "jaLabel": "目的語・時",
            "text": "ninety-six percent of retail orders on time."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Although",
            "tag": "Key · Conjunction (+ S+V)",
            "explain": "Correct: Concessive conjunction governing the full clause 'an unexpected shortage ... delayed outbound pallets' to contrast with on-time fulfillment.",
            "jaExplain": "正解: S+V の節を従え、遅延があったにもかかわらず96%を期日通り納入したという譲歩関係を表す接続詞 Although です。"
          },
          {
            "key": "B",
            "text": "Despite",
            "tag": "Preposition (+ NP) Trap",
            "explain": "Wrong: 'Despite' is a preposition and cannot be followed by a finite clause containing the verb 'delayed'.",
            "jaExplain": "誤り: 前置詞 Despite の後ろには名詞句しか置けず、本動詞 delayed を含む節は続けられません。"
          },
          {
            "key": "C",
            "text": "Regardless of",
            "tag": "Prepositional Phrase Trap",
            "explain": "Wrong: Prepositional phrase takes a noun phrase object, never a subject + finite verb clause.",
            "jaExplain": "誤り: 前置詞句 Regardless of は完全な節を直接導くことができません。"
          },
          {
            "key": "D",
            "text": "Because of",
            "tag": "Preposition + Cause Mismatch",
            "explain": "Wrong: Fails both syntax (preposition before a clause) and logic (a shortage did not cause 96% on-time fulfillment).",
            "jaExplain": "誤り: 前置詞のため節を取れないうえ、原因・結果の意味も逆になります。"
          }
        ]
      },
      {
        "id": "diag-q15",
        "family": "diag-p5-sva-archive-modifier",
        "number": 15,
        "part": 5,
        "skill": "p5.subject-verb-agreement",
        "skillTag": "Subject-Verb Agreement Across Post-Modifier",
        "jaSkillTag": "前置詞句を挟んだ単数主語と動詞の一致",
        "errorTag": "Modifier Attraction Agreement Trap",
        "remedialLessonId": "r5-clause-skeleton",
        "sentence": "A comprehensive archive of engineering blueprints and municipal permits ------- housed in the climate-controlled vault on Level 2.",
        "l1Trap": "Plural nouns right before the blank ('blueprints and municipal permits') sit inside an 'of' modifier. Strip the modifier to reveal the singular head subject 'A comprehensive archive', which requires singular 'is'.",
        "jaL1Trap": "空欄直前の blueprints and municipal permits は of 以下の修飾句。真の主語は単数名詞 A comprehensive archive なので単数動詞 is を選びます。",
        "evidence": "A comprehensive archive of engineering blueprints and municipal permits ------- housed",
        "chunks": [
          {
            "role": "subject",
            "label": "Singular Head Subject",
            "jaLabel": "単数の核主語",
            "text": "A comprehensive archive"
          },
          {
            "role": "modifier",
            "label": "Of-Modifier (Ignore for S-V)",
            "jaLabel": "of修飾句（数の一致に無関係）",
            "text": "of engineering blueprints and municipal permits"
          },
          {
            "role": "blank",
            "label": "Singular Auxiliary",
            "jaLabel": "単数助動詞スロット",
            "text": "-------"
          },
          {
            "role": "verb",
            "label": "Past Participle",
            "jaLabel": "過去分詞",
            "text": "housed in the climate-controlled vault on Level 2."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "are",
            "tag": "Plural Attraction Trap",
            "explain": "Wrong: Plural 'are' mistakenly agrees with the objects of 'of' ('blueprints and permits') instead of singular 'archive'.",
            "jaExplain": "誤り: 修飾句内の複数名詞に引きずられた誤答。核主語 archive は単数です。"
          },
          {
            "key": "B",
            "text": "is",
            "tag": "Key · Singular Present Passive",
            "explain": "Correct: Matches singular head subject 'A comprehensive archive' and forms the present stative passive 'is housed'.",
            "jaExplain": "正解: 単数主語 A comprehensive archive に一致し、現在の保管状態を表す is (housed) が正解です。"
          },
          {
            "key": "C",
            "text": "were",
            "tag": "Plural Past Trap",
            "explain": "Wrong: Plural past verb clashes with both singular 'archive' and the present factual location statement.",
            "jaExplain": "誤り: 複数形かつ過去形のため、単数主語および現在の施設案内文と合いません。"
          },
          {
            "key": "D",
            "text": "have been",
            "tag": "Plural Perfect Trap",
            "explain": "Wrong: Plural perfect auxiliary 'have been' disagrees with singular 'A comprehensive archive'.",
            "jaExplain": "誤り: 複数用の完了助動詞 have been は単数主語 archive と一致しません。"
          }
        ]
      },
      {
        "id": "diag-q16",
        "family": "diag-p5-passive-participle-vouchers",
        "number": 16,
        "part": 5,
        "skill": "p5.participle",
        "skillTag": "Post-Nominal Passive Participle Modifier",
        "jaSkillTag": "名詞を後置修飾する過去分詞（受動関係）",
        "errorTag": "Active vs. Passive Participle Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "All travel expense vouchers ------- without an itemized merchant receipt will be returned to the originating branch for revision.",
        "l1Trap": "The main verb is already 'will be returned', so the blank is a modifier for 'vouchers'. Because vouchers ARE submitted (passive, with no direct object after the blank), choose the past participle 'submitted', not 'submitting'.",
        "jaL1Trap": "本動詞 will be returned が既にあるため空欄は名詞 vouchers を後ろから修飾する分詞。伝票は「提出される」受動側で後ろに目的語もないため過去分詞 submitted を選びます。",
        "evidence": "All travel expense vouchers ------- without an itemized merchant receipt will be returned",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "All travel expense vouchers"
          },
          {
            "role": "blank",
            "label": "Passive Participle",
            "jaLabel": "過去分詞スロット",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Condition Modifier",
            "jaLabel": "付帯条件",
            "text": "without an itemized merchant receipt"
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "本動詞",
            "text": "will be returned to the originating branch for revision."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "submit",
            "tag": "Double Finite Verb Trap",
            "explain": "Wrong: Placing finite verb 'submit' creates two unlinked main verbs alongside 'will be returned'.",
            "jaExplain": "誤り: 動詞の原形/現在形 submit を入れると、1文に接続詞なしで本動詞が2つ並んでしまいます。"
          },
          {
            "key": "B",
            "text": "submitting",
            "tag": "Active Participle Trap",
            "explain": "Wrong: Present participle 'submitting' is active and transitive; expense vouchers do not submit something else.",
            "jaExplain": "誤り: 現在分詞 submitting は能動の意味になり、後ろに目的語もないため不適です。"
          },
          {
            "key": "C",
            "text": "submitted",
            "tag": "Key · Past Participle",
            "explain": "Correct: Reduced passive relative clause ('which are submitted') modifying 'All travel expense vouchers'.",
            "jaExplain": "正解: 「明細付きの領収書なしで提出された経費伝票」を表す受動の過去分詞 submitted が正解です。"
          },
          {
            "key": "D",
            "text": "submission",
            "tag": "Noun Trap",
            "explain": "Wrong: Adding noun 'submission' after 'vouchers' produces an ungrammatical compound before 'without'.",
            "jaExplain": "誤り: 名詞 submission では vouchers との文法的なつながりが成り立ちません。"
          }
        ]
      },
      {
        "id": "diag-q17",
        "family": "diag-p5-polysemy-observe-regulations",
        "number": 17,
        "part": 5,
        "skill": "p5.workplace-polysemy",
        "skillTag": "Workplace Polysemy (observe = comply with)",
        "jaSkillTag": "ビジネス多義語 (observe = 規則を遵守する)",
        "errorTag": "Primary-Gloss Polysemy Trap",
        "remedialLessonId": "r5-transitivity-nouns",
        "sentence": "Outside technicians entering the clean-room assembly bay must strictly ------- all electrostatic-discharge regulations outlined in Section 4.",
        "l1Trap": "Japanese learners often map 'observe' only to 'kansatsu suru' (watch), overlooking its formal TOEIC business collocation 'observe regulations / rules / safety guidelines' (= obey/comply with).",
        "jaL1Trap": "observe は「観察する」だけでなく、規則や安全基準を目的語に取って「遵守する（守る）」という意味でTOEICに頻出します。他の視覚動詞は規則を目的語に取れません。",
        "evidence": "must strictly ------- all electrostatic-discharge regulations",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "Outside technicians entering the clean-room assembly bay"
          },
          {
            "role": "verb",
            "label": "Modal + Adverb",
            "jaLabel": "助動詞＋副詞",
            "text": "must strictly"
          },
          {
            "role": "blank",
            "label": "Polysemous Verb",
            "jaLabel": "多義動詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Object",
            "jaLabel": "目的語",
            "text": "all electrostatic-discharge regulations outlined in Section 4."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "observe",
            "tag": "Key · Formal Collocation",
            "explain": "Correct: In workplace policy English, 'strictly observe regulations' means to obey and follow rules rigorously.",
            "jaExplain": "正解: strictly observe regulations で「規則を厳守する」という定番ビジネスコロケーションになります。"
          },
          {
            "key": "B",
            "text": "glance",
            "tag": "Intransitive Visual Trap",
            "explain": "Wrong: 'Glance' is intransitive ('glance at') and means taking a quick look, not obeying safety standards.",
            "jaExplain": "誤り: 自動詞 glance は at が必要なうえ「ちらっと見る」という意味で規則遵守を表せません。"
          },
          {
            "key": "C",
            "text": "view",
            "tag": "Visual-Only Synonym Trap",
            "explain": "Wrong: 'View' means looking at or inspecting visually and does not collocate with 'strictly ... regulations' to mean compliance.",
            "jaExplain": "誤り: view は視覚的に閲覧する意味にとどまり、strictly と組んで規則遵守を表せません。"
          },
          {
            "key": "D",
            "text": "witness",
            "tag": "Event-Seeing Trap",
            "explain": "Wrong: 'Witness' means seeing an event take place firsthand, not complying with written safety procedures.",
            "jaExplain": "誤り: witness は出来事を目撃する意味であり、規定を遵守する文脈には合いません。"
          }
        ]
      }
    ],
    "part6": [
      {
        "id": "diag-p6-01",
        "family": "diag-p6-solar-carport-memo",
        "part": 6,
        "range": [
          18,
          21
        ],
        "remedialLessonId": "r6-bidirectional-insertion",
        "doc": {
          "docType": "PART 6 · INTERNAL FACILITY MEMORANDUM",
          "title": "Solar Carport Construction and Temporary EV Charging Plan",
          "meta": [
            [
              "To",
              "All Cedarvale Campus Personnel"
            ],
            [
              "From",
              "Campus Infrastructure Office"
            ],
            [
              "Date",
              "September 22"
            ],
            [
              "Subject",
              "South Commuter Lot Canopy Project"
            ]
          ],
          "paragraphs": [
            [
              "Beginning Monday, October 6, licensed electrical contractors ",
              {
                "blank": 18
              },
              " overhead solar canopies across Rows A through D of the South Commuter Lot. This multi-phase upgrade is part of our five-year campus energy resilience initiative."
            ],
            [
              "Once commissioned in late November, the elevated photovoltaic arrays will generate enough clean electricity to offset nearly thirty percent of our daytime power ",
              {
                "blank": 19
              },
              " across the main engineering wing."
            ],
            [
              {
                "cohesion": "backward",
                "text": "During the six-week installation window, the twelve electric-vehicle charging posts positioned along Row A will be disconnected for worker safety."
              },
              " ",
              {
                "blank": 20
              },
              " ",
              {
                "cohesion": "forward",
                "text": "Drivers wishing to use those temporary stations must reserve a two-hour bay through the campus transit portal each morning."
              }
            ],
            [
              "We appreciate your cooperation while this infrastructure work proceeds. ",
              {
                "blank": 21
              },
              ", employees who commute in a registered carpool of three or more staff members may request complimentary entry passes for the central visitors' garage."
            ]
          ]
        },
        "blanks": [
          {
            "id": "diag-q18",
            "family": "diag-p6-solar-future-verb",
            "number": 18,
            "isInsertion": false,
            "skill": "p6.tense-anchor",
            "skillTag": "Future Timeline Tense Lock",
            "jaSkillTag": "日付アンカーによる未来時制の特定",
            "errorTag": "Cross-Sentence Tense Mismatch",
            "remedialLessonId": "r6-tense-lexical-flow",
            "correctKey": "A",
            "evidence": "Date: September 22 | Beginning Monday, October 6, licensed electrical contractors ------- overhead solar canopies",
            "cohesionNote": "The memo is dated September 22 and refers to work starting 'Beginning Monday, October 6' -> future tense 'will install' is required.",
            "jaCohesionNote": "メモの日付が9月22日、工事開始が10月6日(Beginning Monday, October 6)なので未来形 will install が必須です。",
            "options": [
              {
                "key": "A",
                "text": "will install",
                "explain": "Correct: Future tense matches the September 22 memo date and upcoming October 6 start date.",
                "jaExplain": "正解: 9月22日発行の通達で10月6日開始の工事を案内しているため未来形 will install が一致します。"
              },
              {
                "key": "B",
                "text": "installed",
                "explain": "Wrong: Simple past contradicts the upcoming October 6 construction launch.",
                "jaExplain": "誤り: 過去形では10月6日開始という今後の予定と矛盾します。"
              },
              {
                "key": "C",
                "text": "have installed",
                "explain": "Wrong: Present perfect signals completed work, whereas Paragraph 2 says the arrays will be commissioned in late November.",
                "jaExplain": "誤り: 現在完了は工事が完了済みであることを表すため、11月下旬稼働予定とする次段落の記述と矛盾します。"
              },
              {
                "key": "D",
                "text": "installing",
                "explain": "Wrong: Bare participle leaves the opening sentence with no finite main verb.",
                "jaExplain": "誤り: 分詞のみでは文の本動詞が欠落してしまいます。"
              }
            ]
          },
          {
            "id": "diag-q19",
            "family": "diag-p6-power-consumption-collocation",
            "number": 19,
            "isInsertion": false,
            "skill": "p6.word-form-collocation",
            "skillTag": "Compound Business Noun Collocation",
            "jaSkillTag": "ビジネス複合名詞コロケーション (power consumption)",
            "errorTag": "Word-Form Semantic Confusion",
            "remedialLessonId": "r6-tense-lexical-flow",
            "correctKey": "B",
            "evidence": "offset nearly thirty percent of our daytime power ------- across the main engineering wing",
            "cohesionNote": "'our daytime power ___' requires the abstract noun 'consumption' (energy usage), not the person noun 'consumer'.",
            "jaCohesionNote": "daytime power（日中の電力）の後ろに続いて「消費量」を表す名詞 consumption が適切です。人を表す consumer は文脈不適です。",
            "options": [
              {
                "key": "A",
                "text": "consumer",
                "explain": "Wrong: Refers to a buyer or person, whereas solar panels offset electrical usage, not people.",
                "jaExplain": "誤り: consumer は「消費者（人）」であり、太陽光パネルが相殺する電力使用量ではありません。"
              },
              {
                "key": "B",
                "text": "consumption",
                "explain": "Correct: Standard business/engineering collocation 'daytime power consumption' meaning electricity used.",
                "jaExplain": "正解: daytime power consumption（日中電力消費量）という自然な専門コロケーションを作ります。"
              },
              {
                "key": "C",
                "text": "consumable",
                "explain": "Wrong: Adjective or countable supply item does not fit after 'thirty percent of our daytime power'.",
                "jaExplain": "誤り: 「消費可能な」という形容詞や「消耗品」を意味する名詞の consumable は、電力使用量を表す名詞枠に合いません。"
              },
              {
                "key": "D",
                "text": "consumed",
                "explain": "Wrong: Past participle cannot serve as the head noun governed by 'thirty percent of our daytime power'.",
                "jaExplain": "誤り: 過去分詞では of の後ろの名詞句の核が欠落します。"
              }
            ]
          },
          {
            "id": "diag-q20",
            "family": "diag-p6-ev-charging-insertion",
            "number": 20,
            "isInsertion": true,
            "skill": "p6.sentence-insertion",
            "skillTag": "Bidirectional Sentence Insertion",
            "jaSkillTag": "前後文の指示語・語彙連鎖で解く一文挿入",
            "errorTag": "Part 6 Bidirectional Sentence Insertion",
            "remedialLessonId": "r6-bidirectional-insertion",
            "correctKey": "C",
            "evidence": "twelve electric-vehicle charging posts ... will be disconnected -> Six temporary fast-charging stations have been activated -> those temporary stations",
            "cohesionNote": "Backward link: 'to replace them' refers directly to the twelve disconnected EV charging posts. Forward link: 'Six temporary fast-charging stations' provides the exact antecedent for 'those temporary stations' in the following sentence.",
            "jaCohesionNote": "直前文の「12基の充電ポスト停止」を replace them で受け、直後文の those temporary stations へ「6基の仮設急速充電ステーション稼働」で双方向に橋渡しするのはCのみです。",
            "options": [
              {
                "key": "A",
                "text": "Solar panel warranties cover structural hail damage for twenty-five years.",
                "explain": "Wrong: Warranty terms fail to introduce the temporary charging stations referenced in the next sentence.",
                "jaExplain": "誤り: パネル保証期間の話であり、直後文の those temporary stations を受ける先行詞がありません。"
              },
              {
                "key": "B",
                "text": "Security officers will repaint the crosswalk lines outside the cafeteria on Saturday.",
                "explain": "Wrong: Crosswalk painting near the cafeteria breaks both the EV-charging topic and the forward pronoun anchor.",
                "jaExplain": "誤り: カフェテリア前の横断歩道塗装の話で、EV充電の文脈と完全に断絶します。"
              },
              {
                "key": "C",
                "text": "To replace them, six temporary fast-charging stations have been activated behind the North Maintenance Annex.",
                "explain": "Correct: Connects backward ('replace them' = twelve disconnected posts) and forward ('six temporary fast-charging stations' -> 'those temporary stations').",
                "jaExplain": "正解: 直前の停止ポストを replace them で受けつつ、直後の those temporary stations の先行詞を導入する唯一の文です。"
              },
              {
                "key": "D",
                "text": "However, electric-vehicle sales across the region grew rapidly over the past decade.",
                "explain": "Wrong: Broad market statistics do not explain how Cedarvale drivers will charge cars or supply 'those temporary stations'.",
                "jaExplain": "誤り: 地域のEV販売統計は構内駐車場の代替充電設備の案内につながりません。"
              }
            ]
          },
          {
            "id": "diag-q21",
            "family": "diag-p6-meantime-transition",
            "number": 21,
            "isInsertion": false,
            "skill": "p6.discourse-connector",
            "skillTag": "Interim-Period Discourse Transition",
            "jaSkillTag": "工事期間中の代替策をつなぐ談話標識",
            "errorTag": "Discourse Connector Logic Trap",
            "remedialLessonId": "r6-tense-lexical-flow",
            "correctKey": "D",
            "evidence": "while this infrastructure work proceeds. -------, employees who commute in a registered carpool",
            "cohesionNote": "Links the ongoing construction period ('while this infrastructure work proceeds') to a temporary alternative perk available during that same period -> 'In the meantime'.",
            "jaCohesionNote": "「工事が進む間」を受けて「その間（暫定措置として）」相乗り通勤者に無料パスを提供するという時間的並走を表す In the meantime が最適です。",
            "options": [
              {
                "key": "A",
                "text": "Otherwise",
                "explain": "Wrong: 'Otherwise' introduces a negative consequence if a requirement is ignored, not a helpful interim benefit.",
                "jaExplain": "誤り: 「さもなければ」という条件不履行の結果ではなく、工事中の優遇措置を案内しています。"
              },
              {
                "key": "B",
                "text": "For instance",
                "explain": "Wrong: Offering carpool passes is a practical interim measure, not an example of 'your cooperation'.",
                "jaExplain": "誤り: 相乗り通勤者向け無料駐車パスの提供は「ご協力」の具体例ではありません。"
              },
              {
                "key": "C",
                "text": "Conversely",
                "explain": "Wrong: Signals sharp logical opposition rather than a simultaneous interim arrangement.",
                "jaExplain": "誤り: 対照・逆説を示す Conversely は文脈の論理関係に合いません。"
              },
              {
                "key": "D",
                "text": "In the meantime",
                "explain": "Correct: Clearly bridges the ongoing six-week construction period to the temporary carpool garage pass perk.",
                "jaExplain": "正解: 「その間（工事期間中）」という暫定対応を自然につなぐ談話表現 In the meantime が正解です。"
              }
            ]
          }
        ]
      }
    ],
    "part7": [
      {
        "id": "diag-p7-s1",
        "family": "diag-p7-mercer-optics-article",
        "part": 7,
        "setType": "single",
        "range": [
          22,
          25
        ],
        "remedialLessonId": "r7-chat-and-insertion",
        "docs": [
          {
            "id": "diag-p7-s1-doc1",
            "tabLabel": "Business Article",
            "genre": "article",
            "badge": "MIDWEST MANUFACTURING DIGEST · MARCH ISSUE",
            "title": "Mercer Optical Instruments Modernizes Historic Watch Plant Without Layoffs",
            "subtitle": "By Martin Ochoa · Industrial Correspondent",
            "paragraphs": [
              "MINNEAPOLIS - When Mercer Optical Instruments purchased a century-old red-brick watchmaking factory along the Mississippi River four years ago, industry analysts questioned whether the aging structure could house modern clean-room robotics. [1] Today, following a $14 million interior retrofit, the plant produces high-magnification microscope lenses exported to diagnostic laboratories across Europe and East Asia.",
              "Rather than replacing its veteran workforce during the transition from manual glass grinding to computer-guided polishing arms, chief executive Nora Lindholm launched a paid fourteen-week technical fellowship inside the building. All eighty-four longtime optical technicians completed courses in robotic calibration, laser inspection, and preventative diagnostics before the new lines went live. [2]",
              "Upgrading the legacy building also delivered unexpected energy advantages. Engineers preserved the thick masonry walls for natural thermal stability, installed triple-pane acoustic skylights that cut daytime lighting demand, and routed waste heat from the lens-curing ovens to warm the shipping bays in winter. [3]",
              "Next quarter, Mercer plans to add a third robotic assembly cell dedicated to veterinary imaging equipment. Ms. Lindholm noted that the firm will partner with two local technical colleges to offer paid summer apprenticeships for graduates entering precision manufacturing. [4]"
            ]
          }
        ],
        "questions": [
          {
            "id": "diag-q22",
            "family": "diag-p7-mercer-main-purpose",
            "number": 22,
            "docIndex": 0,
            "skill": "p7.main-idea-paraphrase",
            "skillTag": "Article Main Idea Paraphrase",
            "jaSkillTag": "記事の主題把握と言い換え",
            "errorTag": "Main Idea Over-Narrowing Trap",
            "remedialLessonId": "r7-paraphrase-not-inference",
            "prompt": "What is the article mainly about?",
            "evidence": [
              "following a $14 million interior retrofit, the plant produces high-magnification microscope lenses",
              "launched a paid fourteen-week technical fellowship inside the building"
            ],
            "correctKey": "B",
            "options": [
              {
                "key": "A",
                "text": "A watchmaker expanding its retail stores across East Asia",
                "explain": "Trap: The building was formerly a watch factory, and Mercer manufactures microscope lenses for laboratories rather than selling watches in retail stores.",
                "jaExplain": "罠: 建物は元時計工場ですが、現在の事業は検査機関向け顕微鏡レンズ製造であり時計の小売拡大ではありません。"
              },
              {
                "key": "B",
                "text": "An optics manufacturer automating an older factory while retraining its staff",
                "explain": "Correct: Captures both core themes of the article: retrofitting a century-old plant for robotic lens production and retraining all 84 veteran technicians.",
                "jaExplain": "正解: 古い工場をロボット生産対応へ改修しつつ、既存技術者全員を再教育して雇用を守った記事全体の主題を的確に要約しています。"
              },
              {
                "key": "C",
                "text": "A municipal grant program funding energy upgrades for technical colleges",
                "explain": "Wrong: The retrofit was funded by Mercer itself, and the technical colleges are future apprenticeship partners, not grant recipients.",
                "jaExplain": "誤り: 市の補助金事業ではなく自社の改修投資であり、専門学校とは見習い制度で提携する計画です。"
              },
              {
                "key": "D",
                "text": "A shortage of robotic parts affecting veterinary clinics in Minneapolis",
                "explain": "Wrong: No parts shortage is mentioned; veterinary imaging equipment is simply Mercer's next planned product line.",
                "jaExplain": "誤り: 部品不足の記載はなく、獣医向け画像機器用セルの増設は来期の計画です。"
              }
            ]
          },
          {
            "id": "diag-q23",
            "family": "diag-p7-mercer-not-energy",
            "number": 23,
            "docIndex": 0,
            "skill": "p7.not-elimination",
            "skillTag": "Part 7 NOT Detail Elimination",
            "jaSkillTag": "NOT問題（3つの言い換え消去）",
            "errorTag": "Part 7 NOT Elimination",
            "remedialLessonId": "r7-paraphrase-not-inference",
            "prompt": "What is NOT mentioned as an energy-saving feature of the retrofitted plant?",
            "evidence": [
              "preserved the thick masonry walls for natural thermal stability, installed triple-pane acoustic skylights",
              "routed waste heat from the lens-curing ovens to warm the shipping bays in winter"
            ],
            "correctKey": "D",
            "options": [
              {
                "key": "A",
                "text": "Reusing oven heat to warm freight areas during cold months",
                "explain": "Mentioned: Paraphrases 'routed waste heat from the lens-curing ovens to warm the shipping bays in winter'.",
                "jaExplain": "本文記載あり: レンズ硬化炉の排熱を冬の出荷エリア暖房に転用する記述の言い換えです。"
              },
              {
                "key": "B",
                "text": "Retaining heavy stone or brick walls to help regulate temperatures",
                "explain": "Mentioned: Paraphrases 'preserved the thick masonry walls for natural thermal stability'.",
                "jaExplain": "本文記載あり: 厚いレンガ・石造り壁を自然な温度安定のために残した記述の言い換えです。"
              },
              {
                "key": "C",
                "text": "Adding insulated roof windows to lower daytime electricity use",
                "explain": "Mentioned: Paraphrases 'installed triple-pane acoustic skylights that cut daytime lighting demand'.",
                "jaExplain": "本文記載あり: 日中の照明需要を抑える三層天窓の設置の言い換えです。"
              },
              {
                "key": "D",
                "text": "Mounting rooftop wind turbines to power robotic arms",
                "explain": "Correct (NOT mentioned): Wind turbines are never mentioned anywhere in the article.",
                "jaExplain": "正解(記載なし): 屋上風力タービンに関する記述は記事内に一切ありません。"
              }
            ]
          },
          {
            "id": "diag-q24",
            "family": "diag-p7-mercer-retraining-detail",
            "number": 24,
            "docIndex": 0,
            "skill": "p7.detail-paraphrase",
            "skillTag": "Workforce Policy Paraphrase",
            "jaSkillTag": "本文詳細のパラフレーズ照合",
            "errorTag": "Detail Distortion Trap",
            "remedialLessonId": "r7-paraphrase-not-inference",
            "prompt": "According to the article, how did Mercer Optical Instruments prepare its veteran technicians for the automated machinery?",
            "evidence": [
              "launched a paid fourteen-week technical fellowship inside the building",
              "All eighty-four longtime optical technicians completed courses in robotic calibration, laser inspection, and preventative diagnostics"
            ],
            "correctKey": "A",
            "options": [
              {
                "key": "A",
                "text": "By offering compensated on-site training before launching the new lines",
                "explain": "Correct: Paraphrases 'paid fourteen-week technical fellowship inside the building' completed 'before the new lines went live'.",
                "jaExplain": "正解: 新ライン稼働前に社内で有給の14週間研修を実施した記述を正確に言い換えています。"
              },
              {
                "key": "B",
                "text": "By sending them to partner laboratories in Europe for fourteen weeks",
                "explain": "Trap: Europe is an export market for Mercer's lenses; the fellowship took place 'inside the building' in Minneapolis.",
                "jaExplain": "罠: 欧州はレンズの輸出先であり、研修は社内(inside the building)で行われました。"
              },
              {
                "key": "C",
                "text": "By assigning college apprentices to operate the polishing arms instead",
                "explain": "Wrong: College apprenticeships are a future summer plan for next quarter, not how veteran technicians were replaced.",
                "jaExplain": "誤り: 専門学校との見習い提携は来期の追加計画であり、熟練技師の代替ではありません。"
              },
              {
                "key": "D",
                "text": "By keeping manual glass grinding active alongside every robotic cell",
                "explain": "Wrong: The article states the plant transitioned FROM manual glass grinding TO computer-guided polishing arms.",
                "jaExplain": "誤り: 手作業研磨からコンピュータ制御研磨へ移行したと明記されています。"
              }
            ]
          },
          {
            "id": "diag-q25",
            "family": "diag-p7-mercer-sentence-insertion",
            "number": 25,
            "docIndex": 0,
            "skill": "p7.sentence-insertion",
            "skillTag": "Part 7 [1]-[4] Sentence Placement",
            "jaSkillTag": "Part 7 [1]-[4] 文挿入（指示語アンカー）",
            "errorTag": "Part 7 [1]-[4] Insertion Error",
            "remedialLessonId": "r7-chat-and-insertion",
            "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"That internal investment spared the company the months of recruiting delays that many competing factories encountered after automating.\"",
            "evidence": [
              "launched a paid fourteen-week technical fellowship inside the building",
              "All eighty-four longtime optical technicians completed courses in robotic calibration, laser inspection, and preventative diagnostics before the new lines went live. [2]"
            ],
            "correctKey": "B",
            "options": [
              {
                "key": "A",
                "text": "[1]",
                "explain": "Wrong: Position [1] comes right after buying the empty factory, before any mention of staff retraining or recruiting.",
                "jaExplain": "誤り: [1]の直前は工場購入時の疑問であり、社内人材投資や採用遅延の話はまだ登場していません。"
              },
              {
                "key": "B",
                "text": "[2]",
                "explain": "Correct: 'That internal investment' refers directly to the paid 14-week in-house retraining fellowship for all 84 technicians described in Paragraph 2, explaining why Mercer avoided outside recruiting delays.",
                "jaExplain": "正解: 直前の段落で述べた84名全員への社内有給研修を That internal investment で受け、外部採用の遅れを回避できた成果で締めくくる[2]が最適です。"
              },
              {
                "key": "C",
                "text": "[3]",
                "explain": "Wrong: Paragraph 3 focuses strictly on masonry thermal stability, skylights, and oven waste heat, unrelated to recruiting staff.",
                "jaExplain": "誤り: 第3段落は断熱壁や天窓などの省エネ設備の話題であり、採用遅延とはつながりません。"
              },
              {
                "key": "D",
                "text": "[4]",
                "explain": "Wrong: Position [4] follows future summer college apprenticeships for next quarter, whereas 'spared' describes a completed past outcome of automating.",
                "jaExplain": "誤り: [4]の直前は来期の学生向け見習い計画であり、自動化時の採用遅延を回避した過去の結果(spared)とは時制・内容が合いません。"
              }
            ]
          }
        ]
      },
      {
        "id": "diag-p7-d1",
        "family": "diag-p7-tidewater-cleaning-double",
        "part": 7,
        "setType": "double",
        "range": [
          26,
          30
        ],
        "remedialLessonId": "r7-double-triple-synthesis",
        "docs": [
          {
            "id": "diag-p7-d1-doc1",
            "tabLabel": "Service Rate Table",
            "genre": "ad",
            "badge": "DOCUMENT 1 OF 2 · COMMERCIAL SERVICE SCHEDULE",
            "title": "Tidewater Commercial Care - Facility Deep-Clean Packages",
            "subtitle": "Greater Seattle Metro Area · Effective Autumn Quarter",
            "table": {
              "headers": [
                "Package Tier",
                "Core Included Services",
                "Max Area",
                "Standard Rate"
              ],
              "rows": [
                [
                  "Essential",
                  "Hard-floor mopping, desk dusting, restroom sanitation",
                  "2,500 sq ft",
                  "$220"
                ],
                [
                  "Executive",
                  "All Essential tasks plus steam extraction for carpeted hallways",
                  "3,500 sq ft",
                  "$310"
                ],
                [
                  "Medical-Grade",
                  "Hospital-grade sterilization of workbenches and air-vent filters",
                  "4,000 sq ft",
                  "$400"
                ],
                [
                  "Post-Renovation",
                  "Fine drywall dust removal, adhesive scraping, floor buffing",
                  "5,000 sq ft",
                  "$540"
                ]
              ]
            },
            "footerNote": "Annual contract holders receive a 10% discount on the standard package rate. Saturday and Sunday appointments incur a flat $75 weekend service fee (discounts do not apply to the weekend fee). Optional plant-based exterior glass treatment is available by custom quote."
          },
          {
            "id": "diag-p7-d1-doc2",
            "tabLabel": "Client E-Mail",
            "genre": "email",
            "badge": "DOCUMENT 2 OF 2 · CLIENT BOOKING REQUEST",
            "title": "Weekend Sterilization Request - Contract #TC-904",
            "meta": [
              [
                "From",
                "Hiroshi Takeda <h.takeda@kantodentallab.com>"
              ],
              [
                "To",
                "bookings@tidewatercare.com"
              ],
              [
                "Date",
                "October 29"
              ],
              [
                "Subject",
                "Booking Inquiry for Sunday, November 9 (Contract #TC-904)"
              ]
            ],
            "paragraphs": [
              "Dear Tidewater Scheduling Team,",
              "Under our active Annual Maintenance Contract (#TC-904), I would like to book a deep-cleaning visit for our Seattle dental ceramics lab on Sunday, November 9. We recently completed an adjoining wing expansion, bringing our active workspace to 3,400 square feet.",
              "Because we fabricate dental crowns and surgical guides on site, we require hospital-grade sterilization of all technical workbenches and overhead air-vent filters. Booking on Sunday ensures our technicians will not be interrupted during weekday production runs.",
              "Could you confirm the total charge for that Sunday visit? Separately, please let me know whether your crew can bring eco-certified glass cleaner for the interior glass doors in our front reception lobby.",
              "Thank you, Hiroshi Takeda, Operations Manager"
            ]
          }
        ],
        "questions": [
          {
            "id": "diag-q26",
            "family": "diag-p7-tidewater-exec-detail",
            "number": 26,
            "docIndex": 0,
            "skill": "p7.table-scanning",
            "skillTag": "Service Table Detail Scan",
            "jaSkillTag": "料金表のサービス内容比較",
            "errorTag": "Table Row Confusion",
            "remedialLessonId": "r7-genre-scanning",
            "prompt": "According to the rate schedule, which service is included in the Executive package?",
            "evidence": [
              "All Essential tasks plus steam extraction for carpeted hallways"
            ],
            "correctKey": "A",
            "options": [
              {
                "key": "A",
                "text": "Deep steam cleaning for carpeted corridors",
                "explain": "Correct: Directly paraphrases 'steam extraction for carpeted hallways' listed in the Executive row.",
                "jaExplain": "正解: Executive行に記載された steam extraction for carpeted hallways（カーペット廊下のスチーム洗浄）の言い換えです。"
              },
              {
                "key": "B",
                "text": "Removal of fine drywall dust after remodeling",
                "explain": "Wrong: Drywall dust removal belongs to the Post-Renovation tier, not Executive.",
                "jaExplain": "誤り: 石膏ボード粉塵の除去は Post-Renovation パッケージの内容です。"
              },
              {
                "key": "C",
                "text": "Overhead air-vent filter sterilization",
                "explain": "Wrong: Air-vent filter sterilization is listed under Medical-Grade, not Executive.",
                "jaExplain": "誤り: 空調フィルター殺菌は Medical-Grade パッケージの内容です。"
              },
              {
                "key": "D",
                "text": "Complimentary exterior glass washing",
                "explain": "Wrong: The footer note specifies plant-based exterior glass treatment is an optional add-on priced by custom quote.",
                "jaExplain": "誤り: 窓ガラス処理は別見積りのオプションであり、無料の標準サービスではありません。"
              }
            ]
          },
          {
            "id": "diag-q27",
            "family": "diag-p7-tidewater-email-purpose",
            "number": 27,
            "docIndex": 1,
            "skill": "p7.email-purpose",
            "skillTag": "Client E-Mail Purpose",
            "jaSkillTag": "顧客メールの送信目的把握",
            "errorTag": "Purpose Distortion Trap",
            "remedialLessonId": "r7-genre-scanning",
            "prompt": "Why did Mr. Takeda send the e-mail?",
            "evidence": [
              "book a deep-cleaning visit for our Seattle dental ceramics lab on Sunday, November 9",
              "Could you confirm the total charge for that Sunday visit?"
            ],
            "correctKey": "C",
            "options": [
              {
                "key": "A",
                "text": "To renew an expired annual cleaning contract",
                "explain": "Wrong: Mr. Takeda explicitly notes they have an 'active Annual Maintenance Contract (#TC-904)'.",
                "jaExplain": "誤り: 年間契約は有効(active)であり、期限切れの更新依頼ではありません。"
              },
              {
                "key": "B",
                "text": "To complain about technicians disrupting weekday work",
                "explain": "Wrong: He requests a Sunday visit proactively to avoid weekday interruption, not to report a past incident.",
                "jaExplain": "誤り: 過去のクレームではなく、平日の業務を妨げないよう日曜作業を希望しています。"
              },
              {
                "key": "C",
                "text": "To arrange a weekend cleaning visit and verify its cost",
                "explain": "Correct: Summarizes both core goals of the email: booking Sunday, November 9 sterilization and confirming the total price.",
                "jaExplain": "正解: 11月9日(日)の殺菌清掃の予約と合計料金の確認を依頼する目的と完全一致します。"
              },
              {
                "key": "D",
                "text": "To request drywall scraping for a newly constructed wing",
                "explain": "Trap: Although he mentions a recent wing expansion, he explicitly asks for workbench and air-vent sterilization rather than post-construction dust removal.",
                "jaExplain": "罠: 増築に触れていますが、依頼内容は改装後清掃ではなく作業台と空調の医療レベル殺菌です。"
              }
            ]
          },
          {
            "id": "diag-q28",
            "family": "diag-p7-tidewater-tier-match",
            "number": 28,
            "docIndex": 0,
            "skill": "p7.cross-doc-synthesis",
            "skillTag": "Cross-Document Package Matching",
            "jaSkillTag": "2文書照合によるプラン特定",
            "errorTag": "Cross-Document Linkage Miss",
            "remedialLessonId": "r7-double-triple-synthesis",
            "prompt": "Which Tidewater Commercial Care package fits Kanto Dental Laboratories' request?",
            "evidence": [
              "Hospital-grade sterilization of workbenches and air-vent filters",
              "we require hospital-grade sterilization of all technical workbenches and overhead air-vent filters"
            ],
            "correctKey": "C",
            "options": [
              {
                "key": "A",
                "text": "Essential",
                "explain": "Wrong: Essential caps at 2,500 sq ft (below their 3,400 sq ft lab) and excludes sterilization.",
                "jaExplain": "誤り: Essentialは上限2,500平方フィートで面積不足のうえ殺菌を含みません。"
              },
              {
                "key": "B",
                "text": "Executive",
                "explain": "Trap: Executive covers up to 3,500 sq ft (fitting 3,400 sq ft), but provides carpet steam extraction rather than workbench and air-vent sterilization.",
                "jaExplain": "罠: 面積上限3,500平方フィートには収まりますが、カーペット洗浄プランであり医療レベルの殺菌は対象外です。"
              },
              {
                "key": "C",
                "text": "Medical-Grade",
                "explain": "Correct: Matches both the 3,400 sq ft facility size (up to 4,000 sq ft limit) and the exact request for hospital-grade sterilization of workbenches and air-vent filters.",
                "jaExplain": "正解: 面積3,400平方フィート（上限4,000）および作業台と空調フィルターの医療レベル殺菌という要望に完全合致するMedical-Gradeです。"
              },
              {
                "key": "D",
                "text": "Post-Renovation",
                "explain": "Trap: Triggered by the word 'expansion' in Doc 2, yet Mr. Takeda specifies ongoing lab sterilization, not drywall dust or adhesive removal.",
                "jaExplain": "罠: 増築(expansion)の語に釣られる罠。実際に求めているのは工事粉塵除去ではなく医療用殺菌です。"
              }
            ]
          },
          {
            "id": "diag-q29",
            "family": "diag-p7-tidewater-fee-calculation",
            "number": 29,
            "docIndex": 0,
            "skill": "p7.cross-doc-calculation",
            "skillTag": "Cross-Document Discount & Surcharge Calculation",
            "jaSkillTag": "2文書統合計算（年間割引＋週末手数料）",
            "errorTag": "Footnote Surcharge/Discount Miss",
            "remedialLessonId": "r7-double-triple-synthesis",
            "prompt": "Excluding any optional glass cleaning, how much will Kanto Dental Laboratories pay for the November 9 appointment?",
            "evidence": [
              "$400",
              "Annual contract holders receive a 10% discount on the standard package rate. Saturday and Sunday appointments incur a flat $75 weekend service fee (discounts do not apply to the weekend fee)."
            ],
            "correctKey": "B",
            "options": [
              {
                "key": "A",
                "text": "$360",
                "explain": "Trap: Applies the 10% annual contract discount ($400 x 0.90 = $360) but omits the mandatory $75 Sunday weekend fee.",
                "jaExplain": "罠: 10%割引後の360ドルまで計算できていますが、日曜予約の週末手数料75ドルを足し忘れています。"
              },
              {
                "key": "B",
                "text": "$435",
                "explain": "Correct: Medical-Grade base rate ($400) minus 10% annual contract discount ($40) = $360, plus the non-discounted $75 flat Sunday service fee = $435.",
                "jaExplain": "正解: Medical-Grade標準料金400ドルから年間契約10%割引(-40ドル)で360ドル、さらに割引対象外の週末手数料75ドルを加算して合計435ドルです。"
              },
              {
                "key": "C",
                "text": "$475",
                "explain": "Trap: Adds the $75 weekend fee to the undiscounted $400 rate, overlooking Mr. Takeda's active Annual Maintenance Contract (#TC-904).",
                "jaExplain": "罠: 400ドル＋週末料金75ドルで計算し、年間契約保持者の10%割引を見落としています。"
              },
              {
                "key": "D",
                "text": "$354",
                "explain": "Wrong: Matches Executive ($310 x 0.90 = $279 + $75 = $354), using the wrong service package.",
                "jaExplain": "誤り: Executiveプラン(310ドル)で計算した金額であり、選択すべきプランが誤っています。"
              }
            ]
          },
          {
            "id": "diag-q30",
            "family": "diag-p7-tidewater-glass-request",
            "number": 30,
            "docIndex": 1,
            "skill": "p7.detail-paraphrase",
            "skillTag": "Secondary E-Mail Request Paraphrase",
            "jaSkillTag": "メール末尾の追加要望読み取り",
            "errorTag": "Closing Paragraph Oversight",
            "remedialLessonId": "r7-paraphrase-not-inference",
            "prompt": "What additional item does Mr. Takeda ask about in the final paragraph of his e-mail?",
            "evidence": [
              "whether your crew can bring eco-certified glass cleaner for the interior glass doors in our front reception lobby"
            ],
            "correctKey": "D",
            "options": [
              {
                "key": "A",
                "text": "Scheduling a weekday walkthrough before November 9",
                "explain": "Wrong: He specifically avoids weekday disruption and requests no advance walkthrough.",
                "jaExplain": "誤り: 平日の事前下見を希望する記述はありません。"
              },
              {
                "key": "B",
                "text": "Replacing worn filter cartridges above the workbenches",
                "explain": "Wrong: He requests sterilization of air-vent filters, not purchasing replacement filter cartridges.",
                "jaExplain": "誤り: フィルターの部品交換ではなく殺菌清掃を依頼しています。"
              },
              {
                "key": "C",
                "text": "Washing the building's exterior upper-floor windows",
                "explain": "Trap: Echoes 'exterior glass treatment' from Doc 1's footer, whereas Mr. Takeda specifically asks about 'interior glass doors in our front reception lobby'.",
                "jaExplain": "罠: 文書1脚注の「外側ガラス」と混同させる罠。Takeda氏が頼んだのは受付ロビーの内側ガラス扉です。"
              },
              {
                "key": "D",
                "text": "Using environmentally friendly cleaner on lobby glass doors",
                "explain": "Correct: Paraphrases 'eco-certified glass cleaner for the interior glass doors in our front reception lobby'.",
                "jaExplain": "正解: 受付ロビーのガラス扉に環境認証ガラスクリーナー(eco-certified glass cleaner)を使えるか尋ねている内容の言い換えです。"
              }
            ]
          }
        ]
      }
    ]
  }
}
export default FORM
