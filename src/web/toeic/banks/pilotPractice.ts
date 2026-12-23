// Auto-compiled verified Artico TOEIC bank module. Zero em dashes.
import type { ToeicPracticeTask } from '../practice/index.ts'

export const TASKS: ToeicPracticeTask[] = [
  {
    "id": "prac-p1-pilot-01",
    "section": "listening",
    "part": 1,
    "kind": "part1",
    "tier": "pilot",
    "title": "Part 1 Set: Real Photographs (Single & Group)",
    "jaTitle": "Part 1 演習: 実写写真（1人動作・グループ描写）",
    "summary": "Two real licensed workplace photographs testing active action vs. associated-object and background traps.",
    "jaSummary": "実写写真2問。動作中・人物の姿勢・背景の詳細を正確に聞き分けます。",
    "targetSeconds": 50,
    "remedialLessonId": "l1-photo-aspect",
    "items": [
      {
        "id": "pilot-p1-q01",
        "part": 1,
        "family": "pilot-p1-01-florist-selecting-blooms",
        "number": 1,
        "audioSrc": "audio/toeic/pilot/pilot-p1-q01.m4a",
        "accents": [
          "AU"
        ],
        "voiceKey": "AU-F",
        "skill": "Wearing vs. Putting On & Associated-Tool Elimination",
        "evidence": "Florist already wearing a striped apron holding stems in her left hand and reaching for a pink flower inside a flower shop",
        "correctKey": "D",
        "remedialLessonId": "l1-photo-aspect",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-pilot-01.jpg",
          "alt": "A florist wearing a dark long-sleeved blouse and a dark-and-white striped apron standing inside a bright flower shop, holding a bunch of white and pink flowers in her left hand while reaching with her right hand toward pink blooms on a tiered display.",
          "credit": "Photo: direct2Florist (CC BY 2.0, Wikimedia Commons)",
          "sceneType": "1-Person Shop Action",
          "jaSceneType": "1人物の店舗作業",
          "focusChecklist": [
            "Attire state: Her dark-and-white striped apron is already tied and worn (wearing = true; tying/putting on = false).",
            "Hands and action: Left hand grips white and pink stems while right hand reaches to select a pink flower from the tiered display.",
            "Missing tools: She holds no scissors, shears, or watering can, and wears no gloves."
          ],
          "jaFocusChecklist": [
            "着用状態: ストライプ柄のエプロンはすでに結んで着用済み（tying や putting on は誤り）。",
            "手元の動作: 左手で花束を持ち、右手で左側の花ディスプレイからピンクの花を手に取っています。",
            "道具の確認: ハサミもじょうろも手袋も写っていません。連想動作に注意。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Florist_choosing_flowers_for_a_bouquet.jpg (CC BY 2.0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "A woman is tying a striped apron around her waist.",
            "aspectTag": "Action-Phase Trap",
            "jaAspectTag": "動作の段階ひっかけ",
            "explain": "Wrong: Her striped apron is already tied in place; both hands are busy holding and selecting flowers.",
            "jaExplain": "誤り: ストライプのエプロンはすでに結ばれて着用済みであり、両手は花を扱う作業をしています。"
          },
          {
            "key": "B",
            "text": "A shop clerk is watering potted plants with a can.",
            "aspectTag": "Associated-Object Trap",
            "jaAspectTag": "写っている物からの連想ひっかけ",
            "explain": "Wrong: A flower shop setting triggers 'watering plants', but she holds cut flower stems and no watering can is present.",
            "jaExplain": "誤り: 花屋という場面から水やりを連想させるトラップ。じょうろは写っておらず、切り花を選んでいます。"
          },
          {
            "key": "C",
            "text": "A woman is trimming flower stems with a pair of scissors.",
            "aspectTag": "Associated-Object Trap",
            "jaAspectTag": "写っている物からの連想ひっかけ",
            "explain": "Wrong: Both of her hands are bare and touching flower stems; there are no scissors or pruning shears in the photo.",
            "jaExplain": "誤り: どちらの手にもハサミは持っておらず、茎を切る動作はしていません。"
          },
          {
            "key": "D",
            "text": "A woman wearing an apron is selecting flowers in a shop.",
            "aspectTag": "Key · State + Active Action",
            "jaAspectTag": "正解 · 着用状態＋動作",
            "explain": "Correct: Accurately combines her stative attire ('wearing an apron') with her visible action of choosing fresh blooms from the shop display.",
            "jaExplain": "正解: エプロン着用済み(wearing an apron)の状態と、店内のディスプレイから花を選んでいる動作の両方が写真と完全一致します。"
          }
        ]
      },
      {
        "id": "pilot-p1-q02",
        "part": 1,
        "family": "pilot-p1-02-colleagues-around-laptop",
        "number": 2,
        "audioSrc": "audio/toeic/pilot/pilot-p1-q02.m4a",
        "accents": [
          "CA"
        ],
        "voiceKey": "CA-M",
        "skill": "Multi-Person Posture & Background Object Verification",
        "evidence": "Three colleagues (two seated, one standing behind a chair) clustered closely looking at an open silver laptop on a table in front of a whiteboard",
        "correctKey": "A",
        "remedialLessonId": "l1-spatial-hypernyms",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-pilot-02.jpg",
          "alt": "Three colleagues gathered around an open silver laptop on a wooden conference table in front of a whiteboard covered with red flowchart diagrams; two colleagues are seated, with the woman in a black blazer pointing toward the laptop, while a third woman in a purple blouse stands leaning over a beige chair back to view the screen.",
          "credit": "Photo: WOCinTech Chat from New York City, United States (CC BY 2.0, Wikimedia Commons)",
          "sceneType": "Group Collaboration",
          "jaSceneType": "複数人の共同作業",
          "focusChecklist": [
            "Focus of attention: All three colleagues are looking down at the open laptop; the foreground woman in black points toward it.",
            "Posture mix: Two colleagues are seated and only one woman (in purple) is standing behind the beige chair.",
            "Background trap: Red diagrams are already drawn on the whiteboard behind them, and nobody is writing on it."
          ],
          "jaFocusChecklist": [
            "視線の先: 3人全員がテーブル上のノートPCを見ており、手前の黒いジャケットの女性が画面側を指しています。",
            "姿勢の内訳: 着席が2人、紫のブラウスで立って覗き込む女性が1人（「全員立っている」は誤り）。",
            "背景トラップ: 背後のホワイトボードには赤い図がすでに描かれていますが、今書いている人はいません。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Wocintech_(microsoft)_-_136_(25388863844).jpg (CC BY 2.0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "Three colleagues are looking at a laptop together.",
            "aspectTag": "Key · Shared Group Focus",
            "jaAspectTag": "正解 · 複数人の共通動作",
            "explain": "Correct: All three people are gathered closely around the wooden table with their eyes directed at the open silver laptop.",
            "jaExplain": "正解: 3人の同僚がテーブル上のノートPCを囲んで一緒に画面を見ている様子と正確に一致します。"
          },
          {
            "key": "B",
            "text": "One of the coworkers is drawing diagrams on a whiteboard.",
            "aspectTag": "Associated-Object Trap",
            "jaAspectTag": "写っている物からの連想ひっかけ",
            "explain": "Wrong: Although red flowchart drawings appear on the whiteboard behind them, nobody is standing at the board or holding a marker.",
            "jaExplain": "誤り: 背後のホワイトボードに赤い図は描かれていますが、今まさにボードに書いている人物はいません。"
          },
          {
            "key": "C",
            "text": "All three people are standing beside a conference table.",
            "aspectTag": "Posture Distortion",
            "jaAspectTag": "姿勢の事実違い",
            "explain": "Wrong: Only the woman in the purple blouse is standing; the other two colleagues are clearly seated in chairs at the table.",
            "jaExplain": "誤り: 立っているのは紫色の服の女性1人だけで、手前と左の2人は椅子に座っています。"
          },
          {
            "key": "D",
            "text": "A woman is passing out coffee cups around a table.",
            "aspectTag": "Object Fabrication Trap",
            "jaAspectTag": "写っていない物のひっかけ",
            "explain": "Wrong: Only a laptop and coiled cables sit on the conference table; there are no coffee cups or drinks in view.",
            "jaExplain": "誤り: テーブル上にあるのはPCとコードのみで、コーヒーカップや飲み物は一切写っていません。"
          }
        ]
      }
    ]
  },
  {
    "id": "prac-p2-pilot-01",
    "section": "listening",
    "part": 2,
    "difficulty": "650-860",
    "targetSeconds": 110,
    "title": "Part 2 Pilot Drill: Indirect Replies, Sound-Alikes, Statements & Polarity",
    "jaTitle": "Part 2 パイロット演習: 間接応答・類似音・平叙文・否定/選択疑問文",
    "summary": "Five unseen audio-only 3-choice (A-C) prompts spanning WH indirect replies, near-homophone traps, declarative statements, negative polarity, and A-or-B questions.",
    "jaSummary": "WH間接応答・類似音トラップ・平叙文への自然な返答・否定疑問文の極性・選択疑問文の5タイプを本番同様の3択音声のみで実践します。",
    "remedialLessonId": "l2-indirect-responses",
    "kind": "part2",
    "items": [
      {
        "id": "pilot-p2-01",
        "family": "pilot-p2-tote-storage-indirect",
        "number": 1,
        "part": 2,
        "skill": "p2.indirect-reply",
        "skillTag": "Where-Question Indirect Suggestion",
        "jaSkillTag": "Where疑問文への間接的な場所提示",
        "errorTag": "Indirect Location Clue",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/pilot/pilot-p2-q01.m4a",
        "promptText": "Where should we store the leftover promotional tote bags from last week's fair?",
        "promptAccent": "US",
        "promptVoiceKey": "US-M",
        "replyVoiceKey": "AU-F",
        "accents": [
          "US",
          "AU"
        ],
        "promptCategory": "WH-Question (Where)",
        "jaPromptCategory": "WH疑問文 (Where: 場所)",
        "indirectPattern": "Point Out Available Space",
        "jaIndirectPattern": "空きスペースの存在を伝える間接回答",
        "evidence": "Where should we store the leftover promotional tote bags -> The supply closet on the third floor has an empty top shelf.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The department store opens at ten on Sundays.",
            "trapTag": "Polysemy Echo (store verb / store noun)",
            "explain": "Trap: Twists the verb 'store' (keep for later use) into the noun 'department store' (retail shop).",
            "jaExplain": "罠: 動詞のstore（保管する）を名詞のdepartment store（百貨店）にすり替えた多義語エコー罠です。"
          },
          {
            "key": "B",
            "text": "The supply closet on the third floor has an empty top shelf.",
            "trapTag": "Key · Indirect Location",
            "explain": "Correct: Indirectly answers 'Where should we store...' by pointing to an open shelf inside the third-floor supply closet.",
            "jaExplain": "正解: 3階の備品室の上段棚が空いていると伝えることで、保管場所の質問に自然に答えています。"
          },
          {
            "key": "C",
            "text": "I think that shipping rate sounds completely fair.",
            "trapTag": "Homophone/Polysemy Echo (fair)",
            "explain": "Trap: Shifts the noun 'fair' (exhibition/trade show) into the adjective 'fair' (reasonable price).",
            "jaExplain": "罠: 展示会を意味する名詞fairを「妥当な」という意味の形容詞fairにすり替えた誤答です。"
          }
        ]
      },
      {
        "id": "pilot-p2-02",
        "family": "pilot-p2-travel-budget-soundalike",
        "number": 2,
        "part": 2,
        "skill": "p2.sound-alike-trap",
        "skillTag": "Yes/No Question Indirect Confirmation + Sound-Alike Traps",
        "jaSkillTag": "Yes/No疑問文の事実提示応答と類似音トラップ回避",
        "errorTag": "Phonological Echo Trap",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/pilot/pilot-p2-q02.m4a",
        "promptText": "Did the regional vice president approve the updated travel budget?",
        "promptAccent": "UK",
        "promptVoiceKey": "UK-F",
        "replyVoiceKey": "CA-M",
        "accents": [
          "UK",
          "CA"
        ],
        "promptCategory": "Yes/No Question (Did...)",
        "jaPromptCategory": "Yes/No疑問文 (Did...)",
        "indirectPattern": "Implied Yes via Downstream Proof",
        "jaIndirectPattern": "後続手続きの完了で暗黙のYesを示す応答",
        "evidence": "approve the updated travel budget -> Accounting just sent our team the signed funding sheet.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Accounting just sent our team the signed funding sheet.",
            "trapTag": "Key · Indirect Confirmation",
            "explain": "Correct: Receiving the signed funding sheet from accounting confirms indirectly that the vice president approved the updated budget.",
            "jaExplain": "正解: 経理から署名済みの資金承認シートが届いたと述べることで、予算承認が下りたことを自然に肯定しています。"
          },
          {
            "key": "B",
            "text": "I still need to proofread the client brochure.",
            "trapTag": "Sound-Alike Trap (approve / proofread)",
            "explain": "Trap: Exploits the acoustic overlap between 'approve' and 'proofread' while pivoting to an unrelated brochure task.",
            "jaExplain": "罠: approve と proofread の音の重なりを利用した類似音トラップで、パンフレット校正という別件に逸れています。"
          },
          {
            "key": "C",
            "text": "No, the travel agency moved down the avenue.",
            "trapTag": "Word Echo (travel)",
            "explain": "Trap: Repeats 'travel' in 'travel agency' to report an office relocation instead of answering about budget approval.",
            "jaExplain": "罠: travel という語を繰り返して旅行代理店の移転話にすり替えた誤答です。"
          }
        ]
      },
      {
        "id": "pilot-p2-03",
        "family": "pilot-p2-conference-phone-statement",
        "number": 3,
        "part": 2,
        "skill": "p2.statement-response",
        "skillTag": "Declarative Statement Workaround Proposal",
        "jaSkillTag": "平叙文のトラブル報告に対する代替案提示",
        "errorTag": "Statement Response Misalignment",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/pilot/pilot-p2-q03.m4a",
        "promptText": "The speakerphone in Room 4B keeps dropping audio during our overseas calls.",
        "promptAccent": "AU",
        "promptVoiceKey": "AU-F",
        "replyVoiceKey": "US-M",
        "accents": [
          "AU",
          "US"
        ],
        "promptCategory": "Declarative Statement",
        "jaPromptCategory": "平叙文（設備不良の報告）",
        "indirectPattern": "Suggest Immediate Alternative",
        "jaIndirectPattern": "代替会場への移動提案",
        "evidence": "speakerphone in Room 4B keeps dropping audio -> Let's transfer the Frankfurt call to the boardroom across the hall.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Please drop the envelopes in the outgoing mail bin.",
            "trapTag": "Polysemy Echo (dropping / drop)",
            "explain": "Trap: Twists 'dropping audio' (losing sound connection) into physically dropping mail envelopes into a bin.",
            "jaExplain": "罠: dropping audio（音声が途切れる）のdropを、郵便物を箱に入れる動作(drop)にすり替えた誤答です。"
          },
          {
            "key": "B",
            "text": "The keynote speaker arrived from Toronto last night.",
            "trapTag": "Word Fragment Echo (speakerphone / speaker)",
            "explain": "Trap: Extracts 'speaker' from 'speakerphone' to talk about an event presenter arriving from abroad.",
            "jaExplain": "罠: speakerphone に含まれる speaker に反応し、基調講演者の到着話へ話題をずらしています。"
          },
          {
            "key": "C",
            "text": "Let's transfer the Frankfurt call to the boardroom across the hall.",
            "trapTag": "Key · Practical Workaround",
            "explain": "Correct: Offers an immediate solution to the faulty phone in Room 4B by shifting the upcoming overseas call to the neighboring boardroom.",
            "jaExplain": "正解: 4B室の電話不具合を受け、海外通話（フランクフルト会議）を向かいの役員会議室へ移す現実的な対処案です。"
          }
        ]
      },
      {
        "id": "pilot-p2-04",
        "family": "pilot-p2-intern-tour-negative",
        "number": 4,
        "part": 2,
        "skill": "p2.negative-polarity",
        "skillTag": "Negative Question Polarity (Aren't...)",
        "jaSkillTag": "否定疑問文 (Aren't...) の極性判断",
        "errorTag": "Negative Question L1 Polarity Trap",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/pilot/pilot-p2-q04.m4a",
        "promptText": "Aren't the graduate trainees touring the cold-storage depot this afternoon?",
        "promptAccent": "CA",
        "promptVoiceKey": "CA-F",
        "replyVoiceKey": "UK-M",
        "accents": [
          "CA",
          "UK"
        ],
        "promptCategory": "Negative Question (Aren't...)",
        "jaPromptCategory": "否定疑問文 (Aren't...)",
        "indirectPattern": "No + Cancellation Reason",
        "jaIndirectPattern": "否定事実のNo＋延期理由",
        "evidence": "Aren't the graduate trainees touring -> No, heavy rain forced us to move the bus trip to Thursday.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Yes, the bus trip was postponed until Thursday.",
            "trapTag": "Japanese L1 Polarity Trap",
            "explain": "Trap: Contradicts English polarity rules by starting with 'Yes' even though the trainees are NOT touring today.",
            "jaExplain": "罠: 日本語の「はい、延期になりました」の直訳罠。実際には今日見学しない(否定事実)ため英語ではNoが必須です。"
          },
          {
            "key": "B",
            "text": "No, heavy rain forced us to move the bus trip to Thursday.",
            "trapTag": "Key · Correct Negative Polarity",
            "explain": "Correct: Uses 'No' to confirm the tour is NOT happening this afternoon and explains that rain pushed it to Thursday.",
            "jaExplain": "正解: 午後の見学が実施されない事実をNoで正しく示し、大雨で木曜に延期された理由を説明しています。"
          },
          {
            "key": "C",
            "text": "The afternoon express train stops at Central Station.",
            "trapTag": "Sound-Alike & Echo (trainees / train, afternoon)",
            "explain": "Trap: Echoes 'afternoon' and twists 'trainees' into commuter 'train' schedules.",
            "jaExplain": "罠: trainees（研修生）をtrain（電車）にすり替え、afternoonの語を繰り返したひっかけです。"
          }
        ]
      },
      {
        "id": "pilot-p2-05",
        "family": "pilot-p2-newsletter-alternative",
        "number": 5,
        "part": 2,
        "skill": "p2.alternative-question",
        "skillTag": "Alternative Question Choice + Reason",
        "jaSkillTag": "選択疑問文 (A or B) に対する理由付き選択",
        "errorTag": "Alternative Question Yes/No Trap",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/pilot/pilot-p2-q05.m4a",
        "promptText": "Should we mail the quarterly subscriber newsletter on Tuesday morning or Wednesday afternoon?",
        "promptAccent": "US",
        "promptVoiceKey": "US-F",
        "replyVoiceKey": "UK-M",
        "accents": [
          "US",
          "UK"
        ],
        "promptCategory": "Alternative Question (A or B)",
        "jaPromptCategory": "選択疑問文 (A or B)",
        "indirectPattern": "Pick Option B With Scheduling Reason",
        "jaIndirectPattern": "片方を選び根拠を添える応答",
        "evidence": "Tuesday morning or Wednesday afternoon -> Wednesday is safer because the revised rate chart won't be signed off until Tuesday evening.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Wednesday is safer because the revised rate chart won't be signed off until Tuesday evening.",
            "trapTag": "Key · Option Selection + Reason",
            "explain": "Correct: Directly selects Wednesday from the two options and justifies it with the Tuesday evening sign-off deadline.",
            "jaExplain": "正解: 2案から水曜日を選び、料金表の承認が火曜夕方になるという明確な理由を添えています。"
          },
          {
            "key": "B",
            "text": "Yes, please send it to all current subscribers.",
            "trapTag": "Yes/No on A-or-B Trap",
            "explain": "Trap: Responds with 'Yes' to a two-option timing question instead of choosing Tuesday or Wednesday.",
            "jaExplain": "罠: 火曜か水曜かを選ぶ疑問文に対してYesで答えてしまっている典型的な誤答です。"
          },
          {
            "key": "C",
            "text": "Our headquarters are located two blocks east of the post office.",
            "trapTag": "Associated-Word Trap (mail / post office)",
            "explain": "Trap: Associates 'mail' with 'post office' and gives an office address instead of a mailing day.",
            "jaExplain": "罠: mail から郵便局(post office)を連想させ、発送時期ではなく本社所在地を答えています。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p3-pilot-01",
    "section": "listening",
    "part": 3,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 3 Pilot Drill: 3-Speaker Product Launch (US, UK, AU) & Intention",
    "jaTitle": "Part 3 パイロット演習: 3名製品発表会議 (US/UK/AU) ・話者特定・意図問題",
    "summary": "Follow three international colleagues (US, UK, AU) resolving a cold-weather hardware defect before a cycling taillight launch, testing intention and 3-speaker task attribution.",
    "jaSummary": "米国・英国・豪州の3名による自転車用テールライト発売前会議。話者の意図問題と最終的な役割分担の聞き分けを訓練します。",
    "remedialLessonId": "l3-lookahead-speakers",
    "kind": "part34",
    "family": "pilot-p3-veloce-taillight-launch",
    "range": [
      1,
      3
    ],
    "audioSrc": "audio/toeic/pilot/pilot-p3-01.m4a",
    "accents": [
      "US",
      "UK",
      "AU"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following three-speaker product development conversation and answer questions 1 through 3.",
    "turns": [
      {
        "speaker": "Lauren",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Thanks for dialing in early, Alistair and Tamsin. Our winter field testers in Denver just reported a snag with the pre-production Pulse-3 bicycle taillights. When temperatures drop below freezing, the silicone mounting straps stiffen up and are hard to buckle around seat posts.",
        "note": "Q1 Problem: Silicone mounting straps stiffen in freezing temperatures.",
        "jaNote": "Q1根拠: 氷点下になるとシリコン製固定ストラップが硬くなり取り付けにくくなる問題。"
      },
      {
        "speaker": "Alistair",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "That explains why we didn't catch it during summer lab trials. The compound vendor probably mixed a higher durometer batch than our engineering sheet specified.",
        "note": "Identifies supplier rubber compound issue.",
        "jaNote": "仕入先の配合硬度が高すぎた可能性を指摘。"
      },
      {
        "speaker": "Lauren",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Could we switch to a rigid plastic clip mount on the back of the light housing instead of waiting for softer silicone?",
        "note": "Prompts Alistair's intention remark in Turn 4.",
        "jaNote": "本体背面のクリップ構造変更を提案し、次の意図問題発言を引き出す。"
      },
      {
        "speaker": "Alistair",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "We already ran twenty hours of waterproof testing on the current casing.",
        "note": "Q2 Intention: Rejects changing the outer casing because it would invalidate completed waterproof certification.",
        "jaNote": "Q2意図問題根拠: 現行外装で20時間の防水試験を終えているため、外装設計を変更したくない（再試験を避けたい）という意図。"
      },
      {
        "speaker": "Tamsin",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Fair point, Alistair, let's leave the waterproof housing untouched and just replace the straps. Lauren, if you call the elastomer supplier today for a softer cold-rated batch, how much will our store sample drop slip?",
        "note": "Keeps housing unchanged; assigns supplier call to Lauren.",
        "jaNote": "外装は維持し、Laurenに素材業者への連絡を振り分ける。"
      },
      {
        "speaker": "Lauren",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "About seven days. Alistair, can you inspect the strap mold tolerances while I get the new rubber batch air-freighted?",
        "note": "Assigns strap mold check to Alistair; Lauren handles air freight.",
        "jaNote": "Alistairが金型公差を点検、Laurenが新素材の空輸を手配。"
      },
      {
        "speaker": "Tamsin",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Then I'll reach out to our specialty bike dealers across Melbourne and Seattle this afternoon so they expect demo units one week later than listed.",
        "note": "Q3 Speaker Attribution: Tamsin will notify specialty bicycle retailers about the one-week demo delay.",
        "jaNote": "Q3根拠: Tamsinは自転車専門店へサンプル納品が1週間遅れる旨を連絡する。"
      }
    ],
    "questions": [
      {
        "id": "pilot-p3-01-q1",
        "family": "pilot-p3-veloce-strap-defect",
        "number": 1,
        "skill": "p3.three-speaker",
        "skillTag": "Product Launch Issue Identification",
        "jaSkillTag": "新製品発売前の不具合内容把握",
        "errorTag": "Technical Detail Misread",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "What problem did field testers discover with the Pulse-3 bicycle taillight?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "When temperatures drop below freezing, the silicone mounting straps stiffen up and are hard to buckle around seat posts.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Its rechargeable battery drains rapidly in cold weather.",
            "explain": "Wrong: Battery performance is never discussed; the freezing-weather issue affects only the silicone mounting straps.",
            "jaExplain": "誤り: バッテリー消耗ではなく、シリコン製取り付けストラップの硬化が問題です。"
          },
          {
            "key": "B",
            "text": "Water leaked inside the housing during lab testing.",
            "explain": "Wrong: Alistair confirms the current casing passed twenty hours of waterproof testing.",
            "jaExplain": "誤り: 現行ケースは20時間の防水試験をすでに完了しています。"
          },
          {
            "key": "C",
            "text": "The rubber attachment straps lose flexibility in freezing conditions.",
            "explain": "Correct: Paraphrases 'When temperatures drop below freezing, the silicone mounting straps stiffen up and are hard to buckle'.",
            "jaExplain": "正解: 氷点下でシリコン製固定ストラップが硬くなり留めにくくなるという報告の言い換えです。"
          },
          {
            "key": "D",
            "text": "The red LED brightness fell below retail safety rules.",
            "explain": "Wrong: Light output and safety brightness regulations are not mentioned by any speaker.",
            "jaExplain": "誤り: LEDの明るさや安全基準違反についての言及はありません。"
          }
        ]
      },
      {
        "id": "pilot-p3-01-q2",
        "family": "pilot-p3-veloce-casing-intention",
        "number": 2,
        "skill": "p3.speaker-intention",
        "skillTag": "Speaker Intention (Implicit Objection)",
        "jaSkillTag": "話者の意図問題（設計変更への難色）",
        "errorTag": "Speaker Intention Misread",
        "remedialLessonId": "l3-intention-graphics",
        "prompt": "What does Alistair imply when he says, \"We already ran twenty hours of waterproof testing on the current casing\"?",
        "isGraphic": false,
        "isIntention": true,
        "evidence": "switch to a rigid plastic clip mount on the back of the light housing -> We already ran twenty hours of waterproof testing on the current casing.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The lab needs to repeat the waterproof check on the silicone straps.",
            "explain": "Wrong: The twenty-hour test applied to the light casing itself, not to the mounting straps.",
            "jaExplain": "誤り: 防水試験の対象は本体外装(casing)であり、ストラップの再試験を促す意図ではありません。"
          },
          {
            "key": "B",
            "text": "He does not want to modify the outer shell design.",
            "explain": "Correct: Responding to Lauren's proposal to change the housing into a plastic clip mount, Alistair warns that altering the casing would waste twenty hours of completed waterproof testing; Tamsin immediately agrees to leave the housing untouched.",
            "jaExplain": "正解: 外装をプラスチッククリップ式へ変える案に対し、完了済みの20時間防水試験が無駄になるため外装設計は変えたくないと暗に反対しています。"
          },
          {
            "key": "C",
            "text": "The summer trials lasted longer than originally budgeted.",
            "explain": "Wrong: He raises the completed test hours to protect the existing casing, not to complain about summer lab costs.",
            "jaExplain": "誤り: 夏期テストの予算超過を嘆いているわけではなく、外装維持の根拠を示しています。"
          },
          {
            "key": "D",
            "text": "Lauren should inspect the waterproof seals in Denver.",
            "explain": "Wrong: No travel to Denver is suggested; Lauren stays to contact the elastomer supplier.",
            "jaExplain": "誤り: デンバーへの出張やシール点検の指示は含まれていません。"
          }
        ]
      },
      {
        "id": "pilot-p3-01-q3",
        "family": "pilot-p3-veloce-tamsin-action",
        "number": 3,
        "skill": "p3.speaker-attribution",
        "skillTag": "3-Speaker Role Attribution (Tamsin)",
        "jaSkillTag": "3名会話の担当者別アクション特定 (Tamsin)",
        "errorTag": "Wrong-Speaker Attribution Trap",
        "remedialLessonId": "l3-lookahead-speakers",
        "prompt": "What does Tamsin say she will do this afternoon?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "I'll reach out to our specialty bike dealers across Melbourne and Seattle this afternoon so they expect demo units one week later than listed.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Arrange air freight for a softer elastomer batch",
            "explain": "Trap: Wrong speaker; Lauren (not Tamsin) is calling the supplier and arranging air freight.",
            "jaExplain": "罠: 話者の取り違え。新素材の空輸手配を担当するのはLaurenです。"
          },
          {
            "key": "B",
            "text": "Verify the manufacturing tolerances on the strap mold",
            "explain": "Trap: Wrong speaker; Lauren assigns the strap mold tolerance inspection to Alistair.",
            "jaExplain": "罠: 話者の取り違え。ストラップ金型の公差点検を行うのはAlistairです。"
          },
          {
            "key": "C",
            "text": "Recruit additional winter field testers in Denver",
            "explain": "Wrong: Denver testers already completed their feedback; no new recruitment is planned.",
            "jaExplain": "誤り: デンバーの試用モニターを新規募集する話はありません。"
          },
          {
            "key": "D",
            "text": "Inform bicycle shops that demonstration units will arrive a week late",
            "explain": "Correct: Paraphrases Tamsin's closing commitment to contact specialty bike dealers in Melbourne and Seattle about the one-week sample delay.",
            "jaExplain": "正解: メルボルンとシアトルの自転車専門店にデモ機が1週間遅れると連絡するTamsinの担当と完全一致します。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p3-pilot-02",
    "section": "listening",
    "part": 3,
    "difficulty": "650-860",
    "targetSeconds": 95,
    "title": "Part 3 Pilot Drill: Warehouse Freight Reassignment & Loading Dock Table",
    "jaTitle": "Part 3 パイロット演習: 倉庫出荷トラブル × 積み込みドック表照合",
    "summary": "Track a Canadian foreman and British dispatcher rerouting delayed cedar pallets onto a different freight carrier using a printed loading dock table.",
    "jaSummary": "カナダ人現場主任と英国人配車担当の2名会話。遅れた木材パレットを別便へ振り替える際、印刷されたドック表から音声未発話の番号を特定します。",
    "remedialLessonId": "l3-intention-graphics",
    "kind": "part34",
    "family": "pilot-p3-redwood-dock-table",
    "range": [
      1,
      3
    ],
    "audioSrc": "audio/toeic/pilot/pilot-p3-02.m4a",
    "accents": [
      "CA",
      "UK"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following warehouse conversation and refer to the loading dock table for questions 1 through 3.",
    "turns": [
      {
        "speaker": "Ben",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "Farida, we hit a snag with the four pallets of kiln-dried cedar boards bound for our prairie builders. The electric pallet jack lost power halfway through shrink-wrapping, so my crew missed the two-fifteen rail cutoff.",
        "note": "Q1 Cause: Electric pallet jack battery died during shrink-wrapping, causing them to miss the 2:15 P.M. cutoff.",
        "jaNote": "Q1根拠: 包装中に電動パレットジャッキの電源が落ち、2:15の便に間に合わなかった。"
      },
      {
        "speaker": "Farida",
        "accent": "UK",
        "voiceKey": "UK-F",
        "text": "Good thing you radioed right away, Ben. Northern Rail Freight already pulled out of Bay Two, and the Spokane carrier at three o'clock is filled to weight capacity with roofing shingles.",
        "note": "Excludes Bay 2 (Northern Rail) and Bay 4 (Spokane / 3:00 P.M.).",
        "jaNote": "Bay 2（既に出発）と3:00のSpokane便（積載重量いっぱい）を除外。"
      },
      {
        "speaker": "Ben",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "Do we have any afternoon highway carrier still open that can take four timber pallets before evening?",
        "note": "Prompts the graphic lookup.",
        "jaNote": "夕刻前に木材4パレットを積める空き便があるか確認。"
      },
      {
        "speaker": "Farida",
        "accent": "UK",
        "voiceKey": "UK-F",
        "text": "Yes. The dispatcher at Great Lakes Haulage just confirmed they have space for four extra pallets and won't leave until three forty-five. Go ahead and stage the wrapped cedar right outside their dock door.",
        "note": "Q2 Graphic Bridge: Great Lakes Haulage (3:45 P.M.) -> Bay 6 on the table (Bay 6 is NEVER spoken aloud!).",
        "jaNote": "Q2図表照合根拠: Great Lakes Haulage（3:45出発）のドックへ運ぶよう指示 -> 表から音声未発話の Bay 6 を特定！"
      },
      {
        "speaker": "Ben",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "Got it, we swapped in a fresh battery pack, so I'll haul those pallets over immediately. Will the existing freight paperwork still work?",
        "note": "Sets up Farida's closing action.",
        "jaNote": "既存書類が使えるか確認し、Faridaの次の行動を引き出す。"
      },
      {
        "speaker": "Farida",
        "accent": "UK",
        "voiceKey": "UK-F",
        "text": "No, since we changed carriers, I'll print revised barcode manifests upstairs and walk them down to your staging desk before three thirty.",
        "note": "Q3 Next Step: Farida will print revised barcode manifests and bring them to the staging desk before 3:30 P.M.",
        "jaNote": "Q3根拠: 運送会社変更に伴い、Faridaが改訂版バーコード積荷目録を印刷して3時半前に現場デスクへ持参する。"
      }
    ],
    "graphic": {
      "type": "table",
      "badge": "PART 3 GRAPHIC · LOADING DOCK ASSIGNMENTS",
      "title": "Redwood Distribution - Tuesday Afternoon Outbound Docks",
      "subtitle": "East Yard Dispatch Board",
      "headers": [
        "Loading Bay",
        "Freight Carrier",
        "Destination Hub",
        "Scheduled Departure"
      ],
      "rows": [
        [
          "Bay 2",
          "Northern Rail Freight",
          "Calgary",
          "2:15 P.M."
        ],
        [
          "Bay 4",
          "Cascade Express",
          "Spokane",
          "3:00 P.M."
        ],
        [
          "Bay 6",
          "Great Lakes Haulage",
          "Winnipeg",
          "3:45 P.M."
        ],
        [
          "Bay 8",
          "Pacific Line Cargo",
          "Anchorage",
          "4:30 P.M."
        ]
      ],
      "highlightRow": 2,
      "footnote": "All carrier substitutions require updated barcode manifest slips prior to trailer sealing.",
      "bridgeNote": "Audio eliminates Northern Rail Freight (already left Bay 2) and the 3:00 P.M. Spokane carrier (full), then assigns the four cedar pallets to Great Lakes Haulage departing at 3:45 P.M. -> Bay 6 (never spoken aloud!).",
      "jaBridgeNote": "音声ではBay 2（既発）とSpokane便（満載）を除外し、3:45出発のGreat Lakes Haulageへ振り替えると指示。表から音声では一度も言及されないBay 6を特定します。"
    },
    "questions": [
      {
        "id": "pilot-p3-02-q1",
        "family": "pilot-p3-redwood-delay-cause",
        "number": 1,
        "skill": "p3.detail-cause",
        "skillTag": "Operational Delay Cause",
        "jaSkillTag": "出荷遅延の原因把握",
        "errorTag": "Equipment Cause Paraphrase",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "Why did Ben's crew miss the 2:15 P.M. freight departure?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "The electric pallet jack lost power halfway through shrink-wrapping, so my crew missed the two-fifteen rail cutoff.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "A motorized lifting tool ran out of battery during wrapping.",
            "explain": "Correct: Paraphrases 'The electric pallet jack lost power halfway through shrink-wrapping'.",
            "jaExplain": "正解: 包装途中に電動パレットジャッキの電池が切れた(lost power)ことの言い換えです。"
          },
          {
            "key": "B",
            "text": "The kiln-dried cedar boards arrived late from the sawmill.",
            "explain": "Wrong: The cedar boards were already on the warehouse floor being shrink-wrapped.",
            "jaExplain": "誤り: 木材自体はすでに倉庫にあり包装作業中でした。"
          },
          {
            "key": "C",
            "text": "Roofing shingles blocked access to Bay 2.",
            "explain": "Trap: Roofing shingles filled the 3:00 P.M. Spokane truck at Bay 4, not blocking Bay 2.",
            "jaExplain": "罠: 屋根材(roofing shingles)は3時発Spokane便の積荷であり、Bay 2を塞いだわけではありません。"
          },
          {
            "key": "D",
            "text": "Northern Rail Freight departed earlier than listed.",
            "explain": "Wrong: Northern Rail left at its scheduled 2:15 P.M. cutoff; Ben's crew missed the deadline.",
            "jaExplain": "誤り: 鉄道便が予定より早く出発したのではなく、倉庫側が2:15の締切に遅れました。"
          }
        ]
      },
      {
        "id": "pilot-p3-02-q2",
        "family": "pilot-p3-redwood-bay-graphic",
        "number": 2,
        "skill": "p3.graphic-link",
        "skillTag": "Graphic Cross-Column Lookup (Carrier -> Bay)",
        "jaSkillTag": "図表照合（運送会社名から積み込み番号を逆引き）",
        "errorTag": "Graphic Row Mismatch",
        "remedialLessonId": "l3-intention-graphics",
        "prompt": "Look at the graphic. To which loading bay will Ben move the cedar pallets?",
        "isGraphic": true,
        "isIntention": false,
        "evidence": "Great Lakes Haulage just confirmed they have space for four extra pallets and won't leave until three forty-five -> Bay 6",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Bay 2",
            "explain": "Trap: Bay 2 (Northern Rail Freight) is named aloud specifically because that train already departed.",
            "jaExplain": "罠: 音声で名指しされたBay 2はすでに出発してしまった元の便です。"
          },
          {
            "key": "B",
            "text": "Bay 4",
            "explain": "Trap: Bay 4 handles the 3:00 P.M. Spokane carrier (Cascade Express), which Farida states is full to weight capacity.",
            "jaExplain": "罠: Bay 4のSpokane便は屋根材で重量上限に達しているため積めません。"
          },
          {
            "key": "C",
            "text": "Bay 6",
            "explain": "Correct: Matches Great Lakes Haulage departing at 3:45 P.M., which has room for four extra pallets; 'Bay 6' is never spoken aloud.",
            "jaExplain": "正解: 4パレットの空きがあり3:45出発の Great Lakes Haulage に対応する Bay 6（音声未発話）が正解です。"
          },
          {
            "key": "D",
            "text": "Bay 8",
            "explain": "Wrong: Bay 8 (Pacific Line Cargo to Anchorage at 4:30 P.M.) is never selected by the speakers.",
            "jaExplain": "誤り: Bay 8のアンカレッジ便は選択されていません。"
          }
        ]
      },
      {
        "id": "pilot-p3-02-q3",
        "family": "pilot-p3-redwood-manifest-action",
        "number": 3,
        "skill": "p3.closing-action",
        "skillTag": "Closing Speaker Action",
        "jaSkillTag": "会話末尾の担当者アクション把握",
        "errorTag": "Speaker Role Swap",
        "remedialLessonId": "l3-lookahead-speakers",
        "prompt": "What will Farida do before 3:30 P.M.?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "print revised barcode manifests upstairs and walk them down to your staging desk before three thirty",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Replace the depleted battery pack on the pallet jack",
            "explain": "Trap: Wrong speaker and tense; Ben says his crew already swapped in a fresh battery pack.",
            "jaExplain": "罠: バッテリー交換はBenの班がすでに済ませた作業です。"
          },
          {
            "key": "B",
            "text": "Deliver updated shipping documents to the warehouse floor",
            "explain": "Correct: Paraphrases Farida's promise to print revised barcode manifests upstairs and bring them down to Ben's staging desk before 3:30 P.M.",
            "jaExplain": "正解: 改訂版バーコード積荷目録を印刷し、3時半前に作業フロアのデスクへ持参する約束の言い換えです。"
          },
          {
            "key": "C",
            "text": "Unload roofing shingles from the Spokane truck",
            "explain": "Wrong: No cargo is being removed from the Spokane trailer; the cedar is simply moved to Great Lakes Haulage.",
            "jaExplain": "誤り: Spokane便の荷降ろしではなく、別キャリアへの振り替えで解決します。"
          },
          {
            "key": "D",
            "text": "Seal the trailer doors at the Winnipeg hub",
            "explain": "Wrong: Winnipeg is the destination hub listed on the chart; Farida works at the outbound dispatch office.",
            "jaExplain": "誤り: Winnipegは到着地ハブであり、Faridaは発送拠点のオフィスにいます。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p4-pilot-01",
    "section": "listening",
    "part": 4,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 4 Pilot Drill: Conference Hall Pivot Announcement & Floorplan Map",
    "jaTitle": "Part 4 パイロット演習: 国際会議アナウンス（時間・部屋変更 × 会場見取り図）",
    "summary": "Decode an Australian conference PA announcement with both a time shift and a room relocation mapped onto a 6-room Level 2 floorplan without naming the new room aloud.",
    "jaSummary": "豪州アクセントの会議アナウンスで、開始時刻と会場の両方が変更される中盤ピボットを捉え、見取り図から音声未発話の部屋番号を特定します。",
    "remedialLessonId": "l4-stamina-accents",
    "kind": "part34",
    "family": "pilot-p4-nordic-cleantech-floorplan",
    "range": [
      1,
      3
    ],
    "audioSrc": "audio/toeic/pilot/pilot-p4-01.m4a",
    "accents": [
      "AU"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following conference hall announcement and refer to the Level 2 floor plan for questions 1 through 3.",
    "turns": [
      {
        "speaker": "Conference Announcer",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Good afternoon, delegates, and welcome back to the Nordic Clean-Tech Forum here at Silverpine Convention Pavilion. Before our afternoon engineering tracks begin, please take note of an important schedule and venue update.",
        "note": "Opening: Frames afternoon track schedule and venue revision.",
        "jaNote": "冒頭: 午後のエンジニアリング部門における時間・会場変更の告知。"
      },
      {
        "speaker": "Conference Announcer",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Our Offshore Wind Maintenance Panel was originally printed in the program for two o'clock in Room two oh three beside the Main Stage Annex. However, because morning pre-registration exceeded seating limits and our sound crew needs a few extra minutes to connect overflow microphones, the panel will now begin twenty minutes later, at two twenty.",
        "note": "Q1 Mid-Talk Time Pivot: Original 2:00 P.M. overwritten -> new start time is 2:20 P.M.",
        "jaNote": "Q1時刻変更根拠: 元の午後2時から20分繰り下げられ、午後2時20分開始に変更。"
      },
      {
        "speaker": "Conference Announcer",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "To accommodate everyone comfortably, we have also moved that session out of the north wing. Please head to the spacious southeast corner hall directly opening onto the Harbor Terrace instead.",
        "note": "Q2 Floorplan Bridge: Southeast corner hall opening onto Harbor Terrace -> Room 206 (NEVER spoken aloud!).",
        "jaNote": "Q2見取り図照合根拠: 北棟から移動し「Harbor Terraceに面する南東角のホール」＝ Room 206（音声未発話）！"
      },
      {
        "speaker": "Conference Announcer",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Finally, if you pre-ordered a bound copy of this year's technical proceedings handbook, stop by the staffed counter inside the Sponsor Lounge before four o'clock and scan the QR code on your conference lanyard to pick it up.",
        "note": "Q3 Closing Listener Action: Scan lanyard QR code at the Sponsor Lounge desk before 4:00 P.M. to collect pre-ordered handbooks.",
        "jaNote": "Q3末尾指示根拠: 午後4時までにSponsor Loungeのカウンターで名札ストラップのQRコードをスキャンして事前注文のハンドブックを受け取る。"
      }
    ],
    "graphic": {
      "type": "floorplan",
      "badge": "PART 4 GRAPHIC · LEVEL 2 FLOOR PLAN",
      "title": "Silverpine Convention Pavilion - Level 2 Map",
      "subtitle": "North Wing (Top Row) · South Wing (Bottom Row)",
      "columns": 3,
      "cells": [
        {
          "code": "Room 201",
          "label": "Northwest · Press Briefing"
        },
        {
          "code": "Room 202",
          "label": "North Center · Catering Pantry"
        },
        {
          "code": "Room 203",
          "label": "Northeast · Main Stage Annex"
        },
        {
          "code": "Room 204",
          "label": "Southwest · Main Escalators"
        },
        {
          "code": "Room 205",
          "label": "South Center · Sponsor Lounge"
        },
        {
          "code": "Room 206",
          "label": "Southeast · Harbor Terrace"
        }
      ],
      "highlightCell": 5,
      "footnote": "Restrooms and luggage lockers are located along the central corridor between the North and South wings.",
      "bridgeNote": "Audio rejects Room 203 (Main Stage Annex, North Wing) due to overflow registration and directs attendees to 'the spacious southeast corner hall directly opening onto the Harbor Terrace' -> Room 206 (never named aloud!).",
      "jaBridgeNote": "音声では北棟のRoom 203を定員超過のため変更し、「Harbor Terraceに面する南東角」とだけ案内。見取り図から音声では一度も言及されないRoom 206を特定します。"
    },
    "questions": [
      {
        "id": "pilot-p4-01-q1",
        "family": "pilot-p4-nordic-time-pivot",
        "number": 1,
        "skill": "p4.schedule-revision",
        "skillTag": "Mid-Talk Time Pivot Overwrite",
        "jaSkillTag": "中盤の開始時刻変更（旧時刻の上書き）",
        "errorTag": "Outdated Time Trap",
        "remedialLessonId": "l4-monologue-zones",
        "prompt": "What is the revised starting time for the Offshore Wind Maintenance Panel?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "the panel will now begin twenty minutes later, at two twenty.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "2:00 P.M.",
            "explain": "Trap: Outdated original time printed in the program before the speaker announces the 20-minute delay.",
            "jaExplain": "罠: プログラム印刷時の旧開始時刻。直後に20分繰り下げが発表されます。"
          },
          {
            "key": "B",
            "text": "2:20 P.M.",
            "explain": "Correct: Directly matches the revised start time announced after the 'However' pivot ('twenty minutes later, at two twenty').",
            "jaExplain": "正解: However の後で告知された変更後の開始時刻(2:20 P.M.)と完全一致します。"
          },
          {
            "key": "C",
            "text": "2:40 P.M.",
            "explain": "Wrong: Overstates the 20-minute adjustment from 2:00 P.M.",
            "jaExplain": "誤り: 元の2時から20分後なので2:40ではありません。"
          },
          {
            "key": "D",
            "text": "4:00 P.M.",
            "explain": "Trap: 4:00 P.M. is the closing deadline for collecting pre-ordered handbooks, not the panel start time.",
            "jaExplain": "罠: 午後4時はハンドブック受け取りの締切時刻です。"
          }
        ]
      },
      {
        "id": "pilot-p4-01-q2",
        "family": "pilot-p4-nordic-room-floorplan",
        "number": 2,
        "skill": "p4.graphic-floorplan",
        "skillTag": "Floorplan Spatial Mapping (Unnamed Room)",
        "jaSkillTag": "会場見取り図の空間照合（音声未発話の部屋）",
        "errorTag": "Floorplan Landmark Lock Trap",
        "remedialLessonId": "l4-stamina-accents",
        "prompt": "Look at the graphic. Where will the Offshore Wind Maintenance Panel be held?",
        "isGraphic": true,
        "isIntention": false,
        "evidence": "head to the spacious southeast corner hall directly opening onto the Harbor Terrace instead -> Room 206",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Room 201",
            "explain": "Wrong: Room 201 is the northwest Press Briefing room in the north wing, which the panel is leaving.",
            "jaExplain": "誤り: Room 201は北西のPress Briefing室であり、北棟からの移動先ではありません。"
          },
          {
            "key": "B",
            "text": "Room 203",
            "explain": "Trap: Outdated original venue named aloud ('originally printed ... in Room two oh three beside the Main Stage Annex').",
            "jaExplain": "罠: 音声で読み上げられた変更前の旧会場です。"
          },
          {
            "key": "C",
            "text": "Room 205",
            "explain": "Trap: Room 205 is the Sponsor Lounge where delegates pick up handbooks, not the panel venue.",
            "jaExplain": "罠: Room 205はハンドブック受け取り場所のSponsor Loungeです。"
          },
          {
            "key": "D",
            "text": "Room 206",
            "explain": "Correct: The floorplan places Room 206 in the southeast corner beside the Harbor Terrace, matching the announcer's spatial cue without naming '206'.",
            "jaExplain": "正解: 見取り図で南東角・Harbor Terraceに接する Room 206（音声未発話）が変更後の会場です。"
          }
        ]
      },
      {
        "id": "pilot-p4-01-q3",
        "family": "pilot-p4-nordic-handbook-pickup",
        "number": 3,
        "skill": "p4.closing-action",
        "skillTag": "Closing Listener Procedure",
        "jaSkillTag": "末尾の受け取り手順確認",
        "errorTag": "Listener Action Detail Miss",
        "remedialLessonId": "l4-graphic-intention",
        "prompt": "How can delegates collect a pre-ordered technical proceedings handbook?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "stop by the staffed counter inside the Sponsor Lounge before four o'clock and scan the QR code on your conference lanyard",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "By scanning their conference badge code at the Sponsor Lounge desk",
            "explain": "Correct: Paraphrases 'stop by the staffed counter inside the Sponsor Lounge before four o'clock and scan the QR code on your conference lanyard'.",
            "jaExplain": "正解: Sponsor Loungeの受付カウンターで名札ストラップ(lanyard)のQRコードをスキャンして受け取る手順の言い換えです。"
          },
          {
            "key": "B",
            "text": "By presenting a paper receipt at the Press Briefing room",
            "explain": "Wrong: Neither paper receipts nor the Press Briefing room (Room 201) is involved in handbook pickup.",
            "jaExplain": "誤り: 紙の領収書提示やPress Briefing室での受け取りは案内されていません。"
          },
          {
            "key": "C",
            "text": "By requesting a copy from the sound crew at 2:20 P.M.",
            "explain": "Wrong: The sound crew is setting up overflow microphones for the panel, not distributing books.",
            "jaExplain": "誤り: 音響スタッフはマイク設営担当であり書籍配布は行いません。"
          },
          {
            "key": "D",
            "text": "By retrieving it from the central corridor luggage lockers",
            "explain": "Trap: Echoes 'luggage lockers' from the map footnote rather than the spoken Sponsor Lounge instructions.",
            "jaExplain": "罠: 見取り図脚注の手荷物ロッカーを拾った誤答。受け取り先はSponsor Loungeです。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p5-pilot-01",
    "section": "reading",
    "part": 5,
    "difficulty": "650-860",
    "targetSeconds": 120,
    "title": "Part 5 Pilot Drill: Six Core Grammar & Workplace Collocation Patterns",
    "jaTitle": "Part 5 パイロット演習: 頻出文法・品詞・時制・コロケーション6選",
    "summary": "Six unseen surgical Part 5 items (20s target each) testing adverb-before-participle, time-clause present tense, semicolon connectors, direct transitives, confusable adjectives, and passive participles.",
    "jaSummary": "1問20秒目安。過去分詞前の副詞・時を表す副詞節の現在形・セミコロン接続副詞・他動詞 attend・混同形容詞・分詞構文の6問を攻略します。",
    "remedialLessonId": "r5-clause-skeleton",
    "kind": "part5",
    "items": [
      {
        "id": "pilot-p5-01",
        "family": "pilot-p5-adverb-before-participle",
        "number": 1,
        "part": 5,
        "skill": "p5.word-form",
        "skillTag": "Adverb Modifying Passive Past Participle",
        "jaSkillTag": "受動態の過去分詞を修飾する副詞",
        "errorTag": "Be + Adverb + Past Participle Trap",
        "remedialLessonId": "r5-clause-skeleton",
        "sentence": "The gallery's newly acquired bronze sculptures were ------- restored by conservation specialists over an eight-month period.",
        "l1Trap": "Seeing 'were ___' often lures learners into picking an adjective ('meticulous'). Always look past the blank: 'restored' completes the passive verb 'were restored', so only an ADVERB ('meticulously') can modify how they were restored.",
        "jaL1Trap": "be動詞 were の直後だからと形容詞 meticulous を選ぶ誤答が頻出します。直後の過去分詞 restored（修復された）を修飾するため副詞 meticulously が正解です。",
        "evidence": "bronze sculptures were ------- restored by conservation specialists",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "The gallery's newly acquired bronze sculptures"
          },
          {
            "role": "verb",
            "label": "Passive Auxiliary",
            "jaLabel": "受動助動詞",
            "text": "were"
          },
          {
            "role": "blank",
            "label": "Manner Adverb",
            "jaLabel": "様態副詞スロット",
            "text": "-------"
          },
          {
            "role": "verb",
            "label": "Past Participle",
            "jaLabel": "過去分詞",
            "text": "restored by conservation specialists"
          },
          {
            "role": "modifier",
            "label": "Duration",
            "jaLabel": "期間",
            "text": "over an eight-month period."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "meticulous",
            "tag": "Adjective Trap",
            "explain": "Wrong: An adjective cannot modify the passive verb participle 'restored'.",
            "jaExplain": "誤り: 形容詞 meticulous は動詞要素 restored を修飾できません。"
          },
          {
            "key": "B",
            "text": "meticulously",
            "tag": "Key · Adverb",
            "explain": "Correct: Adverb modifying 'restored' to describe how carefully specialists carried out the restoration.",
            "jaExplain": "正解: 「細心の注意を払って修復された」と過去分詞 restored を修飾する副詞 meticulously です。"
          },
          {
            "key": "C",
            "text": "meticulousness",
            "tag": "Noun Trap",
            "explain": "Wrong: An abstract noun cannot sit between 'were' and 'restored'.",
            "jaExplain": "誤り: 抽象名詞 meticulousness は were と restored の間に置けません。"
          },
          {
            "key": "D",
            "text": "more meticulous",
            "tag": "Comparative Adjective Trap",
            "explain": "Wrong: Still an adjective form, and no comparison benchmark ('than') appears in the sentence.",
            "jaExplain": "誤り: 比較級でも形容詞であり動詞を修飾できず、比較対象も存在しません。"
          }
        ]
      },
      {
        "id": "pilot-p5-02",
        "family": "pilot-p5-time-clause-present",
        "number": 2,
        "part": 5,
        "skill": "p5.time-clause-tense",
        "skillTag": "Time Clause Present-for-Future Rule",
        "jaSkillTag": "時を表す副詞節での現在形（未来代用）",
        "errorTag": "Will in Time Clause Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "As soon as the quality-assurance engineer ------- the valve pressure test, the bottling line will resume full production.",
        "l1Trap": "Even though the main clause uses future 'will resume', English forbids 'will' inside time adverbial clauses opened by 'as soon as', 'when', 'once', or 'before'. Use simple present 'completes'.",
        "jaL1Trap": "主節に will resume があるため未来形 will complete を選びたくなりますが、As soon as が導く時を表す副詞節では未来のことでも現在形 completes を使うルールです。",
        "evidence": "As soon as the quality-assurance engineer ------- the valve pressure test, the bottling line will resume",
        "chunks": [
          {
            "role": "modifier",
            "label": "Time Conjunction",
            "jaLabel": "時の接続詞",
            "text": "As soon as"
          },
          {
            "role": "subject",
            "label": "Singular Subject",
            "jaLabel": "単数主語",
            "text": "the quality-assurance engineer"
          },
          {
            "role": "blank",
            "label": "Present Tense Verb",
            "jaLabel": "現在形動詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Object",
            "jaLabel": "目的語",
            "text": "the valve pressure test,"
          },
          {
            "role": "verb",
            "label": "Future Main Clause",
            "jaLabel": "未来の主節",
            "text": "the bottling line will resume full production."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "completes",
            "tag": "Key · Simple Present",
            "explain": "Correct: Present simple 'completes' agrees with singular 'engineer' and follows the time-clause rule for future events.",
            "jaExplain": "正解: 時を表す副詞節では現在形で未来を表すため、単数主語に一致する completes が正解です。"
          },
          {
            "key": "B",
            "text": "will complete",
            "tag": "Future-in-Time-Clause Trap",
            "explain": "Wrong: 'Will' is ungrammatical inside a future time clause introduced by 'As soon as'.",
            "jaExplain": "誤り: As soon as 節の中で未来助動詞 will は使えません。"
          },
          {
            "key": "C",
            "text": "completed",
            "tag": "Past Tense Mismatch",
            "explain": "Wrong: Past simple clashes with the future main clause 'will resume full production'.",
            "jaExplain": "誤り: 過去形 completed は主節の未来表現 will resume と時制が矛盾します。"
          },
          {
            "key": "D",
            "text": "completing",
            "tag": "Non-Finite Participle Trap",
            "explain": "Wrong: Present participle alone cannot serve as the finite verb after subject 'the quality-assurance engineer'.",
            "jaExplain": "誤り: 分詞 completing だけでは副詞節の述語動詞になりません。"
          }
        ]
      },
      {
        "id": "pilot-p5-03",
        "family": "pilot-p5-semicolon-nevertheless",
        "number": 3,
        "part": 5,
        "skill": "p5.connector",
        "skillTag": "Semicolon + Conjunctive Adverb vs. Conjunction",
        "jaSkillTag": "セミコロン＋カンマ間の接続副詞",
        "errorTag": "Semicolon Connector Matrix Trap",
        "remedialLessonId": "r5-prep-conj-matrix",
        "sentence": "Regional fuel surcharges rose steeply in October; -------, our domestic shipping fees for retail subscribers will remain frozen through December.",
        "l1Trap": "Look at the punctuation frame '; -------,'. Subordinating conjunctions ('although', 'whereas') and prepositions ('despite') CANNOT sit inside a semicolon-comma slot; only a conjunctive adverb ('nevertheless') fits.",
        "jaL1Trap": "セミコロン(;)とカンマ(,)に挟まれた位置には従属接続詞(although/whereas)や前置詞(despite)は置けません。接続副詞 nevertheless が文法的に唯一正解です。",
        "evidence": "rose steeply in October; -------, our domestic shipping fees for retail subscribers will remain frozen",
        "chunks": [
          {
            "role": "subject",
            "label": "Clause 1",
            "jaLabel": "第1独立節",
            "text": "Regional fuel surcharges rose steeply in October;"
          },
          {
            "role": "blank",
            "label": "Conjunctive Adverb",
            "jaLabel": "接続副詞スロット",
            "text": "-------,"
          },
          {
            "role": "subject",
            "label": "Clause 2 Subject",
            "jaLabel": "第2節の主語",
            "text": "our domestic shipping fees for retail subscribers"
          },
          {
            "role": "verb",
            "label": "Clause 2 Verb",
            "jaLabel": "第2節の動詞",
            "text": "will remain frozen through December."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "although",
            "tag": "Subordinating Conjunction Trap",
            "explain": "Wrong: Conjunction 'although' cannot stand parenthetically between a semicolon and a comma.",
            "jaExplain": "誤り: 接続詞 although は直後にカンマを挟んで接続副詞のように使えません。"
          },
          {
            "key": "B",
            "text": "despite",
            "tag": "Preposition Trap",
            "explain": "Wrong: Preposition 'despite' requires a noun phrase object immediately after it without a comma.",
            "jaExplain": "誤り: 前置詞 despite は直後に名詞句を必要とし、カンマで区切る用法はありません。"
          },
          {
            "key": "C",
            "text": "nevertheless",
            "tag": "Key · Conjunctive Adverb",
            "explain": "Correct: Conjunctive adverb fitting '; nevertheless,' to signal contrast between rising fuel surcharges and frozen shipping fees.",
            "jaExplain": "正解: セミコロンとカンマの間で逆接の独立節をつなげる接続副詞 nevertheless が正解です。"
          },
          {
            "key": "D",
            "text": "whereas",
            "tag": "Subordinating Conjunction Trap",
            "explain": "Wrong: Contrast conjunction 'whereas' introduces a subordinate clause without a semicolon-comma break.",
            "jaExplain": "誤り: 従属接続詞 whereas はセミコロン＋カンマ構造に入れられません。"
          }
        ]
      },
      {
        "id": "pilot-p5-04",
        "family": "pilot-p5-transitive-attend",
        "number": 4,
        "part": 5,
        "skill": "p5.transitivity",
        "skillTag": "Direct Transitive Verb (attend + event)",
        "jaSkillTag": "前置詞不要の他動詞 (attend + 行事)",
        "errorTag": "Transitive vs. Intransitive Verb Trap",
        "remedialLessonId": "r5-transitivity-nouns",
        "sentence": "All newly promoted branch directors are expected to ------- the two-day financial ethics workshop in Toronto next month.",
        "l1Trap": "Because 'the two-day financial ethics workshop' follows directly with NO preposition ('in', 'to'), intransitive verbs like 'participate (in)', 'listen (to)', and 'belong (to)' fail immediately; choose direct transitive 'attend'.",
        "jaL1Trap": "空欄直後に前置詞がなく直接イベント名詞句が続いています。participate (in)・listen (to)・belong (to) はすべて前置詞が必要な自動詞のため、他動詞 attend が確定します。",
        "evidence": "expected to ------- the two-day financial ethics workshop",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "All newly promoted branch directors"
          },
          {
            "role": "verb",
            "label": "Passive Expectation",
            "jaLabel": "動詞句",
            "text": "are expected to"
          },
          {
            "role": "blank",
            "label": "Direct Transitive Verb",
            "jaLabel": "他動詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Direct Object (No Prep)",
            "jaLabel": "直接目的語（前置詞なし）",
            "text": "the two-day financial ethics workshop in Toronto next month."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "attend",
            "tag": "Key · Direct Transitive",
            "explain": "Correct: 'Attend' is directly transitive and takes an event noun phrase ('the two-day workshop') with no preposition.",
            "jaExplain": "正解: 前置詞なしで研修や会議を目的語に取れる他動詞 attend が正解です。"
          },
          {
            "key": "B",
            "text": "participate",
            "tag": "Missing 'in' Trap",
            "explain": "Wrong: 'Participate' is intransitive and strictly requires the preposition 'in' before 'the workshop'.",
            "jaExplain": "誤り: 自動詞 participate を使うには後ろに前置詞 in が必須です。"
          },
          {
            "key": "C",
            "text": "listen",
            "tag": "Missing 'to' Trap",
            "explain": "Wrong: 'Listen' requires 'to' and does not collocate with attending an entire two-day workshop.",
            "jaExplain": "誤り: 自動詞 listen には to が必要であり、2日間の研修出席にも意味が合いません。"
          },
          {
            "key": "D",
            "text": "belong",
            "tag": "Missing 'to' + Meaning Trap",
            "explain": "Wrong: 'Belong' requires 'to' and refers to membership or ownership, not attending a workshop.",
            "jaExplain": "誤り: belong には前置詞 to が必要なうえ「所属する」という意味で不適です。"
          }
        ]
      },
      {
        "id": "pilot-p5-05",
        "family": "pilot-p5-confusable-considerable",
        "number": 5,
        "part": 5,
        "skill": "p5.confusable-words",
        "skillTag": "Confusable Adjectives (considerable vs. considerate)",
        "jaSkillTag": "混同しやすい形容詞 (considerable / considerate)",
        "errorTag": "Confusable Pair Trap",
        "remedialLessonId": "r5-transitivity-nouns",
        "sentence": "Installing high-efficiency geothermal heat pumps generated ------- savings on the resort's winter heating bills.",
        "l1Trap": "Both 'considerate' and 'considerable' are adjectives from 'consider', but 'considerate' describes a thoughtful PERSON, whereas 'considerable' modifies amounts/quantities ('considerable savings / expense / effort').",
        "jaL1Trap": "どちらも形容詞ですが、considerate は「思いやりのある（人）」、considerable は「かなりの（量・金額）」を表します。savings（節約額）を修飾できるのは considerable のみです。",
        "evidence": "generated ------- savings on the resort's winter heating bills",
        "chunks": [
          {
            "role": "subject",
            "label": "Gerund Subject",
            "jaLabel": "動名詞主語",
            "text": "Installing high-efficiency geothermal heat pumps"
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "本動詞",
            "text": "generated"
          },
          {
            "role": "blank",
            "label": "Quantity Adjective",
            "jaLabel": "程度形容詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Object",
            "jaLabel": "目的語",
            "text": "savings on the resort's winter heating bills."
          }
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "considerate",
            "tag": "Confusable Adjective Trap",
            "explain": "Wrong: 'Considerate' means kind and thoughtful toward people, not large in financial scale.",
            "jaExplain": "誤り: considerate は「思いやりのある」という意味で人柄を表し、節約額には使えません。"
          },
          {
            "key": "B",
            "text": "considering",
            "tag": "Preposition/Participle Trap",
            "explain": "Wrong: 'Considering' means 'taking into account' and does not modify 'savings' as a degree adjective.",
            "jaExplain": "誤り: 「〜を考慮すると」を表す前置詞・分詞であり、savings の程度形容詞になりません。"
          },
          {
            "key": "C",
            "text": "consideration",
            "tag": "Noun Trap",
            "explain": "Wrong: Noun 'consideration' fails to describe the size of the cost savings before 'savings'.",
            "jaExplain": "誤り: 名詞 consideration では savings の前で節約額の大きさを表す修飾語になりません。"
          },
          {
            "key": "D",
            "text": "considerable",
            "tag": "Key · Quantity Adjective",
            "explain": "Correct: 'Considerable savings' is a high-frequency business collocation meaning substantial cost reductions.",
            "jaExplain": "正解: considerable savings（かなりのコスト削減）というビジネス定番コロケーションを作ります。"
          }
        ]
      },
      {
        "id": "pilot-p5-06",
        "family": "pilot-p5-participial-clause-crafted",
        "number": 6,
        "part": 5,
        "skill": "p5.participle",
        "skillTag": "Sentence-Initial Passive Participial Clause",
        "jaSkillTag": "文頭の受動分詞構文（主節主語との態チェック）",
        "errorTag": "Participial Clause Agency Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "------- from sustainably harvested bamboo fibers, the new line of acoustic ceiling panels weighs half as much as conventional fiberglass.",
        "l1Trap": "Check the subject after the comma: 'the new line of acoustic ceiling panels'. Panels do not craft anything; they ARE crafted from bamboo fibers -> passive past participle 'Crafted'!",
        "jaL1Trap": "カンマ直後の主節主語は「新しい吸音天井パネル」。パネルは自ら作るのではなく竹繊維から「作られている（受動）」側なので、過去分詞 Crafted を選びます。",
        "evidence": "------- from sustainably harvested bamboo fibers, the new line of acoustic ceiling panels weighs",
        "chunks": [
          {
            "role": "blank",
            "label": "Passive Participle",
            "jaLabel": "受動分詞スロット",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Material Phrase",
            "jaLabel": "原料句",
            "text": "from sustainably harvested bamboo fibers,"
          },
          {
            "role": "subject",
            "label": "Main Subject (Recipient)",
            "jaLabel": "主節の主語（動作を受ける側）",
            "text": "the new line of acoustic ceiling panels"
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "本動詞",
            "text": "weighs half as much as conventional fiberglass."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Crafting",
            "tag": "Active Participle Trap",
            "explain": "Wrong: Active 'Crafting' implies the ceiling panels themselves are crafting something, and lacks a direct object.",
            "jaExplain": "誤り: 能動の Crafting では「天井パネルが何かを作っている」ことになり意味・目的語ともに不成立です。"
          },
          {
            "key": "B",
            "text": "Crafted",
            "tag": "Key · Passive Past Participle",
            "explain": "Correct: Passive participial opener ('Being crafted from...') matching the inanimate subject 'the new line of acoustic ceiling panels'.",
            "jaExplain": "正解: 「竹繊維から作られている」という受動の分詞構文を作る過去分詞 Crafted が正解です。"
          },
          {
            "key": "C",
            "text": "To craft",
            "tag": "Purpose Infinitive Trap",
            "explain": "Wrong: Infinitive of purpose ('In order to craft') requires an agent and direct object, not a passive material description.",
            "jaExplain": "誤り: 目的の不定詞 To craft では後ろに目的語がなく主語とも矛盾します。"
          },
          {
            "key": "D",
            "text": "Craft",
            "tag": "Imperative Verb Trap",
            "explain": "Wrong: Bare imperative verb cannot open a subordinate phrase separated by a comma before an indicative main clause.",
            "jaExplain": "誤り: 命令形の原形 Craft ではカンマ以下の主節と文法的に連結できません。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p6-pilot-01",
    "section": "reading",
    "part": 6,
    "difficulty": "730-900",
    "targetSeconds": 120,
    "title": "Part 6 Pilot Drill: Vendor Contract Renewal Notice & Bidirectional Insertion",
    "jaTitle": "Part 6 パイロット演習: 取引先契約更新通知（期限前置詞・語彙・双方向文挿入）",
    "summary": "Complete a 4-blank commercial textile supplier notice testing deadline prepositions, audit verb collocations, a two-way sentence insertion lock, and adverb precision.",
    "jaSummary": "繊維メーカーの仕入先向け契約更新通知で、期限前置詞 by・専門動詞 undergo・前後双方向アンカーの文挿入・副詞 readily を演習します。",
    "remedialLessonId": "r6-bidirectional-insertion",
    "kind": "part6",
    "family": "pilot-p6-halcyon-vendor-contract",
    "range": [
      1,
      4
    ],
    "doc": {
      "docType": "PART 6 · VENDOR CONTRACT NOTICE",
      "title": "Annual Raw-Cotton Supply Agreement Renewal & Quality Audit Update",
      "meta": [
        [
          "From",
          "Procurement Compliance Office, Halcyon Textile Mills"
        ],
        [
          "To",
          "Contracted Yarn & Fiber Suppliers"
        ],
        [
          "Date",
          "October 14"
        ],
        [
          "Reference",
          "Supplier Circular #HTM-209"
        ]
      ],
      "paragraphs": [
        [
          "Halcyon Textile Mills values your ongoing partnership as a certified fiber supplier. Contracted vendors wishing to renew their standing bulk-pricing agreements for the upcoming fiscal year must upload updated organic certification records ",
          {
            "blank": 1
          },
          " November 15."
        ],
        [
          "Under our revised environmental compliance clause, every incoming bale of combed cotton must ",
          {
            "blank": 2
          },
          " an independent moisture and dye-purity screening upon arrival at our Savannah receiving depot."
        ],
        [
          {
            "cohesion": "backward",
            "text": "Vendors whose sample lots satisfy all three purity thresholds for two consecutive quarters will automatically earn Preferred Partner status."
          },
          " ",
          {
            "blank": 3
          },
          " ",
          {
            "cohesion": "forward",
            "text": "In addition to faster payment, qualifying mills will receive early bidding access on our autumn upholstery weaving contracts."
          }
        ],
        [
          "Should your logistics coordinators encounter any technical difficulty uploading digital lot certificates to the vendor portal, our onboarding specialists are ",
          {
            "blank": 4
          },
          " available Monday through Friday from 8:00 A.M. to 5:00 P.M."
        ]
      ]
    },
    "blanks": [
      {
        "id": "pilot-p6-01-b1",
        "family": "pilot-p6-deadline-by",
        "number": 1,
        "isInsertion": false,
        "skill": "p6.time-preposition",
        "skillTag": "Deadline Preposition (by vs. until)",
        "jaSkillTag": "提出期限の前置詞 (by vs until)",
        "errorTag": "By vs. Until L1 Confusion",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "C",
        "evidence": "must upload updated organic certification records ------- November 15.",
        "cohesionNote": "'upload ... records' is a single completion action with a cutoff date -> deadline preposition 'by', NOT continuous 'until'.",
        "jaCohesionNote": "upload（アップロードを完了する）という一回的動作の締切なので「〜までに」の by が必須。継続の until は不可です。",
        "options": [
          {
            "key": "A",
            "text": "until",
            "explain": "Wrong: 'Until' describes an ongoing state continuing up to a date, not completing a document upload before a deadline.",
            "jaExplain": "誤り: until は継続動作を表し、書類アップロード完了の締切には使えません。"
          },
          {
            "key": "B",
            "text": "during",
            "explain": "Wrong: 'During' requires a period or event noun ('during November'), not a single cutoff date ('November 15').",
            "jaExplain": "誤り: during は期間を表す名詞と組み、特定の1日(November 15)の前には不適です。"
          },
          {
            "key": "C",
            "text": "by",
            "explain": "Correct: 'By November 15' expresses 'no later than November 15' for completing the document submission.",
            "jaExplain": "正解: 「11月15日までに」という完了期限を明確に示す前置詞 by です。"
          },
          {
            "key": "D",
            "text": "among",
            "explain": "Wrong: Spatial/group preposition 'among' requires plural items and cannot express a calendar deadline.",
            "jaExplain": "誤り: among は3つ以上の複数対象の間を表す前置詞で日付期限には使えません。"
          }
        ]
      },
      {
        "id": "pilot-p6-01-b2",
        "family": "pilot-p6-undergo-screening",
        "number": 2,
        "isInsertion": false,
        "skill": "p6.lexical-collocation",
        "skillTag": "Audit Verb Collocation (undergo screening)",
        "jaSkillTag": "検査コロケーション (undergo + screening)",
        "errorTag": "Prefix Verb Meaning Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "A",
        "evidence": "every incoming bale of combed cotton must ------- an independent moisture and dye-purity screening",
        "cohesionNote": "In industrial/compliance English, goods 'undergo an inspection / screening / audit' (= be subjected to testing).",
        "jaCohesionNote": "搬入品が品質検査を「受ける」ことを表す定番ビジネス動詞は undergo（undergo a screening / inspection）です。",
        "options": [
          {
            "key": "A",
            "text": "undergo",
            "explain": "Correct: 'Undergo a screening' means to pass through or be subjected to a required quality test.",
            "jaExplain": "正解: undergo a screening（検査を受ける）という極めて自然なビジネス・品質管理表現です。"
          },
          {
            "key": "B",
            "text": "overtake",
            "explain": "Wrong: 'Overtake' means to pass a moving vehicle or surpass a competitor, not pass through a quality screening.",
            "jaExplain": "誤り: overtake は「追い越す」という意味で検査を受ける文脈に不適です。"
          },
          {
            "key": "C",
            "text": "uphold",
            "explain": "Wrong: 'Uphold' means to defend or maintain a principle or legal ruling; cotton bales cannot uphold a screening.",
            "jaExplain": "誤り: uphold は「原則を支持・維持する」という意味で主語（綿花の梱包）と合いません。"
          },
          {
            "key": "D",
            "text": "underline",
            "explain": "Wrong: 'Underline' means to emphasize a point or draw a line beneath text.",
            "jaExplain": "誤り: underline は「下線を引く・強調する」であり品質検査の文脈に不適です。"
          }
        ]
      },
      {
        "id": "pilot-p6-01-b3",
        "family": "pilot-p6-preferred-partner-insertion",
        "number": 3,
        "isInsertion": true,
        "skill": "p6.sentence-insertion",
        "skillTag": "Bidirectional Sentence Insertion (Status -> Payment Benefit)",
        "jaSkillTag": "双方向アンカー文挿入（資格名称→支払い短縮）",
        "errorTag": "Part 6 Bidirectional Sentence Insertion",
        "remedialLessonId": "r6-bidirectional-insertion",
        "correctKey": "D",
        "evidence": "earn Preferred Partner status -> That designation entitles participating mills to accelerated ten-day invoice settlement -> In addition to faster payment",
        "cohesionNote": "Backward lock: 'That designation' refers directly to 'Preferred Partner status'. Forward lock: 'accelerated ten-day invoice settlement' is the exact prerequisite for 'In addition to faster payment' in the next sentence!",
        "jaCohesionNote": "直前文の Preferred Partner status を That designation で受け、直後文の In addition to faster payment（迅速な支払いに加えて）の根拠となる「10日以内の早期決済」を述べているのはDのみです。",
        "options": [
          {
            "key": "A",
            "text": "Our Savannah warehouse also expanded its loading bays for winter textile exports.",
            "explain": "Wrong: Warehouse expansion introduces neither a link to 'Preferred Partner status' nor the 'faster payment' referenced in the next sentence.",
            "jaExplain": "誤り: 倉庫拡張の話題では直後文の「より早い支払いに加えて(In addition to faster payment)」につながりません。"
          },
          {
            "key": "B",
            "text": "Cotton bales failing moisture limits will be held in quarantine for forty-eight hours.",
            "explain": "Wrong: Describes penalties for failing batches rather than explaining the faster payment benefit of Preferred Partner status.",
            "jaExplain": "誤り: 不合格品の隔離措置の話であり、優良パートナーの迅速決済特典とは逆の内容です。"
          },
          {
            "key": "C",
            "text": "Organic dye suppliers must attach safety data sheets to every bill of lading.",
            "explain": "Wrong: Documentation rules for dye suppliers break the link to 'In addition to faster payment'.",
            "jaExplain": "誤り: 安全データシートの添付ルールは、直後文の早期支払いへの言及と無関係です。"
          },
          {
            "key": "D",
            "text": "That designation entitles participating mills to accelerated ten-day invoice settlement instead of the standard thirty-day cycle.",
            "explain": "Correct: Bridges backward ('That designation' = Preferred Partner status) and forward ('accelerated ten-day invoice settlement' -> 'In addition to faster payment').",
            "jaExplain": "正解: 直前の認定資格を That designation で受け、通常30日を10日決済に短縮する特典を示すことで直後文の faster payment と完璧に接続します。"
          }
        ]
      },
      {
        "id": "pilot-p6-01-b4",
        "family": "pilot-p6-readily-available",
        "number": 4,
        "isInsertion": false,
        "skill": "p6.word-form-adverb",
        "skillTag": "Adverb Modifying Predicative Adjective (readily available)",
        "jaSkillTag": "叙述形容詞 available を修飾する副詞 (readily)",
        "errorTag": "Adjective-Adjective Collision Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "B",
        "evidence": "our onboarding specialists are ------- available Monday through Friday",
        "cohesionNote": "The predicative adjective 'available' already completes 'are'; only an adverb ('readily') can modify 'available' in the idiomatic phrase 'readily available'.",
        "jaCohesionNote": "すでに形容詞 available が補語として存在するため、その前に置いて「すぐに対応可能(readily available)」と修飾する副詞 readily が正解です。",
        "options": [
          {
            "key": "A",
            "text": "ready",
            "explain": "Wrong: Placing adjective 'ready' directly before adjective 'available' without a conjunction creates an ungrammatical double adjective.",
            "jaExplain": "誤り: 形容詞 ready と形容詞 available を接続詞なしで直接並べることはできません。"
          },
          {
            "key": "B",
            "text": "readily",
            "explain": "Correct: Standard business collocation 'readily available' meaning promptly and willingly accessible to help.",
            "jaExplain": "正解: readily available（すぐに対応可能な状態である）という頻出の副詞＋形容詞コロケーションです。"
          },
          {
            "key": "C",
            "text": "readiness",
            "explain": "Wrong: Abstract noun cannot modify the adjective 'available'.",
            "jaExplain": "誤り: 名詞 readiness は後ろの形容詞 available を修飾できません。"
          },
          {
            "key": "D",
            "text": "readied",
            "explain": "Wrong: Past participle/verb form does not collocate before 'available'.",
            "jaExplain": "誤り: 過去分詞 readied は available の修飾語として不適です。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p7-pilot-single1",
    "section": "reading",
    "part": 7,
    "difficulty": "600-800",
    "targetSeconds": 110,
    "title": "Part 7 Pilot Single 1: Cold-Chain Port Shipping Advisory",
    "jaTitle": "Part 7 パイロット単一文書1: 冷凍貨物ターミナル搬入ルート変更通知",
    "summary": "Scan a concise 2-question commercial port shipping advisory testing purpose recognition and mandatory gate-entry screening rules.",
    "jaSummary": "港湾冷凍倉庫の舗装工事に伴う一時ルート変更通知を読み、通知目的と冷凍海産物車両のゲート入場要件を素早く確認します。",
    "remedialLessonId": "r7-genre-scanning",
    "kind": "part7",
    "family": "pilot-p7-mariner-port-advisory",
    "setType": "single",
    "range": [
      1,
      2
    ],
    "docs": [
      {
        "id": "pilot-p7-s1-doc1",
        "tabLabel": "Shipping Advisory",
        "genre": "notice",
        "badge": "OPERATIONS ADVISORY · PORT OF TACOMA",
        "title": "Temporary Cold-Storage Gate Rerouting During Apron Resurfacing",
        "meta": [
          [
            "Issued By",
            "Mariner Cold-Chain Freight Terminal"
          ],
          [
            "Effective",
            "Monday, June 2 through Friday, June 6"
          ],
          [
            "Affected Area",
            "South Apron & Gate 2 Inbound Lanes"
          ]
        ],
        "paragraphs": [
          "To repair concrete expansion joints worn by heavy winter container traffic, civil crews will resurface the South Apron approach leading into Gate 2 from Monday, June 2 through Friday, June 6. Throughout this five-day window, Gate 2 will be closed to all incoming refrigerated trailers.",
          "During the closure, all inbound cold-chain carriers must enter via Gate 4 on East Marine Drive and follow illuminated orange lane markers directly to Reefer Bays 11 through 18. Drivers transporting frozen seafood consignments must present an electronic pre-clearance barcode, either printed on paper or displayed on a mobile screen, at the Gate 4 security kiosk before crossing the weighbridge."
        ],
        "footerNote": "Outbound empty-chassis traffic is unaffected and may continue exiting through Gate 1 as usual. Dispatch questions: call (253) 555-0194."
      }
    ],
    "questions": [
      {
        "id": "pilot-p7-s1-q1",
        "family": "pilot-p7-mariner-purpose",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.purpose-paraphrase",
        "skillTag": "Advisory Purpose Paraphrase",
        "jaSkillTag": "通知文の目的と工事理由の言い換え",
        "errorTag": "Purpose Detail Confusion",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "Why has Mariner Cold-Chain Freight Terminal issued this notice?",
        "evidence": [
          "civil crews will resurface the South Apron approach leading into Gate 2 from Monday, June 2 through Friday, June 6",
          "all inbound cold-chain carriers must enter via Gate 4 on East Marine Drive"
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "To announce a permanent closure of Reefer Bays 11 through 18",
            "explain": "Wrong: Reefer Bays 11 through 18 remain open as the destination for rerouted trucks; only Gate 2 is temporarily closed.",
            "jaExplain": "誤り: Reefer Bays 11-18は迂回先として稼働しており、閉鎖されるのはGate 2のみ（5日間限定）です。"
          },
          {
            "key": "B",
            "text": "To notify freight drivers of temporary entrance rerouting during pavement repairs",
            "explain": "Correct: Summarizes the five-day South Apron concrete resurfacing that closes Gate 2 and redirects inbound trucks to Gate 4.",
            "jaExplain": "正解: 舗装補修工事に伴い5日間Gate 2が閉鎖され、搬入車両をGate 4へ迂回させる一時変更の通知という趣旨と一致します。"
          },
          {
            "key": "C",
            "text": "To advertise lower weighbridge rates for summer seafood imports",
            "explain": "Wrong: No pricing discounts or rate promotions are mentioned in the advisory.",
            "jaExplain": "誤り: 計量台の料金割引やプロモーションの記載はありません。"
          },
          {
            "key": "D",
            "text": "To inform outbound empty trucks to stop using Gate 1",
            "explain": "Wrong: The footer note explicitly states outbound empty-chassis traffic is unaffected and may continue exiting through Gate 1.",
            "jaExplain": "誤り: 脚注には空車トラックのGate 1出庫は通常通り利用可能と明記されています。"
          }
        ]
      },
      {
        "id": "pilot-p7-s1-q2",
        "family": "pilot-p7-mariner-barcode-req",
        "number": 2,
        "docIndex": 0,
        "skill": "p7.conditional-detail",
        "skillTag": "Specific Cargo Entry Requirement",
        "jaSkillTag": "特定貨物（冷凍海産物）の入場条件確認",
        "errorTag": "Detail Condition Misread",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "What are drivers hauling frozen seafood instructed to do at Gate 4?",
        "evidence": [
          "Drivers transporting frozen seafood consignments must present an electronic pre-clearance barcode, either printed on paper or displayed on a mobile screen, at the Gate 4 security kiosk"
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Call the dispatch phone line before exiting East Marine Drive",
            "explain": "Wrong: The phone number in the footer is optional for dispatch questions, not a mandatory pre-entry call.",
            "jaExplain": "誤り: 脚注の電話番号は問い合わせ用であり、入場前の必須連絡ではありません。"
          },
          {
            "key": "B",
            "text": "Transfer their containers onto empty chassis at the kiosk",
            "explain": "Wrong: Empty chassis are mentioned only in reference to unaffected outbound traffic leaving Gate 1.",
            "jaExplain": "誤り: 空シャーシはGate 1からの出庫車両に関する記述であり積み替え指示ではありません。"
          },
          {
            "key": "C",
            "text": "Submit a notarized paper customs form before June 2",
            "explain": "Wrong: Either a printed copy OR a mobile screen display of an electronic barcode is accepted at the gate kiosk upon arrival.",
            "jaExplain": "誤り: 公証付き紙書類の事前提出ではなく、到着時に紙またはモバイル画面で電子バーコードを提示します。"
          },
          {
            "key": "D",
            "text": "Show a pre-clearance barcode in printed or digital form to security",
            "explain": "Correct: Paraphrases 'present an electronic pre-clearance barcode, either printed on paper or displayed on a mobile screen, at the Gate 4 security kiosk'.",
            "jaExplain": "正解: 事前通関バーコードを印刷物またはモバイル画面でGate 4保安ブースに提示するという指示の言い換えです。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p7-pilot-single2",
    "section": "reading",
    "part": 7,
    "difficulty": "650-860",
    "targetSeconds": 110,
    "title": "Part 7 Pilot Single 2: Workplace Text-Message Chain & Writer Intention",
    "jaTitle": "Part 7 パイロット単一文書2: 業務チャット連鎖 × 発言意図問題",
    "summary": "Read a 3-person timestamped text-message chain at a commercial bakery supplier to track a vehicle delay and decode an indirect offer in a classic writer-intention item.",
    "jaSummary": "業務用製菓機器サプライヤーの3名チャットを読み、車両点検による配送制約と、時刻指定の発言意図問題（暗黙の申し出）を攻略します。",
    "remedialLessonId": "r7-chat-and-insertion",
    "kind": "part7",
    "family": "pilot-p7-cloverleaf-bakery-chat",
    "setType": "single",
    "range": [
      1,
      2
    ],
    "docs": [
      {
        "id": "pilot-p7-s2-doc1",
        "tabLabel": "Text Message Chain",
        "genre": "chat",
        "badge": "WORKPLACE TEXT CHAIN · CLOVERLEAF BAKERY SUPPLY",
        "title": "Rush Delivery Coordination: Grandview Hotel Opening",
        "messages": [
          {
            "sender": "Mei Tanaka",
            "time": "11:12 A.M.",
            "alt": false,
            "text": "Team, the pastry chef at the Grandview Hotel just phoned. Two cartons of our perforated stainless baking trays were left off this morning's van, and their opening-night prep starts at 2:30 P.M."
          },
          {
            "sender": "Devon Clark",
            "time": "11:14 A.M.",
            "alt": true,
            "text": "I see both cartons sitting right beside the packing scale here in the warehouse. Unfortunately, my cargo van went into the fleet garage at 10:30 for its mandatory brake inspection and won't be released until 3:00 P.M."
          },
          {
            "sender": "Mei Tanaka",
            "time": "11:16 A.M.",
            "alt": false,
            "text": "Ugh, a same-day courier across downtown takes at least two hours to dispatch right now. Does anyone have a company sedan free before 2:00?"
          },
          {
            "sender": "Rosa Mendez",
            "time": "11:18 A.M.",
            "alt": true,
            "text": "I drive right past the Grandview Hotel on my way back from the airport customs desk at 1:15."
          },
          {
            "sender": "Mei Tanaka",
            "time": "11:19 A.M.",
            "alt": false,
            "text": "You are a lifesaver, Rosa! Devon, please tape the chef's receiving slip onto both cartons and set them by the north garage door so Rosa can load them quickly."
          }
        ]
      }
    ],
    "questions": [
      {
        "id": "pilot-p7-s2-q1",
        "family": "pilot-p7-cloverleaf-brake-detail",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.chat-detail",
        "skillTag": "Chat Operational Constraint Detail",
        "jaSkillTag": "チャット内の配送不可理由の読み取り",
        "errorTag": "Chat Speaker/Detail Confusion",
        "remedialLessonId": "r7-chat-and-insertion",
        "prompt": "Why is Devon Clark unable to deliver the missing baking trays before 2:30 P.M.?",
        "evidence": [
          "my cargo van went into the fleet garage at 10:30 for its mandatory brake inspection and won't be released until 3:00 P.M."
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "His delivery vehicle is undergoing brake servicing until 3:00 P.M.",
            "explain": "Correct: Paraphrases Devon's 11:14 A.M. message that his cargo van is in the fleet garage for a mandatory brake inspection until 3:00 P.M.",
            "jaExplain": "正解: 配送バンが午後3時まで整備工場で必須のブレーキ点検に入っているという11:14の発言の言い換えです。"
          },
          {
            "key": "B",
            "text": "He cannot locate the two cartons anywhere in the warehouse.",
            "explain": "Wrong: Devon explicitly confirms he sees both cartons right beside the packing scale.",
            "jaExplain": "誤り: Devonは計量台の横に2箱あるのを確認しています。"
          },
          {
            "key": "C",
            "text": "He is driving to the airport customs desk at 1:15 P.M.",
            "explain": "Trap: Wrong person; Rosa Mendez (not Devon) is returning from the airport customs desk at 1:15 P.M.",
            "jaExplain": "罠: 空港税関から1:15に戻るのはRosaでありDevonではありません。"
          },
          {
            "key": "D",
            "text": "The downtown courier canceled his afternoon pickup.",
            "explain": "Wrong: Mei only notes that a downtown courier would take too long to dispatch; none was booked or canceled.",
            "jaExplain": "誤り: 宅配便は手配に2時間以上かかると見送っただけで、キャンセルされたわけではありません。"
          }
        ]
      },
      {
        "id": "pilot-p7-s2-q2",
        "family": "pilot-p7-cloverleaf-writer-intention",
        "number": 2,
        "docIndex": 0,
        "skill": "p7.writer-intention",
        "skillTag": "Timestamped Chat Writer Intention",
        "jaSkillTag": "チャット時刻指定の発言意図問題",
        "errorTag": "Chat Intention Literal Misread",
        "remedialLessonId": "r7-chat-and-insertion",
        "prompt": "At 11:18 A.M., what does Rosa Mendez most likely mean when she writes, \"I drive right past the Grandview Hotel on my way back from the airport customs desk at 1:15\"?",
        "evidence": [
          "I drive right past the Grandview Hotel on my way back from the airport customs desk at 1:15.",
          "set them by the north garage door so Rosa can load them quickly."
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "She wants Devon to meet her at the airport customs desk.",
            "explain": "Wrong: Mei tells Devon to place the cartons by the warehouse's north garage door; Devon has no van to drive to the airport.",
            "jaExplain": "誤り: Devonは車両がないため空港へは行かず、倉庫の北ガレージ扉のそばに箱を置いてRosaの積み込みを助けます。"
          },
          {
            "key": "B",
            "text": "She is warning Mei about heavy traffic near the hotel.",
            "explain": "Wrong: She mentions passing the hotel to solve Mei's 11:16 request for a driver, not to report traffic delays.",
            "jaExplain": "誤り: 渋滞警告ではなく、11:16のMeiの「誰か車を出せないか」という呼びかけに応えた申し出です。"
          },
          {
            "key": "C",
            "text": "She is volunteering to drop off the baking trays at the hotel.",
            "explain": "Correct: Directly responds to Mei's need for delivery before 2:30 P.M. by noting she passes the hotel at 1:15; Mei's 11:19 reply ('You are a lifesaver... so Rosa can load them quickly') confirms the offer.",
            "jaExplain": "正解: 1:15にホテルの前を通るついでに天板を届けると申し出ており、直後のMeiの感謝と積み込み指示で裏付けられます。"
          },
          {
            "key": "D",
            "text": "She has already delivered the missing trays to the pastry chef.",
            "explain": "Wrong: Future/scheduled present ('at 1:15'); the cartons are still sitting beside Devon's warehouse scale at 11:18 A.M.",
            "jaExplain": "誤り: 箱はまだ倉庫内にあり、これから空港からの帰路(1:15)に届ける予定です。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p7-pilot-01",
    "section": "reading",
    "part": 7,
    "difficulty": "730-900",
    "targetSeconds": 240,
    "title": "Part 7 Pilot Double: Equipment Rental Rate Table + Symposium Coordinator E-Mail",
    "jaTitle": "Part 7 パイロットダブル演習: AV機材レンタル料金表 × 財団担当者メール",
    "summary": "Cross-reference an audiovisual rental rate sheet (including multi-day discounts and nonprofit setup waivers) with a two-day symposium coordinator email to identify the kit and exact total.",
    "jaSummary": "AV機材料金表（複数日割引と非営利団体向けの設営費免除ルールを含む）とシンポジウム担当者メールを統合し、該当機材と正確な総額を算出します。",
    "remedialLessonId": "r7-double-triple-synthesis",
    "kind": "part7",
    "family": "pilot-p7-broadview-av-double",
    "setType": "double",
    "range": [
      1,
      5
    ],
    "docs": [
      {
        "id": "pilot-p7-d1-doc1",
        "tabLabel": "Equipment Rate Table",
        "genre": "schedule",
        "badge": "DOCUMENT 1 OF 2 · EQUIPMENT RENTAL SCHEDULE",
        "title": "Broadview AV & Stage Rentals - Conference Equipment Rate Sheet",
        "subtitle": "Portland & Willamette Valley Venues · Standard Commercial Rates",
        "table": {
          "headers": [
            "Kit Code",
            "Included Equipment",
            "Daily Rental",
            "On-Site Setup Fee"
          ],
          "rows": [
            [
              "AV-100",
              "2 Wireless Handheld Mics + Compact Audio Mixer",
              "$140",
              "$50"
            ],
            [
              "AV-200",
              "4K Laser Projector + 12-Foot Motorized Screen",
              "$260",
              "$85"
            ],
            [
              "AV-300",
              "Dual-Camera Livestream Rig + Video Capture Deck",
              "$390",
              "$110"
            ],
            [
              "AV-400",
              "Modular Stage Riser (16x8 ft) + Fabric Skirt Panels",
              "$310",
              "$120"
            ]
          ]
        },
        "footerNote": "Multi-day bookings of two or more consecutive days receive a 15% discount on the daily rental subtotal (the on-site setup fee is charged once per event and is not discounted). Registered nonprofit organizations receive complimentary on-site setup on one equipment kit per booking."
      },
      {
        "id": "pilot-p7-d1-doc2",
        "tabLabel": "Coordinator E-Mail",
        "genre": "email",
        "badge": "DOCUMENT 2 OF 2 · COORDINATOR INQUIRY",
        "title": "Rental Reservation Request - Annual Educators' Symposium (Oct. 14-15)",
        "meta": [
          [
            "From",
            "Sandra Kim <s.kim@pacificliteracy.org>"
          ],
          [
            "To",
            "quotes@broadviewav.com"
          ],
          [
            "Date",
            "September 25"
          ],
          [
            "Subject",
            "Two-Day Equipment Booking (Nonprofit Verification Attached)"
          ]
        ],
        "paragraphs": [
          "Dear Broadview Rentals Team,",
          "Pacific Literacy Foundation, a registered nonprofit educational group, will host our two-day annual educators' symposium at the Alder Creek Community Auditorium on Tuesday, October 14 and Wednesday, October 15. I have attached our current tax-exempt nonprofit verification certificate for your records.",
          "Because the community auditorium already supplies wireless handheld microphones and a modular stage platform, we only need to rent one kit from you: a high-resolution 4K laser projector paired with a large motorized projection screen for both days of the program.",
          "Could you send a confirmed total quote reflecting our two-day booking and nonprofit status? Also, since our volunteers unlock the auditorium doors at 7:00 A.M. sharp on Day 1 for registration check-in, would your technicians be able to deliver and test the gear on the evening of October 13 after 6:00 P.M.?",
          "Warm regards, Sandra Kim, Program Coordinator"
        ]
      }
    ],
    "questions": [
      {
        "id": "pilot-p7-d1-q1",
        "family": "pilot-p7-broadview-setup-fee",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.table-scanning",
        "skillTag": "Rate Table Maximum-Value Scan",
        "jaSkillTag": "料金表の最高額項目スキャン",
        "errorTag": "Table Column Confusion",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "According to the equipment rate sheet, which kit has the highest on-site setup fee?",
        "evidence": [
          "AV-400",
          "$120"
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "AV-100",
            "explain": "Wrong: AV-100 has the lowest on-site setup fee at $50.",
            "jaExplain": "誤り: AV-100の現地設営費は50ドルで最安です。"
          },
          {
            "key": "B",
            "text": "AV-200",
            "explain": "Wrong: AV-200 carries an $85 on-site setup fee.",
            "jaExplain": "誤り: AV-200の現地設営費は85ドルです。"
          },
          {
            "key": "C",
            "text": "AV-300",
            "explain": "Trap: AV-300 has the highest DAILY RENTAL ($390), but its on-site setup fee ($110) is lower than AV-400's $120.",
            "jaExplain": "罠: AV-300は日額レンタル料(390ドル)が最高ですが、現地設営費(110ドル)はAV-400の120ドルより低いです。"
          },
          {
            "key": "D",
            "text": "AV-400",
            "explain": "Correct: AV-400 lists an on-site setup fee of $120, the highest in the rightmost column.",
            "jaExplain": "正解: 現地設営費(On-Site Setup Fee)列で最高額の120ドルが設定されているのはAV-400です。"
          }
        ]
      },
      {
        "id": "pilot-p7-d1-q2",
        "family": "pilot-p7-broadview-owned-gear",
        "number": 2,
        "docIndex": 1,
        "skill": "p7.detail-paraphrase",
        "skillTag": "Venue Existing Equipment Detail",
        "jaSkillTag": "会場既存設備の言い換え照合",
        "errorTag": "Requested vs. Owned Swap Trap",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "What equipment is already provided by Alder Creek Community Auditorium?",
        "evidence": [
          "the community auditorium already supplies wireless handheld microphones and a modular stage platform"
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Handheld wireless microphones and a stage platform",
            "explain": "Correct: Directly matches Ms. Kim's statement that the auditorium already supplies wireless handheld microphones and a modular stage platform.",
            "jaExplain": "正解: 講堂にすでに備わっている無線ハンドマイクと組立式ステージ台の記述と完全一致します。"
          },
          {
            "key": "B",
            "text": "A 4K laser projector and a motorized screen",
            "explain": "Trap: Swaps what they ALREADY HAVE with what Ms. Kim is trying to RENT from Broadview.",
            "jaExplain": "罠: 会場がすでに備えている機材と、今回レンタルしたいプロジェクター＆スクリーンを取り違える罠です。"
          },
          {
            "key": "C",
            "text": "A dual-camera livestream rig and video capture deck",
            "explain": "Wrong: Livestream equipment (AV-300) is neither supplied by the auditorium nor requested by Ms. Kim.",
            "jaExplain": "誤り: ライブ配信機材については会場装備にもレンタル希望にも言及されていません。"
          },
          {
            "key": "D",
            "text": "Registration check-in tablets for symposium volunteers",
            "explain": "Wrong: Volunteers unlock doors at 7:00 A.M. for check-in, but no check-in tablets are mentioned.",
            "jaExplain": "誤り: 受付用タブレット支給の記述はありません。"
          }
        ]
      },
      {
        "id": "pilot-p7-d1-q3",
        "family": "pilot-p7-broadview-kit-match",
        "number": 3,
        "docIndex": 0,
        "skill": "p7.cross-doc-synthesis",
        "skillTag": "Cross-Document Kit Identification",
        "jaSkillTag": "2文書照合によるレンタル機材コード特定",
        "errorTag": "Cross-Document Mapping Miss",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "Which kit code is Ms. Kim requesting to rent for the October 14-15 symposium?",
        "evidence": [
          "4K Laser Projector + 12-Foot Motorized Screen",
          "a high-resolution 4K laser projector paired with a large motorized projection screen"
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "AV-100",
            "explain": "Wrong: AV-100 contains wireless handheld mics, which the auditorium already provides.",
            "jaExplain": "誤り: AV-100は会場にすでにある無線ハンドマイクのセットです。"
          },
          {
            "key": "B",
            "text": "AV-200",
            "explain": "Correct: Doc 2 asks for 'a high-resolution 4K laser projector paired with a large motorized projection screen', which maps directly to Kit Code AV-200 in Doc 1.",
            "jaExplain": "正解: メールで希望している4Kレーザープロジェクターと大型電動スクリーンの組み合わせは、表のAV-200に該当します。"
          },
          {
            "key": "C",
            "text": "AV-300",
            "explain": "Wrong: AV-300 is a dual-camera livestream rig, which Ms. Kim never requests.",
            "jaExplain": "誤り: AV-300は配信用カメラセットであり要望に含まれません。"
          },
          {
            "key": "D",
            "text": "AV-400",
            "explain": "Wrong: AV-400 is the modular stage riser, which the auditorium already has on site.",
            "jaExplain": "誤り: AV-400のステージ台は会場に備え付け済みです。"
          }
        ]
      },
      {
        "id": "pilot-p7-d1-q4",
        "family": "pilot-p7-broadview-total-calc",
        "number": 4,
        "docIndex": 0,
        "skill": "p7.cross-doc-calculation",
        "skillTag": "Cross-Document Pricing Synthesis (Multi-Day + Nonprofit)",
        "jaSkillTag": "2文書統合計算（複数日15%割引＋非営利設営費無料）",
        "errorTag": "Dual-Rule Footnote Calculation Error",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "How much will Pacific Literacy Foundation pay in total for the two-day equipment rental?",
        "evidence": [
          "$260",
          "Multi-day bookings of two or more consecutive days receive a 15% discount on the daily rental subtotal (the on-site setup fee is charged once per event and is not discounted). Registered nonprofit organizations receive complimentary on-site setup on one equipment kit per booking."
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "$442",
            "explain": "Correct: AV-200 costs $260/day x 2 consecutive days = $520; minus 15% multi-day discount ($78) = $442. Because Pacific Literacy Foundation is a registered nonprofit booking one kit, its $85 setup fee is complimentary ($0). Total = $442.",
            "jaExplain": "正解: AV-200は1日260ドル×2日間＝520ドル、2日以上連続の15%割引(-78ドル)で442ドル。さらに登録非営利団体は1キット分の設営費(85ドル)が無料となるため総額442ドルです。"
          },
          {
            "key": "B",
            "text": "$520",
            "explain": "Trap: Correctly waives the $85 nonprofit setup fee ($260 x 2 = $520) but forgets to apply the 15% consecutive multi-day discount.",
            "jaExplain": "罠: 非営利団体の設営費無料は反映できていますが、2日連続予約の15%割引を引き忘れています。"
          },
          {
            "key": "C",
            "text": "$527",
            "explain": "Trap: Applies the 15% multi-day discount ($442) but mistakenly adds the $85 on-site setup fee, overlooking the nonprofit complimentary setup rule.",
            "jaExplain": "罠: 15%割引(442ドル)に設営費85ドルを足してしまった誤答。非営利団体は1キット設営費無料です。"
          },
          {
            "key": "D",
            "text": "$605",
            "explain": "Wrong: Charges full undiscounted two-day rental ($520) plus the $85 setup fee, missing both footnote benefits.",
            "jaExplain": "誤り: 複数日割引も非営利団体の設営費免除もどちらも適用していない金額です。"
          }
        ]
      },
      {
        "id": "pilot-p7-d1-q5",
        "family": "pilot-p7-broadview-evening-delivery",
        "number": 5,
        "docIndex": 1,
        "skill": "p7.detail-cause",
        "skillTag": "Logistics Timing Reason",
        "jaSkillTag": "前夜搬入を希望する理由の読み取り",
        "errorTag": "Date/Time Detail Misread",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "Why does Ms. Kim ask if technicians can deliver and test the equipment on the evening of October 13?",
        "evidence": [
          "our volunteers unlock the auditorium doors at 7:00 A.M. sharp on Day 1 for registration check-in"
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "The nonprofit verification certificate expires at midnight on October 13.",
            "explain": "Wrong: She attaches a current tax-exempt verification certificate with no mention of an October 13 expiration.",
            "jaExplain": "誤り: 非営利証明書の有効期限切れに関する記述はありません。"
          },
          {
            "key": "B",
            "text": "Broadview technicians are unavailable throughout Tuesday, October 14.",
            "explain": "Wrong: Neither document states that Broadview technicians are unavailable on October 14.",
            "jaExplain": "誤り: 10月14日に技術者が不在だという記述はありません。"
          },
          {
            "key": "C",
            "text": "Event volunteers open the auditorium early the next morning for check-in.",
            "explain": "Correct: Directly paraphrases 'since our volunteers unlock the auditorium doors at 7:00 A.M. sharp on Day 1 for registration check-in'.",
            "jaExplain": "正解: 初日朝7時ちょうどに受付開始のためボランティアが会場を開ける都合上、前夜に搬入・テストしたいという理由と一致します。"
          },
          {
            "key": "D",
            "text": "Evening deliveries qualify for an additional 15% setup discount.",
            "explain": "Wrong: The 15% discount applies to consecutive multi-day rental rates, not evening delivery timing.",
            "jaExplain": "誤り: 15%割引は連続2日以上のレンタルに対する特典であり、夜間搬入割引ではありません。"
          }
        ]
      }
    ],
    "tier": "pilot"
  },
  {
    "id": "prac-p7-pilot-triple",
    "section": "reading",
    "part": 7,
    "difficulty": "800-990",
    "targetSeconds": 280,
    "title": "Part 7 Pilot Triple: Trade-Fair Brochure + Exhibitor Order Form + Billing E-Mail",
    "jaTitle": "Part 7 パイロットトリプル演習: 展示会案内 × 出展申込書 × 請求修正メール",
    "summary": "Link three authentic trade-fair documents (exhibitor rate brochure, submitted online order form, and accounting audit reply) to trace a billing credit, booth wall placement, and safety filing deadline.",
    "jaSummary": "展示会パンフレット・出展申込書・経理監査メールの3文書を照合し、早期申込特典による180ドル減額の理由・換気壁沿いの配置理由・安全証明書提出期限を解き明かします。",
    "remedialLessonId": "r7-double-triple-synthesis",
    "kind": "part7",
    "family": "pilot-p7-midatlantic-expo-triple",
    "setType": "triple",
    "range": [
      1,
      5
    ],
    "docs": [
      {
        "id": "pilot-p7-t1-doc1",
        "tabLabel": "Doc 1: Trade-Fair Brochure",
        "genre": "ad",
        "badge": "DOCUMENT 1 OF 3 · EXHIBITOR PROSPECTUS",
        "title": "Mid-Atlantic Foodservice & Hospitality Equipment Expo (May 19-21)",
        "subtitle": "Baltimore Convention Center · Exhibitor Booths & Utility Add-Ons",
        "table": {
          "headers": [
            "Booth Tier",
            "Footprint",
            "Included Badges",
            "Standard Rate"
          ],
          "rows": [
            [
              "Inline Standard",
              "10 x 10 ft",
              "3 Staff Badges",
              "$1,200"
            ],
            [
              "Corner Showcase",
              "10 x 20 ft",
              "6 Staff Badges",
              "$2,100"
            ],
            [
              "Island Pavilion",
              "20 x 20 ft",
              "12 Staff Badges",
              "$3,800"
            ]
          ]
        },
        "bullets": [
          "Dedicated 20-Amp Power Drop: $180",
          "High-Speed Wired Fiber Line: $220",
          "Lead-Retrieval Barcode Scanner Rental: $95"
        ],
        "footerNote": "Early-Bird Incentive: Exhibitors who reserve a Corner Showcase or Island Pavilion before April 1 receive one complimentary Dedicated 20-Amp Power Drop."
      },
      {
        "id": "pilot-p7-t1-doc2",
        "tabLabel": "Doc 2: Order Form",
        "genre": "form",
        "badge": "DOCUMENT 2 OF 3 · ONLINE EXHIBITOR ORDER FORM",
        "title": "Exhibitor Registration Confirmation #MA-4482",
        "meta": [
          [
            "Company",
            "Greenweave Compostable Tableware Co."
          ],
          [
            "Primary Contact",
            "Tomasz Nowak, Director of Sales"
          ],
          [
            "Submission Date",
            "March 24"
          ],
          [
            "Selected Tier",
            "Corner Showcase (10 x 20 ft) - $2,100"
          ]
        ],
        "bullets": [
          "Selected Add-On 1: Dedicated 20-Amp Power Drop ($180)",
          "Selected Add-On 2: High-Speed Wired Fiber Line ($220)",
          "Selected Add-On 3: Lead-Retrieval Barcode Scanner Rental ($95)",
          "Auto-Calculated Portal Total: $2,595"
        ],
        "paragraphs": [
          "Exhibitor Operations Note: At our booth, we will be demonstrating our molded-fiber insulated beverage carriers using a compact thermal-press sealer that requires a dedicated electrical circuit."
        ]
      },
      {
        "id": "pilot-p7-t1-doc3",
        "tabLabel": "Doc 3: Billing E-Mail",
        "genre": "email",
        "badge": "DOCUMENT 3 OF 3 · ACCOUNTS AUDIT FOLLOW-UP",
        "title": "Revised Statement & Booth Assignment - Order #MA-4482",
        "meta": [
          [
            "From",
            "Belinda Cho <accounts@midatlanticexpo.org>"
          ],
          [
            "To",
            "t.nowak@greenweavefiber.com"
          ],
          [
            "Date",
            "March 27"
          ],
          [
            "Subject",
            "Billing Credit & Assigned Booth E-14 (#MA-4482)"
          ]
        ],
        "paragraphs": [
          "Dear Mr. Nowak,",
          "During our routine manual review of Order #MA-4482 this morning, our billing team noticed that the online checkout portal failed to apply your promotional waiver and automatically charged Greenweave for all three utility add-ons.",
          "Because your booking qualified under our pre-April 1 incentive, I have applied a $180 credit to your account, bringing your revised balance due to $2,415. Please settle this updated invoice by wire or corporate card no later than April 15.",
          "In addition, our floor operations team has assigned Greenweave to Booth E-14 along the East Ventilation Wall to safely accommodate your live heat-sealing press demonstration. Before May 5, please upload your municipal fire-safety compliance certificate through the exhibitor portal so setup inspectors can clear your booth on arrival.",
          "Best regards, Belinda Cho, Exhibitor Accounts Coordinator"
        ]
      }
    ],
    "questions": [
      {
        "id": "pilot-p7-t1-q1",
        "family": "pilot-p7-expo-earlybird-perk",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.footnote-scanning",
        "skillTag": "Brochure Footnote Promotion Scan",
        "jaSkillTag": "パンフレット脚注の早期申込特典確認",
        "errorTag": "Footnote Benefit Misread",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "According to the brochure, what perk is offered to qualifying exhibitors who register before April 1?",
        "evidence": [
          "Exhibitors who reserve a Corner Showcase or Island Pavilion before April 1 receive one complimentary Dedicated 20-Amp Power Drop."
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Six complimentary extra staff badges",
            "explain": "Wrong: Six staff badges are the standard allocation included with Corner Showcase regardless of booking date.",
            "jaExplain": "誤り: スタッフ証6枚はCorner Showcaseの通常付帯であり早期予約特典ではありません。"
          },
          {
            "key": "B",
            "text": "A free high-speed wired fiber connection",
            "explain": "Wrong: The wired fiber line ($220) is not covered by the early-bird incentive.",
            "jaExplain": "誤り: 高速光回線(220ドル)は早期申込特典の無料対象ではありません。"
          },
          {
            "key": "C",
            "text": "A complimentary 20-amp dedicated electrical connection",
            "explain": "Correct: Paraphrases the footer note offering 'one complimentary Dedicated 20-Amp Power Drop' for Corner Showcase or Island Pavilion bookings made before April 1.",
            "jaExplain": "正解: 4月1日前にCorner ShowcaseまたはIsland Pavilionを予約した場合の専用20アンペア電源無料の記述と一致します。"
          },
          {
            "key": "D",
            "text": "Priority access to Inline Standard booths",
            "explain": "Wrong: Inline Standard booths are excluded from the pre-April 1 electrical incentive.",
            "jaExplain": "誤り: Inline Standardは早期申込特典の対象外です。"
          }
        ]
      },
      {
        "id": "pilot-p7-t1-q2",
        "family": "pilot-p7-expo-product-detail",
        "number": 2,
        "docIndex": 1,
        "skill": "p7.detail-paraphrase",
        "skillTag": "Order Form Operations Note Detail",
        "jaSkillTag": "申込書備考欄の出展製品確認",
        "errorTag": "Document Detail Distortion",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "What product will Greenweave Compostable Tableware Co. display at the trade fair?",
        "evidence": [
          "demonstrating our molded-fiber insulated beverage carriers"
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Barcode scanners for hospitality registration desks",
            "explain": "Wrong: Greenweave is renting a lead-retrieval barcode scanner from the expo, not manufacturing scanners.",
            "jaExplain": "誤り: バーコードスキャナーは自社製品ではなく展示会からレンタルする備品です。"
          },
          {
            "key": "B",
            "text": "Insulated beverage carriers made from molded fiber",
            "explain": "Correct: Directly matches the operations note in Doc 2 ('demonstrating our molded-fiber insulated beverage carriers').",
            "jaExplain": "正解: 申込書の備考欄にある成形繊維製断熱ドリンクキャリア(molded-fiber insulated beverage carriers)と一致します。"
          },
          {
            "key": "C",
            "text": "Industrial ventilation hoods for hotel kitchens",
            "explain": "Trap: Echoes 'East Ventilation Wall' from Doc 3, which is the convention hall wall where their booth is positioned.",
            "jaExplain": "罠: 文書3のEast Ventilation Wall（展示会場の換気壁）を自社製品と混同させる罠です。"
          },
          {
            "key": "D",
            "text": "Reusable stainless-steel catering trays",
            "explain": "Wrong: Greenweave specializes in compostable molded-fiber tableware, not stainless-steel trays.",
            "jaExplain": "誤り: 同社の製品は堆肥化可能な成形繊維製でありステンレス製トレイではありません。"
          }
        ]
      },
      {
        "id": "pilot-p7-t1-q3",
        "family": "pilot-p7-expo-3doc-credit",
        "number": 3,
        "docIndex": 2,
        "skill": "p7.cross-doc-synthesis",
        "skillTag": "3-Document Billing Credit Linkage",
        "jaSkillTag": "3文書統合（特典条件＋申込日＋180ドル減額理由）",
        "errorTag": "Triple-Passage Cross-Link Miss",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "Why did Belinda Cho reduce Greenweave's invoice balance from $2,595 to $2,415?",
        "evidence": [
          "Dedicated 20-Amp Power Drop: $180",
          "online checkout portal failed to apply your promotional waiver and automatically charged Greenweave for all three utility add-ons"
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "The checkout portal billed them for a power drop that should have been free.",
            "explain": "Correct (3-Document Synthesis!): Doc 1 grants a free $180 Dedicated 20-Amp Power Drop to Corner Showcase bookings made before April 1 -> Doc 2 shows Greenweave booked a Corner Showcase on March 24 yet was auto-billed $2,595 including $180 -> Doc 3 confirms the portal missed the waiver and issues a $180 credit down to $2,415.",
            "jaExplain": "正解(3文書統合): 文書1の4月1日前Corner予約で電源無料(180ドル)、文書2の3月24日申込と自動請求2,595ドル、文書3のポータル適用漏れによる180ドル減額(2,415ドル)を統合して導きます。"
          },
          {
            "key": "B",
            "text": "Mr. Nowak decided to cancel the barcode scanner and fiber line.",
            "explain": "Wrong: Canceling the fiber line ($220) and scanner ($95) would reduce the bill by $315, not $180, and neither add-on was canceled.",
            "jaExplain": "誤り: 光回線とスキャナーのキャンセルなら計315ドル減額になり、そもそもキャンセルの記載もありません。"
          },
          {
            "key": "C",
            "text": "Greenweave downgraded from an Island Pavilion to a Corner Showcase.",
            "explain": "Wrong: Doc 2 confirms Greenweave originally selected Corner Showcase ($2,100), not Island Pavilion ($3,800).",
            "jaExplain": "誤り: 当初からCorner Showcaseを選択しておりダウングレードではありません。"
          },
          {
            "key": "D",
            "text": "The company paid its balance in full before March 27.",
            "explain": "Wrong: Doc 3 instructs Mr. Nowak to settle the revised $2,415 balance by April 15; it has not been paid yet.",
            "jaExplain": "誤り: 支払期限は4月15日であり、まだ決済前です。"
          }
        ]
      },
      {
        "id": "pilot-p7-t1-q4",
        "family": "pilot-p7-expo-booth-ventilation",
        "number": 4,
        "docIndex": 2,
        "skill": "p7.cross-doc-synthesis",
        "skillTag": "Cross-Document Booth Assignment Cause",
        "jaSkillTag": "2文書照合（熱圧着デモとブース配置理由）",
        "errorTag": "Cross-Document Cause Link Miss",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "Why was Greenweave assigned to Booth E-14 along the East Ventilation Wall?",
        "evidence": [
          "using a compact thermal-press sealer that requires a dedicated electrical circuit",
          "assigned Greenweave to Booth E-14 along the East Ventilation Wall to safely accommodate your live heat-sealing press demonstration"
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Mr. Nowak requested a location nearest to the freight loading bay.",
            "explain": "Wrong: Doc 2 makes no request for proximity to a freight loading bay.",
            "jaExplain": "誤り: 申込書に搬入口近くを希望する記述はありません。"
          },
          {
            "key": "B",
            "text": "All Corner Showcase booths are restricted to the East Wall.",
            "explain": "Wrong: Neither the brochure nor the email says every Corner Showcase sits along the East Ventilation Wall.",
            "jaExplain": "誤り: Corner Showcase全区画が東壁限定だという記載はありません。"
          },
          {
            "key": "C",
            "text": "It is the only section wired for high-speed fiber internet lines.",
            "explain": "Wrong: Doc 3 ties the East Ventilation Wall placement strictly to the live heat-sealing press, not fiber internet availability.",
            "jaExplain": "誤り: 配置理由は光回線ではなく熱圧着シールの実演設備への安全配慮です。"
          },
          {
            "key": "D",
            "text": "They will operate a live thermal-sealing machine during product demonstrations.",
            "explain": "Correct: Connects Doc 2's operations note ('compact thermal-press sealer') with Doc 3's explanation ('to safely accommodate your live heat-sealing press demonstration').",
            "jaExplain": "正解: 文書2の小型熱圧着シーラー使用予定と文書3の「熱圧着プレス実演を安全に行うため換気壁沿いE-14に配置」が完全につながります。"
          }
        ]
      },
      {
        "id": "pilot-p7-t1-q5",
        "family": "pilot-p7-expo-may5-deadline",
        "number": 5,
        "docIndex": 2,
        "skill": "p7.action-deadline",
        "skillTag": "Closing Action & Deadline Distinction",
        "jaSkillTag": "2つの期限（4月15日 vs 5月5日）の識別",
        "errorTag": "Dual-Deadline Swap Trap",
        "remedialLessonId": "r7-75min-pacing",
        "prompt": "What is Mr. Nowak asked to upload to the exhibitor portal before May 5?",
        "evidence": [
          "Before May 5, please upload your municipal fire-safety compliance certificate through the exhibitor portal"
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Proof of wire payment for the $2,415 balance",
            "explain": "Trap: Payment of $2,415 is due by April 15, whereas the May 5 portal upload is the fire-safety compliance certificate.",
            "jaExplain": "罠: 2,415ドルの支払期限は4月15日であり、5月5日までのアップロード対象ではありません。"
          },
          {
            "key": "B",
            "text": "The names of six staff members needing expo badges",
            "explain": "Wrong: Staff badge names are not mentioned as a May 5 upload requirement in Doc 3.",
            "jaExplain": "誤り: スタッフ証6名分の氏名提出は文書3で指示されていません。"
          },
          {
            "key": "C",
            "text": "A local fire-safety compliance document",
            "explain": "Correct: Paraphrases 'upload your municipal fire-safety compliance certificate through the exhibitor portal' before May 5.",
            "jaExplain": "正解: 5月5日までに自治体の防火安全適合証明書(municipal fire-safety compliance certificate)をポータルへ提出する指示の言い換えです。"
          },
          {
            "key": "D",
            "text": "A revised order form removing the electrical add-on",
            "explain": "Wrong: Belinda Cho already adjusted the account automatically with a $180 credit; no new order form is requested.",
            "jaExplain": "誤り: 180ドルの減額処理はBelinda側で完了済みであり、申込書の再提出は不要です。"
          }
        ]
      }
    ],
    "tier": "pilot"
  }
]
export default TASKS
