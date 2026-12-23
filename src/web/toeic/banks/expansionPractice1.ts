// Auto-compiled verified Artico TOEIC bank module. Zero em dashes.
import type { ToeicPracticeTask } from '../practice/index.ts'

export const TASKS: ToeicPracticeTask[] = [
  {
    "id": "prac-p1-exp-01",
    "section": "listening",
    "part": 1,
    "kind": "part1",
    "tier": "expansion",
    "title": "Part 1 Expansion 1: Workplace & Outdoor Scenes (2 Qs)",
    "jaTitle": "Part 1 拡張演習 1: 実写写真（職場・屋外シーン・2問）",
    "summary": "Two licensed real photographs targeting subtle verb aspect, posture, and foreground vs. background precision.",
    "jaSummary": "実写写真2問。動詞の進行形・状態表現や背景の細部まで聞き分けます。",
    "targetSeconds": 50,
    "remedialLessonId": "l1-photo-aspect",
    "items": [
      {
        "id": "exp-p1-q01",
        "part": 1,
        "family": "exp-p1-01-barista-pouring-milk",
        "number": 1,
        "audioSrc": "audio/toeic/exp1/exp-p1-q01.m4a",
        "accents": [
          "US"
        ],
        "voiceKey": "US-F",
        "skill": "Legitimate Passive Progressive ('is being poured') with Visible Agent",
        "evidence": "Barista hands actively tilting a stainless steel pitcher to pour a white stream of steamed milk into a white paper coffee cup",
        "correctKey": "A",
        "remedialLessonId": "l1-photo-aspect",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-exp-01.jpg",
          "alt": "Close-up of a barista wearing a white shirt tilting a stainless steel metal pitcher to pour steamed milk into a white paper coffee cup held in one hand, creating a latte-art pattern on the foam, with dark espresso equipment blurred on the counter to the right.",
          "credit": "Photo: Tim Wright timdwright (CC0, Wikimedia Commons)",
          "sceneType": "1-Person Close-Up Action",
          "jaSceneType": "1人物の手元動作",
          "focusChecklist": [
            "Agent present: A barista's hands are visibly pouring steamed milk right now -> passive progressive 'is being poured' IS TRUE here!",
            "Container check: The coffee is in a white disposable paper cup held in midair, NOT a glass mug or ceramic saucer.",
            "People count: Only the barista's hands and forearm appear; no customer or payment is shown."
          ],
          "jaFocusChecklist": [
            "動作主あり: バリスタの両手が今まさにミルクを注いでいるため、ここでは進行受動態 is being poured が正解になります。",
            "容器の確認: 持っているのは白い紙コップで、ガラス製マグや受け皿(saucer)ではありません。",
            "人物数: 写っているのは飲み物を作るバリスタの手元のみで、客や会計場面は写っていません。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Barista_pouring_milk_(Unsplash).jpg (CC0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "Milk is being poured from a metal pitcher into a paper cup.",
            "aspectTag": "Key · Active-Agent Passive Progressive",
            "jaAspectTag": "正解 · 動作主ありの進行受動態",
            "explain": "Correct: Because the barista's hands are actively pouring a visible stream of steamed milk right now, passive progressive 'is being poured' is completely accurate.",
            "jaExplain": "正解: 無人写真とは異なり、バリスタが今まさに金属製ピッチャーから紙コップへミルクを注いでいるため、進行受動態 is being poured が完全一致します。"
          },
          {
            "key": "B",
            "text": "A barista is wiping down a counter with a damp cloth.",
            "aspectTag": "Wrong Action Trap",
            "jaAspectTag": "動作の事実違い",
            "explain": "Wrong: Both hands are occupied holding the tilted stainless steel pitcher and the white paper cup; no cleaning cloth appears.",
            "jaExplain": "誤り: 両手はピッチャーと紙コップを持っており、布巾でカウンターを拭く動作はしていません。"
          },
          {
            "key": "C",
            "text": "Coffee has been served in a clear glass mug on a saucer.",
            "aspectTag": "Object Distortion Trap",
            "jaAspectTag": "容器・状態の事実違い",
            "explain": "Wrong: The drink is still being prepared in a white disposable paper cup held in the barista's hand, not a glass mug or saucer.",
            "jaExplain": "誤り: 容器は手に持った白い紙コップであり、ソーサー付きの透明なガラス製マグで提供されているわけではありません。"
          },
          {
            "key": "D",
            "text": "A customer is paying for a beverage at a cafe counter.",
            "aspectTag": "Non-Existent Agent Trap",
            "jaAspectTag": "写っていない人物のひっかけ",
            "explain": "Wrong: Only the barista's hands pouring milk are visible in this close-up; no customer or payment exchange is shown.",
            "jaExplain": "誤り: ドリンクを作るバリスタの手元だけのクローズアップであり、客や支払い場面は写っていません。"
          }
        ]
      },
      {
        "id": "exp-p1-q02",
        "part": 1,
        "family": "exp-p1-02-autumn-park-benches",
        "number": 2,
        "audioSrc": "audio/toeic/exp1/exp-p1-q02.m4a",
        "accents": [
          "UK"
        ],
        "voiceKey": "UK-M",
        "skill": "0-Person Park Pathway & Seasonal Ground Detail",
        "evidence": "Straight row of empty dark wood-and-iron park benches lined up along a paved walkway covered with dry fallen autumn leaves and zero people",
        "correctKey": "C",
        "remedialLessonId": "l1-photo-aspect",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-exp-02.jpg",
          "alt": "A row of empty dark park benches with wooden slats and scrolled cast-iron armrests lined up along the edge of a paved stone walkway blanketed with dry yellow and brown fallen autumn leaves, with tree trunks softly blurred in the background and zero people visible.",
          "credit": "Photo: Alexandru STAVRICĂ alexandru_stavrica (CC0, Wikimedia Commons)",
          "sceneType": "0-Person Park Scene",
          "jaSceneType": "人物ゼロの公園風景",
          "focusChecklist": [
            "People count: Strictly ZERO visitors or groundskeepers -> eliminate 'are being raked' and 'visitors are resting' immediately.",
            "Arrangement: Dark wood-and-iron benches are lined up straight along the edge of a paved stone park pathway.",
            "Ground cover: Dry yellow and brown autumn leaves blanket the path and bench slats (NOT snow or puddles)."
          ],
          "jaFocusChecklist": [
            "人物数: 公園の通路にもベンチにも人は完全に0人。are being raked（掃き集められている最中）や利用客の文は即除外。",
            "配置状態: 木と鉄製の空のベンチが、石畳の通路沿いに一列に並んでいます（are lined up）。",
            "地面の確認: 散らばっているのは黄色や茶色の枯れ葉であり、雪ではありません。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Bucharest_park_benches_(Unsplash).jpg (CC0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "Fallen leaves are being raked off a paved walkway.",
            "aspectTag": "0-Person \"being\" Trap",
            "jaAspectTag": "無人写真の being ひっかけ",
            "explain": "Wrong: Zero people appear anywhere in the park, so nobody is actively raking leaves off the stone pavers.",
            "jaExplain": "誤り: 人物が1人も写っていないため、今まさに落ち葉をかき集めている進行受動態 are being raked は誤りです。"
          },
          {
            "key": "B",
            "text": "Visitors are resting on wooden benches under the trees.",
            "aspectTag": "Non-Existent Agent Trap",
            "jaAspectTag": "写っていない人物のひっかけ",
            "explain": "Wrong: Every bench along the pathway is completely empty, with only fallen leaves resting on the wooden slats.",
            "jaExplain": "誤り: ベンチには1人も座っておらず、木の座面の上にあるのは落ち葉だけです。"
          },
          {
            "key": "C",
            "text": "Empty benches are lined up along a leaf-covered pathway.",
            "aspectTag": "Key · Static Arrangement",
            "jaAspectTag": "正解 · 静止状態の描写",
            "explain": "Correct: Accurately describes the straight row of unoccupied park benches beside the paved walkway covered with fallen autumn leaves.",
            "jaExplain": "正解: 落ち葉に覆われた通路沿いに空のベンチが一列に並んでいる静止状態(are lined up)と正確に一致します。"
          },
          {
            "key": "D",
            "text": "Fresh snow has settled on the armrests of the benches.",
            "aspectTag": "Weather Fabrication Trap",
            "jaAspectTag": "季節・天候の事実違い",
            "explain": "Wrong: Dry yellow and brown autumn leaves, not snow, cover the ground and bench surfaces.",
            "jaExplain": "誤り: ベンチや地面を覆っているのは乾いた秋の落ち葉であり、雪は積もっていません。"
          }
        ]
      }
    ]
  },
  {
    "id": "prac-p1-exp-02",
    "section": "listening",
    "part": 1,
    "kind": "part1",
    "tier": "expansion",
    "title": "Part 1 Expansion 2: Object State & Passive Traps (2 Qs)",
    "jaTitle": "Part 1 拡張演習 2: 実写写真（物の状態と受動態ひっかけ・2問）",
    "summary": "Two licensed real photographs testing resultative passive states and associated-object distractors.",
    "jaSummary": "実写写真2問。完了受動態（have been + p.p.）と連想名詞のひっかけを攻略します。",
    "targetSeconds": 50,
    "remedialLessonId": "l1-photo-aspect",
    "items": [
      {
        "id": "exp-p1-q03",
        "part": 1,
        "family": "exp-p1-03-conference-table-discussion",
        "number": 1,
        "audioSrc": "audio/toeic/exp1/exp-p1-q03.m4a",
        "accents": [
          "CA"
        ],
        "voiceKey": "CA-M",
        "skill": "Conference Group Posture & Blank Whiteboard Trap",
        "evidence": "Group of colleagues all seated around a long white rectangular conference table with laptops, folders, and cups while a blank whiteboard hangs untouched on the right wall",
        "correctKey": "D",
        "remedialLessonId": "l1-spatial-hypernyms",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-exp-03.jpg",
          "alt": "A group of colleagues all seated around a long white rectangular conference table in a meeting room with open laptops, folders, notebooks, and small white paper cups on the table; a man on the right gestures as he speaks, while a completely blank whiteboard hangs untouched on the right wall below a white air-conditioning unit.",
          "credit": "Photo: Sdeora14 (CC BY-SA 4.0, Wikimedia Commons)",
          "sceneType": "Group Conference Room",
          "jaSceneType": "複数人の会議シーン",
          "focusChecklist": [
            "Posture check: Every visible participant in the room is seated around the long white conference table (nobody is standing).",
            "Wall trap: A wall-mounted whiteboard hangs on the right, yet it is completely BLANK and nobody is writing on it.",
            "Missing equipment: No projection screen or projected charts appear anywhere in the room."
          ],
          "jaFocusChecklist": [
            "姿勢の確認: 写っている参加者全員が長い白い会議テーブルを囲んで着席しており、立っている人はいません。",
            "壁面の罠: 右の壁にホワイトボードが掛かっていますが真っ白で、書いている人物もいません。",
            "設備の確認: プロジェクターのスクリーンや投影されたグラフは写っていません。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Discussion_around_dissemination_of_VAF%27s_work_on_wikipedia_2.jpg (CC BY-SA 4.0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "A speaker is writing notes on a wall-mounted whiteboard.",
            "aspectTag": "Associated-Object Trap",
            "jaAspectTag": "写っている物からの連想ひっかけ",
            "explain": "Wrong: Although a whiteboard hangs on the right wall beneath the air conditioner, it is completely blank and nobody is standing near it.",
            "jaExplain": "誤り: 右側の壁にホワイトボードはありますが真っ白のままで、そこに書き込んでいる人はいません。"
          },
          {
            "key": "B",
            "text": "Charts are being projected onto a screen in the room.",
            "aspectTag": "Object Fabrication Trap",
            "jaAspectTag": "写っていない物のひっかけ",
            "explain": "Wrong: No projection screen or projected chart appears on any wall of the conference room.",
            "jaExplain": "誤り: スクリーンも投影された図表も室内のどこにも写っていません。"
          },
          {
            "key": "C",
            "text": "Several attendees are standing behind the conference chairs.",
            "aspectTag": "Posture Distortion",
            "jaAspectTag": "姿勢の事実違い",
            "explain": "Wrong: Every visible colleague in the meeting room is seated around the long white table.",
            "jaExplain": "誤り: 会議室内の参加者は全員椅子に座っており、椅子の後ろに立っている人はいません。"
          },
          {
            "key": "D",
            "text": "Colleagues are seated around a long conference table.",
            "aspectTag": "Key · Group Scene",
            "jaAspectTag": "正解 · 会議室の複数人物",
            "explain": "Correct: Accurately depicts the group of coworkers seated around the long white rectangular table with laptops, folders, and paper cups.",
            "jaExplain": "正解: 同僚たちが長い会議テーブルの周りに座って話し合っている光景と完全に一致します。"
          }
        ]
      },
      {
        "id": "exp-p1-q04",
        "part": 1,
        "family": "exp-p1-04-bicycles-against-brick-wall",
        "number": 2,
        "audioSrc": "audio/toeic/exp1/exp-p1-q04.m4a",
        "accents": [
          "AU"
        ],
        "voiceKey": "AU-F",
        "skill": "0-Person Spatial Position & Static Vehicle Check",
        "evidence": "Two bicycles parked closely against a red brick building wall on an empty concrete city sidewalk with parked cars in the background",
        "correctKey": "B",
        "remedialLessonId": "l1-spatial-hypernyms",
        "photo": {
          "src": "assets/toeic/part1/photos/p1-exp-04.jpg",
          "alt": "Two bicycles, a light-blue cruiser bicycle in front and a dark road bicycle with drop handlebars behind it, parked closely against a red brick building wall on the right side of an empty concrete city sidewalk, with three parked vehicles in front of brick buildings in the blurred background.",
          "credit": "Photo: Myles Tan mylestan (CC0, Wikimedia Commons)",
          "sceneType": "0-Person Street Scene",
          "jaSceneType": "人物ゼロの街角風景",
          "focusChecklist": [
            "People count: Strictly ZERO cyclists, pedestrians, or drivers -> eliminate 'are being wheeled' and 'a cyclist is locking'.",
            "Spatial position: Two bicycles have been parked right beside a red brick building wall on a concrete sidewalk.",
            "Background vehicles: The three cars in the blurred background are parked stationary, NOT moving in fast traffic."
          ],
          "jaFocusChecklist": [
            "人物数: 自転車に乗る人も歩行者も完全に0人。are being wheeled や A cyclist is... は即除外します。",
            "位置と状態: 2台の自転車が赤いレンガ壁のそばに駐車された静止状態です（have been parked beside a brick wall）。",
            "背景の車: 奥の3台の車は駐車場に止まっており、道路を走行中ではありません。"
          ]
        },
        "rights": {
          "rightsState": "pending",
          "rightsRecord": "Photo cleared: https://commons.wikimedia.org/wiki/File:Bicycles_against_wall_in_23_Foster_St_car_park_(Unsplash).jpg (CC0); synthetic dev audio pending studio voice replacement"
        },
        "options": [
          {
            "key": "A",
            "text": "Bicycles are being wheeled along a narrow sidewalk.",
            "aspectTag": "0-Person \"being\" Trap",
            "jaAspectTag": "無人写真の being ひっかけ",
            "explain": "Wrong: Zero people appear on the sidewalk, so passive progressive 'are being wheeled' cannot describe these stationary bicycles.",
            "jaExplain": "誤り: 人物が1人も写っていないため、誰かが自転車を押して運んでいる最中を表す進行受動態 are being wheeled は不正解です。"
          },
          {
            "key": "B",
            "text": "Two bicycles have been parked beside a brick wall.",
            "aspectTag": "Key · Resultative Passive + Position",
            "jaAspectTag": "正解 · 完了受動態＋位置",
            "explain": "Correct: Present perfect passive 'have been parked' accurately captures the light-blue bike and dark road bike resting stationary next to the red brick building wall.",
            "jaExplain": "正解: 完了受動態 have been parked と位置表現 beside a brick wall により、レンガ壁の横に2台の自転車が止めてある状態を正確に表しています。"
          },
          {
            "key": "C",
            "text": "A cyclist is locking a bicycle to a metal rack in a park.",
            "aspectTag": "Non-Existent Agent & Location Trap",
            "jaAspectTag": "人物不在・場所の事実違い",
            "explain": "Wrong: No cyclist is visible, and the bicycles sit on a city sidewalk next to brick buildings rather than at a park bike rack.",
            "jaExplain": "誤り: 自転車の利用者は写っておらず、場所も公園の駐輪ラックではなくレンガ造りの建物脇の歩道です。"
          },
          {
            "key": "D",
            "text": "Traffic is moving rapidly past a row of brick apartments.",
            "aspectTag": "Action vs. State Trap",
            "jaAspectTag": "動作と静止の混同",
            "explain": "Wrong: The three vehicles in the background are parked motionless in a quiet lot rather than driving rapidly in traffic.",
            "jaExplain": "誤り: 奥に見える3台の車は駐車スペースに停車しており、車が勢いよく行き交っている場面ではありません。"
          }
        ]
      }
    ]
  },
  {
    "id": "prac-p2-exp-01",
    "section": "listening",
    "part": 2,
    "difficulty": "650-860",
    "targetSeconds": 110,
    "title": "Part 2 Set: Indirect Replies & Deferrals (5 Qs)",
    "jaTitle": "Part 2 演習: 間接応答と担当者への引き継ぎ (5問)",
    "summary": "Five unseen audio-only 3-choice (A-C) prompts focusing on indirect answers, pending memos, conditional timing, polite refusals, colleague redirects, and counter-questions.",
    "jaSummary": "未定通知・条件付きの時期回答・やんわりした断り・他担当者への案内・質問返しなど、頻出の間接応答5問を音声のみで実践します。",
    "remedialLessonId": "l2-indirect-responses",
    "kind": "part2",
    "items": [
      {
        "id": "exp1-p2-01-q01",
        "family": "exp1-p2-01-audit-leave-deferral",
        "number": 1,
        "part": 2,
        "skill": "p2.deferral-pending",
        "skillTag": "Who-Question Deferral to Upcoming Announcement",
        "jaSkillTag": "Who疑問文への「発表待ち」間接回答",
        "errorTag": "Indirect Deferral Miss",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/exp1/exp-p2-01-q01.m4a",
        "promptText": "Who is taking over the regional audit while Astrid is on medical leave?",
        "promptAccent": "US",
        "promptVoiceKey": "US-F",
        "replyVoiceKey": "UK-M",
        "accents": [
          "US",
          "UK"
        ],
        "promptCategory": "WH-Question (Who)",
        "jaPromptCategory": "WH疑問文 (Who: 担当者)",
        "indirectPattern": "Defer to Forthcoming Notice",
        "jaIndirectPattern": "今後の通達で判明すると伝える間接応答",
        "evidence": "Management will post a staffing memo by noon.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "I usually leave the building around six thirty.",
            "trapTag": "Polysemy Echo (medical leave / leave verb)",
            "explain": "Trap: Twists the noun 'medical leave' (time off work) into the verb 'leave the building' (go home for the day).",
            "jaExplain": "罠: 病気休暇を意味する名詞leaveを「退社する」という意味の動詞leaveにすり替えた多義語エコー罠です。"
          },
          {
            "key": "B",
            "text": "Management will post a staffing memo by noon.",
            "trapTag": "Key · Pending Decision Deferral",
            "explain": "Correct: Indirectly answers 'Who is taking over' by explaining that management will announce the replacement in a staffing memo by noon.",
            "jaExplain": "正解: 正午までに経営陣が人員配置の通知を掲示すると伝えることで、後任者がまだ公表前であると自然に答えています。"
          },
          {
            "key": "C",
            "text": "Yes, the accounting binders are on the bottom shelf.",
            "trapTag": "Yes/No on WH-Question + Associated Word (audit / accounting)",
            "explain": "Trap: Begins with 'Yes' on a Who-question and redirects 'audit' to the location of accounting binders.",
            "jaExplain": "罠: Who疑問文にYesで答えつつ、auditからaccounting bindersを連想させて保管場所へ話題を逸らしています。"
          }
        ]
      },
      {
        "id": "exp1-p2-01-q02",
        "family": "exp1-p2-01-cafeteria-conditional-timing",
        "number": 2,
        "part": 2,
        "skill": "p2.conditional-timing",
        "skillTag": "When-Question Conditional Milestone Reply",
        "jaSkillTag": "When疑問文への条件付き再開時期の回答",
        "errorTag": "Conditional Timing Miss",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/exp1/exp-p2-01-q02.m4a",
        "promptText": "When will the renovated rooftop cafeteria reopen to staff?",
        "promptAccent": "CA",
        "promptVoiceKey": "CA-M",
        "replyVoiceKey": "AU-F",
        "accents": [
          "CA",
          "AU"
        ],
        "promptCategory": "WH-Question (When)",
        "jaPromptCategory": "WH疑問文 (When: 時期)",
        "indirectPattern": "Milestone-Dependent Timing",
        "jaIndirectPattern": "前提条件の完了次第と答える間接時期表現",
        "evidence": "Once the health inspector approves the new vents.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Take the west elevator up to the top floor.",
            "trapTag": "Wrong WH-Target (Where instead of When)",
            "explain": "Trap: Answers 'Where is the rooftop cafeteria?' instead of 'When will it reopen?', triggered by the word 'rooftop'.",
            "jaExplain": "罠: rooftopに反応して場所(Where)への行き方を答えており、再開時期(When)の質問に噛み合っていません。"
          },
          {
            "key": "B",
            "text": "Actually, I prefer to keep the blinds open in the morning.",
            "trapTag": "Word Fragment Echo (reopen / open)",
            "explain": "Trap: Echoes 'open' from 'reopen' to talk about window blinds rather than the cafeteria reopening schedule.",
            "jaExplain": "罠: reopenに含まれるopenを拾い、朝はブラインドを開けておきたいという無関係な話にずらしています。"
          },
          {
            "key": "C",
            "text": "Once the health inspector approves the new vents.",
            "trapTag": "Key · Conditional Timing Clause",
            "explain": "Correct: Uses 'Once...' to tie the reopening date directly to the health inspector approving the new vents.",
            "jaExplain": "正解: 衛生検査官が新しい換気設備を承認し次第(Once...)と、再開のタイミングを条件で的確に答えています。"
          }
        ]
      },
      {
        "id": "exp1-p2-01-q03",
        "family": "exp1-p2-01-ironbridge-ride-refusal",
        "number": 3,
        "part": 2,
        "skill": "p2.indirect-refusal",
        "skillTag": "Request Indirect Refusal via Conflict",
        "jaSkillTag": "依頼に対する事情提示のやんわりした断り",
        "errorTag": "Indirect Refusal Miss",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/exp1/exp-p2-01-q03.m4a",
        "promptText": "Could you drive the visiting engineers from Ironbridge Solar back to their hotel after dinner?",
        "promptAccent": "UK",
        "promptVoiceKey": "UK-F",
        "replyVoiceKey": "US-M",
        "accents": [
          "UK",
          "US"
        ],
        "promptCategory": "Request (Could you...)",
        "jaPromptCategory": "依頼疑問文 (Could you...)",
        "indirectPattern": "Implied Refusal via Unavailable Resource",
        "jaIndirectPattern": "車が修理中という事情で遠回しに断る応答",
        "evidence": "My car is in the shop until tomorrow.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "My car is in the shop until tomorrow.",
            "trapTag": "Key · Indirect Polite Refusal",
            "explain": "Correct: Explains why the speaker cannot drive the guests tonight without saying 'No' directly, because the car is in the repair shop until tomorrow.",
            "jaExplain": "正解: 明日まで車が修理に出ていると事情を伝えることで、今夜の送迎依頼を自然に断っています。"
          },
          {
            "key": "B",
            "text": "Save the backup files onto the external drive.",
            "trapTag": "Polysemy Echo (drive verb / external drive noun)",
            "explain": "Trap: Shifts the verb 'drive' (transport by car) into the computer noun 'external drive' (storage device).",
            "jaExplain": "罠: 車で送る意味の動詞driveを、外付けドライブ(external drive)という名詞にすり替えた誤答です。"
          },
          {
            "key": "C",
            "text": "They booked two quiet rooms near the waterfront.",
            "trapTag": "Associated-Word Shift (hotel / rooms)",
            "explain": "Trap: Reacts to 'hotel' by mentioning the guests' room booking rather than responding to the request for a ride.",
            "jaExplain": "罠: hotelという語から部屋予約の話題へ逸れており、送迎できるかという依頼に答えていません。"
          }
        ]
      },
      {
        "id": "exp1-p2-01-q04",
        "family": "exp1-p2-01-van-warranty-redirect",
        "number": 4,
        "part": 2,
        "skill": "p2.colleague-redirect",
        "skillTag": "Where-Question Redirect to Record Holder",
        "jaSkillTag": "Where疑問文への担当者案内（リダイレクト）",
        "errorTag": "Deferral Redirect Miss",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/exp1/exp-p2-01-q04.m4a",
        "promptText": "Where can I find the warranty receipts for our delivery vans?",
        "promptAccent": "AU",
        "promptVoiceKey": "AU-F",
        "replyVoiceKey": "CA-F",
        "accents": [
          "AU",
          "CA"
        ],
        "promptCategory": "WH-Question (Where)",
        "jaPromptCategory": "WH疑問文 (Where: 場所)",
        "indirectPattern": "Redirect to Colleague Who Keeps Records",
        "jaIndirectPattern": "書類を管理する担当者へ確認するよう案内する応答",
        "evidence": "Check with Hector in fleet operations.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The cooling fan in the server room was replaced last month.",
            "trapTag": "Sound-Alike Trap (van / fan)",
            "explain": "Trap: Exploits the rhyming sound pair 'vans' / 'fan' to introduce an unrelated server-room repair.",
            "jaExplain": "罠: vansとfanの似た音を利用した類似音トラップで、サーバールームの冷却ファン交換の話にずらしています。"
          },
          {
            "key": "B",
            "text": "Check with Hector in fleet operations.",
            "trapTag": "Key · Colleague Location Redirect",
            "explain": "Correct: Redirects the questioner to Hector in fleet operations, the department responsible for company delivery vans and their warranty files.",
            "jaExplain": "正解: 車両管理部(fleet operations)のHectorに確認するよう案内し、保証用領収書の確認先へ的確に誘導しています。"
          },
          {
            "key": "C",
            "text": "Our courier delivers packages right after nine o'clock.",
            "trapTag": "Word Family Echo (delivery / delivers)",
            "explain": "Trap: Echoes 'delivery' as 'delivers' to give a daily parcel arrival time instead of the receipt location.",
            "jaExplain": "罠: deliveryに反応して宅配便の配達時刻(delivers)を答えており、保証用領収書の保管場所を答えていません。"
          }
        ]
      },
      {
        "id": "exp1-p2-01-q05",
        "family": "exp1-p2-01-banner-counter-question",
        "number": 5,
        "part": 2,
        "skill": "p2.counter-question",
        "skillTag": "Why-Question Answered by Premise-Correcting Counter-Question",
        "jaSkillTag": "Why疑問文に対する前提修正の質問返し",
        "errorTag": "Question-with-Question Miss",
        "remedialLessonId": "l2-indirect-responses",
        "audioSrc": "audio/toeic/exp1/exp-p2-01-q05.m4a",
        "promptText": "Why hasn't the graphic designer uploaded the final trade show banner yet?",
        "promptAccent": "US",
        "promptVoiceKey": "US-M",
        "replyVoiceKey": "UK-F",
        "accents": [
          "US",
          "UK"
        ],
        "promptCategory": "WH-Question (Why)",
        "jaPromptCategory": "WH疑問文 (Why: 理由)",
        "indirectPattern": "Answer a Question With a Question",
        "jaIndirectPattern": "前提の誤りを質問返しで指摘する間接応答",
        "evidence": "Didn't she email the revised files to the print vendor directly?",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Sure, I can show you how to adjust the projector brightness.",
            "trapTag": "Polysemy Echo (trade show / show verb)",
            "explain": "Trap: Reuses 'show' from 'trade show' as a verb ('show you how') while offering unrelated AV help.",
            "jaExplain": "罠: trade showのshowを「やり方を教える」という意味の動詞showにすり替えた誤答です。"
          },
          {
            "key": "B",
            "text": "We ordered six vinyl signs for the main booth.",
            "trapTag": "Wrong WH-Target (How many instead of Why)",
            "explain": "Trap: Gives the quantity of display signs ordered rather than explaining why the file has not been uploaded.",
            "jaExplain": "罠: 看板の発注枚数を答えており、デザイナーがまだアップロードしていない理由(Why)に答えていません。"
          },
          {
            "key": "C",
            "text": "Didn't she email the revised files to the print vendor directly?",
            "trapTag": "Key · Premise-Correcting Counter-Question",
            "explain": "Correct: Explains the missing upload by suggesting she sent the revised banner files straight to the print vendor by email instead.",
            "jaExplain": "正解: 修正版ファイルを印刷業者へ直接メール送付したのではないか、と質問返しで未アップロードの理由を説明しています。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p2-exp-02",
    "section": "listening",
    "part": 2,
    "difficulty": "650-860",
    "targetSeconds": 110,
    "title": "Part 2 Set: Negative, Tag & Alternative Questions (5 Qs)",
    "jaTitle": "Part 2 演習: 否定疑問文・付加疑問文・選択疑問文 (5問)",
    "summary": "Five unseen audio-only 3-choice (A-C) prompts testing English fact-based polarity on negative and tag questions alongside A-or-B alternative questions.",
    "jaSummary": "英語の事実基準のYes/No極性を問う否定疑問文・付加疑問文と、A or B選択疑問文の定番ひっかけを5問で攻略します。",
    "remedialLessonId": "l2-prompt-openers",
    "kind": "part2",
    "items": [
      {
        "id": "exp1-p2-02-q01",
        "family": "exp1-p2-02-customs-negative-no",
        "number": 1,
        "part": 2,
        "skill": "p2.negative-polarity",
        "skillTag": "Negative Question Polarity (Didn't... -> No + Negative Fact)",
        "jaSkillTag": "否定疑問文の極性判断 (Didn't... -> 否定事実のNo)",
        "errorTag": "Negative Question L1 Polarity Trap",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/exp1/exp-p2-02-q01.m4a",
        "promptText": "Didn't the freight customs broker call back about our ceramic tile shipment?",
        "promptAccent": "UK",
        "promptVoiceKey": "UK-M",
        "replyVoiceKey": "US-F",
        "accents": [
          "UK",
          "US"
        ],
        "promptCategory": "Negative Question (Didn't...)",
        "jaPromptCategory": "否定疑問文 (Didn't...)",
        "indirectPattern": "Fact-Based No + Current Status",
        "jaIndirectPattern": "未連絡の事実をNoで示し状況を補足する応答",
        "evidence": "No, he's still waiting on port clearance.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "No, he's still waiting on port clearance.",
            "trapTag": "Key · Fact-Based Negative Polarity",
            "explain": "Correct: Uses 'No' because the customs broker has NOT called back yet, and adds that he is still waiting for port clearance.",
            "jaExplain": "正解: まだ折り返し連絡がない(否定事実)ため英語ではNoで始め、通関許可待ちである状況を簡潔に伝えています。"
          },
          {
            "key": "B",
            "text": "Yes, he hasn't returned any of our messages today.",
            "trapTag": "Japanese L1 Polarity Trap (Yes + Negative Verb)",
            "explain": "Trap: Violates English polarity by pairing 'Yes' with a negative fact ('he hasn't returned any of our messages').",
            "jaExplain": "罠: 日本語の「はい、まだ連絡がありません」の直訳に引かれる極性の罠。否定事実にはYesを使えません。"
          },
          {
            "key": "C",
            "text": "The showroom displays twelve different floor patterns.",
            "trapTag": "Associated-Word Shift (ceramic tile / floor patterns)",
            "explain": "Trap: Associates 'ceramic tile' with showroom floor patterns instead of answering whether the customs broker called back.",
            "jaExplain": "罠: ceramic tileからショールームの床柄展示へ話題を逸らした連想語トラップです。"
          }
        ]
      },
      {
        "id": "exp1-p2-02-q02",
        "family": "exp1-p2-02-onboarding-alternative",
        "number": 2,
        "part": 2,
        "skill": "p2.alternative-question",
        "skillTag": "Alternative Question Selection + Benefit Reason",
        "jaSkillTag": "選択疑問文 (A or B) の選択と理由付け",
        "errorTag": "Alternative Question Yes/No Trap",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/exp1/exp-p2-02-q02.m4a",
        "promptText": "Would you prefer to hold the client onboarding workshop in person or over video?",
        "promptAccent": "US",
        "promptVoiceKey": "US-F",
        "replyVoiceKey": "CA-M",
        "accents": [
          "US",
          "CA"
        ],
        "promptCategory": "Alternative Question (A or B)",
        "jaPromptCategory": "選択疑問文 (in person or over video)",
        "indirectPattern": "Select Option B + Practical Justification",
        "jaIndirectPattern": "後者の選択肢を選び移動負担の軽減を理由に添える応答",
        "evidence": "Over video would save their regional managers a four-hour train ride.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Yes, all twelve new clients registered yesterday.",
            "trapTag": "Yes/No on A-or-B Trap",
            "explain": "Trap: Incorrectly answers an 'in person or over video' choice question with 'Yes' and a registration headcount.",
            "jaExplain": "罠: 対面かビデオかを選ぶ疑問文に対してYesで答えてしまっている典型的な誤答です。"
          },
          {
            "key": "B",
            "text": "Please hold this folder while I unlock the cabinet.",
            "trapTag": "Polysemy Echo (hold workshop / hold folder)",
            "explain": "Trap: Twists 'hold a workshop' (host an event) into physically holding a folder.",
            "jaExplain": "罠: ワークショップを開催する意味のholdを「手で持つ」意味にすり替えた多義語エコー罠です。"
          },
          {
            "key": "C",
            "text": "Over video would save their regional managers a four-hour train ride.",
            "trapTag": "Key · Option B Choice + Reason",
            "explain": "Correct: Picks 'Over video' from the two choices and justifies it by noting it spares regional managers a four-hour train trip.",
            "jaExplain": "正解: 2択からビデオ開催を選び、地域マネージャーの4時間の列車移動を省けるという合理的な理由を添えています。"
          }
        ]
      },
      {
        "id": "exp1-p2-02-q03",
        "family": "exp1-p2-02-crestwood-tag-correction",
        "number": 3,
        "part": 2,
        "skill": "p2.tag-question",
        "skillTag": "Tag Question Factual Correction (..., doesn't it?)",
        "jaSkillTag": "付加疑問文の前提を訂正する応答",
        "errorTag": "Tag Question Confirmation Bias",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/exp1/exp-p2-02-q03.m4a",
        "promptText": "The Crestwood Packaging contract renews automatically in October, doesn't it?",
        "promptAccent": "AU",
        "promptVoiceKey": "AU-F",
        "replyVoiceKey": "UK-M",
        "accents": [
          "AU",
          "UK"
        ],
        "promptCategory": "Tag Question (..., doesn't it?)",
        "jaPromptCategory": "付加疑問文 (..., doesn't it?)",
        "indirectPattern": "Polite Correction With 'Actually'",
        "jaIndirectPattern": "Actuallyで自動更新ではない事実へ訂正する応答",
        "evidence": "Actually, we switched to manual renewal last year.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The automatic doors at the loading bay need oiling.",
            "trapTag": "Word Family Echo (automatically / automatic)",
            "explain": "Trap: Echoes 'automatically' as 'automatic doors' to talk about building maintenance instead of contract terms.",
            "jaExplain": "罠: automaticallyから自動ドア(automatic doors)へ連想させた語句エコー誤答です。"
          },
          {
            "key": "B",
            "text": "Actually, we switched to manual renewal last year.",
            "trapTag": "Key · Tag Premise Correction",
            "explain": "Correct: Directly corrects the speaker's assumption about automatic renewal by noting the company switched to manual renewal last year.",
            "jaExplain": "正解: 昨年手動更新へ切り替えたと伝え、自動更新だという話し手の認識を丁寧に訂正しています。"
          },
          {
            "key": "C",
            "text": "October is usually our busiest month for seasonal orders.",
            "trapTag": "Word Echo (October)",
            "explain": "Trap: Repeats 'October' to make a general comment about sales volume without confirming or correcting the renewal policy.",
            "jaExplain": "罠: Octoberという語を繰り返して繁忙期の一般論を述べているだけで、契約更新の確認に答えていません。"
          }
        ]
      },
      {
        "id": "exp1-p2-02-q04",
        "family": "exp1-p2-02-catering-alternative-either",
        "number": 4,
        "part": 2,
        "skill": "p2.alternative-either",
        "skillTag": "Alternative Question 'Either' + Condition",
        "jaSkillTag": "選択疑問文への「どちらでも可＋条件」応答",
        "errorTag": "Third-Option Alternative Miss",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/exp1/exp-p2-02-q04.m4a",
        "promptText": "Should we order the catering trays from Riverbend Bistro or Millbrook Deli?",
        "promptAccent": "CA",
        "promptVoiceKey": "CA-F",
        "replyVoiceKey": "US-M",
        "accents": [
          "CA",
          "US"
        ],
        "promptCategory": "Alternative Question (A or B)",
        "jaPromptCategory": "選択疑問文 (Riverbend Bistro or Millbrook Deli)",
        "indirectPattern": "Accept Either Option With Dietary Condition",
        "jaIndirectPattern": "条件を満たせばどちらの店でもよいと答える応答",
        "evidence": "Either one, if they offer nut-free wraps.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Either one, if they offer nut-free wraps.",
            "trapTag": "Key · Conditional Either Reply",
            "explain": "Correct: 'Either one' is a classic natural response to an A-or-B question, adding the practical requirement for nut-free wraps.",
            "jaExplain": "正解: A or B疑問文に対する「どちらでも(Either one)」という定番の自然な応答に、ナッツ不使用のラップがあるなら、という実用的な条件を添えています。"
          },
          {
            "key": "B",
            "text": "No, the cafeteria stopped serving hot soup last Friday.",
            "trapTag": "Yes/No on A-or-B + Topic Shift",
            "explain": "Trap: Answers a two-vendor catering choice with 'No' and talks about the office cafeteria's soup menu instead.",
            "jaExplain": "罠: 2店舗から選ぶ疑問文にNoで答えつつ、社内食堂のスープという別件へ逸れています。"
          },
          {
            "key": "C",
            "text": "I arranged the attendance badges in alphabetical order.",
            "trapTag": "Polysemy Echo (order verb / alphabetical order noun)",
            "explain": "Trap: Shifts the verb 'order' (purchase food) into the noun 'alphabetical order' (sorting sequence).",
            "jaExplain": "罠: 注文する意味の動詞orderを「アルファベット順」の名詞orderにすり替えた多義語罠です。"
          }
        ]
      },
      {
        "id": "exp1-p2-02-q05",
        "family": "exp1-p2-02-generator-negative-yes",
        "number": 5,
        "part": 2,
        "skill": "p2.negative-polarity",
        "skillTag": "Negative Question Polarity (Haven't... -> Yes + Affirmative Fact)",
        "jaSkillTag": "否定疑問文の極性判断 (Haven't... -> 肯定事実のYes)",
        "errorTag": "Negative Question L1 Polarity Trap",
        "remedialLessonId": "l2-prompt-openers",
        "audioSrc": "audio/toeic/exp1/exp-p2-02-q05.m4a",
        "promptText": "Haven't the maintenance technicians inspected the backup generator yet?",
        "promptAccent": "UK",
        "promptVoiceKey": "UK-F",
        "replyVoiceKey": "CA-M",
        "accents": [
          "UK",
          "CA"
        ],
        "promptCategory": "Negative Question (Haven't...)",
        "jaPromptCategory": "否定疑問文 (Haven't...)",
        "indirectPattern": "Fact-Based Yes + Physical Proof",
        "jaIndirectPattern": "点検済みの肯定事実をYesと根拠で示す応答",
        "evidence": "Yes, they signed the door tag an hour ago.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "No, they finished the safety test right before lunch.",
            "trapTag": "Japanese L1 Polarity Trap (No + Affirmative Fact)",
            "explain": "Trap: Contradicts English polarity by opening with 'No' even though the technicians DID finish the inspection.",
            "jaExplain": "罠: 「いいえ、もう終わりました」という日本語感覚の罠。点検が完了している(肯定事実)ため英語ではYesが必要です。"
          },
          {
            "key": "B",
            "text": "The general manager is flying to Montreal tonight.",
            "trapTag": "Sound-Alike Trap (generator / general)",
            "explain": "Trap: Plays on the shared opening sound of 'generator' and 'general' to report a manager's flight.",
            "jaExplain": "罠: generatorとgeneralの音の類似を利用したひっかけで、本部長の出張予定を述べています。"
          },
          {
            "key": "C",
            "text": "Yes, they signed the door tag an hour ago.",
            "trapTag": "Key · Fact-Based Affirmative Polarity",
            "explain": "Correct: Uses 'Yes' to confirm the inspection HAS taken place and cites the signed door tag from an hour ago as proof.",
            "jaExplain": "正解: 点検が完了した事実をYesで正しく肯定し、1時間前にドアの点検票へ署名済みである根拠を示しています。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p2-exp-03",
    "section": "listening",
    "part": 2,
    "difficulty": "730-900",
    "targetSeconds": 110,
    "title": "Part 2 Set: Statements, Homophones & Word-Echo Traps (5 Qs)",
    "jaTitle": "Part 2 演習: 平叙文・同音異義語・語句エコートラップ (5問)",
    "summary": "Five demanding audio-only 3-choice (A-C) prompts featuring declarative statements alongside dense sound-alike, homophone, and polysemy echo distractors.",
    "jaSummary": "疑問詞のない平叙文への自然な会話継続と、高難度の類似音・同音語・多義語エコー罠を見抜く上級5問です。",
    "remedialLessonId": "l2-statements-echo",
    "kind": "part2",
    "items": [
      {
        "id": "exp1-p2-03-q01",
        "family": "exp1-p2-03-labels-statement-solution",
        "number": 1,
        "part": 2,
        "skill": "p2.statement-response",
        "skillTag": "Declarative Statement Supply Solution + Polysemy Traps",
        "jaSkillTag": "平叙文（備品不足）への在庫案内と多義語罠回避",
        "errorTag": "Statement Polysemy Echo Trap",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/exp1/exp-p2-03-q01.m4a",
        "promptText": "We're running low on thermal shipping labels at the west packing station.",
        "promptAccent": "US",
        "promptVoiceKey": "US-M",
        "replyVoiceKey": "AU-F",
        "accents": [
          "US",
          "AU"
        ],
        "promptCategory": "Declarative Statement",
        "jaPromptCategory": "平叙文（消耗品不足の共有）",
        "indirectPattern": "Point Out Spare Stock Location",
        "jaIndirectPattern": "予備在庫の保管場所を知らせる自然な継続",
        "evidence": "There are four spare rolls in the locker.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "I usually go running along the canal before work.",
            "trapTag": "Polysemy Echo (running low / go running)",
            "explain": "Trap: Shifts the idiom 'running low on' (almost out of stock) into the physical exercise 'go running'.",
            "jaExplain": "罠: 在庫が少なくなっている意味のrunning lowを、ジョギングする意味のgo runningにすり替えた誤答です。"
          },
          {
            "key": "B",
            "text": "There are four spare rolls in the locker.",
            "trapTag": "Key · Practical Stock Solution",
            "explain": "Correct: Directly addresses the shortage of shipping labels by telling the colleague where four spare rolls are stored.",
            "jaExplain": "正解: 発送ラベル不足の報告に対し、ロッカーに予備ロールが4本あると即座に解決策を示しています。"
          },
          {
            "key": "C",
            "text": "The commuter rail station is only two blocks away.",
            "trapTag": "Polysemy Echo (packing station / rail station)",
            "explain": "Trap: Twists 'packing station' (warehouse workstation) into a commuter train 'station'.",
            "jaExplain": "罠: 作業台を指すpacking stationのstationを鉄道の駅(rail station)にすり替えた多義語エコー罠です。"
          }
        ]
      },
      {
        "id": "exp1-p2-03-q02",
        "family": "exp1-p2-03-dublin-flight-statement",
        "number": 2,
        "part": 2,
        "skill": "p2.statement-response",
        "skillTag": "Declarative Statement Schedule Pivot + Homophone Trap",
        "jaSkillTag": "平叙文（遅延報告）への進行変更案と類似音回避",
        "errorTag": "Statement Continuity Miss",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/exp1/exp-p2-03-q02.m4a",
        "promptText": "Our keynote speaker's flight from Dublin has been delayed by two hours.",
        "promptAccent": "UK",
        "promptVoiceKey": "UK-M",
        "replyVoiceKey": "CA-F",
        "accents": [
          "UK",
          "CA"
        ],
        "promptCategory": "Declarative Statement",
        "jaPromptCategory": "平叙文（到着遅延の報告）",
        "indirectPattern": "Propose Agenda Reordering",
        "jaIndirectPattern": "プログラム順序の入れ替えを提案する応答",
        "evidence": "Then we'd better move the panel discussion into the opening slot.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Then we'd better move the panel discussion into the opening slot.",
            "trapTag": "Key · Contingency Proposal",
            "explain": "Correct: Responds practically to the keynote speaker's two-hour delay by proposing to shift the panel discussion into the first time slot.",
            "jaExplain": "正解: 基調講演者の2時間遅延を受け、パネル討論を冒頭枠へ繰り上げる現実的な代替案を提案しています。"
          },
          {
            "key": "B",
            "text": "The guided gallery tours start every hour on the hour.",
            "trapTag": "Sound-Alike Trap (two hours / tours + hours / hour)",
            "explain": "Trap: Exploits the acoustic similarity between 'two hours' and 'tours' plus the word echo 'hour' to discuss museum tours.",
            "jaExplain": "罠: two hoursとtoursの似た音およびhourの繰り返しで、美術館ツアー開始時刻の話へ誘導しています。"
          },
          {
            "key": "C",
            "text": "Please leave a brief note on the reception counter.",
            "trapTag": "Word Fragment Echo (keynote / note)",
            "explain": "Trap: Pulls 'note' out of 'keynote' to request a written message at reception.",
            "jaExplain": "罠: keynoteの後半部分noteだけを切り出し、受付にメモを残すよう求める無関係な応答です。"
          }
        ]
      },
      {
        "id": "exp1-p2-03-q03",
        "family": "exp1-p2-03-quiet-booth-homophone",
        "number": 3,
        "part": 2,
        "skill": "p2.homophone-trap",
        "skillTag": "Yes/No Location Request + Double Sound-Alike Traps",
        "jaSkillTag": "場所確認への間接提案と二重類似音トラップ回避",
        "errorTag": "Phonological Echo Trap",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/exp1/exp-p2-03-q03.m4a",
        "promptText": "Is there a quiet booth where I can take a private call with our Zurich client?",
        "promptAccent": "CA",
        "promptVoiceKey": "CA-F",
        "replyVoiceKey": "US-M",
        "accents": [
          "CA",
          "US"
        ],
        "promptCategory": "Yes/No Question (Is there...)",
        "jaPromptCategory": "Yes/No疑問文 (Is there...)",
        "indirectPattern": "Direct Recommendation Without Saying Yes",
        "jaIndirectPattern": "Yesを省き利用可能な個室を直接案内する応答",
        "evidence": "Try the glass phone pod next to the fourth-floor library.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "The new office chairs are quite comfortable for long shifts.",
            "trapTag": "Sound-Alike Trap (quiet / quite)",
            "explain": "Trap: Confuses the near-homophones 'quiet' (silent) and 'quite' (fairly/very) while commenting on office chairs.",
            "jaExplain": "罠: quiet（静かな）とquite（かなり）の類似音ひっかけで、椅子の座り心地という別話題にすり替えています。"
          },
          {
            "key": "B",
            "text": "Both interns decided to take the shuttle back to campus.",
            "trapTag": "Sound-Alike & Echo (booth / both, take)",
            "explain": "Trap: Pairs the near-homophone 'both' for 'booth' with the repeated verb 'take' in 'take the shuttle'.",
            "jaExplain": "罠: boothに音が似たbothと動詞takeの繰り返しを組み合わせ、シャトルバス利用の話に逸らしています。"
          },
          {
            "key": "C",
            "text": "Try the glass phone pod next to the fourth-floor library.",
            "trapTag": "Key · Indirect Location Suggestion",
            "explain": "Correct: Indirectly answers 'Yes' by recommending the glass phone pod beside the fourth-floor library for a quiet private call.",
            "jaExplain": "正解: 4階図書室の隣にあるガラス製通話ブース(phone pod)を勧め、静かに通話できる場所の質問に的確に答えています。"
          }
        ]
      },
      {
        "id": "exp1-p2-03-q04",
        "family": "exp1-p2-03-clearbrook-branch-statement",
        "number": 4,
        "part": 2,
        "skill": "p2.word-echo-trap",
        "skillTag": "Declarative Statement Confirmation + Polysemy & Sound-Alike Traps",
        "jaSkillTag": "平叙文への事実確認と多義語・類似音トラップ回避",
        "errorTag": "Polysemy & Sound-Alike Trap",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/exp1/exp-p2-03-q04.m4a",
        "promptText": "I didn't realize the Clearbrook branch had already switched to the new payroll portal.",
        "promptAccent": "AU",
        "promptVoiceKey": "AU-F",
        "replyVoiceKey": "UK-M",
        "accents": [
          "AU",
          "UK"
        ],
        "promptCategory": "Declarative Statement",
        "jaPromptCategory": "平叙文（先行導入への驚き）",
        "indirectPattern": "Confirm & Add Rollout Context",
        "jaIndirectPattern": "事実を肯定し先行導入の背景を補足する応答",
        "evidence": "Yes, HR rolled it out there first.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Yes, HR rolled it out there first.",
            "trapTag": "Key · Natural Confirmation + Context",
            "explain": "Correct: Confirms the colleague's realization and explains that HR launched the new payroll portal at Clearbrook first.",
            "jaExplain": "正解: 人事部(HR)がClearbrook支店で最初に導入したと補足し、話し手の気づきに自然に応答しています。"
          },
          {
            "key": "B",
            "text": "A storm knocked down a heavy branch across the parking lot.",
            "trapTag": "Polysemy Echo (office branch / tree branch)",
            "explain": "Trap: Twists 'branch' (regional company office) into a fallen tree branch in the parking lot.",
            "jaExplain": "罠: 支店を意味するbranchを「木の枝」の意味にすり替えた典型的な多義語トラップです。"
          },
          {
            "key": "C",
            "text": "We keep two portable monitors in the media cabinet.",
            "trapTag": "Sound-Alike Trap (portal / portable)",
            "explain": "Trap: Exploits the sound overlap between 'portal' (web platform) and 'portable' (easy to carry) to mention spare monitors.",
            "jaExplain": "罠: portal（ウェブポータル）とportable（携帯用の）の類似音を使った誤答です。"
          }
        ]
      },
      {
        "id": "exp1-p2-03-q05",
        "family": "exp1-p2-03-roof-driveway-duration",
        "number": 5,
        "part": 2,
        "skill": "p2.homophone-trap",
        "skillTag": "How-Long Duration Indirect Endpoint + Rhyming/Polysemy Traps",
        "jaSkillTag": "How long疑問文への終了時期提示と類似音・多義語回避",
        "errorTag": "Duration vs. Distance Trap",
        "remedialLessonId": "l2-statements-echo",
        "audioSrc": "audio/toeic/exp1/exp-p2-03-q05.m4a",
        "promptText": "How long will the roof waterproofing crew need to block off the north driveway?",
        "promptAccent": "US",
        "promptVoiceKey": "US-F",
        "replyVoiceKey": "CA-M",
        "accents": [
          "US",
          "CA"
        ],
        "promptCategory": "WH-Question (How long)",
        "jaPromptCategory": "WH疑問文 (How long: 期間)",
        "indirectPattern": "Give Completion Endpoint Instead of Length",
        "jaIndirectPattern": "所要日数の代わりに撤去完了期限で答える間接応答",
        "evidence": "The contractor promised to clear the cones by Thursday evening.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "I still need to check the final color proof before printing.",
            "trapTag": "Sound-Alike Trap (roof / waterproof / proof)",
            "explain": "Trap: Exploits the rhyming overlap with 'roof'/'waterproofing' and 'proof' (print sample) to shift to a printing task.",
            "jaExplain": "罠: roofの韻やwaterproofingに含まれるproofの音を拾い、印刷の色校正(color proof)の話に逸らしています。"
          },
          {
            "key": "B",
            "text": "The contractor promised to clear the cones by Thursday evening.",
            "trapTag": "Key · Indirect Duration Endpoint",
            "explain": "Correct: Answers 'How long will they block off the driveway?' by stating when the contractor will remove the barrier cones (by Thursday evening).",
            "jaExplain": "正解: 木曜夕方にはコーンを撤去すると業者が約束していると伝え、封鎖期間の質問に終了期限で自然に答えています。"
          },
          {
            "key": "C",
            "text": "Walk three blocks north and turn left at the pharmacy.",
            "trapTag": "Polysemy Echo (block off / three blocks, north)",
            "explain": "Trap: Twists 'block off' (close access) and 'How long' (time) into walking distance measured in city blocks.",
            "jaExplain": "罠: 封鎖する意味のblock offを街区の「3ブロック」にすり替え、期間ではなく道案内を答えた誤答です。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p3-exp-01",
    "section": "listening",
    "part": 3,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 3 Set: 3-Speaker Design Studio Review (US, UK, AU)",
    "jaTitle": "Part 3 演習: 3名デザインスタジオ試作品会議 (US/UK/AU)",
    "summary": "Track three product designers (US, UK, AU) addressing a camping kettle heat issue for an outdoor retailer while dividing engineering, client, and packaging tasks.",
    "jaSummary": "米国・英国・豪州の3名のデザイナーによるアウトドア用ケトル試作品レビュー。課題・採用案の根拠・各担当者の次の行動を聞き分けます。",
    "remedialLessonId": "l3-lookahead-speakers",
    "kind": "part34",
    "family": "exp1-p3-01-silveroak-kettle-review",
    "range": [
      1,
      3
    ],
    "threeSpeakers": true,
    "audioSrc": "audio/toeic/exp1/exp-p3-01.m4a",
    "accents": [
      "US",
      "UK",
      "AU"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following three-speaker design studio conversation and answer questions 1 through 3.",
    "turns": [
      {
        "speaker": "Maren",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Thanks for joining me at the workbench, Gavin and Sienna. Stonebridge Outdoor Gear just sent back notes on our Trail-Two camping kettle prototype. Their buyers loved the matte charcoal finish, but they flagged a usability concern: the folding steel handle gets far too hot to lift comfortably once water boils.",
        "note": "Q1 Concern: Folding steel handle becomes too hot to lift comfortably after boiling.",
        "jaNote": "Q1根拠: お湯が沸いた後、折りたたみ式スチール製ハンドルが熱くなりすぎて持ち上げにくいという懸念。"
      },
      {
        "speaker": "Gavin",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "I was afraid of that. Switching the entire handle assembly to titanium would solve heat transfer, but it would push us way past Stonebridge's wholesale unit cost target. What if we slip a removable heat-resistant cork sleeve over the existing stainless-steel bar instead?",
        "note": "Q2 Decision Rationale: Titanium exceeds wholesale unit cost target; cork sleeve avoids that cost.",
        "jaNote": "Q2根拠: チタン変更は卸単価目標を大幅に超えるため、既存ハンドルに耐熱コルク製スリーブをかぶせる案を提案。"
      },
      {
        "speaker": "Sienna",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "A cork sleeve fits Stonebridge's low-plastic branding really well, and it lets us keep our current stamping molds without retooling. Will compressed cork hold up to campfire steam and repeated washing?",
        "note": "Endorses cork sleeve because it preserves molds and fits brand positioning.",
        "jaNote": "既存金型を維持できブランド方針にも合うと賛成しつつ耐久性を確認。"
      },
      {
        "speaker": "Gavin",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Marine-grade cork handles moisture surprisingly well, and we already have sample tubes in storage from our Lisbon supplier. I'll assemble three test handles in the model shop this afternoon and run back-to-back boil trials.",
        "note": "Gavin's task: Build three test handles and run boil trials this afternoon.",
        "jaNote": "Gavinの担当: 午後、試作室でテスト用ハンドル3本を組み立て沸騰試験を実施。"
      },
      {
        "speaker": "Maren",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Perfect, Gavin. Let's verify the grip temperature before committing. Right after we wrap up, I'll email Stonebridge's senior buyer to ask for a four-day extension on our catalog photography samples.",
        "note": "Maren's task: Email Stonebridge's senior buyer for a 4-day sample extension.",
        "jaNote": "Marenの担当: 会議直後にStonebridgeのバイヤーへ撮影用サンプル提出の4日間延長をメール依頼。"
      },
      {
        "speaker": "Sienna",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "While you two handle testing and client timing, I'll revise the retail carton layout to add an extra centimeter of width for the padded handle and send the updated dieline to the box printer by Friday morning.",
        "note": "Q3 Sienna's task: Revise retail carton layout width and send updated dieline to box printer.",
        "jaNote": "Q3根拠: Siennaは厚くなったハンドルに合わせて化粧箱レイアウトの幅を広げ、金曜朝までに印刷業者へ送付する。"
      }
    ],
    "questions": [
      {
        "id": "exp1-p3-01-q1",
        "family": "exp1-p3-01-kettle-handle-issue",
        "number": 1,
        "skill": "p3.detail-problem",
        "skillTag": "Prototype Usability Concern",
        "jaSkillTag": "試作品の使い勝手に関する課題把握",
        "errorTag": "Detail Paraphrase Miss",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "What concern did buyers at Stonebridge Outdoor Gear raise about the kettle prototype?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "the folding steel handle gets far too hot to lift comfortably once water boils.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The matte charcoal coating scratches easily during camping trips.",
            "explain": "Wrong: Maren reports the buyers actually loved the matte charcoal finish; durability of the coating is not criticized.",
            "jaExplain": "誤り: マットチャコール塗装はバイヤーから高評価であり、傷のつきやすさは指摘されていません。"
          },
          {
            "key": "B",
            "text": "The handle becomes uncomfortably hot after water is boiled.",
            "explain": "Correct: Paraphrases Maren's report that 'the folding steel handle gets far too hot to lift comfortably once water boils.'",
            "jaExplain": "正解: お湯が沸いた後に折りたたみ式スチール製ハンドルが熱くなりすぎて持ちにくいという報告の言い換えです。"
          },
          {
            "key": "C",
            "text": "The cork grip absorbs moisture during washing.",
            "explain": "Trap: Sienna asks about cork moisture resistance only after Gavin proposes adding a cork sleeve; the original prototype has no cork.",
            "jaExplain": "罠: コルクの耐水性は対策案の議論中に出た確認質問であり、元の試作品の不具合ではありません。"
          },
          {
            "key": "D",
            "text": "The spout leaks when pouring from a full kettle.",
            "explain": "Wrong: Pouring leaks are never identified; the only buyer issue is handle heat.",
            "jaExplain": "誤り: 注ぎ口の水漏れは言及されておらず、バイヤーが挙げた懸念はハンドルの過熱のみです。"
          }
        ]
      },
      {
        "id": "exp1-p3-01-q2",
        "family": "exp1-p3-01-cork-over-titanium",
        "number": 2,
        "skill": "p3.decision-reason",
        "skillTag": "Design Trade-Off & Cost Constraint",
        "jaSkillTag": "設計変更の採否理由（コスト制約）",
        "errorTag": "Decision Rationale Miss",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "Why do the speakers decide against switching the handle to titanium?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "it would push us way past Stonebridge's wholesale unit cost target.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Titanium transfers heat more quickly than stainless steel.",
            "explain": "Wrong: Gavin explicitly states that titanium would solve heat transfer, so thermal performance is not why they reject it.",
            "jaExplain": "誤り: Gavinはチタンなら熱伝導の問題は解決すると述べており、断熱性能不足が理由ではありません。"
          },
          {
            "key": "B",
            "text": "Their Lisbon supplier is currently out of titanium stock.",
            "explain": "Trap: The Lisbon supplier provides marine-grade cork sample tubes, not titanium.",
            "jaExplain": "罠: リスボンの仕入先が提供しているのはコルク製サンプル管であり、チタンの在庫切れではありません。"
          },
          {
            "key": "C",
            "text": "Stonebridge buyers asked for plastic components instead.",
            "explain": "Wrong: Sienna notes Stonebridge prefers low-plastic branding, the opposite of requesting plastic.",
            "jaExplain": "誤り: Stonebridgeはプラスチック削減志向のブランドであり、プラスチック部品を要望していません。"
          },
          {
            "key": "D",
            "text": "It would exceed the client's wholesale price target.",
            "explain": "Correct: Paraphrases Gavin's warning that titanium 'would push us way past Stonebridge's wholesale unit cost target.'",
            "jaExplain": "正解: チタン採用は顧客の卸単価目標を大きく超過してしまうというGavinの指摘の言い換えです。"
          }
        ]
      },
      {
        "id": "exp1-p3-01-q3",
        "family": "exp1-p3-01-sienna-carton-task",
        "number": 3,
        "skill": "p3.speaker-attribution",
        "skillTag": "3-Speaker Task Attribution (Sienna)",
        "jaSkillTag": "3名会話の担当者別タスク特定 (Sienna)",
        "errorTag": "Wrong-Speaker Attribution Trap",
        "remedialLessonId": "l3-lookahead-speakers",
        "prompt": "What will Sienna do next?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "revise the retail carton layout to add an extra centimeter of width for the padded handle and send the updated dieline to the box printer by Friday morning.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Modify the retail box dimensions for the box printer",
            "explain": "Correct: Matches Sienna's closing plan to widen the retail carton layout by one centimeter and send the updated dieline to the printer.",
            "jaExplain": "正解: 小売用化粧箱のレイアウト幅を1センチ広げ、改訂版展開図を印刷会社へ送るSiennaの担当と一致します。"
          },
          {
            "key": "B",
            "text": "Request a four-day sample extension from Stonebridge",
            "explain": "Trap: Wrong speaker; Maren (not Sienna) will email Stonebridge's senior buyer for the four-day extension.",
            "jaExplain": "罠: 話者の取り違え。バイヤーへ4日間の延長をメール依頼するのはMarenです。"
          },
          {
            "key": "C",
            "text": "Assemble three test handles for boiling trials",
            "explain": "Trap: Wrong speaker; Gavin (not Sienna) is building the test handles and running boil trials this afternoon.",
            "jaExplain": "罠: 話者の取り違え。試作ハンドルを組み立てて沸騰試験を行うのはGavinです。"
          },
          {
            "key": "D",
            "text": "Order new stamping molds from a workshop in Lisbon",
            "explain": "Wrong: Sienna specifically highlights keeping the existing stamping molds, and Lisbon is where their stored cork tubes came from.",
            "jaExplain": "誤り: 既存金型をそのまま維持する方針であり、リスボンから新規金型を発注する話はありません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p3-exp-02",
    "section": "listening",
    "part": 3,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 3 Set: 3-Speaker Hotel Banquet Logistics & Intention",
    "jaTitle": "Part 3 演習: 3名ホテル宴会準備会議と意図問題 (UK/CA/US)",
    "summary": "Follow three hotel staff members (UK, CA, US) solving a last-minute banquet audiovisual shortage and interpret an indirect weather-related remark.",
    "jaSummary": "英・加・米のホテルスタッフ3名による授賞式晩餐会の緊急対応会議。欠員トラブル・話者の意図問題・最終担当者を正確に捉えます。",
    "remedialLessonId": "l3-intention-graphics",
    "kind": "part34",
    "family": "exp1-p3-02-oakvale-banquet-intention",
    "range": [
      1,
      3
    ],
    "threeSpeakers": true,
    "audioSrc": "audio/toeic/exp1/exp-p3-02.m4a",
    "accents": [
      "UK",
      "CA",
      "US"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following three-speaker hotel operations conversation and answer questions 1 through 3.",
    "turns": [
      {
        "speaker": "Freya",
        "accent": "UK",
        "voiceKey": "UK-F",
        "text": "Quick morning check-in on tonight's Coastal Architecture Guild awards banquet in the Oakvale Ballroom. The guild's coordinator just added eighteen vegetarian entrees and asked for a second projection screen near the rear tables.",
        "note": "Frames two last-minute banquet additions: 18 vegetarian entrees and a second rear projection screen.",
        "jaNote": "今夜の授賞式晩餐会における直前追加（ベジタリアン料理18食・後方スクリーン増設）を共有。"
      },
      {
        "speaker": "Derek",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "The kitchen already prepped extra roasted squash platters, so those eighteen vegetarian meals are no problem. The real headache is audiovisual: our in-house AV technician called in sick twenty minutes ago, leaving nobody on shift to rig and align a second screen.",
        "note": "Q1 Problem: In-house AV technician called in sick; nobody on shift to set up the second screen.",
        "jaNote": "Q1根拠: ホテル専属の音響映像(AV)技師が病欠連絡を入れ、2台目のスクリーン設営要員が不在。"
      },
      {
        "speaker": "Malik",
        "accent": "US",
        "voiceKey": "US-M",
        "text": "What if we move the pre-dinner cocktail reception out into the open-air garden courtyard? That would delay guests entering the ballroom by thirty minutes and give us time to wire the screen ourselves.",
        "note": "Proposes shifting cocktail reception outdoors to buy 30 minutes of setup time.",
        "jaNote": "カクテルレセプションを屋外庭園へ移して30分稼ぐ案を提案。"
      },
      {
        "speaker": "Freya",
        "accent": "UK",
        "voiceKey": "UK-F",
        "text": "You might want to glance out the lobby window first.",
        "note": "Q2 Intention: Rejects the outdoor courtyard idea because a heavy downpour just started.",
        "jaNote": "Q2意図問題根拠: 窓の外が大雨になっているため屋外レセプション案は無理だと遠回しに指摘。"
      },
      {
        "speaker": "Derek",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "She's right, Malik. A heavy coastal downpour just rolled in, so the outdoor courtyard is completely out of the question tonight. Instead, I have the direct mobile number for a freelance AV engineer at Thornhill Media who worked last month's charity gala and lives ten minutes away.",
        "note": "Confirms heavy downpour eliminates courtyard; offers contact for freelance AV engineer at Thornhill Media.",
        "jaNote": "激しい雨で屋外案を却下し、近隣在住のThornhill Media所属フリーランスAV技師の連絡先があると提案。"
      },
      {
        "speaker": "Malik",
        "accent": "US",
        "voiceKey": "US-M",
        "text": "Hand me his number and I'll call him right away to check if he can cover setup and sound cues tonight. Meanwhile, Freya, could you confirm with the banquet captain that cocktails are staying inside the west foyer as originally scheduled?",
        "note": "Q3 Malik's Action: Call the freelance AV engineer at Thornhill Media to check evening availability.",
        "jaNote": "Q3根拠: MalikはThornhill Mediaの外部AV技師へすぐ電話し、今夜の対応可否を確認する。"
      }
    ],
    "questions": [
      {
        "id": "exp1-p3-02-q1",
        "family": "exp1-p3-02-av-staff-shortage",
        "number": 1,
        "skill": "p3.detail-problem",
        "skillTag": "Operational Staffing Shortage",
        "jaSkillTag": "直前の人員不足トラブルの把握",
        "errorTag": "Resolved vs. Active Problem Trap",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "What problem does Derek report regarding tonight's banquet?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "our in-house AV technician called in sick twenty minutes ago, leaving nobody on shift to rig and align a second screen.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "The kitchen ran out of ingredients for the extra vegetarian dishes.",
            "explain": "Trap: Reverses Derek's update; he confirms the kitchen already prepared extra roasted squash platters, so meals are covered.",
            "jaExplain": "罠: 事実の反転。キッチンはすでに追加のベジタリアン料理を用意済みで問題ありません。"
          },
          {
            "key": "B",
            "text": "The ballroom cannot fit a second projection screen near the back.",
            "explain": "Wrong: Physical ballroom space is not the issue; the shortage is having a qualified technician to rig and align it.",
            "jaExplain": "誤り: 会場の広さ不足ではなく、設営と調整を行う担当技師が不在であることが問題です。"
          },
          {
            "key": "C",
            "text": "The hotel's audiovisual specialist is out sick today.",
            "explain": "Correct: Paraphrases Derek's report that 'our in-house AV technician called in sick twenty minutes ago.'",
            "jaExplain": "正解: ホテル専属のAV技師が20分前に病欠連絡を入れたというDerekの報告の言い換えです。"
          },
          {
            "key": "D",
            "text": "The event coordinator canceled thirty guest reservations.",
            "explain": "Wrong: The coordinator added eighteen vegetarian entrees and requested an extra screen; no cancellations occurred.",
            "jaExplain": "誤り: 予約キャンセルではなく、料理とスクリーンの追加要望が届いています。"
          }
        ]
      },
      {
        "id": "exp1-p3-02-q2",
        "family": "exp1-p3-02-window-weather-intention",
        "number": 2,
        "skill": "p3.speaker-intention",
        "skillTag": "Speaker Intention (Indirect Weather Objection)",
        "jaSkillTag": "話者の意図問題（悪天候による提案却下）",
        "errorTag": "Literal Meaning Trap",
        "remedialLessonId": "l3-intention-graphics",
        "prompt": "Why does Freya say, \"You might want to glance out the lobby window first\"?",
        "isGraphic": false,
        "isIntention": true,
        "evidence": "You might want to glance out the lobby window first.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "To indicate that rainy weather makes an outdoor reception impractical",
            "explain": "Correct: Immediately after Malik suggests moving cocktails into the open-air courtyard, Freya directs his eyes outside; Derek confirms a heavy downpour makes the courtyard unusable.",
            "jaExplain": "正解: 屋外庭園への移動案に対し外を見るよう促し、直後にDerekが大雨で屋外開催は不可能だと裏付けています。"
          },
          {
            "key": "B",
            "text": "To ask Malik to check whether the freelance technician has parked outside",
            "explain": "Wrong: The freelance technician from Thornhill Media has not even been suggested or telephoned yet at this point in the dialogue.",
            "jaExplain": "誤り: 外部技師の話題はこの発言の後で出るため、到着確認を促す意図ではありません。"
          },
          {
            "key": "C",
            "text": "To suggest setting up the extra projection screen inside the lobby",
            "explain": "Wrong: She mentions the lobby window solely as a view of the storm outside, not as a screen placement site.",
            "jaExplain": "誤り: ロビーの窓は外の悪天候を見せるためであり、ロビーへのスクリーン設置提案ではありません。"
          },
          {
            "key": "D",
            "text": "To complain that early banquet guests are already arriving",
            "explain": "Wrong: This is a morning check-in for an evening banquet; no guests have arrived yet.",
            "jaExplain": "誤り: 朝の打ち合わせであり、夜の来場者が早く到着したという苦情ではありません。"
          }
        ]
      },
      {
        "id": "exp1-p3-02-q3",
        "family": "exp1-p3-02-malik-av-call",
        "number": 3,
        "skill": "p3.speaker-attribution",
        "skillTag": "3-Speaker Action Attribution (Malik)",
        "jaSkillTag": "3名会話の行動割り当て特定 (Malik)",
        "errorTag": "Wrong-Speaker Attribution Trap",
        "remedialLessonId": "l3-lookahead-speakers",
        "prompt": "What does Malik offer to do right away?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "I'll call him right away to check if he can cover setup and sound cues tonight.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Confirm with the banquet captain that cocktails remain in the west foyer",
            "explain": "Trap: Wrong speaker; Malik asks Freya to confirm the west foyer plan with the banquet captain.",
            "jaExplain": "罠: 話者の取り違え。宴会責任者へ西側ホワイエ維持を確認するのはFreyaの役目です。"
          },
          {
            "key": "B",
            "text": "Wire and calibrate the rear projection screen himself",
            "explain": "Trap: Rejected plan; Malik floated wiring it themselves before learning about the rain and the freelance engineer.",
            "jaExplain": "罠: 却下された初期案。悪天候と外部技師の提案を受けて撤回されました。"
          },
          {
            "key": "C",
            "text": "Help the kitchen prepare roasted squash platters",
            "explain": "Wrong: Derek says the kitchen has already prepped the extra vegetarian dishes.",
            "jaExplain": "誤り: ベジタリアン料理はすでに厨房で準備完了しています。"
          },
          {
            "key": "D",
            "text": "Telephone an outside audiovisual technician about working tonight",
            "explain": "Correct: Paraphrases Malik's closing offer to take Derek's number for the Thornhill Media freelancer and call him immediately.",
            "jaExplain": "正解: Thornhill Mediaの外部AV技師へ今すぐ電話し、今夜の設営と音響対応が可能か確認する発言と一致します。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p3-exp-03",
    "section": "listening",
    "part": 3,
    "difficulty": "650-860",
    "targetSeconds": 95,
    "title": "Part 3 Set: Shipping Claims Review & Tier Table",
    "jaTitle": "Part 3 演習: 貨物破損クレーム対応 × 補償区分表の照合",
    "summary": "Combine spoken invoice value and total-loss damage details with a printed freight claim table to identify an unspoken tier code.",
    "jaSummary": "音声の申告金額と全損報告を、印刷された貨物補償区分表と照合し、音声で一度も発話されない区分コードを一意に特定します。",
    "remedialLessonId": "l3-intention-graphics",
    "kind": "part34",
    "family": "exp1-p3-03-ironbridge-claim-table",
    "range": [
      1,
      3
    ],
    "threeSpeakers": false,
    "audioSrc": "audio/toeic/exp1/exp-p3-03.m4a",
    "accents": [
      "AU",
      "US"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following freight office conversation and refer to the claim tier table for questions 1 through 3.",
    "turns": [
      {
        "speaker": "Kendra",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Warren, do you have a minute to go over Claim eight-four-one-two from Brookhaven Photonics? They filed a damage notice for a wooden crate of laboratory glass condensers delivered to their receiving dock this morning.",
        "note": "Introduces damaged shipment claim for Brookhaven Photonics glass condensers.",
        "jaNote": "Brookhaven Photonicsからのガラス製冷却器破損クレーム(#8412)を相談。"
      },
      {
        "speaker": "Warren",
        "accent": "US",
        "voiceKey": "US-M",
        "text": "Sure, I just pulled up the customs invoice. The declared value on the crate is eighteen hundred dollars, so it sits comfortably below our twenty-five-hundred-dollar threshold for a joint lab audit. Did only a few units crack, or did the whole shipment fail?",
        "note": "Gives invoice value ($1,800 -> $500-$2,500 bracket), ruling out Tier C-1 and Tier C-4.",
        "jaNote": "申告額は1,800ドル($500-$2,500区分)であり、2,500ドル超の合同監査枠ではないと確認。"
      },
      {
        "speaker": "Kendra",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "According to the hub incident report, a forklift clipped the edge of the pallet while unloading at our regional transfer depot, and the crate hit the concrete floor. Every single glass condenser shattered completely, so it is a total loss.",
        "note": "Q1 Cause: Forklift clipped pallet during unloading at transfer depot; Q2 Detail: Total loss / shattered completely.",
        "jaNote": "Q1原因: 中継拠点での荷降ろし中にフォークリフトがパレットを引っ掛けて落下。Q2根拠: 全品粉砕の全損(total loss)。"
      },
      {
        "speaker": "Warren",
        "accent": "US",
        "voiceKey": "US-M",
        "text": "That rules out signing it off with just a driver delivery log. Because it is a total loss in the mid-range value bracket, policy requires an on-site adjuster visit before we release the reimbursement check.",
        "note": "Q2 Graphic Bridge: $1,800 ($500-$2,500) + total loss + on-site adjuster visit -> Tier C-3 (NEVER spoken aloud!).",
        "jaNote": "Q2図表照合: 中額帯($500-$2,500)＋全損＋現地査定人訪問 -> 表から音声未発話の Tier C-3 を一意に特定！"
      },
      {
        "speaker": "Kendra",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Should I hold off on helping Brookhaven arrange replacement glass until after the adjuster inspects the broken crate?",
        "note": "Asks whether to wait before helping client reorder.",
        "jaNote": "査定完了まで交換品手配を待つべきか確認。"
      },
      {
        "speaker": "Warren",
        "accent": "US",
        "voiceKey": "US-M",
        "text": "No, we don't want to stall their research schedule. Go ahead and email Brookhaven's purchasing officer today with a freight credit voucher for rush air replacement, and I'll book our claims adjuster to visit their dock tomorrow morning.",
        "note": "Q3 Action for Kendra: Email Brookhaven's purchasing officer today with a freight credit voucher for rush air replacement.",
        "jaNote": "Q3根拠: Kendraは今日中にBrookhavenの購買担当へ緊急空輸交換用の運賃クレジット証書をメール送付する。"
      }
    ],
    "graphic": {
      "type": "table",
      "badge": "PART 3 GRAPHIC · CLAIM RESOLUTION TIERS",
      "title": "Ironbridge Freight Services - Commercial Claim Tiers",
      "subtitle": "Standard Verification Rules by Declared Invoice Value",
      "headers": [
        "Tier Code",
        "Declared Value",
        "Damage Extent",
        "Required Inspection"
      ],
      "rows": [
        [
          "Tier C-1",
          "Under $500",
          "Minor carton dent",
          "Customer photos only"
        ],
        [
          "Tier C-2",
          "$500 - $2,500",
          "Partial breakage",
          "Driver delivery log"
        ],
        [
          "Tier C-3",
          "$500 - $2,500",
          "Total loss / shatter",
          "On-site adjuster visit"
        ],
        [
          "Tier C-4",
          "Over $2,500",
          "Any structural damage",
          "Joint lab & adjuster audit"
        ]
      ],
      "highlightRow": 2,
      "footnote": "Expedited replacement vouchers may be issued prior to final check disbursement.",
      "bridgeNote": "Audio establishes a $1,800 declared value ($500 - $2,500 bracket), total loss with every condenser shattered, and a mandatory on-site adjuster visit. Matching all three criteria on the table uniquely selects Tier C-3 (never spoken aloud).",
      "jaBridgeNote": "音声の「申告額1,800ドル($500-$2,500枠)・全品粉砕の全損・現地査定人訪問が必要」の3条件を表と照合すると、音声未発話の Tier C-3 が唯一の正解になります。"
    },
    "questions": [
      {
        "id": "exp1-p3-03-q1",
        "family": "exp1-p3-03-forklift-damage-cause",
        "number": 1,
        "skill": "p3.detail-cause",
        "skillTag": "Incident Root Cause Identification",
        "jaSkillTag": "破損事故の発生原因把握",
        "errorTag": "Cause Detail Misread",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "How were the laboratory condensers damaged?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "a forklift clipped the edge of the pallet while unloading at our regional transfer depot, and the crate hit the concrete floor.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The wooden crate was packed without protective foam at Brookhaven's factory.",
            "explain": "Wrong: Packing defects at the sender's factory are not cited; the incident happened during Ironbridge's depot unloading.",
            "jaExplain": "誤り: 荷主側の梱包不備ではなく、運送会社の中継拠点での荷降ろし作業中の事故です。"
          },
          {
            "key": "B",
            "text": "A crate fell to the floor during unloading at a transfer hub.",
            "explain": "Correct: Paraphrases Kendra's incident summary that a forklift clipped the pallet during unloading at the regional transfer depot and the crate hit the concrete floor.",
            "jaExplain": "正解: 中継拠点での荷降ろし中にフォークリフトがパレットを引っ掛け、木箱が床へ落下した経緯の言い換えです。"
          },
          {
            "key": "C",
            "text": "Rainwater soaked the cartons on the receiving dock.",
            "explain": "Wrong: Weather or moisture exposure is never mentioned as a factor in the breakage.",
            "jaExplain": "誤り: 雨濡れによる破損ではなく、床への落下衝撃による全損です。"
          },
          {
            "key": "D",
            "text": "A delivery truck braked suddenly near Brookhaven's gate.",
            "explain": "Wrong: The drop occurred with a forklift at the regional transfer depot, not inside a braking truck.",
            "jaExplain": "誤り: トラックの急ブレーキではなく、中継拠点でのフォークリフト作業中に起きました。"
          }
        ]
      },
      {
        "id": "exp1-p3-03-q2",
        "family": "exp1-p3-03-claim-tier-graphic",
        "number": 2,
        "skill": "p3.graphic-table",
        "skillTag": "Multi-Column Table Lookup (Unspoken Tier Code)",
        "jaSkillTag": "複数条件の表照合（音声未発話の区分コード特定）",
        "errorTag": "Graphic Row Mismatch",
        "remedialLessonId": "l3-intention-graphics",
        "prompt": "Look at the graphic. Under which tier will Brookhaven Photonics' claim be processed?",
        "isGraphic": true,
        "isIntention": false,
        "evidence": "Because it is a total loss in the mid-range value bracket, policy requires an on-site adjuster visit before we release the reimbursement check.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Tier C-1",
            "explain": "Wrong: Tier C-1 covers only claims under $500 with minor carton dents, whereas this crate is valued at $1,800 and completely shattered.",
            "jaExplain": "誤り: Tier C-1は500ドル未満の軽微な凹み対象であり、1,800ドルの全損案件には該当しません。"
          },
          {
            "key": "B",
            "text": "Tier C-2",
            "explain": "Trap: Tier C-2 shares the $500 - $2,500 value bracket, but Warren explicitly rules out its 'driver delivery log' procedure because the damage is a total loss rather than partial breakage.",
            "jaExplain": "罠: 同じ500〜2,500ドル帯ですが部分破損(ドライバー記録のみ)用であり、音声で明確に除外されています。"
          },
          {
            "key": "C",
            "text": "Tier C-3",
            "explain": "Correct: Matches $1,800 ($500 - $2,500), total loss/shatter, and on-site adjuster visit; 'Tier C-3' is never spoken aloud.",
            "jaExplain": "正解: 1,800ドル($500-$2,500)・全損・現地査定人訪問の全条件に一致する Tier C-3（音声未発話）が正解です。"
          },
          {
            "key": "D",
            "text": "Tier C-4",
            "explain": "Trap: Warren mentions the $2,500 threshold specifically to point out that $1,800 sits below the joint lab audit tier.",
            "jaExplain": "罠: 2,500ドル超の合同監査区分(Tier C-4)には達していないとWarrenが明言しています。"
          }
        ]
      },
      {
        "id": "exp1-p3-03-q3",
        "family": "exp1-p3-03-voucher-email-action",
        "number": 3,
        "skill": "p3.closing-action",
        "skillTag": "Closing Listener Task Assignment",
        "jaSkillTag": "会話末尾の担当者アクション把握",
        "errorTag": "Speaker Role Swap",
        "remedialLessonId": "l3-lookahead-speakers",
        "prompt": "What does Warren ask Kendra to do today?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "email Brookhaven's purchasing officer today with a freight credit voucher for rush air replacement",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Send the client a credit voucher for an expedited replacement shipment",
            "explain": "Correct: Paraphrases Warren's instruction to email Brookhaven's purchasing officer today with a freight credit voucher for rush air replacement.",
            "jaExplain": "正解: 本日中に顧客の購買担当者へ緊急空輸交換用の運賃クレジット証書をメール送付する指示の言い換えです。"
          },
          {
            "key": "B",
            "text": "Schedule an on-site adjuster visit for tomorrow morning",
            "explain": "Trap: Wrong speaker; Warren says he himself will book the claims adjuster for tomorrow morning.",
            "jaExplain": "罠: 話者の取り違え。明朝の現地査定人訪問を手配するのはWarren本人です。"
          },
          {
            "key": "C",
            "text": "Issue the final reimbursement check immediately",
            "explain": "Wrong: Reimbursement cannot be released until after the on-site adjuster completes the inspection.",
            "jaExplain": "誤り: 最終補償金の支払いは現地査定人の確認後になるため、今日すぐ発行はできません。"
          },
          {
            "key": "D",
            "text": "Inspect the forklift involved in the depot incident",
            "explain": "Wrong: Kendra already read the hub incident report; she is not asked to inspect warehouse machinery.",
            "jaExplain": "誤り: 事故報告書はすでに確認済みであり、フォークリフト点検の指示は出ていません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p3-exp-04",
    "section": "listening",
    "part": 3,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 3 Set: Retail Pop-Up Stall Selection & Floor Plan",
    "jaTitle": "Part 3 演習: ポップアップ出店場所選び × 市場フロア図照合",
    "summary": "Match two coffee-roaster colleagues' foot-traffic and utility constraints against a 6-stall market floor plan to pinpoint an unspoken stall code.",
    "jaSummary": "コーヒー店のイベント出店担当2名が語る人通り・電源・水道の条件を6区画の見取り図と照合し、音声未発話のブース番号を特定します。",
    "remedialLessonId": "l3-intention-graphics",
    "kind": "part34",
    "family": "exp1-p3-04-laurel-popup-floorplan",
    "range": [
      1,
      3
    ],
    "threeSpeakers": false,
    "audioSrc": "audio/toeic/exp1/exp-p3-04.m4a",
    "accents": [
      "CA",
      "UK"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following retail planning conversation and refer to the market floor plan for questions 1 through 3.",
    "turns": [
      {
        "speaker": "Cedric",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Camille, did the coordinator at Fairview Artisan Market confirm our weekend reservation for the Laurel Roast espresso pop-up? Last I heard, she wanted to put us along the north wall.",
        "note": "Asks whether they accepted the north wall stall assignment.",
        "jaNote": "Fairview Artisan Marketの週末ポップアップで北側壁面区画に決まったか確認。"
      },
      {
        "speaker": "Camille",
        "accent": "CA",
        "voiceKey": "CA-F",
        "text": "She did offer a fully equipped north-wall space at first, but I turned it down. Stalls along that north edge face the delivery alley where foot traffic is sparse and supply vans idle all morning.",
        "note": "Q1 Reason: Rejected north-wall stall because it faces the delivery alley with low foot traffic and idling vans; rules out A1, A2, A3.",
        "jaNote": "Q1根拠: 北側区画は搬入路に面しており人通りが少なく搬入バンがアイドリングしているため辞退（A1〜A3を除外）。"
      },
      {
        "speaker": "Cedric",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Good call. Being along the south pedestrian walkway will bring far more walk-up customers. Just remember our commercial dual-group espresso machine needs both a dedicated two-forty-volt power outlet and a direct water hookup.",
        "note": "Sets south-side + dual utility constraint: 240V power AND water hookup.",
        "jaNote": "南側歩行者通路沿いに加え、240V電源と直接給水設備の両方が必須と確認。"
      },
      {
        "speaker": "Camille",
        "accent": "CA",
        "voiceKey": "CA-F",
        "text": "Way ahead of you. I checked the courtyard map and saw one south-side stall right in the center that comes with both heavy power and plumbing, so I requested a transfer to that exact booth.",
        "note": "Q2 Graphic Bridge: South center + 240V power & water -> Stall B2 (NEVER spoken aloud!).",
        "jaNote": "Q2見取り図照合: 南側中央かつ240V電源・給水完備の区画 -> 音声未発話の Stall B2 を一意に特定！"
      },
      {
        "speaker": "Cedric",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Nice work. Does moving to the south side increase our weekend booth fee or change our load-in window?",
        "note": "Asks about booth fee and setup hours.",
        "jaNote": "南側変更で出店料や搬入時間が変わるか確認。"
      },
      {
        "speaker": "Camille",
        "accent": "CA",
        "voiceKey": "CA-F",
        "text": "The rental rate stays identical, though we have to begin unloading at six thirty instead of seven. Market rules require every south-side vendor to clear rolling supply carts off the pedestrian walkway before the gates open at eight.",
        "note": "Q3 Schedule Detail: Unloading starts at 6:30 A.M. so rolling supply carts are cleared off the pedestrian walkway before 8:00 A.M. opening.",
        "jaNote": "Q3根拠: 8時開場前に歩行者通路から搬入台車を片付ける規定のため、搬入開始が6時半に前倒し。"
      }
    ],
    "graphic": {
      "type": "floorplan",
      "badge": "PART 3 GRAPHIC · MARKET STALL FLOOR PLAN",
      "title": "Fairview Artisan Market - Courtyard Pavilion Map",
      "subtitle": "North Wall (Top Row) · South Walkway (Bottom Row)",
      "columns": 3,
      "cells": [
        {
          "code": "Stall A1",
          "label": "North Wall · Water Hookup Only"
        },
        {
          "code": "Stall A2",
          "label": "North Wall · 240V Power & Water"
        },
        {
          "code": "Stall A3",
          "label": "Northeast Corner · Dry Goods Only"
        },
        {
          "code": "Stall B1",
          "label": "South Entry · 240V Power Only"
        },
        {
          "code": "Stall B2",
          "label": "South Center · 240V Power & Water"
        },
        {
          "code": "Stall B3",
          "label": "Southeast Patio · Shade Awning Only"
        }
      ],
      "highlightCell": 4,
      "footnote": "North Wall stalls face the service delivery alley; South stalls border the main pedestrian walkway.",
      "bridgeNote": "Camille rejects every North Wall stall (eliminating Stall A2 despite its full utilities) to face the south pedestrian walkway, and Cedric requires both 240V power and a water hookup (eliminating Stall B1 and Stall B3). Only Stall B2 (South Center · 240V Power & Water) qualifies, and 'Stall B2' is never spoken aloud.",
      "jaBridgeNote": "北側壁面は搬入路側のため除外（設備充実のStall A2も不可）、南側で240V電源と水道配管の両方を備える中央区画を照合すると、音声未発話の Stall B2 が唯一の正解になります。"
    },
    "questions": [
      {
        "id": "exp1-p3-04-q1",
        "family": "exp1-p3-04-north-wall-rejection",
        "number": 1,
        "skill": "p3.rejected-proposal",
        "skillTag": "Reason for Rejecting Initial Assignment",
        "jaSkillTag": "初期提案区画を辞退した理由の把握",
        "errorTag": "Constraint Mismatch",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "Why did Camille turn down the stall initially offered by the market coordinator?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "Stalls along that north edge face the delivery alley where foot traffic is sparse and supply vans idle all morning.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "It lacked a 240-volt electrical connection for the espresso machine.",
            "explain": "Trap: Camille says the north-wall space offered was 'fully equipped' (matching Stall A2 on the map); power was not the reason she declined it.",
            "jaExplain": "罠: 当初提示された北側区画は設備完備(fully equipped)であり、電源不足が辞退理由ではありません。"
          },
          {
            "key": "B",
            "text": "Its weekend booth rental fee exceeded Laurel Roast's budget.",
            "explain": "Wrong: Camille confirms the rental rate is identical across the north and south sides.",
            "jaExplain": "誤り: 出店料は北側も南側も同額であると明言されています。"
          },
          {
            "key": "C",
            "text": "It had no shade awning to shield equipment from afternoon sun.",
            "explain": "Trap: Echoes 'Shade Awning' from Stall B3 on the floor plan, which was never the objection to the north wall.",
            "jaExplain": "罠: 見取り図Stall B3の日よけ記述を拾った誤答で、北側辞退の理由ではありません。"
          },
          {
            "key": "D",
            "text": "It borders a service alley with limited pedestrian traffic.",
            "explain": "Correct: Paraphrases Camille's objection that north-wall stalls 'face the delivery alley where foot traffic is sparse and supply vans idle all morning.'",
            "jaExplain": "正解: 北側区画は搬入路に面して人通りが少なく搬入バンがアイドリングしているという辞退理由の言い換えです。"
          }
        ]
      },
      {
        "id": "exp1-p3-04-q2",
        "family": "exp1-p3-04-stall-b2-graphic",
        "number": 2,
        "skill": "p3.graphic-floorplan",
        "skillTag": "Floor Plan Dual-Constraint Lookup (Unspoken Stall)",
        "jaSkillTag": "フロア図の2条件照合（音声未発話のブース特定）",
        "errorTag": "Floorplan Utility Trap",
        "remedialLessonId": "l3-intention-graphics",
        "prompt": "Look at the graphic. Which stall did Camille request for the weekend pop-up?",
        "isGraphic": true,
        "isIntention": false,
        "evidence": "one south-side stall right in the center that comes with both heavy power and plumbing, so I requested a transfer to that exact booth.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Stall A2",
            "explain": "Trap: Stall A2 has 240V Power & Water, but sits along the North Wall facing the delivery alley that Camille rejected.",
            "jaExplain": "罠: 電源と給水は揃っていますが、Camilleが辞退した北側壁面(搬入路側)の区画です。"
          },
          {
            "key": "B",
            "text": "Stall B2",
            "explain": "Correct: Stall B2 is the South Center booth equipped with both 240V Power & Water; its code is never spoken aloud.",
            "jaExplain": "正解: 南側中央で240V電源と給水設備の両方を備える Stall B2（音声未発話）が唯一の正解です。"
          },
          {
            "key": "C",
            "text": "Stall B1",
            "explain": "Wrong: Stall B1 is on the south side with 240V power, but lacks the direct water hookup required for the espresso machine.",
            "jaExplain": "誤り: 南側で240V電源はありますが、必須条件である給水設備が欠けています。"
          },
          {
            "key": "D",
            "text": "Stall B3",
            "explain": "Wrong: Stall B3 provides only a shade awning, lacking both 240V power and plumbing.",
            "jaExplain": "誤り: Stall B3は日よけのみで、電源も水道も備えていません。"
          }
        ]
      },
      {
        "id": "exp1-p3-04-q3",
        "family": "exp1-p3-04-early-setup-rule",
        "number": 3,
        "skill": "p3.detail-reason",
        "skillTag": "Operational Rule Explaining Revised Load-In Time",
        "jaSkillTag": "搬入時間前倒しの背景規定把握",
        "errorTag": "Schedule Rule Confusion",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "Why must the speakers start unloading at 6:30 A.M. instead of 7:00 A.M.?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "Market rules require every south-side vendor to clear rolling supply carts off the pedestrian walkway before the gates open at eight.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Market security locks the delivery alley gates after 7:00 A.M.",
            "explain": "Wrong: The rule is about clearing carts off the south pedestrian walkway before 8:00 A.M., not locking the north alley at 7:00.",
            "jaExplain": "誤り: 7時に搬入路が施錠されるわけではなく、8時開場前の通路確保規定が理由です。"
          },
          {
            "key": "B",
            "text": "The market electrician only inspects 240-volt circuits before 7:00 A.M.",
            "explain": "Wrong: No electrical inspection window is mentioned by either speaker.",
            "jaExplain": "誤り: 電気技師による点検時間帯についての言及はありません。"
          },
          {
            "key": "C",
            "text": "Supply carts must be removed from the walkway before opening time.",
            "explain": "Correct: Paraphrases Camille's explanation that south-side vendors must clear rolling supply carts off the pedestrian walkway before gates open at 8:00 A.M.",
            "jaExplain": "正解: 午前8時の開場前に歩行者通路から搬入台車を片付ける規則のため、搬入開始が6時半になります。"
          },
          {
            "key": "D",
            "text": "South-side vendors receive a lower rental fee for early arrival.",
            "explain": "Wrong: Camille explicitly notes the booth rental rate stays identical regardless of setup hour.",
            "jaExplain": "誤り: 早朝搬入による出店料割引はなく、料金は同額です。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p3-exp-05",
    "section": "listening",
    "part": 3,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 3 Set: Cloud IT Migration Delay & Speaker Intention",
    "jaTitle": "Part 3 演習: クラウド移行延期協議と意図問題 (US/UK)",
    "summary": "Listen to a financial advisory director and IT lead evaluate a cloud portal launch risk, decode an implicit capacity objection, and track the follow-up plan.",
    "jaSummary": "金融コンサル社の責任者とIT担当の2名会話。システム移行の障害・人手不足を遠回しに伝える意図問題・日次フォロー計画を把握します。",
    "remedialLessonId": "l3-intention-graphics",
    "kind": "part34",
    "family": "exp1-p3-05-clearbrook-cloud-intention",
    "range": [
      1,
      3
    ],
    "threeSpeakers": false,
    "audioSrc": "audio/toeic/exp1/exp-p3-05.m4a",
    "accents": [
      "US",
      "UK"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following office technology conversation and answer questions 1 through 3.",
    "turns": [
      {
        "speaker": "Audrey",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Sanjay, are we still on track to switch our client tax archives over to the encrypted cloud platform this Friday night?",
        "note": "Asks if Friday night's encrypted cloud platform cutover is on schedule.",
        "jaNote": "今週金曜夜の暗号化クラウド移行が予定通りか確認。"
      },
      {
        "speaker": "Sanjay",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Technically, yes. Database replication wrapped up cleanly on Monday, and external security checks passed with zero warnings. What worries me is that sixty percent of our branch advisors still haven't completed the mandatory twenty-minute authentication training module.",
        "note": "Q1 Concern: 60% of branch advisors have not finished the mandatory 20-minute login/authentication training module.",
        "jaNote": "Q1根拠: 技術面は完了したが、支店アドバイザーの60%が必須の20分間認証トレーニングを未修了。"
      },
      {
        "speaker": "Audrey",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "That's risky right before quarterly tax filing week. Still, couldn't your help desk simply walk advisors through the new sign-in steps over the phone on Monday morning?",
        "note": "Suggests live phone walkthroughs by the help desk on Monday morning.",
        "jaNote": "月曜朝にヘルプデスクが電話でログイン手順を個別案内できないか提案。"
      },
      {
        "speaker": "Sanjay",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "There are only four technicians on the help desk and nearly three hundred advisors across twelve offices.",
        "note": "Q2 Intention: Rejects phone walkthroughs because 4 technicians cannot handle nearly 300 advisors at once.",
        "jaNote": "Q2意図問題根拠: 技師4名では12拠点約300名のアドバイザーを電話対応しきれないという暗黙の反対。"
      },
      {
        "speaker": "Audrey",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Point taken. Four people could never handle that call volume at once. Let's postpone the server switch by one week to next Friday and require every office to finish the training module by Wednesday afternoon.",
        "note": "Agrees to postpone cutover by one week and sets Wednesday afternoon training deadline.",
        "jaNote": "移行を1週間延期し、水曜午後をトレーニング修了期限に設定。"
      },
      {
        "speaker": "Sanjay",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "That gives us breathing room. Starting tomorrow, I'll send you an automated daily completion spreadsheet every afternoon so regional managers can follow up directly with anyone who hasn't finished.",
        "note": "Q3 Sanjay's Offer: Send Audrey an automated daily completion spreadsheet every afternoon.",
        "jaNote": "Q3根拠: 明日から毎日午後、未修了者を把握できる自動集計の進捗スプレッドシートをAudreyへ送付する。"
      }
    ],
    "questions": [
      {
        "id": "exp1-p3-05-q1",
        "family": "exp1-p3-05-training-backlog-risk",
        "number": 1,
        "skill": "p3.detail-problem",
        "skillTag": "Readiness Risk vs. Completed Technical Milestones",
        "jaSkillTag": "技術完了と運用面の懸念点の区別",
        "errorTag": "Passed Milestone Trap",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "What concern does Sanjay raise about switching to the new cloud platform this Friday?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "sixty percent of our branch advisors still haven't completed the mandatory twenty-minute authentication training module.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Most branch advisors have not finished the required sign-in training.",
            "explain": "Correct: Paraphrases 'sixty percent of our branch advisors still haven't completed the mandatory twenty-minute authentication training module.'",
            "jaExplain": "正解: 支店アドバイザーの60%(過半数)が必須の認証ログイン研修を未修了であるという懸念の言い換えです。"
          },
          {
            "key": "B",
            "text": "The external security audit uncovered encryption warnings.",
            "explain": "Trap: Reverses Sanjay's statement; external security checks passed with zero warnings.",
            "jaExplain": "罠: 事実の反転。外部セキュリティ監査は警告ゼロで通過しています。"
          },
          {
            "key": "C",
            "text": "Client tax database replication fell behind schedule on Monday.",
            "explain": "Trap: Reverses Sanjay's update; database replication wrapped up cleanly on Monday.",
            "jaExplain": "罠: 事実の反転。データベース複製は月曜に問題なく完了しています。"
          },
          {
            "key": "D",
            "text": "Regional managers objected to the twenty-minute module length.",
            "explain": "Wrong: Nobody complained about the duration; advisors simply have not completed it yet.",
            "jaExplain": "誤り: 研修時間の長さへの苦情ではなく、未受講者が多いことが問題視されています。"
          }
        ]
      },
      {
        "id": "exp1-p3-05-q2",
        "family": "exp1-p3-05-helpdesk-capacity-intention",
        "number": 2,
        "skill": "p3.speaker-intention",
        "skillTag": "Speaker Intention (Staffing Ratio Objection)",
        "jaSkillTag": "話者の意図問題（人員比率による暗黙の却下）",
        "errorTag": "Speaker Intention Misread",
        "remedialLessonId": "l3-intention-graphics",
        "prompt": "What does Sanjay imply when he says, \"There are only four technicians on the help desk and nearly three hundred advisors across twelve offices\"?",
        "isGraphic": false,
        "isIntention": true,
        "evidence": "There are only four technicians on the help desk and nearly three hundred advisors across twelve offices.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "The company needs to consolidate some of its twelve branches.",
            "explain": "Wrong: He cites the twelve offices only to show how many advisors could call in simultaneously, not to suggest closing offices.",
            "jaExplain": "誤り: 12拠点の統廃合を提案しているのではなく、問い合わせ規模の大きさを示しています。"
          },
          {
            "key": "B",
            "text": "The four help desk technicians have not taken the training module yet.",
            "explain": "Wrong: It is the branch advisors who have not taken the training, not the IT technicians.",
            "jaExplain": "誤り: 研修未修了なのは支店アドバイザーであり、ヘルプデスク技師ではありません。"
          },
          {
            "key": "C",
            "text": "The support team lacks the capacity to assist advisors by phone on Monday.",
            "explain": "Correct: Contrasting 4 technicians against nearly 300 advisors politely rejects Audrey's proposal for phone walkthroughs; Audrey confirms 'Four people could never handle that call volume.'",
            "jaExplain": "正解: 4名で約300名を電話案内するのは処理能力を超えていると暗に反対しており、Audreyも直後に納得しています。"
          },
          {
            "key": "D",
            "text": "He plans to assign one technician to visit each regional branch.",
            "explain": "Wrong: Four technicians could not visit twelve offices individually, and he never proposes travel.",
            "jaExplain": "誤り: 技師を各支店へ出張させる計画は一切示されていません。"
          }
        ]
      },
      {
        "id": "exp1-p3-05-q3",
        "family": "exp1-p3-05-daily-spreadsheet-action",
        "number": 3,
        "skill": "p3.closing-action",
        "skillTag": "Closing Speaker Commitment",
        "jaSkillTag": "会話末尾の進捗共有アクション把握",
        "errorTag": "Action Detail Mismatch",
        "remedialLessonId": "l3-lookahead-speakers",
        "prompt": "What does Sanjay offer to provide starting tomorrow?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "send you an automated daily completion spreadsheet every afternoon so regional managers can follow up directly with anyone who hasn't finished.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "A shortened ten-minute version of the login video",
            "explain": "Wrong: The training module itself is not shortened or edited; they are simply giving staff until Wednesday afternoon.",
            "jaExplain": "誤り: 研修教材の短縮版を作成するのではなく、受講状況の進捗表を送付します。"
          },
          {
            "key": "B",
            "text": "Daily progress reports showing which staff still need to finish training",
            "explain": "Correct: Paraphrases Sanjay's promise to send 'an automated daily completion spreadsheet every afternoon' for follow-up.",
            "jaExplain": "正解: 毎日午後に、研修の修了状況を自動集計したスプレッドシートを送る約束の言い換えです。"
          },
          {
            "key": "C",
            "text": "Temporary passwords for advisors who miss Wednesday's deadline",
            "explain": "Wrong: Temporary bypass passwords are never offered; completion by Wednesday afternoon is required.",
            "jaExplain": "誤り: 仮パスワード発行ではなく、水曜午後までの研修修了を徹底する方針です。"
          },
          {
            "key": "D",
            "text": "A revised security audit report for external regulators",
            "explain": "Wrong: External security checks already passed with zero warnings on Monday.",
            "jaExplain": "誤り: 外部セキュリティ監査はすでに警告ゼロで合格済みです。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p3-exp-06",
    "section": "listening",
    "part": 3,
    "difficulty": "650-860",
    "targetSeconds": 95,
    "title": "Part 3 Set: Medical Clinic Vendor Switch & Rejected Bid",
    "jaTitle": "Part 3 演習: 医療クリニック取引先切替と却下案の理由 (AU/CA)",
    "summary": "Track a clinic administrator and procurement coordinator replacing an unreliable linen supplier, comparing two bids, rejecting the cheapest offer, and planning cancellation.",
    "jaSummary": "クリニック管理者と調達担当の2名会話。配送遅延に伴うリネン業者切替で、最安提案を却下する理由と解約手続きを聞き分けます。",
    "remedialLessonId": "l3-paraphrase-traps",
    "kind": "part34",
    "family": "exp1-p3-06-glenview-linen-vendor",
    "range": [
      1,
      3
    ],
    "threeSpeakers": false,
    "audioSrc": "audio/toeic/exp1/exp-p3-06.m4a",
    "accents": [
      "AU",
      "CA"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following medical clinic conversation and answer questions 1 through 3.",
    "turns": [
      {
        "speaker": "Leah",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Gordon, Creekside Laundry missed our seven A.M. linen drop-off for the third week in a row. Our dental hygienists had to break open emergency backup coats before the first patients checked in.",
        "note": "Q1 Problem: Creekside Laundry missed the 7:00 A.M. drop-off three weeks in a row.",
        "jaNote": "Q1根拠: 現取引先Creekside Laundryが3週連続で朝7時のリネン納品に間に合わなかった。"
      },
      {
        "speaker": "Gordon",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "I'm not surprised you're ready to switch, Leah. I gathered quotes from two local replacements. Hawthorne Linen Care came in with the lowest monthly fee, almost fifteen percent under what we pay now.",
        "note": "Introduces cheapest bid: Hawthorne Linen Care (15% cheaper).",
        "jaNote": "最安値の候補Hawthorne Linen Care（現行比約15%安）を提示。"
      },
      {
        "speaker": "Leah",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "A fifteen percent savings sounds appealing, provided they handle daily morning pickups. With six exam rooms running full shifts, our soiled-gown bins fill up every afternoon.",
        "note": "Sets clinic requirement: daily pickups because storage bins fill up every day.",
        "jaNote": "診察室6室で毎日回収ビンが満杯になるため、毎日の朝回収が必須条件。"
      },
      {
        "speaker": "Gordon",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "That's the catch with Hawthorne. They only send trucks on Mondays and Thursdays, so we would have to install extra storage racks in the utility hallway. Our second bidder, Windermere Sterile Textiles, delivers every weekday before six thirty A.M. with barcode bundle tracking, though their monthly quote is slightly higher.",
        "note": "Q2 Rejected Proposal Detail: Hawthorne only delivers Mondays & Thursdays, requiring extra hallway storage racks; Windermere delivers every weekday.",
        "jaNote": "Q2根拠: Hawthorneは月・木の週2回配送のみで廊下に増設棚が必要になる一方、Windermereは平日毎朝6時半前納品。"
      },
      {
        "speaker": "Leah",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Then Hawthorne is out. Our utility hallway has zero room for extra racks, and dependable weekday service is well worth a modest fee difference. Let's move forward with a twelve-month trial contract with Windermere Sterile Textiles.",
        "note": "Rejects Hawthorne due to twice-weekly schedule / no hallway space; selects Windermere.",
        "jaNote": "廊下に増設棚の空きがないためHawthorneを却下し、Windermereとの12か月試験契約を決定。"
      },
      {
        "speaker": "Gordon",
        "accent": "CA",
        "voiceKey": "CA-M",
        "text": "Got it. I'll ask Windermere to start service on the first of next month. Since Creekside Laundry's contract requires fourteen days' written notice, I'll send out our formal cancellation letter by certified mail this afternoon.",
        "note": "Q3 Gordon's Afternoon Task: Send formal written cancellation notice to Creekside Laundry by certified mail.",
        "jaNote": "Q3根拠: Creeksideの14日前書面通知条項に基づき、Gordonは今日午後に正式解約通知を書留郵便で発送する。"
      }
    ],
    "questions": [
      {
        "id": "exp1-p3-06-q1",
        "family": "exp1-p3-06-creekside-late-problem",
        "number": 1,
        "skill": "p3.detail-problem",
        "skillTag": "Vendor Replacement Cause",
        "jaSkillTag": "取引先変更に至った問題の特定",
        "errorTag": "Problem Detail Distortion",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "Why does the clinic want to replace Creekside Laundry?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "Creekside Laundry missed our seven A.M. linen drop-off for the third week in a row.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "It raised its monthly service fee by fifteen percent.",
            "explain": "Trap: Misattributes the 15 percent figure; 15 percent is how much cheaper Hawthorne Linen Care's quote is compared with current rates.",
            "jaExplain": "罠: 15%の数値の取り違え。15%安いのは候補社Hawthorneの見積もりであり、現業者の値上げではありません。"
          },
          {
            "key": "B",
            "text": "It damaged medical coats during barcode tagging.",
            "explain": "Wrong: Barcode bundle tracking is a feature offered by Windermere Sterile Textiles, not a Creekside defect.",
            "jaExplain": "誤り: バーコード管理は新候補Windermereの特徴であり、Creeksideの破損事故ではありません。"
          },
          {
            "key": "C",
            "text": "It refused to pick up soiled linens from dental exam rooms.",
            "explain": "Wrong: Creekside failed to arrive on time by 7:00 A.M., rather than refusing pickups.",
            "jaExplain": "誤り: 回収拒否ではなく、朝7時の納品に繰り返し間に合っていない点が問題です。"
          },
          {
            "key": "D",
            "text": "Its morning deliveries have repeatedly failed to arrive on time.",
            "explain": "Correct: Paraphrases Leah's report that Creekside Laundry missed the 7:00 A.M. drop-off three weeks in a row.",
            "jaExplain": "正解: 3週連続で朝7時のリネン納品に間に合っていないというLeahの報告の言い換えです。"
          }
        ]
      },
      {
        "id": "exp1-p3-06-q2",
        "family": "exp1-p3-06-hawthorne-rejected-bid",
        "number": 2,
        "skill": "p3.rejected-proposal",
        "skillTag": "Rejected Lowest-Cost Proposal Rationale",
        "jaSkillTag": "最安提案の却下理由の把握",
        "errorTag": "Cost vs. Operational Fit Trap",
        "remedialLessonId": "l3-paraphrase-traps",
        "prompt": "Why do the speakers reject Hawthorne Linen Care's bid?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "They only send trucks on Mondays and Thursdays, so we would have to install extra storage racks in the utility hallway.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Its twelve-month minimum contract is too restrictive.",
            "explain": "Trap: The twelve-month trial contract is what Leah decides to pursue with Windermere, not a complaint about Hawthorne.",
            "jaExplain": "罠: 12か月試験契約はWindermereと結ぶ条件であり、Hawthorneの却下理由ではありません。"
          },
          {
            "key": "B",
            "text": "Its twice-weekly delivery schedule does not fit the clinic's storage space.",
            "explain": "Correct: Hawthorne runs trucks only on Mondays and Thursdays, which would require extra hallway storage racks that the clinic has no room to install.",
            "jaExplain": "正解: 月・木の週2回配送では廊下に増設棚が必要になるが、クリニックにはその空きスペースがないため却下されました。"
          },
          {
            "key": "C",
            "text": "Its monthly price quote was higher than Windermere's.",
            "explain": "Trap: Reverses the pricing; Hawthorne offered the lowest rate (15 percent below current costs), while Windermere costs slightly more.",
            "jaExplain": "罠: 価格の逆転。最安値だったのはHawthorneであり、Windermereのほうがやや高めです。"
          },
          {
            "key": "D",
            "text": "It cannot begin service before the first of next month.",
            "explain": "Wrong: Starting on the first of next month is the target start date Gordon plans to request from Windermere.",
            "jaExplain": "誤り: 来月1日開始はWindermereに依頼する予定日であり、Hawthorneの欠点ではありません。"
          }
        ]
      },
      {
        "id": "exp1-p3-06-q3",
        "family": "exp1-p3-06-gordon-cancellation-mail",
        "number": 3,
        "skill": "p3.closing-action",
        "skillTag": "Closing Contractual Action",
        "jaSkillTag": "会話末尾の解約実務アクション把握",
        "errorTag": "Closing Action Detail Miss",
        "remedialLessonId": "l3-lookahead-speakers",
        "prompt": "What will Gordon do this afternoon?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "send out our formal cancellation letter by certified mail this afternoon.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Clear space in the utility hallway for additional linen bins",
            "explain": "Wrong: They chose Windermere's weekday delivery specifically to avoid installing extra hallway racks.",
            "jaExplain": "誤り: 廊下に棚を増設しなくて済むよう平日毎朝配送のWindermereを選んでいます。"
          },
          {
            "key": "B",
            "text": "Unpack emergency backup coats for the dental exam rooms",
            "explain": "Wrong: The dental hygienists already had to open emergency backup coats earlier that morning.",
            "jaExplain": "誤り: 緊急用ガウンを開封したのは今朝の歯科衛生士であり、午後のGordonの作業ではありません。"
          },
          {
            "key": "C",
            "text": "Mail a formal termination notice to the current supplier",
            "explain": "Correct: Paraphrases Gordon's closing plan to send Creekside Laundry's required 14-day written cancellation letter by certified mail this afternoon.",
            "jaExplain": "正解: 現取引先Creekside Laundryへ14日前規定に沿った正式な解約通知書を書留郵便で発送する発言の言い換えです。"
          },
          {
            "key": "D",
            "text": "Request a revised lower quote from Hawthorne Linen Care",
            "explain": "Wrong: Leah already eliminated Hawthorne; Gordon is proceeding with Windermere and canceling Creekside.",
            "jaExplain": "誤り: Hawthorneはすでに候補から外されており、再見積もり依頼はしません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p4-exp-01",
    "section": "listening",
    "part": 4,
    "difficulty": "650-860",
    "targetSeconds": 95,
    "title": "Part 4 Set: Rail Platform Announcement & Mid-Talk Revision (UK)",
    "jaTitle": "Part 4 演習: 鉄道ホーム放送・途中の時刻と番線変更 (UK)",
    "summary": "Track a British station announcement that revises a train's departure platform, departure time, and carriage order mid-talk, plus an alternative bus option.",
    "jaSummary": "英国アクセントの駅構内放送。中盤で番線・出発時刻・静粛車両位置がまとめて上書きされる変更点と代替バス案内を聞き取ります。",
    "remedialLessonId": "l4-monologue-zones",
    "kind": "part34",
    "family": "exp1-p4-01-redbridge-rail-revision",
    "range": [
      1,
      3
    ],
    "genre": "announcement",
    "audioSrc": "audio/toeic/exp1/exp-p4-01.m4a",
    "accents": [
      "UK"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following railway station announcement and answer questions 1 through 3.",
    "turns": [
      {
        "speaker": "Rail Station Announcer",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Good morning, passengers at Lindenwood Central Station. Redbridge Rail Services has an important platform and schedule update for commuters traveling on the eight fifteen express service to Portside Harbor.",
        "note": "Opening: Frames update for the 8:15 A.M. express train to Portside Harbor.",
        "jaNote": "冒頭: Portside Harbor行き8:15発急行の番線・時刻変更アナウンスを導入。"
      },
      {
        "speaker": "Rail Station Announcer",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "This morning's train was originally scheduled to depart from Platform Four, with quiet-zone seating positioned in the two rear carriages.",
        "note": "Baseline details (to be overwritten): Originally Platform 4, quiet zone at the rear.",
        "jaNote": "旧情報（直後に上書きされる罠）: 元は4番線発・静粛車両は後方2両。"
      },
      {
        "speaker": "Rail Station Announcer",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "However, engineers are completing an unscheduled electrical signal inspection along Track Four. Consequently, the Portside Harbor express has been reassigned to Platform Seven and will now depart ten minutes later, at eight twenty-five.",
        "note": "Q1 Mid-Talk Revision: Moved to Platform 7 and delayed 10 minutes to 8:25 A.M.",
        "jaNote": "Q1変更根拠: 4番線の電気信号点検のため、7番線発・10分遅れの8:25発へ変更。"
      },
      {
        "speaker": "Rail Station Announcer",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Please also note that because the train entered the station in reverse formation, the quiet-zone carriages are now located at the front end near the north footbridge. In addition, the onboard refreshment trolley will remain closed until after our first stop at Saltmarsh Junction.",
        "note": "Q2 Revised Onboard Feature: Quiet-zone carriages are now at the front end; refreshment trolley closed until after Saltmarsh Junction.",
        "jaNote": "Q2根拠: 逆編成での入線により静粛車両が先頭側へ移動。車内販売はSaltmarsh Junction停車後まで休止。"
      },
      {
        "speaker": "Rail Station Announcer",
        "accent": "UK",
        "voiceKey": "UK-M",
        "text": "Finally, if you must reach Portside Harbor before nine o'clock, standard Redbridge rail passes will be accepted at no extra fare on the direct express coach departing outside Gate Two in five minutes.",
        "note": "Q3 Closing Option: Standard rail passes accepted free on the direct express coach outside Gate 2.",
        "jaNote": "Q3末尾案内根拠: 9時前に到着が必要な乗客は、追加料金なしで2番ゲート発の直行急行バスに既存乗車券で乗車可能。"
      }
    ],
    "questions": [
      {
        "id": "exp1-p4-01-q1",
        "family": "exp1-p4-01-platform-time-revision",
        "number": 1,
        "skill": "p4.schedule-revision",
        "skillTag": "Mid-Talk Platform & Departure Revision",
        "jaSkillTag": "中盤の番線・出発時刻変更の上書き処理",
        "errorTag": "Outdated Schedule Trap",
        "remedialLessonId": "l4-monologue-zones",
        "prompt": "What is announced about the 8:15 A.M. express train to Portside Harbor?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "the Portside Harbor express has been reassigned to Platform Seven and will now depart ten minutes later, at eight twenty-five.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "It has been canceled because of electrical maintenance on Track Four.",
            "explain": "Trap: Overstates the disruption; the signal inspection moved the train to Platform 7 with a 10-minute delay rather than canceling it.",
            "jaExplain": "罠: 誇張トラップ。4番線の信号点検による影響は運休ではなく、7番線への変更と10分遅延です。"
          },
          {
            "key": "B",
            "text": "It will leave from Platform Four after a brief signal check.",
            "explain": "Trap: Locks onto the outdated original Platform 4 before the 'However' reassignment to Platform 7.",
            "jaExplain": "罠: However前の旧番線(4番線)を拾った誤答。出発は7番線に変更されました。"
          },
          {
            "key": "C",
            "text": "It will depart from a different platform ten minutes behind schedule.",
            "explain": "Correct: Paraphrases the mid-talk revision moving the service from Platform 4 to Platform 7 and delaying departure from 8:15 to 8:25 A.M.",
            "jaExplain": "正解: 4番線から7番線へ変更され、予定より10分遅れの8:25発になるという中盤変更の正確な言い換えです。"
          },
          {
            "key": "D",
            "text": "It will skip its scheduled stop at Saltmarsh Junction.",
            "explain": "Wrong: The train still stops at Saltmarsh Junction; only the onboard refreshment trolley stays closed until after that stop.",
            "jaExplain": "誤り: Saltmarsh Junctionを通過するわけではなく、停車後まで車内販売が休止されるだけです。"
          }
        ]
      },
      {
        "id": "exp1-p4-01-q2",
        "family": "exp1-p4-01-quiet-carriage-order",
        "number": 2,
        "skill": "p4.detail-update",
        "skillTag": "Revised Train Formation Detail",
        "jaSkillTag": "編成変更に伴う車内配置の把握",
        "errorTag": "Outdated Position Trap",
        "remedialLessonId": "l4-monologue-zones",
        "prompt": "What change applies to the train's onboard arrangement today?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "because the train entered the station in reverse formation, the quiet-zone carriages are now located at the front end near the north footbridge.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "The quiet cars are now at the front of the train.",
            "explain": "Correct: Matches the announcement that reverse formation moved the quiet-zone carriages from the rear to the front near the north footbridge.",
            "jaExplain": "正解: 逆編成入線により静粛車両が後方から先頭側(北側跨線橋付近)へ移ったという告知と一致します。"
          },
          {
            "key": "B",
            "text": "Complimentary snacks are being served at the north footbridge.",
            "explain": "Wrong: The refreshment trolley is closed until after Saltmarsh Junction, and nothing is served on the footbridge.",
            "jaExplain": "誤り: 跨線橋での軽食配布はなく、車内販売も最初の停車駅発車後まで休止です。"
          },
          {
            "key": "C",
            "text": "Two extra commuter carriages have been coupled to the rear.",
            "explain": "Trap: Echoes 'two rear carriages' from the original layout before reverse formation.",
            "jaExplain": "罠: 冒頭で触れられた「後方2両」の語句エコー罠。増結ではなく前後反転です。"
          },
          {
            "key": "D",
            "text": "Refreshment service has been suspended for the entire journey.",
            "explain": "Trap: Overstates the restriction; the trolley reopens right after the first stop at Saltmarsh Junction.",
            "jaExplain": "罠: 全区間休止ではなく、最初の停車駅Saltmarsh Junction停車後に再開されます。"
          }
        ]
      },
      {
        "id": "exp1-p4-01-q3",
        "family": "exp1-p4-01-express-coach-option",
        "number": 3,
        "skill": "p4.closing-action",
        "skillTag": "Closing Alternative Transit Option",
        "jaSkillTag": "末尾の代替交通手段アナウンス把握",
        "errorTag": "Closing Listener Detail Miss",
        "remedialLessonId": "l4-stamina-accents",
        "prompt": "What option is offered to passengers who need to arrive in Portside Harbor before 9:00 A.M.?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "standard Redbridge rail passes will be accepted at no extra fare on the direct express coach departing outside Gate Two in five minutes.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Requesting a full ticket refund at the Gate Two counter",
            "explain": "Wrong: No ticket refund desk is mentioned; Gate Two is where the replacement express coach departs.",
            "jaExplain": "誤り: 払い戻し窓口の案内ではなく、2番ゲート外から代替バスが出発します。"
          },
          {
            "key": "B",
            "text": "Paying a reduced surcharge to transfer to a taxi",
            "explain": "Wrong: The substitute service is a direct express coach, and rail passes are honored at no extra fare.",
            "jaExplain": "誤り: 追加料金のタクシーではなく、追加料金不要の直行急行バスが用意されています。"
          },
          {
            "key": "C",
            "text": "Switching trains at Saltmarsh Junction for a faster route",
            "explain": "Wrong: Saltmarsh Junction is only mentioned as the first rail stop where trolley service resumes.",
            "jaExplain": "誤り: Saltmarsh Junctionでの乗り換え案内は出ていません。"
          },
          {
            "key": "D",
            "text": "Boarding a departing express bus with their existing rail pass",
            "explain": "Correct: Paraphrases 'standard Redbridge rail passes will be accepted at no extra fare on the direct express coach departing outside Gate Two in five minutes.'",
            "jaExplain": "正解: 既存の鉄道パスで追加料金なしに2番ゲート外発の直行急行バス(express coach)へ乗車できる案内の言い換えです。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p4-exp-02",
    "section": "listening",
    "part": 4,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 4 Set: Museum Guided Tour & Pavilion Floor Plan (CA)",
    "jaTitle": "Part 4 演習: 博物館ガイドツアー × 展示館フロア図照合 (CA)",
    "summary": "Follow a Canadian museum docent explaining a temporary gallery closure, locating an unspoken exhibition room on a 6-gallery map, and sharing a cafe perk.",
    "jaSummary": "カナダ人ガイドによる海事ガラス博物館の案内。実演中止の理由・見取り図から音声未発話の展示室特定・カフェ特典を聞き取ります。",
    "remedialLessonId": "l4-graphic-intention",
    "kind": "part34",
    "family": "exp1-p4-02-osprey-museum-floorplan",
    "range": [
      1,
      3
    ],
    "genre": "tour",
    "audioSrc": "audio/toeic/exp1/exp-p4-02.m4a",
    "accents": [
      "CA"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following museum tour introduction and refer to the East Pavilion floor plan for questions 1 through 3.",
    "turns": [
      {
        "speaker": "Museum Docent",
        "accent": "CA",
        "voiceKey": "CA-F",
        "text": "Welcome, everyone, to the Osprey Maritime and Glass Museum for our eleven o'clock East Pavilion highlights tour. Over the next forty minutes, we'll explore how nineteenth-century coastal artisans crafted precision glassware for ocean vessels.",
        "note": "Opening: Welcomes visitors to the 11:00 A.M. East Pavilion tour.",
        "jaNote": "冒頭: Osprey海事ガラス博物館・東館11時ツアーの挨拶。"
      },
      {
        "speaker": "Museum Docent",
        "accent": "CA",
        "voiceKey": "CA-F",
        "text": "Before we set off, please note one temporary maintenance change to today's schedule. Our conservation crew is re-waxing the oak flooring around the glassblowing deck in the south center, so the live furnace demonstration has been canceled until tomorrow morning.",
        "note": "Q1 Disruption: Live furnace demonstration canceled because conservation crew is re-waxing the oak floor around the south-center glassblowing deck.",
        "jaNote": "Q1根拠: 保存チームが南中央の吹きガラス実演台のオーク材床にワックス再塗布中のため、本日の実演は中止。"
      },
      {
        "speaker": "Museum Docent",
        "accent": "CA",
        "voiceKey": "CA-F",
        "text": "In its place, our head curator has unlocked a rare rotating exhibition of antique brass-and-crystal beacons in the northeast corner room directly beside the Maritime Charts hall. You'll have twenty minutes after my talk to examine those hand-cut Fresnel prisms up close.",
        "note": "Q2 Floorplan Bridge: Northeast corner room directly beside Maritime Charts -> Gallery 3 (NEVER spoken aloud!).",
        "jaNote": "Q2見取り図照合根拠: Maritime Charts室のすぐ東隣・北東角の部屋 ＝ Gallery 3（音声未発話）！"
      },
      {
        "speaker": "Museum Docent",
        "accent": "CA",
        "voiceKey": "CA-F",
        "text": "When you finish exploring, please drop your handheld audio receivers into the padded return bins beside the Visitor Lobby exit doors. Then feel free to head across the courtyard to our waterfront cafe, where showing today's paper admission wristband gets you ten percent off all freshly baked pastries.",
        "note": "Q3 Closing Perk: Showing admission wristband at waterfront cafe gives 10% off freshly baked pastries.",
        "jaNote": "Q3末尾案内根拠: 水辺カフェで本日の紙製入場リストバンドを提示すると焼きたてペストリーが10%割引になる。"
      }
    ],
    "graphic": {
      "type": "floorplan",
      "badge": "PART 4 GRAPHIC · EAST PAVILION FLOOR PLAN",
      "title": "Osprey Maritime & Glass Museum - East Pavilion",
      "subtitle": "North Galleries (Top Row) · South Galleries (Bottom Row)",
      "columns": 3,
      "cells": [
        {
          "code": "Gallery 1",
          "label": "Northwest · Wooden Hulls"
        },
        {
          "code": "Gallery 2",
          "label": "North Center · Maritime Charts"
        },
        {
          "code": "Gallery 3",
          "label": "Northeast · Coastal Optics"
        },
        {
          "code": "Gallery 4",
          "label": "Southwest · Visitor Lobby"
        },
        {
          "code": "Gallery 5",
          "label": "South Center · Glassblowing Deck"
        },
        {
          "code": "Gallery 6",
          "label": "Southeast · Harbor Archive"
        }
      ],
      "highlightCell": 2,
      "footnote": "Audio guide return bins are located directly beside the Visitor Lobby exit doors.",
      "bridgeNote": "Audio closes the South Center Glassblowing Deck (Gallery 5) for floor waxing and points visitors to the special beacon display in 'the northeast corner room directly beside the Maritime Charts hall.' On the map, Gallery 3 (Northeast · Coastal Optics) sits in the northeast corner next to Gallery 2 (Maritime Charts), and neither 'Gallery 3' nor 'Coastal Optics' is spoken aloud.",
      "jaBridgeNote": "音声では南中央(Gallery 5)を閉鎖とし、特別展示は「Maritime Charts室の隣・北東角の部屋」とだけ案内。地図から音声未発話の Gallery 3 (Northeast · Coastal Optics) を一意に特定します。"
    },
    "questions": [
      {
        "id": "exp1-p4-02-q1",
        "family": "exp1-p4-02-furnace-floor-closure",
        "number": 1,
        "skill": "p4.detail-cause",
        "skillTag": "Temporary Closure Cause",
        "jaSkillTag": "実演中止のメンテナンス理由把握",
        "errorTag": "Cause Paraphrase Miss",
        "remedialLessonId": "l4-monologue-zones",
        "prompt": "Why has the live glassblowing demonstration been canceled today?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "Our conservation crew is re-waxing the oak flooring around the glassblowing deck in the south center, so the live furnace demonstration has been canceled until tomorrow morning.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "The main glass furnace is undergoing an annual safety inspection.",
            "explain": "Trap: Plausible associated guess about a 'furnace', but the actual closure is caused by re-waxing the oak floor around the deck.",
            "jaExplain": "罠: furnace（窯）からの連想誤答。中止理由は窯の点検ではなく周囲のオーク材床のワックス作業です。"
          },
          {
            "key": "B",
            "text": "Maintenance staff are refinishing the wooden floor in that area.",
            "explain": "Correct: Paraphrases 'Our conservation crew is re-waxing the oak flooring around the glassblowing deck.'",
            "jaExplain": "正解: 保存スタッフが吹きガラス実演台周辺のオーク材床にワックスを再塗布していることの言い換えです。"
          },
          {
            "key": "C",
            "text": "The visiting glass artisan missed the morning ferry.",
            "explain": "Wrong: No visiting artisan delay or ferry disruption is mentioned; the talk refers to nineteenth-century artisans historically.",
            "jaExplain": "誤り: 職人の到着遅れではなく、床メンテナンスによる一時閉鎖です。"
          },
          {
            "key": "D",
            "text": "The head curator reserved the space for a private lecture.",
            "explain": "Wrong: The head curator unlocked a separate rotating exhibition in the northeast corner room instead.",
            "jaExplain": "誤り: 主任学芸員は別の北東角展示室を特別開放したのであり、貸切講演ではありません。"
          }
        ]
      },
      {
        "id": "exp1-p4-02-q2",
        "family": "exp1-p4-02-gallery3-floorplan",
        "number": 2,
        "skill": "p4.graphic-floorplan",
        "skillTag": "Floor Plan Spatial Mapping (Unspoken Gallery)",
        "jaSkillTag": "フロア図の空間照合（音声未発話の展示室特定）",
        "errorTag": "Floorplan Landmark Trap",
        "remedialLessonId": "l4-graphic-intention",
        "prompt": "Look at the graphic. In which gallery is the special exhibition of antique beacons located?",
        "isGraphic": true,
        "isIntention": false,
        "evidence": "in the northeast corner room directly beside the Maritime Charts hall.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Gallery 1",
            "explain": "Wrong: Gallery 1 (Wooden Hulls) is in the northwest corner, on the opposite side of Maritime Charts from the northeast corner.",
            "jaExplain": "誤り: Gallery 1は北西角(Northwest)であり、北東角ではありません。"
          },
          {
            "key": "B",
            "text": "Gallery 2",
            "explain": "Trap: Gallery 2 is the Maritime Charts hall named aloud as a neighbor landmark, not the beacon room itself.",
            "jaExplain": "罠: 音声で目印として言及されたMaritime Charts室(Gallery 2)自体であり、特別展示室はその隣です。"
          },
          {
            "key": "C",
            "text": "Gallery 3",
            "explain": "Correct: Gallery 3 (Northeast · Coastal Optics) is the northeast corner room directly beside Gallery 2 (Maritime Charts); 'Gallery 3' is never spoken aloud.",
            "jaExplain": "正解: Maritime Charts室の東隣・北東角にある Gallery 3（音声未発話）が特別展示室です。"
          },
          {
            "key": "D",
            "text": "Gallery 5",
            "explain": "Trap: Gallery 5 is the South Center Glassblowing Deck that is closed today for floor waxing.",
            "jaExplain": "罠: Gallery 5は床ワックス作業のため本日閉鎖されている吹きガラス実演台です。"
          }
        ]
      },
      {
        "id": "exp1-p4-02-q3",
        "family": "exp1-p4-02-cafe-wristband-perk",
        "number": 3,
        "skill": "p4.closing-benefit",
        "skillTag": "Closing Visitor Benefit Detail",
        "jaSkillTag": "末尾の来場者特典（割引対象）把握",
        "errorTag": "Closing Perk Distortion",
        "remedialLessonId": "l4-stamina-accents",
        "prompt": "What can tour participants receive by showing their admission wristband at the waterfront cafe?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "showing today's paper admission wristband gets you ten percent off all freshly baked pastries.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "A discount on baked goods",
            "explain": "Correct: Paraphrases 'ten percent off all freshly baked pastries' when presenting today's paper admission wristband.",
            "jaExplain": "正解: 入場リストバンド提示で焼きたてペストリーが10%オフになるという案内の言い換えです。"
          },
          {
            "key": "B",
            "text": "A free handheld audio receiver for the afternoon",
            "explain": "Trap: Reverses the instruction; visitors must return their audio receivers at the Visitor Lobby exit doors before visiting the cafe.",
            "jaExplain": "罠: 音声ガイド機はカフェへ行く前にロビー出口の返却箱へ返す必要があります。"
          },
          {
            "key": "C",
            "text": "Priority entry to tomorrow morning's furnace show",
            "explain": "Wrong: Tomorrow's furnace demonstration is mentioned as when live demos resume, with no wristband voucher offered.",
            "jaExplain": "誤り: 翌朝の実演再開に触れただけで、優先入場特典はありません。"
          },
          {
            "key": "D",
            "text": "A complimentary souvenir booklet from the Harbor Archive",
            "explain": "Wrong: Neither souvenir booklets nor the Harbor Archive (Gallery 6) is connected to the cafe promotion.",
            "jaExplain": "誤り: 記念冊子の無料配布やHarbor Archive関連の特典は案内されていません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p4-exp-03",
    "section": "listening",
    "part": 4,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 4 Set: Quarterly Sales Webinar & Wholesale Bar Chart (US)",
    "jaTitle": "Part 4 演習: 四半期営業ウェビナー × 卸売棒グラフ照合 (US)",
    "summary": "Decode an American appliance sales briefing referencing four unnamed product categories on a Q4 wholesale bar chart and capture the pre-order deadline.",
    "jaSummary": "米国人営業統括による家電卸売レビュー配信。棒グラフの4製品名を一度も発話せずに数値条件から対象カテゴリを特定し、発注締切を聞き取ります。",
    "remedialLessonId": "l4-graphic-intention",
    "kind": "part34",
    "family": "exp1-p4-03-carver-sales-barchart",
    "range": [
      1,
      3
    ],
    "genre": "presentation",
    "audioSrc": "audio/toeic/exp1/exp-p4-03.m4a",
    "accents": [
      "US"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following quarterly sales webinar and refer to the wholesale order chart for questions 1 through 3.",
    "turns": [
      {
        "speaker": "Webinar Host",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Good afternoon, regional account managers, and welcome to Carver Home Appliances' fourth-quarter wholesale review. If you look at the bar chart on your screen, you can compare total unit orders across our four core countertop product lines.",
        "note": "Opening: Introduces Q4 wholesale order bar chart across four countertop appliance lines.",
        "jaNote": "冒頭: Carver Home Appliances第4四半期の主力小型家電4分類の卸売受注グラフを紹介。"
      },
      {
        "speaker": "Webinar Host",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "First, congratulations on pushing our top-selling line past seventy thousand wholesale units during the holiday department-store promotion. Equally encouraging, our second-highest category topped sixty thousand units after engineering introduced a quieter motor housing that cut warranty returns in half.",
        "note": "Q1 Reason: Second-highest line (>60k = Blenders) succeeded because a quieter motor housing cut warranty returns in half.",
        "jaNote": "Q1根拠: 2位の製品群(6万台超)は静音設計の新モーター筐体により保証返品率が半減したことで伸長。"
      },
      {
        "speaker": "Webinar Host",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "For the first quarter, our primary goal is lifting the only product line that finished below forty thousand wholesale units. To help retailers expand shelf presence, Carver will offer an eight percent display rebate plus complimentary end-cap signage on every pallet of that category ordered before February fifteenth.",
        "note": "Q2 Bar-Chart Bridge: Only category below 40,000 units -> Toasters (38 thousand; NEVER spoken aloud!).",
        "jaNote": "Q2グラフ照合根拠: 4万台未満に留まった唯一のカテゴリが8%陳列リベート対象 -> 棒グラフから音声未発話の Toasters (38) を特定！"
      },
      {
        "speaker": "Webinar Host",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "Please keep one logistics deadline in mind: our Columbus distribution hub will shut down next Tuesday afternoon for annual barcode-scanner calibration. Make sure you upload all early spring pre-orders to the dealer portal by Monday at five P.M. so shipments leave on time.",
        "note": "Q3 Closing Deadline Action: Upload early spring pre-orders to the dealer portal by Monday at 5:00 P.M.",
        "jaNote": "Q3末尾指示根拠: 来週火曜午後のスキャナー較正による休業前に、月曜午後5時までに販売店ポータルへ早春先行注文を登録すること。"
      },
      {
        "speaker": "Webinar Host",
        "accent": "US",
        "voiceKey": "US-F",
        "text": "As we transition to financing, feel free to type any rebate questions into the live chat window while our finance director joins the stream to walk through updated wholesale payment terms.",
        "note": "Closing transition to finance director segment.",
        "jaNote": "締め: 財務部長による支払条件説明へ引き継ぎ、チャット欄での質問を促す。"
      }
    ],
    "graphic": {
      "type": "barchart",
      "badge": "PART 4 GRAPHIC · Q4 WHOLESALE ORDERS",
      "title": "Carver Home Appliances - Q4 Wholesale Orders",
      "subtitle": "Units Ordered by Regional Retailers (in Thousands)",
      "unit": "Unit: Wholesale units ordered (thousands)",
      "maxValue": 80,
      "bars": [
        {
          "label": "Blenders",
          "value": 64
        },
        {
          "label": "Toasters",
          "value": 38
        },
        {
          "label": "Air Fryers",
          "value": 72
        },
        {
          "label": "Kettles",
          "value": 49
        }
      ],
      "highlightBar": 1,
      "footnote": "Source: Carver Home Appliances Dealer Portal Q4 Fulfillment Ledger.",
      "bridgeNote": "The host never names any of the four appliances aloud. Instead, she targets 'the only product line that finished below forty thousand wholesale units' for the 8% display rebate before February 15. On the bar chart, only Toasters (38 thousand) is below 40,000.",
      "jaBridgeNote": "音声では4製品名を一切読まず、「卸売受注が4万台を下回った唯一のカテゴリ」に8%陳列リベートを適用すると説明。グラフで40未満なのは Toasters (38) のみです。"
    },
    "questions": [
      {
        "id": "exp1-p4-03-q1",
        "family": "exp1-p4-03-runnerup-motor-upgrade",
        "number": 1,
        "skill": "p4.detail-cause",
        "skillTag": "Sales Performance Driver Identification",
        "jaSkillTag": "2位製品群の売上伸長要因の把握",
        "errorTag": "Rank Attribution Swap",
        "remedialLessonId": "l4-monologue-zones",
        "prompt": "According to the speaker, what helped the second-highest-selling line exceed 60,000 units?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "engineering introduced a quieter motor housing that cut warranty returns in half.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "A holiday promotion run through department stores",
            "explain": "Trap: Wrong rank; the holiday department-store promotion drove the top-selling line past 70,000 units (Air Fryers), not the second-highest line.",
            "jaExplain": "罠: 順位の取り違え。百貨店の年末販促で伸びたのは1位(7万台超)の製品群です。"
          },
          {
            "key": "B",
            "text": "An eight percent rebate on retail pallet displays",
            "explain": "Trap: The 8 percent display rebate is a future Q1 incentive for the lowest-selling line under 40,000 units.",
            "jaExplain": "罠: 8%陳列リベートは4万台未満の最下位製品群に対する来期の施策です。"
          },
          {
            "key": "C",
            "text": "Extended wholesale payment terms from the finance team",
            "explain": "Wrong: Updated payment terms are about to be reviewed next by the finance director, not credited for Q4 volume.",
            "jaExplain": "誤り: 支払条件はこれから財務部長が説明する議題であり、Q4の売上要因ではありません。"
          },
          {
            "key": "D",
            "text": "A quieter motor design that cut warranty returns",
            "explain": "Correct: Paraphrases 'engineering introduced a quieter motor housing that cut warranty returns in half.'",
            "jaExplain": "正解: 静音設計の新しいモーター筐体導入で保証返品が半減したことの的確な言い換えです。"
          }
        ]
      },
      {
        "id": "exp1-p4-03-q2",
        "family": "exp1-p4-03-toasters-barchart",
        "number": 2,
        "skill": "p4.graphic-barchart",
        "skillTag": "Bar Chart Threshold Mapping (Unspoken Product)",
        "jaSkillTag": "棒グラフの数値条件照合（音声未発話の製品特定）",
        "errorTag": "Chart Value Comparison Trap",
        "remedialLessonId": "l4-graphic-intention",
        "prompt": "Look at the graphic. Which product category qualifies for an 8 percent display rebate before February 15?",
        "isGraphic": true,
        "isIntention": false,
        "evidence": "lifting the only product line that finished below forty thousand wholesale units.",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Blenders",
            "explain": "Wrong: Blenders reached 64 thousand units (the runner-up above 60,000), far above the 40,000 cutoff.",
            "jaExplain": "誤り: Blendersは6万4千台(2位)であり、4万台未満の条件に該当しません。"
          },
          {
            "key": "B",
            "text": "Toasters",
            "explain": "Correct: At 38 thousand units, Toasters is the only bar below 40,000, matching the unspoken target for the 8% display rebate.",
            "jaExplain": "正解: 3万8千台の Toasters のみが4万台を下回っており、8%陳列リベートの対象カテゴリです。"
          },
          {
            "key": "C",
            "text": "Air Fryers",
            "explain": "Wrong: Air Fryers led Q4 at 72 thousand units, the top-selling line exceeding 70,000.",
            "jaExplain": "誤り: Air Fryersは7万2千台で首位であり、対象外です。"
          },
          {
            "key": "D",
            "text": "Kettles",
            "explain": "Trap: Kettles is third-highest at 49 thousand units, which is still above the 40,000 threshold stated in the audio.",
            "jaExplain": "罠: Kettlesは4万9千台で下から2番目ですが、音声条件の「4万台未満」を上回るため対象外です。"
          }
        ]
      },
      {
        "id": "exp1-p4-03-q3",
        "family": "exp1-p4-03-monday-portal-deadline",
        "number": 3,
        "skill": "p4.closing-action",
        "skillTag": "Closing Listener Deadline Action",
        "jaSkillTag": "末尾の締切アクション特定",
        "errorTag": "Day-of-Week Swap Trap",
        "remedialLessonId": "l4-stamina-accents",
        "prompt": "What does the speaker ask account managers to do by Monday at 5:00 P.M.?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "upload all early spring pre-orders to the dealer portal by Monday at five P.M. so shipments leave on time.",
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Submit early spring orders through the online dealer portal",
            "explain": "Correct: Paraphrases the deadline instruction to upload early spring pre-orders to the dealer portal by Monday at 5:00 P.M. before Tuesday's hub shutdown.",
            "jaExplain": "正解: 火曜午後の物流拠点の休業に間に合うよう、月曜午後5時までに販売店ポータルへ早春先行注文を登録する指示の言い換えです。"
          },
          {
            "key": "B",
            "text": "Calibrate barcode scanners at the Columbus hub",
            "explain": "Trap: Hub staff (not regional account managers) perform annual barcode-scanner calibration next Tuesday afternoon.",
            "jaExplain": "罠: スキャナー較正は来週火曜午後にコロンバス拠点側が行う作業であり、営業担当の業務ではありません。"
          },
          {
            "key": "C",
            "text": "Request end-cap signage directly from the finance director",
            "explain": "Wrong: Complimentary signage comes with qualifying rebate orders before February 15, not from the finance director on Monday.",
            "jaExplain": "誤り: 販促サインは2月15日までの対象発注に付属するもので、月曜に財務部長へ依頼するわけではありません。"
          },
          {
            "key": "D",
            "text": "Return defective motor housings for warranty testing",
            "explain": "Wrong: The quieter motor housing already cut warranty returns in half during Q4; no recall is requested.",
            "jaExplain": "誤り: 新モーター筐体はすでにQ4で返品半減を達成しており、回収指示はありません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p4-exp-04",
    "section": "listening",
    "part": 4,
    "difficulty": "730-900",
    "targetSeconds": 95,
    "title": "Part 4 Set: Packaging Supplier Voicemail & Speaker Intention (AU)",
    "jaTitle": "Part 4 演習: 包装資材業者からの留守電と意図問題 (AU)",
    "summary": "Listen to an Australian packaging representative report a zipper-component delay, infer an implied express-delivery assurance, and catch her callback request.",
    "jaSummary": "豪州人営業担当からの留守番電話。部材遅延の原因・追加料金なしで納期に間に合うと示唆する意図問題・折り返し依頼を聞き取ります。",
    "remedialLessonId": "l4-stamina-accents",
    "kind": "part34",
    "family": "exp1-p4-04-rowan-voicemail-intention",
    "range": [
      1,
      3
    ],
    "genre": "voicemail",
    "audioSrc": "audio/toeic/exp1/exp-p4-04.m4a",
    "accents": [
      "AU"
    ],
    "spoken_questions": true,
    "leadIn": "Listen to the following telephone message and answer questions 1 through 3.",
    "turns": [
      {
        "speaker": "Pauline Hollis",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Hello Ronan, this is Pauline Hollis calling from Rowan Commercial Packaging regarding Order R C five nineteen for twenty thousand compostable coffee pouches for Oakhaven Organic Roasters.",
        "note": "Opening: Identifies caller (Pauline Hollis, Rowan Commercial Packaging) and order for 20,000 coffee pouches.",
        "jaNote": "冒頭: Rowan Commercial PackagingのPaulineがOakhaven Organic Roasters向け2万袋の注文について連絡。"
      },
      {
        "speaker": "Pauline Hollis",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "The good news is our press team finished printing your new botanical artwork ahead of schedule this morning, and the forest-green logo passed final color inspection without a single flaw.",
        "note": "Completed step: Printing and color inspection finished ahead of schedule with no flaws.",
        "jaNote": "完了事項: 新デザイン印刷とロゴ色検査は予定より早く問題なく完了。"
      },
      {
        "speaker": "Pauline Hollis",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "However, we hit a snag during final assembly. Our plant-based zipper supplier shipped the wrong track width, so we cannot heat-seal the pouches until replacement reels arrive at our plant on Wednesday morning.",
        "note": "Q1 Delay Cause: Outside plant-based zipper supplier sent the wrong width, delaying heat-sealing until Wednesday.",
        "jaNote": "Q1原因根拠: ジッパー仕入先が誤った幅の部材を納品したため、水曜朝の交換部材到着まで熱圧着工程を進められない。"
      },
      {
        "speaker": "Pauline Hollis",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "I noticed your purchase order listed Friday as the target warehouse arrival date for your regional supermarket rollout. Our Melbourne courier van leaves at dawn on Thursday, and the express pallet rate is already built into your account tier.",
        "note": "Q2 Intention: Reassures Ronan that Rowan can still meet Friday's arrival deadline via Thursday's express van at no extra shipping charge.",
        "jaNote": "Q2意図問題根拠: 木曜早朝のメルボルン直行便を利用でき、急行パレット料金も現行契約枠に含まれるため、追加費用なしで金曜納期に間に合うと示唆。"
      },
      {
        "speaker": "Pauline Hollis",
        "accent": "AU",
        "voiceKey": "AU-F",
        "text": "Please give me a call back at extension four zero eight before four o'clock today to confirm whether Thursday's express van delivery works for your packing crew, or if you would prefer us to ship five thousand unsealed sample sleeves today.",
        "note": "Q3 Closing Request: Call back at extension 408 before 4:00 P.M. today to confirm preferred delivery plan.",
        "jaNote": "Q3末尾依頼根拠: 本日午後4時までに内線408へ折り返し、木曜急行便にするか本日未圧着スリーブ5千枚先行発送にするか連絡してほしい。"
      }
    ],
    "questions": [
      {
        "id": "exp1-p4-04-q1",
        "family": "exp1-p4-04-zipper-delay-cause",
        "number": 1,
        "skill": "p4.detail-cause",
        "skillTag": "Production Delay Cause vs. Completed Stage",
        "jaSkillTag": "製造遅延の真因と完了済み工程の識別",
        "errorTag": "Completed Stage Trap",
        "remedialLessonId": "l4-monologue-zones",
        "prompt": "Why has final assembly of the coffee pouches been delayed?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "Our plant-based zipper supplier shipped the wrong track width, so we cannot heat-seal the pouches until replacement reels arrive at our plant on Wednesday morning.",
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "The forest-green logo failed color inspection on the printing press.",
            "explain": "Trap: Reverses Turn 2; Pauline confirms the printing finished early and the forest-green logo passed inspection with zero flaws.",
            "jaExplain": "罠: 事実の反転。ロゴ印刷と色検査は予定より早く欠陥ゼロで通過しています。"
          },
          {
            "key": "B",
            "text": "The factory's heat-sealing machine broke down this morning.",
            "explain": "Trap: Echoes 'heat-seal', but the machinery is fine; assembly is paused only because the zipper reels are the wrong width.",
            "jaExplain": "罠: heat-sealの語句に引っかけた誤答。機械故障ではなく部材のサイズ誤納品が原因です。"
          },
          {
            "key": "C",
            "text": "An outside vendor delivered incorrectly sized zipper components.",
            "explain": "Correct: Paraphrases 'Our plant-based zipper supplier shipped the wrong track width.'",
            "jaExplain": "正解: 外部の植物由来ジッパー業者が誤った幅の部材を送ってきたことの正確な言い換えです。"
          },
          {
            "key": "D",
            "text": "Oakhaven Organic Roasters revised its artwork after printing began.",
            "explain": "Wrong: The botanical artwork is already completely printed and approved without revision.",
            "jaExplain": "誤り: デザイン改訂ではなく、印刷自体はすでに完了しています。"
          }
        ]
      },
      {
        "id": "exp1-p4-04-q2",
        "family": "exp1-p4-04-courier-tier-intention",
        "number": 2,
        "skill": "p4.speaker-intention",
        "skillTag": "Speaker Intention (Reassurance on Deadline & Fee)",
        "jaSkillTag": "話者の意図問題（納期順守と追加費用不要の示唆）",
        "errorTag": "Intention Polarity Trap",
        "remedialLessonId": "l4-graphic-intention",
        "prompt": "What does the speaker imply when she says, \"Our Melbourne courier van leaves at dawn on Thursday, and the express pallet rate is already built into your account tier\"?",
        "isGraphic": false,
        "isIntention": true,
        "evidence": "Our Melbourne courier van leaves at dawn on Thursday, and the express pallet rate is already built into your account tier.",
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Ronan must upgrade his account tier to qualify for express delivery.",
            "explain": "Trap: Reverses 'already built into your account tier'; no account upgrade or extra charge is required.",
            "jaExplain": "罠: 現行契約枠にすでに含まれている(already built into)という事実の逆転です。"
          },
          {
            "key": "B",
            "text": "The zipper vendor will deliver replacement reels by Thursday dawn.",
            "explain": "Wrong: The replacement zipper reels arrive Wednesday morning; Thursday dawn is when Rowan's outbound courier van ships the finished pouches.",
            "jaExplain": "誤り: 交換ジッパーの到着は水曜朝であり、木曜早朝便は完成品の出荷便です。"
          },
          {
            "key": "C",
            "text": "The regional supermarket rollout will have to move to next week.",
            "explain": "Wrong: Leaving Thursday dawn specifically allows the shipment to reach Oakhaven's warehouse in time for Friday's target date.",
            "jaExplain": "誤り: 金曜の到着目標に間に合う見込みを示しており、来週への延期を示唆してはいません。"
          },
          {
            "key": "D",
            "text": "The order can still meet Friday's target at no extra shipping cost.",
            "explain": "Correct: Connects Friday's target arrival date with Thursday's dawn courier departure and included express pallet pricing to reassure Ronan on both timing and cost.",
            "jaExplain": "正解: 木曜早朝の急行便なら金曜目標に間に合い、しかも急行料金は契約枠内のため追加費用もかからないと安心させる意図です。"
          }
        ]
      },
      {
        "id": "exp1-p4-04-q3",
        "family": "exp1-p4-04-callback-extension-action",
        "number": 3,
        "skill": "p4.closing-action",
        "skillTag": "Voicemail Closing Callback Request",
        "jaSkillTag": "留守電末尾の折り返し連絡依頼の把握",
        "errorTag": "Action Option Distortion",
        "remedialLessonId": "l4-stamina-accents",
        "prompt": "What does the speaker ask Ronan to do before 4:00 P.M. today?",
        "isGraphic": false,
        "isIntention": false,
        "evidence": "give me a call back at extension four zero eight before four o'clock today to confirm whether Thursday's express van delivery works for your packing crew",
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Email a revised purchase order for five thousand additional pouches",
            "explain": "Wrong: The 5,000 unsealed sample sleeves are an optional early partial shipment, not an additional order by email.",
            "jaExplain": "誤り: 未圧着スリーブ5千枚は分割先行発送の選択肢であり、追加発注メールの依頼ではありません。"
          },
          {
            "key": "B",
            "text": "Call her back to confirm which delivery option he prefers",
            "explain": "Correct: Paraphrases her request to call extension 408 before 4:00 P.M. today to choose between Thursday's express van or sending 5,000 unsealed sample sleeves today.",
            "jaExplain": "正解: 本日午後4時までに内線408へ折り返し電話し、木曜急行便か本日先行発送かの希望を伝える依頼の言い換えです。"
          },
          {
            "key": "C",
            "text": "Send his packing crew to pick up the finished pallets in Melbourne",
            "explain": "Wrong: Rowan's own Melbourne courier van handles delivery; Ronan's crew does not travel to Melbourne.",
            "jaExplain": "誤り: 配達はRowan側の配送バンが行うため、メルボルンまで受け取りに行く依頼ではありません。"
          },
          {
            "key": "D",
            "text": "Approve a new botanical logo proof before printing begins",
            "explain": "Wrong: The botanical artwork has already finished printing and passed final color inspection.",
            "jaExplain": "誤り: デザイン印刷と色検査は今朝すでに完了しています。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p5-exp-01",
    "section": "reading",
    "part": 5,
    "difficulty": "650-860",
    "targetSeconds": 200,
    "title": "Part 5 Expansion 1: Clause Skeleton, Subject-Verb Agreement, Subjunctive & Participles",
    "jaTitle": "Part 5 拡充演習1: 節構造・主語動詞一致・仮定法現在・分詞・時制",
    "summary": "Ten unseen structural Part 5 items (20s target each) covering clause skeletons, prepositional SVA masks, derivational word forms, mandative subjunctive, active and passive participles, time clauses, and present perfect anchors.",
    "jaSummary": "1問20秒目安の新作10問。節の骨格判定、長い主語の単複一致、品詞派生、提案動詞の仮定法現在、能動・受動分詞、時の副詞節、現在完了の基準点までを網羅します。",
    "remedialLessonId": "r5-clause-skeleton",
    "kind": "part5",
    "items": [
      {
        "id": "exp1-p5-01-q01",
        "family": "exp1-p5-01-finite-verb-after-postmodifier",
        "number": 1,
        "part": 5,
        "skill": "p5.clause-skeleton.finite-verb",
        "skillTag": "Clause Skeleton: Singular Finite Verb After Post-Modifier",
        "jaSkillTag": "後置修飾を挟んだ単数主語の定動詞",
        "errorTag": "Post-Modifier Finite Verb Miss",
        "remedialLessonId": "r5-clause-skeleton",
        "sentence": "Every regional warehouse supervisor hired during the Meadowlark Foods expansion ------- a comprehensive cold-chain audit each quarter.",
        "evidence": "Every regional warehouse supervisor hired during the Meadowlark Foods expansion ------- a comprehensive cold-chain audit each quarter.",
        "l1Trap": "Seeing past participle 'hired' inside the post-modifier tempts learners to pick a non-finite form ('conducting') or plural 'conduct'. Strip the modifier ('hired during the Meadowlark Foods expansion') to reveal singular subject 'Every regional warehouse supervisor' needing singular habitual verb 'conducts'.",
        "jaL1Trap": "直前の後置修飾 hired during ... に気を取られて分詞 conducting や複数形 conduct を選びがちですが、主語の核は Every regional warehouse supervisor（単数）であり、each quarter の習慣を表す三単現の定動詞 conducts が必要です。",
        "chunks": [
          {
            "role": "subject",
            "label": "Singular Subject Head",
            "jaLabel": "単数主語の核",
            "text": "Every regional warehouse supervisor"
          },
          {
            "role": "modifier",
            "label": "Participial Post-Modifier",
            "jaLabel": "分詞の後置修飾",
            "text": "hired during the Meadowlark Foods expansion"
          },
          {
            "role": "blank",
            "label": "Singular Finite Verb",
            "jaLabel": "三単現の述語動詞",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Direct Object",
            "jaLabel": "直接目的語",
            "text": "a comprehensive cold-chain audit"
          },
          {
            "role": "modifier",
            "label": "Frequency Phrase",
            "jaLabel": "頻度表現",
            "text": "each quarter."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "conduct",
            "tag": "Plural Verb Trap",
            "explain": "Wrong: Base/plural verb 'conduct' does not agree with the singular subject 'Every regional warehouse supervisor'.",
            "jaExplain": "誤り: Every + 単数名詞の主語に対し、複数形・原形の conduct は主語と動詞の数が一致しません。"
          },
          {
            "key": "B",
            "text": "conducts",
            "tag": "Key · Singular Present Verb",
            "explain": "Correct: Third-person singular present verb 'conducts' matches 'Every regional warehouse supervisor' and the recurring schedule 'each quarter'.",
            "jaExplain": "正解: 単数主語 Every regional warehouse supervisor と毎四半期の習慣(each quarter)に一致する三単現 conducts です。"
          },
          {
            "key": "C",
            "text": "conducting",
            "tag": "Non-Finite Participle Trap",
            "explain": "Wrong: Present participle 'conducting' leaves the entire main clause without a finite verb.",
            "jaExplain": "誤り: 現在分詞 conducting を入れると文全体の述語動詞が欠落してしまいます。"
          },
          {
            "key": "D",
            "text": "to conduct",
            "tag": "Infinitive Fragment Trap",
            "explain": "Wrong: Infinitive 'to conduct' cannot function as the main finite verb of an independent clause.",
            "jaExplain": "誤り: 不定詞 to conduct は主節の本動詞として機能できません。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q02",
        "family": "exp1-p5-02-sva-prepositional-mask",
        "number": 2,
        "part": 5,
        "skill": "p5.sva.prepositional-phrase",
        "skillTag": "Subject-Verb Agreement Across Plural Prepositional Phrases",
        "jaSkillTag": "複数名詞の前置詞句に惑わされない主語動詞一致",
        "errorTag": "Proximity Plural Verb Trap",
        "remedialLessonId": "r5-clause-skeleton",
        "sentence": "A newly compiled directory of certified solar installers across four midwestern states ------- now accessible on the Clearstream Energy portal.",
        "evidence": "A newly compiled directory of certified solar installers across four midwestern states ------- now accessible",
        "l1Trap": "Plural nouns 'installers' and 'states' sit closest to the blank, luring learners into picking 'are' or 'were'. Cross out both prepositional phrases ('of certified solar installers' and 'across four midwestern states'): the true subject head is singular 'A newly compiled directory', and 'now' locks present tense 'is'.",
        "jaL1Trap": "空欄の直前に複数名詞 installers や states が並ぶため are を選びたくなりますが、前置詞句を除いた主語の核は単数の A newly compiled directory です。さらに now があるため現在形の is が確定します。",
        "chunks": [
          {
            "role": "subject",
            "label": "Singular Subject Head",
            "jaLabel": "単数主語の核",
            "text": "A newly compiled directory"
          },
          {
            "role": "modifier",
            "label": "Prepositional Phrase 1",
            "jaLabel": "前置詞句1",
            "text": "of certified solar installers"
          },
          {
            "role": "modifier",
            "label": "Prepositional Phrase 2",
            "jaLabel": "前置詞句2",
            "text": "across four midwestern states"
          },
          {
            "role": "blank",
            "label": "Singular Present Verb",
            "jaLabel": "単数現在形be動詞",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Predicate Complement",
            "jaLabel": "補語＋場所句",
            "text": "now accessible on the Clearstream Energy portal."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "is",
            "tag": "Key · Singular Present",
            "explain": "Correct: Singular present linking verb 'is' agrees with head noun 'directory' and time marker 'now'.",
            "jaExplain": "正解: 主語の核である単数名詞 directory と現在の副詞 now に一致する単数現在形 is です。"
          },
          {
            "key": "B",
            "text": "are",
            "tag": "Proximity Plural Trap",
            "explain": "Wrong: Plural 'are' mistakenly agrees with 'states' or 'installers' inside the prepositional modifiers rather than singular 'directory'.",
            "jaExplain": "誤り: 前置詞句内の複数名詞 installers / states に引きずられた複数動詞の誤答です。"
          },
          {
            "key": "C",
            "text": "were",
            "tag": "Plural + Past Tense Trap",
            "explain": "Wrong: Fails both number agreement with singular 'directory' and present-time alignment with 'now'.",
            "jaExplain": "誤り: 単数主語 directory とも現在を示す副詞 now とも一致しない複数過去形です。"
          },
          {
            "key": "D",
            "text": "have been",
            "tag": "Plural Perfect Trap",
            "explain": "Wrong: Plural auxiliary 'have' cannot pair with singular subject head 'directory'.",
            "jaExplain": "誤り: 複数用の助動詞 have は単数主語 directory と組み合わせられません。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q03",
        "family": "exp1-p5-03-wordform-noun-slot",
        "number": 3,
        "part": 5,
        "skill": "p5.word-form.noun-after-adjective",
        "skillTag": "Derivational Noun Head Between Adjective and 'of'",
        "jaSkillTag": "形容詞と前置詞 of に挟まれた名詞スロット",
        "errorTag": "Gerund vs. Abstract Noun Trap",
        "remedialLessonId": "r5-clause-skeleton",
        "sentence": "Senior executives at Birchwood Logistics credited the smooth ------- of the new routing platform to months of hands-on warehouse testing.",
        "evidence": "the smooth ------- of the new routing platform",
        "l1Trap": "Frame 'the + [adjective: smooth] + ------- + of + [noun phrase]' strictly requires a pure noun ('integration'). A gerund ('integrating') cannot take an article and adjective before an 'of'-phrase when a standard derived noun exists.",
        "jaL1Trap": "定冠詞 the と形容詞 smooth の後ろ、さらに前置詞 of の前という枠には純粋な名詞 integration が入ります。動名詞 integrating に形容詞を付けて of を続ける形は不自然・非標準です。",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "Senior executives at Birchwood Logistics"
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "本動詞",
            "text": "credited"
          },
          {
            "role": "modifier",
            "label": "Article + Adjective",
            "jaLabel": "冠詞＋形容詞",
            "text": "the smooth"
          },
          {
            "role": "blank",
            "label": "Noun Head Slot",
            "jaLabel": "名詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Prepositional Complement",
            "jaLabel": "前置詞句補足",
            "text": "of the new routing platform to months of hands-on warehouse testing."
          }
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "integrate",
            "tag": "Base Verb Trap",
            "explain": "Wrong: Base verb 'integrate' cannot act as the noun head after 'the smooth'.",
            "jaExplain": "誤り: 動詞原形 integrate は the smooth の後ろの中心名詞になれません。"
          },
          {
            "key": "B",
            "text": "integrated",
            "tag": "Adjective / Participle Trap",
            "explain": "Wrong: Adjective/participle 'integrated' leaves 'the smooth ------- of' without a head noun.",
            "jaExplain": "誤り: 形容詞・過去分詞 integrated を置くと名詞句の中心となる名詞が欠落します。"
          },
          {
            "key": "C",
            "text": "integrating",
            "tag": "Gerund Trap",
            "explain": "Wrong: Standard business English uses the nominalization 'integration' rather than 'the smooth integrating of'.",
            "jaExplain": "誤り: the smooth ------- of の枠では動名詞ではなく派生名詞 integration を使うのが英語の原則です。"
          },
          {
            "key": "D",
            "text": "integration",
            "tag": "Key · Derived Noun",
            "explain": "Correct: Abstract noun 'integration' cleanly completes 'the smooth integration of the new routing platform'.",
            "jaExplain": "正解: 「新しい配車プラットフォームの円滑な統合」を表す名詞 integration が適切です。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q04",
        "family": "exp1-p5-04-wordform-adj-after-adverb",
        "number": 4,
        "part": 5,
        "skill": "p5.word-form.adjective-modifying-noun",
        "skillTag": "Adjective Between Degree Adverb and Noun Phrase",
        "jaSkillTag": "程度副詞と名詞に挟まれた形容詞スロット",
        "errorTag": "Double-Adverb Confusion Trap",
        "remedialLessonId": "r5-clause-skeleton",
        "sentence": "Riverbend Ceramics recently introduced a highly ------- kiln-firing process that lowers natural-gas usage by twenty-two percent.",
        "evidence": "a highly ------- kiln-firing process",
        "l1Trap": "Look at the complete noun phrase 'a + [adv: highly] + ------- + [noun: kiln-firing process]'. Because 'highly' is already an adverb, learners must supply the ADJECTIVE 'efficient' to modify 'kiln-firing process', not a second adverb 'efficiently'.",
        "jaL1Trap": "直前の副詞 highly に引きずられず、後ろの名詞 kiln-firing process まで見通すのが鉄則です。冠詞 a と名詞の間で副詞 highly に修飾される位置には形容詞 efficient が入ります。",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "Riverbend Ceramics"
          },
          {
            "role": "verb",
            "label": "Adverb + Verb",
            "jaLabel": "副詞＋本動詞",
            "text": "recently introduced"
          },
          {
            "role": "modifier",
            "label": "Article + Degree Adverb",
            "jaLabel": "冠詞＋程度副詞",
            "text": "a highly"
          },
          {
            "role": "blank",
            "label": "Adjective Slot",
            "jaLabel": "形容詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Head Noun + Relative Clause",
            "jaLabel": "中心名詞＋関係詞節",
            "text": "kiln-firing process that lowers natural-gas usage by twenty-two percent."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "efficiency",
            "tag": "Abstract Noun Trap",
            "explain": "Wrong: Degree adverb 'highly' modifies adjectives or participles, not an abstract noun like 'efficiency'.",
            "jaExplain": "誤り: 程度副詞 highly は名詞 efficiency を修飾できません。"
          },
          {
            "key": "B",
            "text": "efficiently",
            "tag": "Adverb Trap",
            "explain": "Wrong: Adverb 'efficiently' cannot directly modify the noun 'kiln-firing process'.",
            "jaExplain": "誤り: 副詞 efficiently は直後の名詞 kiln-firing process を直接修飾できません。"
          },
          {
            "key": "C",
            "text": "efficient",
            "tag": "Key · Attributive Adjective",
            "explain": "Correct: Adjective 'efficient' is modified by 'highly' and modifies the noun phrase 'kiln-firing process'.",
            "jaExplain": "正解: 副詞 highly に強調され、後ろの名詞 kiln-firing process を修飾する形容詞 efficient です。"
          },
          {
            "key": "D",
            "text": "efficiencies",
            "tag": "Plural Noun Trap",
            "explain": "Wrong: Plural noun 'efficiencies' clashes with singular article 'a' and adverb 'highly'.",
            "jaExplain": "誤り: 複数名詞 efficiencies は単数の不定冠詞 a とも程度副詞 highly とも文法的に一致しません。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q05",
        "family": "exp1-p5-05-mandative-subjunctive-urged",
        "number": 5,
        "part": 5,
        "skill": "p5.verbs.mandative-subjunctive",
        "skillTag": "Mandative Subjunctive After 'urged that'",
        "jaSkillTag": "要求・勧告動詞 urged that 節の仮定法現在",
        "errorTag": "Subjunctive Past-Shift Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "The Granite Peak safety board urged that every field technician ------- updated rescue harnesses prior to the autumn ridge survey.",
        "evidence": "urged that every field technician ------- updated rescue harnesses",
        "l1Trap": "Past trigger 'urged' invites past tense 'obtained', while singular subject 'every field technician' invites 'obtains'. In formal mandative subjunctive clauses ('urge / insist / require / propose that + S + V-base'), always choose the uninflected base verb 'obtain'.",
        "jaL1Trap": "主節の過去形 urged を見て過去形 obtained、あるいは単数主語 every field technician を見て三単現 obtains を選びがちですが、勧告動詞 urge の that 節内は主語・時制にかかわらず動詞原形 obtain を使います。",
        "chunks": [
          {
            "role": "subject",
            "label": "Main Subject",
            "jaLabel": "主節の主語",
            "text": "The Granite Peak safety board"
          },
          {
            "role": "verb",
            "label": "Mandative Trigger",
            "jaLabel": "勧告動詞＋that",
            "text": "urged that"
          },
          {
            "role": "subject",
            "label": "Singular Clause Subject",
            "jaLabel": "従属節の単数主語",
            "text": "every field technician"
          },
          {
            "role": "blank",
            "label": "Subjunctive Base Verb",
            "jaLabel": "仮定法現在の動詞原形",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Object + Time Phrase",
            "jaLabel": "目的語＋時期句",
            "text": "updated rescue harnesses prior to the autumn ridge survey."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "obtain",
            "tag": "Key · Subjunctive Base Verb",
            "explain": "Correct: Mandative subjunctive requires the bare base verb 'obtain' (implicit 'should obtain') after 'urged that'.",
            "jaExplain": "正解: 勧告動詞 urge that に続く仮定法現在として動詞原形 obtain が正解です。"
          },
          {
            "key": "B",
            "text": "obtains",
            "tag": "3rd-Person Indicative Trap",
            "explain": "Wrong: Indicative third-person singular 'obtains' violates both the mandative subjunctive rule and past trigger 'urged'.",
            "jaExplain": "誤り: 三単現 obtains は仮定法現在の原形ルールにも主節の過去時制にも合いません。"
          },
          {
            "key": "C",
            "text": "obtained",
            "tag": "Sequence-of-Tenses Trap",
            "explain": "Wrong: Past simple 'obtained' falsely applies backshifting instead of the mandative subjunctive base form.",
            "jaExplain": "誤り: 時制の一致で過去形にしてしまう定番ミスです。提案・勧告の that 節は原形を使います。"
          },
          {
            "key": "D",
            "text": "obtaining",
            "tag": "Participle Trap",
            "explain": "Wrong: Bare participle 'obtaining' cannot serve as the predicate verb of the 'that'-clause.",
            "jaExplain": "誤り: 分詞 obtaining 単独では that 節の述語動詞になれません。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q06",
        "family": "exp1-p5-06-active-participial-opener",
        "number": 6,
        "part": 5,
        "skill": "p5.participles.active-clause-opener",
        "skillTag": "Sentence-Initial Active Participial Clause (+ Direct Object)",
        "jaSkillTag": "目的語を伴う文頭の能動分詞構文 (V-ing)",
        "errorTag": "Active vs. Passive Opener Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "------- strong commercial demand for electric delivery vans, Hawthorne Motors decided to add a second assembly shift in October.",
        "evidence": "------- strong commercial demand for electric delivery vans, Hawthorne Motors decided",
        "l1Trap": "Many learners memorize that sentence-initial participle questions always take '-ed'. Check TWO clues here: (1) direct object 'strong commercial demand' sits immediately after the blank, and (2) main subject 'Hawthorne Motors' actively anticipates that demand -> active present participle 'Anticipating'.",
        "jaL1Trap": "文頭の分詞構文は常に過去分詞と思い込むと失点します。直後に目的語 strong commercial demand があり、主節の主語 Hawthorne Motors が需要を「見込んで（能動）」いるため、現在分詞 Anticipating が正解です。",
        "chunks": [
          {
            "role": "blank",
            "label": "Active Participle",
            "jaLabel": "能動分詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Participle Direct Object",
            "jaLabel": "分詞の目的語",
            "text": "strong commercial demand for electric delivery vans,"
          },
          {
            "role": "subject",
            "label": "Main Subject (Agent)",
            "jaLabel": "主節主語（動作主）",
            "text": "Hawthorne Motors"
          },
          {
            "role": "verb",
            "label": "Main Verb + Infinitive",
            "jaLabel": "本動詞＋不定詞",
            "text": "decided to add a second assembly shift in October."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Anticipated",
            "tag": "Passive Participle Trap",
            "explain": "Wrong: Passive 'Anticipated' cannot take the direct object 'strong commercial demand' and wrongly makes Hawthorne Motors the thing being anticipated.",
            "jaExplain": "誤り: 過去分詞 Anticipated は直後に目的語を取れず、主語 Hawthorne Motors が「予想される側」になり意味が通りません。"
          },
          {
            "key": "B",
            "text": "Anticipate",
            "tag": "Imperative Verb Trap",
            "explain": "Wrong: Bare imperative verb 'Anticipate' cannot link via a comma to the indicative main clause 'Hawthorne Motors decided...'.",
            "jaExplain": "誤り: 動詞原形（命令形）の Anticipate は、カンマだけで後ろの過去形主節と繋げられません。"
          },
          {
            "key": "C",
            "text": "Anticipating",
            "tag": "Key · Active Present Participle",
            "explain": "Correct: Active participial opener ('Because it anticipated...') taking the direct object 'strong commercial demand' with agent 'Hawthorne Motors'.",
            "jaExplain": "正解: 「強い商用需要を見込んで」と目的語を取り、主語 Hawthorne Motors の能動動作を表す現在分詞 Anticipating です。"
          },
          {
            "key": "D",
            "text": "Anticipation",
            "tag": "Noun Fragment Trap",
            "explain": "Wrong: Bare noun 'Anticipation' without a preposition ('In anticipation of') cannot govern 'strong commercial demand'.",
            "jaExplain": "誤り: 名詞 Anticipation は前置詞なしで直後に名詞句 strong commercial demand を続けることができません。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q07",
        "family": "exp1-p5-07-reduced-passive-postmodifier",
        "number": 7,
        "part": 5,
        "skill": "p5.participles.reduced-passive-modifier",
        "skillTag": "Reduced Passive Relative Clause Without 'by'-Phrase",
        "jaSkillTag": "by句を伴わない受け身の過去分詞後置修飾",
        "errorTag": "Missing-by Passive Participle Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "Any custom cabinetry orders ------- after Friday at 4:00 P.M. will enter the Millstone Woodworking production queue on Monday morning.",
        "evidence": "Any custom cabinetry orders ------- after Friday at 4:00 P.M. will enter",
        "l1Trap": "Spot the main verb 'will enter' first so you do not insert a second finite verb ('place'). Even without a 'by'-phrase, 'orders' receive the action of being placed (no direct object follows the blank) -> passive past participle 'placed' ('which are placed').",
        "jaL1Trap": "後ろの本動詞 will enter を先に見抜けば定動詞 place を除外できます。by句がなくても、直後に目的語がなく「注文（orders）は出される側」なので、受け身の過去分詞 placed が確定します。",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject Head",
            "jaLabel": "主語の核",
            "text": "Any custom cabinetry orders"
          },
          {
            "role": "blank",
            "label": "Passive Participle",
            "jaLabel": "過去分詞後置修飾",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Cutoff Time Phrase",
            "jaLabel": "締切時刻句",
            "text": "after Friday at 4:00 P.M."
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "本動詞",
            "text": "will enter"
          },
          {
            "role": "object",
            "label": "Object + Time",
            "jaLabel": "目的語＋時期",
            "text": "the Millstone Woodworking production queue on Monday morning."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "placing",
            "tag": "Active Participle Trap",
            "explain": "Wrong: Active 'placing' implies the orders themselves are placing something and lacks a direct object.",
            "jaExplain": "誤り: 現在分詞 placing では「注文が何かを置く・発注する」という能動になり、目的語も欠落します。"
          },
          {
            "key": "B",
            "text": "placed",
            "tag": "Key · Passive Past Participle",
            "explain": "Correct: Reduced passive relative clause ('[that are] placed after Friday at 4:00 P.M.') modifying 'custom cabinetry orders'.",
            "jaExplain": "正解: that are が省略された受動の後置修飾で、「金曜午後4時以降に出された注文」を表す過去分詞 placed です。"
          },
          {
            "key": "C",
            "text": "place",
            "tag": "Double Finite Verb Trap",
            "explain": "Wrong: Finite verb 'place' collides with the sentence's main verb 'will enter' without a conjunction.",
            "jaExplain": "誤り: 述語動詞 will enter がすでに存在するため、接続詞なしで定動詞 place は置けません。"
          },
          {
            "key": "D",
            "text": "placement",
            "tag": "Noun Trap",
            "explain": "Wrong: Noun 'placement' creates an ungrammatical double-noun string after plural 'orders'.",
            "jaExplain": "誤り: 複数名詞 orders の直後に名詞 placement を並べても文意・構文ともに成立しません。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q08",
        "family": "exp1-p5-08-until-time-clause-present",
        "number": 8,
        "part": 5,
        "skill": "p5.verbs.time-clause-until",
        "skillTag": "Time Clause ('until') Present Simple for Future",
        "jaSkillTag": "until 節内での現在形（未来代用ルール）",
        "errorTag": "Will Inside Until-Clause Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "The Brookhaven Maritime Museum will not unveil its restored lighthouse lens until the structural engineers ------- the reinforced pedestal.",
        "evidence": "will not unveil its restored lighthouse lens until the structural engineers ------- the reinforced pedestal.",
        "l1Trap": "Main clause 'will not unveil' refers to the future, tempting learners to pick 'will certify'. In adverbial time clauses opened by 'until', 'once', 'when', or 'before', English requires simple present ('certify', matching plural 'engineers').",
        "jaL1Trap": "主節に未来の will not unveil があるため will certify を選びがちですが、until が導く時を表す副詞節では未来のことでも現在形（複数主語 engineers に一致する certify）を使う決まりです。",
        "chunks": [
          {
            "role": "subject",
            "label": "Future Main Clause",
            "jaLabel": "未来の主節",
            "text": "The Brookhaven Maritime Museum will not unveil its restored lighthouse lens"
          },
          {
            "role": "modifier",
            "label": "Time Conjunction",
            "jaLabel": "時の接続詞",
            "text": "until"
          },
          {
            "role": "subject",
            "label": "Plural Clause Subject",
            "jaLabel": "従属節の複数主語",
            "text": "the structural engineers"
          },
          {
            "role": "blank",
            "label": "Present Simple Verb",
            "jaLabel": "現在形動詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Direct Object",
            "jaLabel": "直接目的語",
            "text": "the reinforced pedestal."
          }
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "will certify",
            "tag": "Future-in-Time-Clause Trap",
            "explain": "Wrong: Auxiliary 'will' is ungrammatical inside a future time clause introduced by 'until'.",
            "jaExplain": "誤り: 時の副詞節 until の中では未来助動詞 will を使えません。"
          },
          {
            "key": "B",
            "text": "certified",
            "tag": "Past Tense Mismatch",
            "explain": "Wrong: Past simple 'certified' contradicts the pending future event 'will not unveil'.",
            "jaExplain": "誤り: 過去形 certified は、これからの公開を待つ未来の主節 will not unveil と時制が矛盾します。"
          },
          {
            "key": "C",
            "text": "certifying",
            "tag": "Non-Finite Participle Trap",
            "explain": "Wrong: Present participle 'certifying' cannot serve as the finite verb after subject 'the structural engineers'.",
            "jaExplain": "誤り: 主語 the structural engineers に続く述語動詞が必要なため、分詞 certifying 単独では不可です。"
          },
          {
            "key": "D",
            "text": "certify",
            "tag": "Key · Present Simple Plural",
            "explain": "Correct: Present simple 'certify' agrees with plural subject 'structural engineers' and expresses the future condition inside the 'until' clause.",
            "jaExplain": "正解: 時の副詞節 until 内で未来の完了条件を表し、複数主語に一致する現在形 certify です。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q09",
        "family": "exp1-p5-09-present-perfect-since-anchor",
        "number": 9,
        "part": 5,
        "skill": "p5.verbs.present-perfect-since",
        "skillTag": "Present Perfect Triggered by 'Since + Past Milestone'",
        "jaSkillTag": "Since＋過去の起点に呼応する現在完了形",
        "errorTag": "Past Simple vs. Present Perfect Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "Since launching its online wholesale catalog in 2021, Briarwood Roasters ------- its independent cafe accounts across twelve provinces.",
        "evidence": "Since launching its online wholesale catalog in 2021, Briarwood Roasters ------- its independent cafe accounts",
        "l1Trap": "Seeing the past year '2021' triggers a reflex for past simple 'doubled'. Always check the opening word: 'Since + [past point]' spans from 2021 up to the present, demanding present perfect 'has doubled' (note singular company name 'Briarwood Roasters').",
        "jaL1Trap": "過去の西暦 2021 だけを見て過去形 doubled を選ぶミスが多発します。文頭の Since（2021年以来ずっと現在まで）が起点と現在を結ぶため、現在完了形 has doubled が必須です。",
        "chunks": [
          {
            "role": "modifier",
            "label": "Since + Past Anchor",
            "jaLabel": "過去の起点句",
            "text": "Since launching its online wholesale catalog in 2021,"
          },
          {
            "role": "subject",
            "label": "Company Subject (Singular)",
            "jaLabel": "企業名主語（単数扱い）",
            "text": "Briarwood Roasters"
          },
          {
            "role": "blank",
            "label": "Present Perfect Verb",
            "jaLabel": "現在完了形スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Direct Object + Scope",
            "jaLabel": "目的語＋範囲句",
            "text": "its independent cafe accounts across twelve provinces."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "doubles",
            "tag": "Present Simple Trap",
            "explain": "Wrong: Simple present 'doubles' indicates a routine habit rather than cumulative growth from 2021 to the present.",
            "jaExplain": "誤り: 現在形 doubles は日常的習慣を表し、2021年から現在までの累積成果を示す Since と噛み合いません。"
          },
          {
            "key": "B",
            "text": "doubled",
            "tag": "Past Simple Year Trap",
            "explain": "Wrong: Past simple 'doubled' isolates the action in the past, ignoring the 'Since ...' bridge to the present.",
            "jaExplain": "誤り: 過去形 doubled は過去の一点での出来事を表し、「2021年以来現在まで」という Since の意味と合いません。"
          },
          {
            "key": "C",
            "text": "has doubled",
            "tag": "Key · Present Perfect",
            "explain": "Correct: Present perfect 'has doubled' pairs with 'Since launching... in 2021' and singular firm name 'Briarwood Roasters'.",
            "jaExplain": "正解: Since ... in 2021（過去の起点から現在まで）に呼応し、単数扱いの社名に一致する現在完了形 has doubled です。"
          },
          {
            "key": "D",
            "text": "will double",
            "tag": "Future Tense Trap",
            "explain": "Wrong: Future 'will double' clashes with the cumulative past-to-present span introduced by 'Since launching... in 2021'.",
            "jaExplain": "誤り: 未来形 will double は過去の起点から現在までを述べる Since 句と時制が矛盾します。"
          }
        ]
      },
      {
        "id": "exp1-p5-01-q10",
        "family": "exp1-p5-10-svoc-participial-adj",
        "number": 10,
        "part": 5,
        "skill": "p5.participles.svoc-ing-vs-ed",
        "skillTag": "Object Complement Participial Adjective (find + O + -ing)",
        "jaSkillTag": "第5文型 find + O + C の感情分詞 (-ing vs -ed)",
        "errorTag": "Human Subject -ed Reflex Trap",
        "remedialLessonId": "r5-verbs-participles",
        "sentence": "Crestline Biotech investors found the clinical trial summary remarkably -------, prompting a surge in afternoon trading.",
        "evidence": "found the clinical trial summary remarkably -------",
        "l1Trap": "Japanese learners spot the human subject 'investors' and reflexively pick '-ed' ('encouraged'). In S+V+O+C ('found + [the clinical trial summary] + [complement]'), the complement describes the OBJECT ('summary', a thing that inspires confidence), so active '-ing' ('encouraging') is required.",
        "jaL1Trap": "主語が人の investors なので反射的に encouraged を選びたくなりますが、find + O + C の補語が説明するのは目的語 the clinical trial summary（モノ）です。「報告書が勇気づける内容だ」なので現在分詞形容詞 encouraging が正解です。",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "Crestline Biotech investors"
          },
          {
            "role": "verb",
            "label": "SVOC Verb",
            "jaLabel": "第5文型動詞",
            "text": "found"
          },
          {
            "role": "object",
            "label": "Object (Thing)",
            "jaLabel": "目的語（モノ）",
            "text": "the clinical trial summary"
          },
          {
            "role": "modifier",
            "label": "Degree Adverb",
            "jaLabel": "程度副詞",
            "text": "remarkably"
          },
          {
            "role": "blank",
            "label": "Object Complement (-ing)",
            "jaLabel": "目的格補語スロット",
            "text": "-------,"
          },
          {
            "role": "modifier",
            "label": "Result Participle",
            "jaLabel": "結果の分詞構文",
            "text": "prompting a surge in afternoon trading."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "encouraged",
            "tag": "Human-Feeling -ed Trap",
            "explain": "Wrong: Past participle 'encouraged' describes how people feel, not a quality of an inanimate report ('clinical trial summary').",
            "jaExplain": "誤り: encouraged は人が「勇気づけられた」感情を表し、無生物の目的語 summary の性質には使えません。"
          },
          {
            "key": "B",
            "text": "encouraging",
            "tag": "Key · Object-Describing -ing",
            "explain": "Correct: Participial adjective 'encouraging' describes the object 'the clinical trial summary' as inspiring confidence.",
            "jaExplain": "正解: 「臨床試験の概要が非常に心強い（希望の持てる）内容である」と目的語を説明する形容詞 encouraging です。"
          },
          {
            "key": "C",
            "text": "encourage",
            "tag": "Base Verb Trap",
            "explain": "Wrong: Base verb 'encourage' cannot follow degree adverb 'remarkably' as an object complement after 'found'.",
            "jaExplain": "誤り: 動詞原形 encourage は程度副詞 remarkably の後ろの補語には置けません。"
          },
          {
            "key": "D",
            "text": "encouragement",
            "tag": "Noun Trap",
            "explain": "Wrong: Degree adverb 'remarkably' modifies an adjective, not the abstract noun 'encouragement'.",
            "jaExplain": "誤り: 程度副詞 remarkably は名詞 encouragement を修飾できません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p5-exp-02",
    "section": "reading",
    "part": 5,
    "difficulty": "730-990",
    "targetSeconds": 200,
    "title": "Part 5 Expansion 2: Connectors, Prepositions, Determiners & Workplace Polysemy",
    "jaTitle": "Part 5 拡充演習2: 接続詞・前置詞・限定詞・ビジネス多義語",
    "summary": "Ten unseen 730-990 Part 5 items (20s target each) targeting the preposition-conjunction-adverb matrix, spatial prepositions, comparative pronouns, quantifier agreement, transitive verbs, and high-frequency workplace polysemy.",
    "jaSummary": "730-990点レベルの新作10問。前置詞・接続詞・接続副詞の3列マトリクス、空間前置詞、比較代名詞、数量限定詞の一致、他動詞の語法、頻出ビジネス多義語を実戦形式で鍛えます。",
    "remedialLessonId": "r5-prep-conj-matrix",
    "kind": "part5",
    "items": [
      {
        "id": "exp1-p5-02-q01",
        "family": "exp1-p5-02-owing-to-causal-prep",
        "number": 1,
        "part": 5,
        "skill": "p5.connectors.prep-vs-conj-cause",
        "skillTag": "Causal Preposition ('Owing to') vs. Conjunctions",
        "jaSkillTag": "理由の前置詞句 Owing to と接続詞の識別",
        "errorTag": "Preposition vs. Conjunction Matrix Trap",
        "remedialLessonId": "r5-prep-conj-matrix",
        "sentence": "------- unseasonably heavy snowfall along the mountain pass, Granite Peak Freight rerouted all Tuesday timber shipments via the southern highway.",
        "evidence": "------- unseasonably heavy snowfall along the mountain pass,",
        "l1Trap": "Check the structure before the comma: 'unseasonably heavy snowfall along the mountain pass' is a NOUN PHRASE with NO finite verb. Conjunctions ('Because', 'Although', 'Whereas') require a full subject + verb clause, leaving only the causal preposition 'Owing to'.",
        "jaL1Trap": "カンマの前を確認すると unseasonably heavy snowfall along the mountain pass は動詞を含まない名詞句です。節(S+V)を取る接続詞 Because / Although / Whereas はすべて文法的に除外され、前置詞句 Owing to が確定します。",
        "chunks": [
          {
            "role": "blank",
            "label": "Causal Preposition",
            "jaLabel": "理由の前置詞句",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Noun Phrase (No Verb)",
            "jaLabel": "名詞句（動詞なし）",
            "text": "unseasonably heavy snowfall along the mountain pass,"
          },
          {
            "role": "subject",
            "label": "Main Subject",
            "jaLabel": "主節の主語",
            "text": "Granite Peak Freight"
          },
          {
            "role": "verb",
            "label": "Main Verb + Object",
            "jaLabel": "本動詞＋目的語",
            "text": "rerouted all Tuesday timber shipments via the southern highway."
          }
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Because",
            "tag": "Causal Conjunction Trap",
            "explain": "Wrong: Subordinating conjunction 'Because' requires a full clause with a verb (e.g., 'Because heavy snow fell'), not a bare noun phrase.",
            "jaExplain": "誤り: 接続詞 Because は後ろに S+V の節が必要であり、名詞句 snowfall の前には置けません。"
          },
          {
            "key": "B",
            "text": "Although",
            "tag": "Concessive Conjunction Trap",
            "explain": "Wrong: Requires a full S+V clause and introduces contrast rather than the cause for rerouting trucks.",
            "jaExplain": "誤り: 接続詞のため名詞句を取れず、さらに逆接の意味も文脈と合いません。"
          },
          {
            "key": "C",
            "text": "Whereas",
            "tag": "Contrast Conjunction Trap",
            "explain": "Wrong: Contrast conjunction 'Whereas' requires a subject-verb clause and does not express cause.",
            "jaExplain": "誤り: 対比の接続詞 Whereas は節を必要とし、迂回の理由を表す意味にもなりません。"
          },
          {
            "key": "D",
            "text": "Owing to",
            "tag": "Key · Causal Preposition",
            "explain": "Correct: Formal causal preposition ('Owing to' = because of) governing the noun phrase 'unseasonably heavy snowfall'.",
            "jaExplain": "正解: 「〜のために」と名詞句を導くフォーマルな理由の前置詞句 Owing to が正解です。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q02",
        "family": "exp1-p5-02-unless-conditional-conj",
        "number": 2,
        "part": 5,
        "skill": "p5.connectors.unless-vs-without",
        "skillTag": "Negative Conditional Conjunction ('Unless') vs. Prepositions",
        "jaSkillTag": "否定条件の接続詞 Unless と前置詞・副詞の識別",
        "errorTag": "Without vs. Unless Clause Trap",
        "remedialLessonId": "r5-prep-conj-matrix",
        "sentence": "------- the municipal zoning board grants a height variance next Tuesday, Thornhill Developers will have to scale back the rooftop terrace.",
        "evidence": "------- the municipal zoning board grants a height variance next Tuesday,",
        "l1Trap": "Notice the complete clause 'the municipal zoning board [S] grants [V] a height variance'. Prepositions ('Without', 'Except') cannot govern a finite clause, and conjunctive adverb 'Otherwise' cannot open a subordinate clause before a main clause -> only 'Unless' (= if ... not) fits.",
        "jaL1Trap": "直後に主語＋動詞（the municipal zoning board grants ...）の完全な節が続いています。前置詞 Without / Except や副詞 Otherwise は従属節を導けないため、否定条件の接続詞 Unless のみが文法的に成立します。",
        "chunks": [
          {
            "role": "blank",
            "label": "Conditional Conjunction",
            "jaLabel": "条件の接続詞",
            "text": "-------"
          },
          {
            "role": "subject",
            "label": "Subordinate Subject",
            "jaLabel": "従属節の主語",
            "text": "the municipal zoning board"
          },
          {
            "role": "verb",
            "label": "Subordinate Verb + Obj",
            "jaLabel": "従属節の動詞＋目的語",
            "text": "grants a height variance next Tuesday,"
          },
          {
            "role": "subject",
            "label": "Main Clause",
            "jaLabel": "主節（帰結）",
            "text": "Thornhill Developers will have to scale back the rooftop terrace."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Unless",
            "tag": "Key · Negative Conditional Conjunction",
            "explain": "Correct: Subordinating conjunction 'Unless' (= if not) introduces the finite clause 'the municipal zoning board grants a height variance'.",
            "jaExplain": "正解: 「もし〜しない限り」と S+V の条件節を導く従属接続詞 Unless が正解です。"
          },
          {
            "key": "B",
            "text": "Without",
            "tag": "Preposition Trap",
            "explain": "Wrong: Preposition 'Without' takes a noun or gerund ('Without a variance'), not a finite S+V clause.",
            "jaExplain": "誤り: 前置詞 Without の後ろには名詞や動名詞しか置けず、S+V の節は続けられません。"
          },
          {
            "key": "C",
            "text": "Except",
            "tag": "Preposition Trap",
            "explain": "Wrong: 'Except' cannot open a conditional finite clause without 'that' and does not convey 'if not'.",
            "jaExplain": "誤り: Except は条件節の接続詞として「〜しない限り」の意味で使えません。"
          },
          {
            "key": "D",
            "text": "Otherwise",
            "tag": "Conjunctive Adverb Trap",
            "explain": "Wrong: Adverb 'Otherwise' links back to a preceding sentence; it cannot introduce an initial subordinate clause before a comma.",
            "jaExplain": "誤り: 副詞 Otherwise は前文を受けて「さもなければ」と繋ぐ語であり、文頭の従属節を導けません。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q03",
        "family": "exp1-p5-02-semicolon-consequently",
        "number": 3,
        "part": 5,
        "skill": "p5.connectors.semicolon-conjunctive-adverb",
        "skillTag": "Semicolon + Cause-Effect Conjunctive Adverb ('consequently')",
        "jaSkillTag": "セミコロン＋カンマ間の因果接続副詞 (consequently)",
        "errorTag": "Semicolon Adverb vs. Conjunction Trap",
        "remedialLessonId": "r5-prep-conj-matrix",
        "sentence": "Two of the three high-speed offset presses at Sandstone Printworks require spindle replacements; -------, turnaround times for glossy brochures have been extended by forty-eight hours.",
        "evidence": "require spindle replacements; -------, turnaround times for glossy brochures have been extended",
        "l1Trap": "Punctuation frame '; -------,' immediately eliminates subordinating conjunctions ('because', 'although') and prepositions ('despite'). Only a conjunctive adverb fits, and machine repairs -> longer turnaround times is a direct cause-effect link ('consequently').",
        "jaL1Trap": "セミコロン(;)とカンマ(,)に挟まれた位置には接続詞 because / although や前置詞 despite は置けません。接続副詞かつ「印刷機の部品交換→納期延長」の因果関係を表す consequently が唯一の正解です。",
        "chunks": [
          {
            "role": "subject",
            "label": "Clause 1 (Cause)",
            "jaLabel": "第1独立節（原因）",
            "text": "Two of the three high-speed offset presses at Sandstone Printworks require spindle replacements;"
          },
          {
            "role": "blank",
            "label": "Conjunctive Adverb",
            "jaLabel": "因果の接続副詞",
            "text": "-------,"
          },
          {
            "role": "subject",
            "label": "Clause 2 Subject",
            "jaLabel": "第2節の主語",
            "text": "turnaround times for glossy brochures"
          },
          {
            "role": "verb",
            "label": "Clause 2 Verb (Result)",
            "jaLabel": "第2節の動詞（結果）",
            "text": "have been extended by forty-eight hours."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "because",
            "tag": "Conjunction Punctuation Trap",
            "explain": "Wrong: Subordinating conjunction 'because' cannot stand parenthetically between a semicolon and a comma, and reverses cause and effect.",
            "jaExplain": "誤り: 接続詞 because はセミコロンとカンマの間に独立して置けず、因果の向きも逆になります。"
          },
          {
            "key": "B",
            "text": "despite",
            "tag": "Preposition Trap",
            "explain": "Wrong: Preposition 'despite' requires an immediate noun phrase object and expresses contrast rather than consequence.",
            "jaExplain": "誤り: 前置詞 despite は直後に名詞句が必要で、逆接の意味も文脈と合いません。"
          },
          {
            "key": "C",
            "text": "consequently",
            "tag": "Key · Result Conjunctive Adverb",
            "explain": "Correct: Conjunctive adverb fitting '; consequently,' to connect equipment downtime to the resulting 48-hour delivery extension.",
            "jaExplain": "正解: セミコロンとカンマの間で「その結果として」と原因から結果を導く接続副詞 consequently です。"
          },
          {
            "key": "D",
            "text": "although",
            "tag": "Concessive Conjunction Trap",
            "explain": "Wrong: Subordinating conjunction 'although' cannot sit in a '; -------,' slot and introduces contrast instead of result.",
            "jaExplain": "誤り: 従属接続詞 although はこの句読点構造に当てはまらず、逆接の意味も不適です。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q04",
        "family": "exp1-p5-02-spatial-prep-throughout",
        "number": 4,
        "part": 5,
        "skill": "p5.prepositions.spatial-throughout",
        "skillTag": "Spatial Coverage Preposition ('throughout' + Singular System)",
        "jaSkillTag": "全体への広がりを表す前置詞 throughout",
        "errorTag": "Among/Between Singular Noun Trap",
        "remedialLessonId": "r5-prep-conj-matrix",
        "sentence": "Clearstream Water Systems plans to deploy smart leak-detection valves ------- its entire northern pipeline network over the next eighteen months.",
        "evidence": "deploy smart leak-detection valves ------- its entire northern pipeline network",
        "l1Trap": "Look at the object noun: 'its entire northern pipeline network' is a SINGULAR spatial area. 'Between' and 'among' require plural or paired objects, while 'until' is strictly temporal. Only 'throughout' means 'across every part of' a singular region or system.",
        "jaL1Trap": "目的語 its entire northern pipeline network は単数の広がり（管網全体）です。複数対象が要る between / among や時間専用の until は使えず、「〜の隅々・全体にわたって」を表す throughout が正解です。",
        "chunks": [
          {
            "role": "subject",
            "label": "Subject + Verb",
            "jaLabel": "主語＋動詞",
            "text": "Clearstream Water Systems plans to deploy"
          },
          {
            "role": "object",
            "label": "Direct Object",
            "jaLabel": "直接目的語",
            "text": "smart leak-detection valves"
          },
          {
            "role": "blank",
            "label": "Coverage Preposition",
            "jaLabel": "空間全体の前置詞",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Singular Network Area",
            "jaLabel": "単数の対象エリア",
            "text": "its entire northern pipeline network"
          },
          {
            "role": "modifier",
            "label": "Timeline",
            "jaLabel": "期間",
            "text": "over the next eighteen months."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "between",
            "tag": "Paired-Object Preposition Trap",
            "explain": "Wrong: 'Between' requires two distinct endpoints or a plural object, not a single noun phrase 'its entire northern pipeline network'.",
            "jaExplain": "誤り: between は2点間や複数対象を必要とし、単数名詞 network の前には置けません。"
          },
          {
            "key": "B",
            "text": "throughout",
            "tag": "Key · Spatial Coverage Preposition",
            "explain": "Correct: 'Throughout' expresses distribution across every part of a singular geographic or infrastructure system ('throughout its entire northern pipeline network').",
            "jaExplain": "正解: 「北部パイプライン網の全域にわたって」という空間的な広がりを表す throughout が正解です。"
          },
          {
            "key": "C",
            "text": "among",
            "tag": "Plural-Group Preposition Trap",
            "explain": "Wrong: 'Among' requires a plural countable noun or collective group of members, not a singular network.",
            "jaExplain": "誤り: among は3つ以上の複数名詞の間を指す前置詞であり、単数名詞 network の前には置けません。"
          },
          {
            "key": "D",
            "text": "until",
            "tag": "Temporal-Only Preposition Trap",
            "explain": "Wrong: 'Until' denotes a time boundary and cannot govern a physical location ('pipeline network').",
            "jaExplain": "誤り: until は時間の終点専用の前置詞で、物理的な場所・設備網には使えません。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q05",
        "family": "exp1-p5-02-demonstrative-those-of",
        "number": 5,
        "part": 5,
        "skill": "p5.determiners.comparative-those-of",
        "skillTag": "Demonstrative Pronoun 'those of' in Plural Comparisons",
        "jaSkillTag": "比較対象を受ける複数指示代名詞 those of",
        "errorTag": "That vs. Those Number Trap",
        "remedialLessonId": "r5-transitivity-nouns",
        "sentence": "The thermal efficiency ratings of Ironwood's latest heat exchangers significantly surpass ------- of earlier commercial models.",
        "evidence": "The thermal efficiency ratings of Ironwood's latest heat exchangers significantly surpass ------- of earlier commercial models.",
        "l1Trap": "Find the exact head noun being compared: plural 'ratings' ('The thermal efficiency ratings ... surpass [the ratings] of earlier commercial models'). Use 'those of' for plural antecedents and 'that of' only for singular/uncountable ones; personal pronouns 'them' and 'they' cannot take an 'of'-phrase.",
        "jaL1Trap": "比較されている主語の核は複数名詞 ratings です。後ろの of earlier commercial models と結んで複数名詞を受けられるのは指示代名詞 those のみ（単数なら that、人称代名詞 them / they は of で後置修飾不可）。",
        "chunks": [
          {
            "role": "subject",
            "label": "Plural Comparison Subject",
            "jaLabel": "比較主語（複数）",
            "text": "The thermal efficiency ratings of Ironwood's latest heat exchangers"
          },
          {
            "role": "verb",
            "label": "Adverb + Verb",
            "jaLabel": "副詞＋比較動詞",
            "text": "significantly surpass"
          },
          {
            "role": "blank",
            "label": "Plural Demonstrative",
            "jaLabel": "複数指示代名詞スロット",
            "text": "-------"
          },
          {
            "role": "modifier",
            "label": "Comparison Prepositional Phrase",
            "jaLabel": "比較対象の後置修飾",
            "text": "of earlier commercial models."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "those",
            "tag": "Key · Plural Demonstrative",
            "explain": "Correct: 'Those of' stands in for the plural noun 'the thermal efficiency ratings' to create a parallel comparison.",
            "jaExplain": "正解: 複数名詞 ratings を受け、of earlier commercial models で後置修飾できる指示代名詞 those です。"
          },
          {
            "key": "B",
            "text": "that",
            "tag": "Singular Demonstrative Trap",
            "explain": "Wrong: Singular 'that of' fails number agreement with the plural subject head 'ratings'.",
            "jaExplain": "誤り: that は単数名詞・不可算名詞を受ける代名詞であり、複数名詞 ratings と数が一致しません。"
          },
          {
            "key": "C",
            "text": "them",
            "tag": "Personal Pronoun Trap",
            "explain": "Wrong: Personal object pronoun 'them' cannot be post-modified by 'of earlier commercial models'.",
            "jaExplain": "誤り: 人称代名詞 them は後ろから of〜 で修飾する比較構文に使えません。"
          },
          {
            "key": "D",
            "text": "they",
            "tag": "Subject Pronoun Trap",
            "explain": "Wrong: Subject pronoun 'they' cannot serve as the object of 'surpass' or take an 'of'-modifier.",
            "jaExplain": "誤り: 主格の they は他動詞 surpass の目的語になれず、of〜 も続けられません。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q06",
        "family": "exp1-p5-02-quantifier-each-of",
        "number": 6,
        "part": 5,
        "skill": "p5.determiners.each-of-vs-every",
        "skillTag": "Pronominal Quantifier 'Each of the' vs. 'Every'",
        "jaSkillTag": "前置詞 of を取れる代名詞限定詞 Each vs Every",
        "errorTag": "Every-of Ungrammatical Trap",
        "remedialLessonId": "r5-transitivity-nouns",
        "sentence": "------- of the four shortlisted architectural studios submitted a scale timber model for the Riverbend Civic Plaza competition.",
        "evidence": "------- of the four shortlisted architectural studios submitted",
        "l1Trap": "Japanese learners often confuse 'each' and 'every' because both mean 'それぞれ・すべての'. Crucially, 'every' is ONLY a determiner before a noun ('every studio') and can NEVER precede 'of' (*'Every of the four'). Only 'Each' functions as a pronoun before 'of the + plural noun'.",
        "jaL1Trap": "each も every も「それぞれの」と訳せますが、every は名詞の直前にしか置けない限定詞であり *Every of the〜 は完全な非文です。of the＋複数名詞の前に置ける代名詞用法を持つ Each が正解です。",
        "chunks": [
          {
            "role": "blank",
            "label": "Quantifier Pronoun",
            "jaLabel": "数量代名詞スロット",
            "text": "-------"
          },
          {
            "role": "subject",
            "label": "Partitive Phrase",
            "jaLabel": "部分を表す of 句",
            "text": "of the four shortlisted architectural studios"
          },
          {
            "role": "verb",
            "label": "Main Verb",
            "jaLabel": "本動詞",
            "text": "submitted"
          },
          {
            "role": "object",
            "label": "Direct Object + Purpose",
            "jaLabel": "目的語＋目的句",
            "text": "a scale timber model for the Riverbend Civic Plaza competition."
          }
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Every",
            "tag": "Determiner-Only Trap",
            "explain": "Wrong: 'Every' is a determiner only and cannot stand directly before 'of' (requires 'Every one of').",
            "jaExplain": "誤り: Every は名詞の直前専用であり、後ろに of を直接続けることはできません（Every one of が必要）。"
          },
          {
            "key": "B",
            "text": "Almost",
            "tag": "Adverb-as-Subject Trap",
            "explain": "Wrong: Adverb 'Almost' cannot serve as a pronoun head before 'of the four shortlisted architectural studios'.",
            "jaExplain": "誤り: 副詞 Almost は単独で of the〜 の主語名詞句の核にはなれません（Almost all of が必要）。"
          },
          {
            "key": "C",
            "text": "Entire",
            "tag": "Adjective-Only Trap",
            "explain": "Wrong: Adjective 'Entire' must precede a singular noun ('the entire studio'), never 'of the four...'.",
            "jaExplain": "誤り: 形容詞 Entire は単数名詞の前に置く語であり、of〜 の前に代名詞として置けません。"
          },
          {
            "key": "D",
            "text": "Each",
            "tag": "Key · Pronominal Quantifier",
            "explain": "Correct: 'Each' works as a pronoun in the partitive frame 'Each of the + [plural noun]' to refer to all four studios individually.",
            "jaExplain": "正解: Each of the＋複数名詞の形で「最終候補に残った4事務所のそれぞれが」を表す Each が正解です。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q07",
        "family": "exp1-p5-02-transitive-notify-person-of",
        "number": 7,
        "part": 5,
        "skill": "p5.transitivity.notify-person-of",
        "skillTag": "Verb Frame: 'notify [Person] of [Fact]' vs. 'explain/announce'",
        "jaSkillTag": "notify [人] of [事柄] の他動詞語法",
        "errorTag": "Explain/Announce Person-Object Trap",
        "remedialLessonId": "r5-transitivity-nouns",
        "sentence": "Before the summer tourism surge begins, Bluebell Ferry Lines will ------- all pass holders of the revised weekend boarding cutoff.",
        "evidence": "will ------- all pass holders of the revised weekend boarding cutoff.",
        "l1Trap": "Look right after the blank: '[all pass holders] (PERSON) + of + [the revised weekend boarding cutoff] (THING)'. Verbs like 'explain', 'announce', and 'state' NEVER take a human direct object (*'announce pass holders of'). Only 'notify' (like 'inform' and 'remind') fits '[Verb] + [Person] + of + [Thing]'.",
        "jaL1Trap": "空欄の後ろが「人(all pass holders) + of + 事柄」の構造になっている点に注目します。explain / announce / state は直後に人を目的語に取れないため、「人に〜を通知する」の notify [人] of [事柄] が唯一の正解です。",
        "chunks": [
          {
            "role": "modifier",
            "label": "Time Clause",
            "jaLabel": "時の副詞節",
            "text": "Before the summer tourism surge begins,"
          },
          {
            "role": "subject",
            "label": "Subject + Modal",
            "jaLabel": "主語＋助動詞",
            "text": "Bluebell Ferry Lines will"
          },
          {
            "role": "blank",
            "label": "Verb (+ Person + of)",
            "jaLabel": "動詞スロット（人+of）",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Human Direct Object",
            "jaLabel": "人の直接目的語",
            "text": "all pass holders"
          },
          {
            "role": "modifier",
            "label": "Of-Complement",
            "jaLabel": "内容を表すof句",
            "text": "of the revised weekend boarding cutoff."
          }
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "explain",
            "tag": "No-Person-Object Trap",
            "explain": "Wrong: 'Explain' takes the topic as its direct object ('explain [the cutoff] to [pass holders]'), never a person plus 'of'.",
            "jaExplain": "誤り: explain は事柄を目的語に取り（explain 事柄 to 人）、直後に人＋of を置けません。"
          },
          {
            "key": "B",
            "text": "notify",
            "tag": "Key · notify [Person] of [Fact]",
            "explain": "Correct: Standard business verb frame 'notify [someone] of [something]' cleanly matches 'all pass holders of the revised weekend boarding cutoff'.",
            "jaExplain": "正解: notify [人] of [事柄]（人に〜を正式に通知する）の語法に完全一致する notify です。"
          },
          {
            "key": "C",
            "text": "announce",
            "tag": "No-Person-Object Trap",
            "explain": "Wrong: 'Announce' takes a fact or decision as direct object ('announce the cutoff to pass holders'), not a person followed by 'of'.",
            "jaExplain": "誤り: announce も発表内容を目的語に取る動詞であり、人を直接目的語にできません。"
          },
          {
            "key": "D",
            "text": "state",
            "tag": "No-Person-Object Trap",
            "explain": "Wrong: 'State' takes a proposition or detail ('state the cutoff'), never a human object with 'of'.",
            "jaExplain": "誤り: state は事実や見解を目的語に取り、人＋of の構文は作れません。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q08",
        "family": "exp1-p5-02-polysemy-field-questions",
        "number": 8,
        "part": 5,
        "skill": "p5.polysemy.field-questions",
        "skillTag": "Workplace Polysemy: 'field' (= Answer Incoming Questions)",
        "jaSkillTag": "ビジネス多義語 field（質問・問い合わせに対応する）",
        "errorTag": "Primary-Gloss Polysemy Trap (field)",
        "remedialLessonId": "r0-polysemy-collocations",
        "sentence": "During the upcoming safety briefing, two senior engineers from Windermere Robotics will be on hand to ------- technical questions from reporters.",
        "evidence": "will be on hand to ------- technical questions from reporters.",
        "l1Trap": "Most learners know 'field' only as a noun meaning '分野・野原'. In TOEIC workplace English, the transitive verb 'field [questions / calls / inquiries]' is a high-frequency business collocation meaning 'handle or answer incoming questions on the spot'.",
        "jaL1Trap": "field を名詞の「分野・野原」だけで覚えていると選べない問題です。ビジネス英語では他動詞 field questions / inquiries / calls で「（飛んでくる質問や問い合わせを）さばく・対応する」という意味になります。",
        "chunks": [
          {
            "role": "modifier",
            "label": "Event Phrase",
            "jaLabel": "場面句",
            "text": "During the upcoming safety briefing,"
          },
          {
            "role": "subject",
            "label": "Subject",
            "jaLabel": "主語",
            "text": "two senior engineers from Windermere Robotics"
          },
          {
            "role": "verb",
            "label": "Be + Idiom",
            "jaLabel": "待機表現",
            "text": "will be on hand to"
          },
          {
            "role": "blank",
            "label": "Polysemous Verb",
            "jaLabel": "多義語他動詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Direct Object",
            "jaLabel": "直接目的語",
            "text": "technical questions from reporters."
          }
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "field",
            "tag": "Key · Workplace Polysemy",
            "explain": "Correct: Business verb 'field questions' means to receive and answer incoming questions directly during a briefing or media session.",
            "jaExplain": "正解: field questions（記者からの技術的な質問にその場で対応・回答する）という定番のビジネス多義語用法です。"
          },
          {
            "key": "B",
            "text": "confer",
            "tag": "Intransitive / Wrong Sense Trap",
            "explain": "Wrong: 'Confer' means to consult ('confer with') or formally grant an award/title ('confer a degree'), not answer reporters' questions.",
            "jaExplain": "誤り: confer は「協議する(confer with)」や「学位を授与する」の意味で、質問への対応には使えません。"
          },
          {
            "key": "C",
            "text": "retain",
            "tag": "Meaning Mismatch Trap",
            "explain": "Wrong: 'Retain' means to keep possession of or hire on retainer ('retain records / counsel'), not answer questions.",
            "jaExplain": "誤り: retain は「保持する・顧問契約する」という意味で、質問に答える文脈に合いません。"
          },
          {
            "key": "D",
            "text": "deposit",
            "tag": "Domain Mismatch Trap",
            "explain": "Wrong: 'Deposit' means to place funds in a bank or set objects down, which cannot collocate with 'technical questions'.",
            "jaExplain": "誤り: deposit は「預金する・置く」の意味であり、質問を目的語に取れません。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q09",
        "family": "exp1-p5-02-polysemy-posted-gain",
        "number": 9,
        "part": 5,
        "skill": "p5.polysemy.post-financial-gain",
        "skillTag": "Workplace Polysemy: 'post' (= Report Financial Gains)",
        "jaSkillTag": "ビジネス多義語 post（業績・増収を記録・計上する）",
        "errorTag": "Primary-Gloss Polysemy Trap (post)",
        "remedialLessonId": "r0-polysemy-collocations",
        "sentence": "Meadowlark Specialty Foods ------- a fourteen-percent gain in quarterly export sales even after regional port tariffs rose in May.",
        "evidence": "Meadowlark Specialty Foods ------- a fourteen-percent gain in quarterly export sales",
        "l1Trap": "Beyond 'mail a letter' or 'put on a bulletin board', corporate financial English routinely uses 'post [a profit / a loss / a 14% gain]' to mean 'officially record or report earnings results'.",
        "jaL1Trap": "post は「郵送する・掲示する」だけでなく、決算・業績記事では post a profit / loss / gain で「利益・増加を記録（計上）する」という超頻出のビジネス表現になります。",
        "chunks": [
          {
            "role": "subject",
            "label": "Company Subject",
            "jaLabel": "企業主語",
            "text": "Meadowlark Specialty Foods"
          },
          {
            "role": "blank",
            "label": "Financial Verb",
            "jaLabel": "業績計上動詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Financial Result Object",
            "jaLabel": "業績結果の目的語",
            "text": "a fourteen-percent gain in quarterly export sales"
          },
          {
            "role": "modifier",
            "label": "Concessive Clause",
            "jaLabel": "譲歩節",
            "text": "even after regional port tariffs rose in May."
          }
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "billed",
            "tag": "Accounting Verb Trap",
            "explain": "Wrong: 'Bill' means to invoice a client for charges ('billed the client $500'), not report a percentage gain in export sales.",
            "jaExplain": "誤り: billed は顧客に代金を「請求した」の意味で、売上の14%増を計上する意味にはなりません。"
          },
          {
            "key": "B",
            "text": "settled",
            "tag": "Payment / Dispute Trap",
            "explain": "Wrong: 'Settle' means to pay off an invoice or resolve a legal dispute, not record a 14-percent sales gain.",
            "jaExplain": "誤り: settled は請求書の決済や紛争の解決を意味し、売上増の記録には使えません。"
          },
          {
            "key": "C",
            "text": "enrolled",
            "tag": "Registration Verb Trap",
            "explain": "Wrong: 'Enroll' refers to registering participants in a course or benefits plan, never achieving a sales gain.",
            "jaExplain": "誤り: enrolled は講座や制度への「登録」を表す動詞であり、売上の伸びを目的語には取れません。"
          },
          {
            "key": "D",
            "text": "posted",
            "tag": "Key · Financial Polysemy",
            "explain": "Correct: Standard financial collocation 'posted a fourteen-percent gain' (= officially recorded/reported a 14% increase).",
            "jaExplain": "正解: 四半期輸出売上の14%増を「記録・計上した」を意味する金融・決算表現 posted が正解です。"
          }
        ]
      },
      {
        "id": "exp1-p5-02-q10",
        "family": "exp1-p5-02-polysemy-honor-warranty",
        "number": 10,
        "part": 5,
        "skill": "p5.polysemy.honor-warranty",
        "skillTag": "Workplace Polysemy: 'honor' (= Fulfill a Warranty/Contract)",
        "jaSkillTag": "ビジネス多義語 honor（保証・契約・クーポンを履行する）",
        "errorTag": "Primary-Gloss Polysemy Trap (honor)",
        "remedialLessonId": "r0-polysemy-collocations",
        "sentence": "Following the merger, Bayswater Kitchen Appliances announced that it will continue to ------- all ten-year motor warranties issued under the former brand name.",
        "evidence": "will continue to ------- all ten-year motor warranties issued under the former brand name.",
        "l1Trap": "In everyday school English, 'honor' means 'praise or respect a person'. In commercial TOEIC contexts, 'honor [a warranty / a coupon / an agreement / a reservation]' is the standard verb meaning 'accept and fulfill an obligation'.",
        "jaL1Trap": "honor は「敬意を表する・表彰する」だけでなく、TOEICの商業文脈では honor a warranty / coupon / reservation で「（保証・割引券・予約を）有効なものとして受け入れる・履行する」という意味で頻出します。",
        "chunks": [
          {
            "role": "modifier",
            "label": "Time Phrase",
            "jaLabel": "時期句",
            "text": "Following the merger,"
          },
          {
            "role": "subject",
            "label": "Subject + Verb",
            "jaLabel": "主語＋伝達動詞",
            "text": "Bayswater Kitchen Appliances announced that"
          },
          {
            "role": "verb",
            "label": "Infinitive Verb Frame",
            "jaLabel": "不定詞枠",
            "text": "it will continue to"
          },
          {
            "role": "blank",
            "label": "Commercial Verb",
            "jaLabel": "商業履行動詞スロット",
            "text": "-------"
          },
          {
            "role": "object",
            "label": "Obligation Object",
            "jaLabel": "保証・義務の目的語",
            "text": "all ten-year motor warranties issued under the former brand name."
          }
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "credit",
            "tag": "Financial-Account Trap",
            "explain": "Wrong: 'Credit' means to add money to an account or attribute achievement, not fulfill existing product warranties.",
            "jaExplain": "誤り: credit は口座に入金・返金計上する、あるいは功績を認める意味であり、製品保証を引き続き履行する動詞にはなりません。"
          },
          {
            "key": "B",
            "text": "assign",
            "tag": "Allocation Verb Trap",
            "explain": "Wrong: 'Assign' means to delegate a task or seat to someone, not uphold warranties after a merger.",
            "jaExplain": "誤り: assign は業務や座席を「割り当てる」意味で、保証書の履行には不適です。"
          },
          {
            "key": "C",
            "text": "honor",
            "tag": "Key · Commercial Polysemy",
            "explain": "Correct: 'Honor warranties' is the exact commercial collocation meaning to recognize and fulfill all existing warranty commitments.",
            "jaExplain": "正解: 旧ブランド発行の10年モーター保証を引き続き「有効として履行する」を表す定番動詞 honor です。"
          },
          {
            "key": "D",
            "text": "refer",
            "tag": "Direction Verb Trap",
            "explain": "Wrong: 'Refer' means to direct a person to another resource ('refer customers to support'), not uphold product warranties.",
            "jaExplain": "誤り: refer は人や案件を別の窓口へ「紹介・回送する」意味であり、保証を履行する文脈と合いません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p6-exp-01",
    "section": "reading",
    "part": 6,
    "difficulty": "650-860",
    "targetSeconds": 120,
    "title": "Part 6 Expansion 1: Client Service Announcement (Clearstream Business Banking)",
    "jaTitle": "Part 6 拡充演習1: 法人顧客向けサービス変更案内（時制・語彙派生・双方向文挿入・接続副詞）",
    "summary": "Complete a 4-blank commercial banking client announcement (Q1-Q4) testing release-date tense alignment, derivational noun precision, bidirectional sentence insertion, and discourse transition logic.",
    "jaSummary": "法人銀行の外貨送金ポータル刷新案内（全4空所）で、発信日に基づく時制判定・名詞派生・前後2文の双方向アンカー文挿入・接続副詞の論理判定を実践します。",
    "remedialLessonId": "r6-bidirectional-insertion",
    "kind": "part6",
    "family": "exp1-p6-clearstream-wire-portal",
    "range": [
      1,
      4
    ],
    "doc": {
      "docType": "PART 6 · CLIENT SERVICE ANNOUNCEMENT",
      "title": "Upcoming Upgrade to the Clearstream Multi-Currency Wire Settlement Portal",
      "meta": [
        [
          "From",
          "Client Operations Division, Clearstream Business Banking"
        ],
        [
          "To",
          "Commercial Treasury & Accounts Payable Subscribers"
        ],
        [
          "Date",
          "August 10"
        ],
        [
          "Notice ID",
          "CBB-8402"
        ]
      ],
      "paragraphs": [
        [
          "Dear Valued Client,"
        ],
        [
          "To deliver faster international settlement and real-time exchange-rate tracking, Clearstream Business Banking ",
          {
            "blank": 1
          },
          " all commercial treasury accounts to our upgraded Wire Settlement Portal on September 1. Once the migration goes live, cross-border transfers in fourteen major currencies will clear within two business hours instead of the previous one-day processing cycle."
        ],
        [
          "Our systems engineers have scheduled the backend cutover for Sunday, August 31, between 1:00 A.M. and 4:00 A.M., ensuring minimal ",
          {
            "blank": 2
          },
          " to scheduled vendor disbursements and recurring payroll batches. All saved beneficiary profiles and dual-approval workflows will transfer automatically."
        ],
        [
          {
            "cohesion": "backward",
            "text": "Commercial account holders who execute more than fifty overseas transfers per month will automatically be paired with a dedicated treasury liaison."
          },
          " ",
          {
            "blank": 3
          },
          " ",
          {
            "cohesion": "forward",
            "text": "During the session, clients can also configure custom signing limits for regional branch controllers."
          }
        ],
        [
          "Standard telephone assistance will continue operating Monday through Friday from 7:00 A.M. to 8:00 P.M. ",
          {
            "blank": 4
          },
          ", our encrypted live-chat desk will expand to include Saturday coverage from 9:00 A.M. to 3:00 P.M. throughout September to assist finance teams with first-month filings."
        ],
        [
          "Sincerely, Client Operations Division, Clearstream Business Banking"
        ]
      ]
    },
    "blanks": [
      {
        "id": "exp1-p6-01-b1",
        "family": "exp1-p6-01-header-date-future-tense",
        "number": 1,
        "isInsertion": false,
        "skill": "p6.tense.header-date-anchor",
        "skillTag": "Cross-Sentence Header-Date Future Tense Lock",
        "jaSkillTag": "発信日ヘッダーと予定日による未来時制の特定",
        "errorTag": "Header-Date Tense Mismatch",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "B",
        "evidence": "Date: August 10 ... Clearstream Business Banking ------- all commercial treasury accounts ... on September 1.",
        "cohesionNote": "Compare the announcement Date ('August 10') with the cutover date ('on September 1') and the next sentence ('Once the migration goes live, ... will clear'): the transition has not happened yet -> future 'will transition'.",
        "jaCohesionNote": "発信日(August 10)と実施日(September 1)、さらに次文の will clear を確認すると、移行は未来の予定です。過去形や現在完了ではなく未来形 will transition が確定します。",
        "options": [
          {
            "key": "A",
            "text": "transitioned",
            "explain": "Wrong: Past simple contradicts the August 10 notice date and the future September 1 rollout ('will clear').",
            "jaExplain": "誤り: 8月10日の案内で9月1日の移行予定を述べており、過去形 transitioned は時制が矛盾します。"
          },
          {
            "key": "B",
            "text": "will transition",
            "explain": "Correct: Future tense aligns with the August 10 notice date announcing a September 1 migration ('will clear').",
            "jaExplain": "正解: 8月10日時点から見た9月1日の移行予定と、次文の will clear に一致する未来形 will transition です。"
          },
          {
            "key": "C",
            "text": "has transitioned",
            "explain": "Wrong: Present perfect cannot pair with a future calendar date ('on September 1') that has not yet occurred.",
            "jaExplain": "誤り: 現在完了 has transitioned は、まだ到来していない未来の特定日付 on September 1 とは一緒に使えません。"
          },
          {
            "key": "D",
            "text": "transitioning",
            "explain": "Wrong: Non-finite participle leaves the main clause without a finite verb after 'Clearstream Business Banking'.",
            "jaExplain": "誤り: 現在分詞単独では主語 Clearstream Business Banking に対する本動詞が欠落します。"
          }
        ]
      },
      {
        "id": "exp1-p6-01-b2",
        "family": "exp1-p6-01-noun-disruption",
        "number": 2,
        "isInsertion": false,
        "skill": "p6.word-form.noun-after-adjective",
        "skillTag": "Derivational Noun Collocation ('minimal disruption to')",
        "jaSkillTag": "形容詞 minimal の後ろの名詞コロケーション (disruption to)",
        "errorTag": "Adjective-Noun Word Form Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "D",
        "evidence": "ensuring minimal ------- to scheduled vendor disbursements",
        "cohesionNote": "Adjective 'minimal' modifies an uncountable/singular noun object of 'ensuring'; 'minimal disruption to [operations]' is a standard corporate IT-cutover collocation.",
        "jaCohesionNote": "形容詞 minimal の後ろに目的語の中心となる名詞が必要です。システム移行文脈の定番表現 minimal disruption to（〜への支障を最小限に抑える）を完成させる disruption を選びます。",
        "options": [
          {
            "key": "A",
            "text": "disrupt",
            "explain": "Wrong: Base verb 'disrupt' cannot serve as the noun object modified by adjective 'minimal'.",
            "jaExplain": "誤り: 動詞原形 disrupt は形容詞 minimal に修飾される名詞スロットに入りません。"
          },
          {
            "key": "B",
            "text": "disruptive",
            "explain": "Wrong: Adjective 'disruptive' leaves 'ensuring minimal ------- to' without a head noun.",
            "jaExplain": "誤り: 形容詞 disruptive を置くと minimal の後ろに名詞が欠けてしまいます。"
          },
          {
            "key": "C",
            "text": "disrupted",
            "explain": "Wrong: Past participle/adjective 'disrupted' cannot fill the noun head position before 'to scheduled vendor disbursements'.",
            "jaExplain": "誤り: 過去分詞・形容詞 disrupted は名詞の役割を果たせません。"
          },
          {
            "key": "D",
            "text": "disruption",
            "explain": "Correct: Noun 'disruption' completes the standard workplace phrase 'ensuring minimal disruption to scheduled vendor disbursements'.",
            "jaExplain": "正解: 「予定された支払処理への支障を最小限にする」というビジネス定型表現を作る名詞 disruption です。"
          }
        ]
      },
      {
        "id": "exp1-p6-01-b3",
        "family": "exp1-p6-01-bidirectional-insertion",
        "number": 3,
        "isInsertion": true,
        "skill": "p6.sentence-insertion.bidirectional",
        "skillTag": "Bidirectional Sentence Insertion (Liaison -> Walkthrough Session)",
        "jaSkillTag": "双方向アンカー文挿入（専任担当者→説明セッション）",
        "errorTag": "Part 6 Bidirectional Sentence Insertion",
        "remedialLessonId": "r6-bidirectional-insertion",
        "correctKey": "A",
        "evidence": "paired with a dedicated treasury liaison -> That specialist will conduct a complimentary walkthrough -> During the session",
        "cohesionNote": "Backward anchor: 'That specialist' directly picks up 'a dedicated treasury liaison'. Forward anchor: 'conduct a complimentary walkthrough' supplies the exact antecedent for 'During the session' in the following sentence!",
        "jaCohesionNote": "直前文の a dedicated treasury liaison を That specialist で受け、直後文の During the session（そのセッション中に）の先行詞となる「無料の操作案内(complimentary walkthrough)」を提示しているのは A のみです。",
        "options": [
          {
            "key": "A",
            "text": "That specialist will conduct a complimentary walkthrough of the new batch-upload dashboard before the September rollout.",
            "explain": "Correct: Links backward ('That specialist' = dedicated treasury liaison) and forward ('a complimentary walkthrough' -> 'During the session').",
            "jaExplain": "正解: 直前の専任担当者を That specialist で受け、9月稼働前の無料操作説明会を導入することで直後文の During the session と完璧に接続します。"
          },
          {
            "key": "B",
            "text": "Clients who prefer mailed paper statements may continue receiving monthly envelopes for a small administrative fee.",
            "explain": "Wrong: Paper-statement fees break both anchors, offering no link to 'dedicated treasury liaison' or 'During the session'.",
            "jaExplain": "誤り: 紙の明細書郵送手数料の話題では、直前の専任担当者とも直後文の During the session とも繋がりません。"
          },
          {
            "key": "C",
            "text": "Clearstream recently opened two retail checking branches near the downtown financial district.",
            "explain": "Wrong: Retail branch expansion is off-topic for commercial wire migration and supplies no antecedent for 'During the session'.",
            "jaExplain": "誤り: 個人向け支店の開設は法人送金ポータル移行と無関係であり、直後文の「そのセッション」の根拠もありません。"
          },
          {
            "key": "D",
            "text": "However, wire transfers sent in local currency will no longer be supported after September 1.",
            "explain": "Wrong: Introduces an unrelated service cancellation rather than explaining what the treasury liaison does or what 'the session' refers to.",
            "jaExplain": "誤り: 現地通貨送金の終了という唐突な制限であり、直前の専任担当者とも直後文の During the session とも繋がりません。"
          }
        ]
      },
      {
        "id": "exp1-p6-01-b4",
        "family": "exp1-p6-01-additive-connector",
        "number": 4,
        "isInsertion": false,
        "skill": "p6.connectors.additive-adverb",
        "skillTag": "Additive Discourse Adverb ('Additionally') Linking Expanded Support",
        "jaSkillTag": "サービス拡充を付け加える追加の接続副詞 (Additionally)",
        "errorTag": "Discourse Connector Logic Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "C",
        "evidence": "Standard telephone assistance will continue operating Monday through Friday ... -------, our encrypted live-chat desk will expand to include Saturday coverage",
        "cohesionNote": "Sentence 1 states weekday phone support continues unchanged; Sentence 2 adds extra Saturday live-chat coverage -> additive transition 'Additionally' (not contrast or warning).",
        "jaCohesionNote": "前文で「平日の電話サポートは継続」、次文で「さらに9月中は土曜のチャット窓口も拡大」と支援体制の上乗せを述べているため、追加の接続副詞 Additionally が正解です。",
        "options": [
          {
            "key": "A",
            "text": "Otherwise",
            "explain": "Wrong: 'Otherwise' introduces a negative consequence if an instruction is not followed, not an extra weekend support channel.",
            "jaExplain": "誤り: Otherwise は「さもなければ（指示に従わない場合の不利益）」を表し、土曜サポート追加の文脈には合いません。"
          },
          {
            "key": "B",
            "text": "Instead",
            "explain": "Wrong: 'Instead' implies live chat replaces weekday phone assistance, contradicting 'will continue operating'.",
            "jaExplain": "誤り: Instead は「代わりに」という置換を意味し、前文の電話サポート継続と矛盾します。"
          },
          {
            "key": "C",
            "text": "Additionally",
            "explain": "Correct: Smoothly adds Saturday encrypted live-chat hours on top of ongoing weekday telephone assistance.",
            "jaExplain": "正解: 平日の電話対応に加えて土曜日のライブチャット対応を追加する流れに最適な Additionally です。"
          },
          {
            "key": "D",
            "text": "Nevertheless",
            "explain": "Wrong: Concessive 'Nevertheless' signals an unexpected contrast, whereas adding weekend chat complements weekday phone support.",
            "jaExplain": "誤り: 逆接の Nevertheless は、平日対応の継続と土曜チャット拡大という前向きな補足関係に合いません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p6-exp-02",
    "section": "reading",
    "part": 6,
    "difficulty": "730-900",
    "targetSeconds": 120,
    "title": "Part 6 Expansion 2: Internal IT Security Memo (Tamarack Engineering Group)",
    "jaTitle": "Part 6 拡充演習2: 社内ITセキュリティ通達メモ（語彙・双方向文挿入・受動助動詞・対比副詞）",
    "summary": "Complete a 4-blank internal IT security policy memo (Q1-Q4) featuring security verb collocations, a bidirectional sentence insertion, passive modal syntax, and a replacement discourse transition.",
    "jaSummary": "タマラック・エンジニアリングのハードウェア認証キー導入に関する社内セキュリティ通達（全4空所）で、語彙精度・双方向アンカー文挿入・助動詞＋受動態・代替行動を導く接続副詞を演習します。",
    "remedialLessonId": "r6-bidirectional-insertion",
    "kind": "part6",
    "family": "exp1-p6-tamarack-security-memo",
    "range": [
      1,
      4
    ],
    "doc": {
      "docType": "PART 6 · INTERNAL IT SECURITY MEMORANDUM",
      "title": "Mandatory Hardware Security Keys and Login Verification Rollout",
      "meta": [
        [
          "To",
          "All Tamarack Engineering Group Personnel"
        ],
        [
          "From",
          "Information Security Office <infosec@tamarackeng.com>"
        ],
        [
          "Date",
          "October 6"
        ],
        [
          "Subject",
          "Transition to Physical Multi-Factor Authentication Keys"
        ]
      ],
      "paragraphs": [
        [
          "Following an industry-wide surge in targeted credential-theft campaigns, Tamarack Engineering Group is strengthening sign-in protections to ",
          {
            "blank": 1
          },
          " proprietary structural schematics and client bid records hosted on our cloud repositories. Effective October 24, SMS verification codes will be retired in favor of encrypted USB hardware security keys."
        ],
        [
          {
            "cohesion": "backward",
            "text": "Beginning Monday, October 13, IT support technicians will distribute pocket-sized USB security keys from the third-floor service counter between 9:00 A.M. and 4:00 P.M."
          },
          " ",
          {
            "blank": 2
          },
          " ",
          {
            "cohesion": "forward",
            "text": "Regardless of how you obtain the device, please pair it with your staff directory profile before the October 24 enforcement cutoff."
          }
        ],
        [
          "To enforce uniform network protection across active project sites, unregistered laptops will automatically ",
          {
            "blank": 3
          },
          " from accessing internal design servers starting at 8:00 A.M. on October 25. Project managers should verify that visiting field engineers complete enrollment prior to their next site upload."
        ],
        [
          "Finally, please remain alert during our upcoming autumn awareness drills. Should you receive an unexpected login approval prompt on your work phone, do not tap 'Approve.' ",
          {
            "blank": 4
          },
          ", deny the notification and alert the Security Operations Desk immediately at extension 7720."
        ]
      ]
    },
    "blanks": [
      {
        "id": "exp1-p6-02-b1",
        "family": "exp1-p6-02-lexical-safeguard",
        "number": 1,
        "isInsertion": false,
        "skill": "p6.lexical.security-verb",
        "skillTag": "Security Verb Precision ('safeguard proprietary schematics')",
        "jaSkillTag": "セキュリティ文脈の動詞選択 (safeguard)",
        "errorTag": "Verb Meaning Polarity Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "C",
        "evidence": "strengthening sign-in protections to ------- proprietary structural schematics and client bid records",
        "cohesionNote": "The goal of strengthening sign-in protections against credential theft is to protect confidential files -> 'safeguard'.",
        "jaCohesionNote": "認証情報窃盗への対策としてログイン保護を強化する目的は、機密図面や入札記録を「保護する(safeguard)」ことです。",
        "options": [
          {
            "key": "A",
            "text": "disclose",
            "explain": "Wrong: 'Disclose' means to reveal or make public, the exact opposite of protecting proprietary engineering data.",
            "jaExplain": "誤り: disclose は「開示・公表する」という意味で、機密データを守るセキュリティ対策と正反対です。"
          },
          {
            "key": "B",
            "text": "overlook",
            "explain": "Wrong: 'Overlook' means to fail to notice or ignore, contradicting the memo's security mission.",
            "jaExplain": "誤り: overlook は「見落とす・黙認する」であり、保護強化の目的と合いません。"
          },
          {
            "key": "C",
            "text": "safeguard",
            "explain": "Correct: Formal transitive verb 'safeguard' (= protect against unauthorized access or harm) collocates naturally with proprietary records.",
            "jaExplain": "正解: 機密性の高い図面や顧客入札記録を不正アクセスから「守る・保護する」を表す safeguard です。"
          },
          {
            "key": "D",
            "text": "postpone",
            "explain": "Wrong: 'Postpone' means to delay an event or schedule, which cannot govern physical/digital data files ('schematics and records').",
            "jaExplain": "誤り: postpone は予定を「延期する」意味であり、図面や記録ファイルを目的語に取れません。"
          }
        ]
      },
      {
        "id": "exp1-p6-02-b2",
        "family": "exp1-p6-02-bidirectional-insertion",
        "number": 2,
        "isInsertion": true,
        "skill": "p6.sentence-insertion.bidirectional",
        "skillTag": "Bidirectional Sentence Insertion (On-Site Pickup + Remote Delivery)",
        "jaSkillTag": "双方向アンカー文挿入（窓口配布＋リモート郵送→取得方法問わず）",
        "errorTag": "Part 6 Bidirectional Sentence Insertion",
        "remedialLessonId": "r6-bidirectional-insertion",
        "correctKey": "D",
        "evidence": "distribute pocket-sized USB security keys from the third-floor service counter -> Remote employees based outside the Seattle headquarters will receive theirs via tracked overnight courier -> Regardless of how you obtain the device",
        "cohesionNote": "Forward anchor 'Regardless of how you obtain the device' presupposes TWO distinct delivery methods! Sentence 1 covers in-office pickup at the third-floor counter -> Option D supplies the second channel (overnight courier for remote employees) and links backward with 'theirs' (= USB security keys).",
        "jaCohesionNote": "直後文の Regardless of how you obtain the device（どの方法でデバイスを入手した場合でも）が成立するには、直前に2つ目の入手経路が必要です。窓口受取に続けてリモート社員への翌日宅配便(theirs = 認証キー)を補う D のみが前後を完璧に結びます。",
        "options": [
          {
            "key": "A",
            "text": "Visitors touring the Seattle laboratories must continue signing in at the lobby reception desk.",
            "explain": "Wrong: Visitor lobby rules neither reference the USB security keys nor provide a second way for employees to obtain the device.",
            "jaExplain": "誤り: 来客の受付記帳ルールでは、社員の認証キー入手経路（直後文の how you obtain the device）に結びつきません。"
          },
          {
            "key": "B",
            "text": "Several legacy desktop printers on the third floor will also be replaced during the same week.",
            "explain": "Wrong: Printer replacements are unrelated to USB key distribution and break 'Regardless of how you obtain the device'.",
            "jaExplain": "誤り: 3階の旧式プリンター交換は認証キーの入手方法とは無関係で、直後文と断絶します。"
          },
          {
            "key": "C",
            "text": "The old SMS verification platform had been supplied by an outside telecommunications contractor since 2019.",
            "explain": "Wrong: Historical detail about the retired SMS vendor does not explain a second method of obtaining the new hardware key.",
            "jaExplain": "誤り: 旧SMSベンダーの経歴は、新ハードウェアキーの受取手段の説明になりません。"
          },
          {
            "key": "D",
            "text": "Remote employees based outside the Seattle headquarters will receive theirs via tracked overnight courier by Wednesday.",
            "explain": "Correct: Pronoun 'theirs' links backward to 'USB security keys', and courier delivery creates the exact second acquisition channel bridged by 'Regardless of how you obtain the device'.",
            "jaExplain": "正解: theirs で前文の認証キーを受けつつ、リモート社員向け宅配ルートを提示することで直後文の「入手方法にかかわらず」と完全に噛み合います。"
          }
        ]
      },
      {
        "id": "exp1-p6-02-b3",
        "family": "exp1-p6-02-passive-modal-restricted",
        "number": 3,
        "isInsertion": false,
        "skill": "p6.verbs.modal-passive-voice",
        "skillTag": "Passive Modal Construction ('will automatically be restricted from')",
        "jaSkillTag": "助動詞 will + 副詞 + 受動態 (be restricted from)",
        "errorTag": "Active vs. Passive Modal Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "B",
        "evidence": "unregistered laptops will automatically ------- from accessing internal design servers",
        "cohesionNote": "Inanimate subject 'unregistered laptops' cannot restrict something else; laptops ARE restricted from accessing servers -> passive modal 'will automatically be restricted'.",
        "jaCohesionNote": "主語は未登録ノートPC（unregistered laptops）であり、自ら制限をかけるのではなくサーバー接続を「制限される側」です。will の後ろの受動態原形 be restricted が正解です。",
        "options": [
          {
            "key": "A",
            "text": "restrict",
            "explain": "Wrong: Active 'will restrict' requires a direct object and wrongly casts laptops as the agent imposing restrictions.",
            "jaExplain": "誤り: 能動態 restrict では直後に目的語が欠け、PCが自ら何かを制限する不自然な意味になります。"
          },
          {
            "key": "B",
            "text": "be restricted",
            "explain": "Correct: Passive modal 'will automatically be restricted from accessing' accurately describes laptops being blocked by the security system.",
            "jaExplain": "正解: 「社内設計サーバーへのアクセスを自動的に制限される」という受動表現 be restricted from〜 です。"
          },
          {
            "key": "C",
            "text": "restricting",
            "explain": "Wrong: Bare '-ing' form cannot follow auxiliary 'will' without 'be', and active voice is semantically wrong.",
            "jaExplain": "誤り: 助動詞 will の直後に分詞 restricting は置けず、能動態の意味も合いません。"
          },
          {
            "key": "D",
            "text": "have restricted",
            "explain": "Wrong: Active future perfect lacks a direct object and contradicts the passive meaning of being blocked from servers.",
            "jaExplain": "誤り: 能動の未来完了では目的語がなく、アクセス制限を受ける側という文意に反します。"
          }
        ]
      },
      {
        "id": "exp1-p6-02-b4",
        "family": "exp1-p6-02-contrastive-instead",
        "number": 4,
        "isInsertion": false,
        "skill": "p6.connectors.replacement-instead",
        "skillTag": "Replacement Adverb ('Instead') After Negative Imperative",
        "jaSkillTag": "否定命令文の直後で代替行動を導く接続副詞 (Instead)",
        "errorTag": "Result vs. Replacement Connector Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "A",
        "evidence": "do not tap 'Approve.' -------, deny the notification and alert the Security Operations Desk",
        "cohesionNote": "Classic 'Do not X. Instead, do Y.' discourse frame: denying the prompt and calling security is the replacement action for tapping Approve -> 'Instead'.",
        "jaCohesionNote": "「承認をタップしないでください。代わりに(Instead)、通知を拒否して通報してください」という否定命令＋代替行動の定番ペアを作る Instead が正解です。",
        "options": [
          {
            "key": "A",
            "text": "Instead",
            "explain": "Correct: Directly follows the negative command ('do not tap Approve') to introduce the required alternative action ('deny... and alert').",
            "jaExplain": "正解: 直前の禁止指示（Approveを押さないこと）に対する代替手順を「代わりに」と導く Instead です。"
          },
          {
            "key": "B",
            "text": "Furthermore",
            "explain": "Wrong: Additive 'Furthermore' piles onto a previous point rather than substituting a correct action for a prohibited one.",
            "jaExplain": "誤り: 「さらに」という追加の副詞では、禁止事項から正しい対処法へ切り替える対比が出ません。"
          },
          {
            "key": "C",
            "text": "Therefore",
            "explain": "Wrong: Result adverb 'Therefore' indicates a logical consequence, not a replacement action after 'do not tap Approve'.",
            "jaExplain": "誤り: 「したがって」という因果関係の結果ではなく、禁止行為の代わりに取るべき行動を述べています。"
          },
          {
            "key": "D",
            "text": "Meanwhile",
            "explain": "Wrong: 'Meanwhile' describes two parallel events happening at the same time by different actors.",
            "jaExplain": "誤り: Meanwhile は「その一方で同時に」という同時進行を表し、手順の置き換えには不適です。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p6-exp-03",
    "section": "reading",
    "part": 6,
    "difficulty": "730-990",
    "targetSeconds": 120,
    "title": "Part 6 Expansion 3: Trade Magazine Company Profile (Granite Peak Precision Optics)",
    "jaTitle": "Part 6 拡充演習3: 業界誌の企業紹介記事（過去時制・副詞位置・結果の接続表現・双方向文挿入）",
    "summary": "Complete a 4-blank industrial trade magazine profile (Q1-Q4) covering past-milestone tense shifts, auxiliary-adverb-participle word forms, a resultative participial adverb, and a capacity-expansion sentence insertion.",
    "jaSummary": "精密光学メーカーの業界誌特集記事（全4空所）で、創業期の過去時制・完了形内の副詞位置・結果を導く接続表現・増設投資と人員採用を結ぶ双方向文挿入を攻略します。",
    "remedialLessonId": "r6-tense-lexical-flow",
    "kind": "part6",
    "family": "exp1-p6-granite-peak-optics-profile",
    "range": [
      1,
      4
    ],
    "doc": {
      "docType": "PART 6 · TRADE MAGAZINE COMPANY PROFILE",
      "title": "From Planetarium Prisms to Vineyard Drones: Inside Granite Peak Precision Optics",
      "meta": [
        [
          "Publication",
          "Pacific Industrial Quarterly"
        ],
        [
          "Section",
          "Regional Manufacturer Spotlight"
        ],
        [
          "Issue",
          "Autumn Edition"
        ]
      ],
      "paragraphs": [
        [
          "Founded in 1994 as a four-person lens-grinding workshop in Boise, Granite Peak Precision Optics originally ",
          {
            "blank": 1
          },
          " custom viewing prisms for regional planetariums and university observatories. Over the past decade, however, the firm has ",
          {
            "blank": 2
          },
          " diversified into multispectral camera lenses mounted on agricultural inspection drones."
        ],
        [
          "Weighing less than 180 grams, Granite Peak's latest optical modules enable orchard managers to detect crop moisture stress days before visible wilting occurs, ",
          {
            "blank": 3
          },
          " helping growers cut irrigation waste by nearly thirty percent during dry summers. Every glass element is ground and coated in-house to withstand dust, sudden altitude drops, and wide temperature swings."
        ],
        [
          {
            "cohesion": "backward",
            "text": "To keep pace with rising export orders from vineyards in Chile and New Zealand, Granite Peak broke ground last spring on a clean-room coating annex beside its main Boise plant."
          },
          " ",
          {
            "blank": 4
          },
          " ",
          {
            "cohesion": "forward",
            "text": "Company president Hannah Sorensen noted that the added capacity will also allow the workshop to hire twenty-four newly trained optical apprentices over the next two years."
          }
        ]
      ]
    },
    "blanks": [
      {
        "id": "exp1-p6-03-b1",
        "family": "exp1-p6-03-past-milestone-tense",
        "number": 1,
        "isInsertion": false,
        "skill": "p6.tense.historical-contrast",
        "skillTag": "Historical Past Simple ('Founded in 1994 ... originally')",
        "jaSkillTag": "創業期(1994年・originally)と現在完了の対比時制",
        "errorTag": "Past vs. Present Perfect Timeline Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "D",
        "evidence": "Founded in 1994 ... originally ------- custom viewing prisms ... Over the past decade, however, the firm has",
        "cohesionNote": "Both 'Founded in 1994' and 'originally' anchor Sentence 1 in the firm's early past, contrasting with 'Over the past decade, however, the firm has ... diversified' -> simple past 'supplied'.",
        "jaCohesionNote": "文頭の Founded in 1994 と副詞 originally が過去の創業期を示し、次文の Over the past decade, however（過去10年で現在完了）と対比されているため、過去形 supplied が確定します。",
        "options": [
          {
            "key": "A",
            "text": "supplies",
            "explain": "Wrong: Present simple clashes with the past anchor 'Founded in 1994' and historical adverb 'originally'.",
            "jaExplain": "誤り: 現在形 supplies は 1994年創業や「当初は(originally)」という過去の時間軸と矛盾します。"
          },
          {
            "key": "B",
            "text": "will supply",
            "explain": "Wrong: Future tense is incompatible with the 1994 founding narrative.",
            "jaExplain": "誤り: 未来形 will supply は1994年創業当時の実績描写に合いません。"
          },
          {
            "key": "C",
            "text": "has supplied",
            "explain": "Wrong: Present perfect conflicts with 'originally', which describes the company's past starting phase before diversifying.",
            "jaExplain": "誤り: 現在完了は「当初は〜していた（が、過去10年で多角化した）」という過去限定の対比に合いません。"
          },
          {
            "key": "D",
            "text": "supplied",
            "explain": "Correct: Simple past 'supplied' anchors the firm's 1994 beginnings cleanly before Sentence 2 shifts to the present decade.",
            "jaExplain": "正解: 1994年創業当時の事業内容を述べる過去形 supplied が文脈の時制対比に完璧に一致します。"
          }
        ]
      },
      {
        "id": "exp1-p6-03-b2",
        "family": "exp1-p6-03-adverb-in-perfect",
        "number": 2,
        "isInsertion": false,
        "skill": "p6.word-form.adverb-between-aux-pp",
        "skillTag": "Adverb Between Auxiliary 'has' and Past Participle 'diversified'",
        "jaSkillTag": "完了形 has + [副詞] + 過去分詞の語順",
        "errorTag": "Auxiliary-Adverb-Participle Word Form Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "A",
        "evidence": "the firm has ------- diversified into multispectral camera lenses",
        "cohesionNote": "Auxiliary 'has' + past participle 'diversified' already form a complete verb phrase; only an adverb ('successfully') can modify 'diversified' in the middle slot.",
        "jaCohesionNote": "has と過去分詞 diversified で現在完了の動詞句が完成しているため、その間に挟んで動作を修飾できるのは副詞 successfully のみです。",
        "options": [
          {
            "key": "A",
            "text": "successfully",
            "explain": "Correct: Manner adverb 'successfully' cleanly modifies the past participle 'diversified' inside 'has successfully diversified'.",
            "jaExplain": "正解: 「多角化に成功した(has successfully diversified)」と過去分詞を修飾する副詞 successfully です。"
          },
          {
            "key": "B",
            "text": "successful",
            "explain": "Wrong: Adjective 'successful' cannot modify the active past participle verb 'diversified'.",
            "jaExplain": "誤り: 形容詞 successful は動詞要素の diversified を修飾できません。"
          },
          {
            "key": "C",
            "text": "success",
            "explain": "Wrong: Noun 'success' cannot be inserted between auxiliary 'has' and participle 'diversified'.",
            "jaExplain": "誤り: 名詞 success は助動詞 has と過去分詞 diversified の間に置けません。"
          },
          {
            "key": "D",
            "text": "succeed",
            "explain": "Wrong: Base verb 'succeed' collides ungrammatically with both 'has' and 'diversified'.",
            "jaExplain": "誤り: 動詞原形 succeed は has と過去分詞 diversified の間に置けず、文として成り立ちません。"
          }
        ]
      },
      {
        "id": "exp1-p6-03-b3",
        "family": "exp1-p6-03-adverb-thereby-participle",
        "number": 3,
        "isInsertion": false,
        "skill": "p6.connectors.thereby-participle",
        "skillTag": "Resultative Adverb ('thereby' + Participial Result Clause)",
        "jaSkillTag": "分詞構文の結果を導く副詞 thereby (+ V-ing)",
        "errorTag": "Conjunction vs. Resultative Adverb Trap",
        "remedialLessonId": "r6-tense-lexical-flow",
        "correctKey": "C",
        "evidence": "detect crop moisture stress days before visible wilting occurs, ------- helping growers cut irrigation waste",
        "cohesionNote": "Look after the blank: participial phrase 'helping growers cut irrigation waste' (NO subject + finite verb) expresses the direct RESULT of detecting crop moisture stress early -> resultative adverb 'thereby' (= by doing that).",
        "jaCohesionNote": "直後は分詞 helping... で主語＋定動詞の節がなく、「早期検知できる→その結果として(thereby)灌漑の無駄を約3割減らす助けになる」という結果関係を表す副詞 thereby が最適です。",
        "options": [
          {
            "key": "A",
            "text": "despite",
            "explain": "Wrong: Concessive preposition 'despite' reverses the positive cause-result relationship between early stress detection and cutting water waste.",
            "jaExplain": "誤り: 逆接の前置詞 despite では「早期検知にもかかわらず節水を助ける」と論理が矛盾します。"
          },
          {
            "key": "B",
            "text": "whereas",
            "explain": "Wrong: Contrast conjunction 'whereas' requires a full subject-verb clause and signals opposition rather than a result.",
            "jaExplain": "誤り: 対比の接続詞 whereas は後ろに S+V の節が必要であり、結果の意味にもなりません。"
          },
          {
            "key": "C",
            "text": "thereby",
            "explain": "Correct: Formal resultative adverb 'thereby' pairs idiomatically with '-ing' ('thereby helping growers') to mean 'as a result of that capability'.",
            "jaExplain": "正解: thereby + V-ing で「それによって（水不足の早期検知によって）生産者の節水を助ける」という結果を表す定番表現です。"
          },
          {
            "key": "D",
            "text": "unless",
            "explain": "Wrong: Negative conditional conjunction 'unless' requires a finite clause and makes no sense before 'helping growers'.",
            "jaExplain": "誤り: 否定条件の接続詞 unless は節を必要とし、分詞句の直前で結果を表す用法はありません。"
          }
        ]
      },
      {
        "id": "exp1-p6-03-b4",
        "family": "exp1-p6-03-bidirectional-insertion",
        "number": 4,
        "isInsertion": true,
        "skill": "p6.sentence-insertion.bidirectional",
        "skillTag": "Bidirectional Sentence Insertion (Annex Groundbreaking -> Added Capacity)",
        "jaSkillTag": "双方向アンカー文挿入（別棟着工→生産能力60%増→追加能力）",
        "errorTag": "Part 6 Bidirectional Sentence Insertion",
        "remedialLessonId": "r6-bidirectional-insertion",
        "correctKey": "B",
        "evidence": "broke ground last spring on a clean-room coating annex -> Once that expansion opens next April, annual lens output is projected to increase by sixty percent. -> the added capacity",
        "cohesionNote": "Backward lock: 'that expansion' picks up 'a clean-room coating annex'. Forward lock: 'annual lens output is projected to increase by sixty percent' provides the exact quantitative antecedent for 'the added capacity' in Ms. Sorensen's quote!",
        "jaCohesionNote": "直前文の clean-room coating annex（別棟着工）を that expansion で受け、直後文の the added capacity（増強された生産能力）の具体的根拠となる「年間レンズ生産量60%増の見込み」を述べる B のみが前後を完璧に繋ぎます。",
        "options": [
          {
            "key": "A",
            "text": "Early university planetarium orders accounted for fewer than five percent of total revenue last year.",
            "explain": "Wrong: Historical revenue share from planetariums ignores the new coating annex and never introduces 'the added capacity'.",
            "jaExplain": "誤り: プラネタリウム向け売上比率の話では、直前の別棟建設とも直後文の「増強された能力(the added capacity)」とも繋がりません。"
          },
          {
            "key": "B",
            "text": "Once that expansion opens next April, annual lens output is projected to increase by sixty percent.",
            "explain": "Correct: Connects backward ('that expansion' = clean-room coating annex) and forward ('annual lens output is projected to increase by sixty percent' -> 'the added capacity').",
            "jaExplain": "正解: 直前の別棟着工を that expansion で受け、来春稼働で生産量60%増という見込みを示すことで直後文の the added capacity に見事に接続します。"
          },
          {
            "key": "C",
            "text": "Agricultural drone operators must register flight plans with local aviation regulators before harvest.",
            "explain": "Wrong: Flight-plan rules for customers break both the annex construction thread and the reference to 'the added capacity'.",
            "jaExplain": "誤り: 顧客のドローン飛行申請ルールは工場増設とも生産能力増強とも無関係です。"
          },
          {
            "key": "D",
            "text": "However, shipping delays at Pacific ports forced the company to suspend overseas demonstrations in August.",
            "explain": "Wrong: Mentions a temporary shipping disruption rather than linking the new Boise annex to increased manufacturing capacity.",
            "jaExplain": "誤り: 港湾の輸送遅延によるデモ中止の話では、直後文の「増強された能力による24名の新規採用」へ繋がりません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p7-exp-s01",
    "section": "reading",
    "part": 7,
    "difficulty": "650-860",
    "targetSeconds": 165,
    "title": "Part 7 Expansion Single 1: Commercial Office Park Policy Update (With NOT Item)",
    "jaTitle": "Part 7 拡充単一文書1: オフィスパーク規定改定通知（NOT問題・例外条件）",
    "summary": "Scan a commercial office park policy update (3 Qs) covering digital visitor parking QR codes, indoor bicycle lockers, after-hours HVAC rules, a classic NOT elimination item, and a fee-waiver condition.",
    "jaSummary": "商業オフィスパークの施設利用規定改定通知（全3問）を読み、来客駐車QR移行の詳細、NOT問題による記載外要件の排除、駐輪ロッカー手数料免除の条件を攻略します。",
    "remedialLessonId": "r7-paraphrase-not-inference",
    "kind": "part7",
    "family": "exp1-p7-meadowlark-park-policy",
    "setType": "single",
    "range": [
      1,
      3
    ],
    "docs": [
      {
        "id": "exp1-p7-s01-doc1",
        "tabLabel": "Tenant Policy Notice",
        "genre": "notice",
        "badge": "TENANT POLICY UPDATE · MEADOWLARK OFFICE PARK",
        "title": "Updated Visitor Parking, Bicycle Locker, and After-Hours Access Guidelines",
        "meta": [
          [
            "Issued By",
            "Meadowlark Office Park Management"
          ],
          [
            "Effective Date",
            "Monday, November 3"
          ],
          [
            "Applies To",
            "All Building A, B, and C Commercial Tenants"
          ]
        ],
        "paragraphs": [
          "Beginning Monday, November 3, Meadowlark Office Park will modernize building access and tenant amenity procedures across all three campus structures. Please share these updated rules with your office administrators and commuting staff before the effective date.",
          "To eliminate paper waste at the entry gate, paper dashboard parking slips are being retired. Receptionists must now register guest license plates in the online Tenant Portal at least two hours before arrival to generate a scannable QR validation pass. Validated visitor parking remains complimentary for the first three hours and is billed at $4 per hour thereafter."
        ],
        "bullets": [
          "Indoor Bicycle Lockers: Access to the 48 enclosed bicycle stalls on the ground floor of Building B now requires an annual $35 key-fob activation fee. This fee is waived for tenants who show active enrollment in the regional commuter rail pass program.",
          "After-Hours Climate Control: Standard heating and air conditioning operate Monday through Friday from 6:30 A.M. to 7:00 P.M. Requests for evening or weekend HVAC extensions must be submitted through the portal by 3:00 P.M. on the same business day at a rate of $65 per hour.",
          "Freight Elevator Reservations: Tenants scheduling equipment deliveries must reserve the freight lift at least 24 hours in advance and lay protective floor mats along lobby corridors during loading."
        ],
        "footerNote": "For key-fob replacements or portal login credentials, contact Property Services at desk@meadowlarkpark.com or visit Suite 102 between 8:00 A.M. and 5:00 P.M."
      }
    ],
    "questions": [
      {
        "id": "exp1-p7-s01-q01",
        "family": "exp1-p7-s01-visitor-parking-change",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.detail.policy-change",
        "skillTag": "Policy Transition Detail Paraphrase",
        "jaSkillTag": "規定変更点の言い換え照合",
        "errorTag": "Policy Detail Distortion",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "How will visitor parking validation change starting on November 3?",
        "evidence": [
          "paper dashboard parking slips are being retired",
          "register guest license plates in the online Tenant Portal at least two hours before arrival to generate a scannable QR validation pass"
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Visitors will no longer receive any complimentary parking hours.",
            "explain": "Wrong: Paragraph 2 explicitly states that validated visitor parking remains complimentary for the first three hours.",
            "jaExplain": "誤り: 認証済みの来客駐車は引き続き最初の3時間無料と明記されています。"
          },
          {
            "key": "B",
            "text": "Guests will pick up printed dashboard passes from Suite 102.",
            "explain": "Wrong: Paper dashboard parking slips are being retired completely; Suite 102 handles key-fob replacements and portal login help.",
            "jaExplain": "誤り: 紙のダッシュボード駐車券は廃止され、Suite 102はキーフォブ再発行やログイン案内窓口です。"
          },
          {
            "key": "C",
            "text": "Guest vehicles must be registered online for digital QR passes.",
            "explain": "Correct: Directly paraphrases registering guest license plates in the online Tenant Portal at least two hours ahead to generate a scannable QR validation pass.",
            "jaExplain": "正解: 紙の駐車券に代わり、到着2時間前までにテナントポータルで車両番号を事前登録してQR認証パスを発行する変更内容と一致します。"
          },
          {
            "key": "D",
            "text": "All guest parking spaces will move to the ground floor of Building B.",
            "explain": "Wrong: The ground floor of Building B houses the 48 enclosed bicycle stalls, not relocated guest car spaces.",
            "jaExplain": "誤り: B棟1階にあるのは48台分の屋内駐輪ロッカーであり、来客用駐車場の移転ではありません。"
          }
        ]
      },
      {
        "id": "exp1-p7-s01-q02",
        "family": "exp1-p7-s01-not-requirement",
        "number": 2,
        "docIndex": 0,
        "skill": "p7.not-elimination",
        "skillTag": "NOT Question: Policy Requirement Verification",
        "jaSkillTag": "NOT問題（改定規定に含まれない要件の特定）",
        "errorTag": "NOT Item Scanning Miss",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "Which of the following is NOT mentioned as a requirement under the updated guidelines?",
        "evidence": [
          "Access to the 48 enclosed bicycle stalls on the ground floor of Building B now requires an annual $35 key-fob activation fee.",
          "lay protective floor mats along lobby corridors during loading"
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Booking the freight elevator a full day ahead of equipment deliveries",
            "explain": "Mentioned (Eliminate): Bullet 3 requires tenants to reserve the freight lift at least 24 hours in advance.",
            "jaExplain": "記載あり（除外）: 箇条書き3に機材搬入の24時間前までに貨物エレベーターを予約する義務が明記されています。"
          },
          {
            "key": "B",
            "text": "Obtaining written supervisor approval before renting a bicycle locker",
            "explain": "Correct (NOT mentioned): Bullet 1 mentions only an annual $35 key-fob activation fee (or commuter rail pass enrollment for a waiver), with zero mention of supervisor sign-off.",
            "jaExplain": "正解（記載なし）: 駐輪ロッカーの要件は年間35ドルのキーフォブ有効化手数料（または鉄道定期券による免除）のみで、上司の書面承認は一切書かれていません。"
          },
          {
            "key": "C",
            "text": "Placing protective floor coverings in lobby corridors during freight moves",
            "explain": "Mentioned (Eliminate): Bullet 3 explicitly requires laying protective floor mats along lobby corridors during loading.",
            "jaExplain": "記載あり（除外）: 箇条書き3に搬入時にロビー廊下へ保護用フロアマットを敷く要件が記載されています。"
          },
          {
            "key": "D",
            "text": "Submitting same-day after-hours HVAC requests no later than 3:00 P.M.",
            "explain": "Mentioned (Eliminate): Bullet 2 specifies that evening or weekend HVAC extensions must be requested by 3:00 P.M. on the same business day.",
            "jaExplain": "記載あり（除外）: 箇条書き2に夜間・週末の空調延長申請は当営業日の午後3時までに提出と明記されています。"
          }
        ]
      },
      {
        "id": "exp1-p7-s01-q03",
        "family": "exp1-p7-s01-bicycle-fee-waiver",
        "number": 3,
        "docIndex": 0,
        "skill": "p7.condition-exception",
        "skillTag": "Fee-Waiver Eligibility Condition",
        "jaSkillTag": "手数料免除の対象条件スキャン",
        "errorTag": "Exception Condition Swap",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "Who is exempt from paying the $35 annual bicycle locker activation fee?",
        "evidence": [
          "This fee is waived for tenants who show active enrollment in the regional commuter rail pass program."
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "All commercial tenants leasing offices inside Building B",
            "explain": "Wrong: Building B simply houses the 48 bicycle stalls; tenancy in Building B alone grants no fee exemption.",
            "jaExplain": "誤り: B棟は駐輪ロッカーの設置場所であり、B棟テナント全員が無料になる規定はありません。"
          },
          {
            "key": "B",
            "text": "Office administrators who register guest QR parking passes",
            "explain": "Wrong: Registering visitor parking passes is an administrative duty and does not waive bicycle locker charges.",
            "jaExplain": "誤り: 来客用QRパスの登録は受付担当者の手順であり、駐輪ロッカー手数料の免除条件ではありません。"
          },
          {
            "key": "C",
            "text": "Tenants who pay for after-hours HVAC service on weekends",
            "explain": "Wrong: After-hours HVAC extensions ($65/hour) are completely separate from bicycle locker eligibility.",
            "jaExplain": "誤り: 週末の空調延長（1時間65ドル）と駐輪ロッカー手数料免除には関連がありません。"
          },
          {
            "key": "D",
            "text": "Tenants participating in the regional commuter rail pass program",
            "explain": "Correct: Directly paraphrases Bullet 1 ('waived for tenants who show active enrollment in the regional commuter rail pass program').",
            "jaExplain": "正解: 地域の通勤鉄道定期券プログラムへの有効な加入を示したテナントは35ドルが免除されるという記載と完全一致します。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p7-exp-s02",
    "section": "reading",
    "part": 7,
    "difficulty": "730-900",
    "targetSeconds": 165,
    "title": "Part 7 Expansion Single 2: Workplace Text-Message Chain & Writer Intention",
    "jaTitle": "Part 7 拡充単一文書2: 業務チャット連鎖（機器校正問題・時刻指定の発言意図・次行動）",
    "summary": "Read a 3-person timestamped chat chain at a marine electronics manufacturer (3 Qs) to identify an operational bottleneck, decode a classic timestamped writer-intention question, and track next actions.",
    "jaSummary": "海洋計測機器メーカーの3名チャット（全3問）を読み、作業停滞の原因、2:11 P.M.の時刻指定による発言意図問題、終盤の担当者行動を正確に把握します。",
    "remedialLessonId": "r7-chat-and-insertion",
    "kind": "part7",
    "family": "exp1-p7-westbay-sonar-chat",
    "setType": "single",
    "range": [
      1,
      3
    ],
    "docs": [
      {
        "id": "exp1-p7-s02-doc1",
        "tabLabel": "Text Message Chain",
        "genre": "chat",
        "badge": "WORKPLACE CHAT · WESTBAY MARINE INSTRUMENTS",
        "title": "Harbor Demonstration Unit Calibration & Hand-Off",
        "messages": [
          {
            "sender": "Nadia Benitez",
            "time": "2:05 P.M.",
            "alt": false,
            "text": "Hi Gavin, did the Demo-3 sonar depth unit clear its waterproof pressure test? I want to seal the travel case before tomorrow morning's harbor demonstration in Astoria."
          },
          {
            "sender": "Gavin Doyle",
            "time": "2:07 P.M.",
            "alt": true,
            "text": "The housing seal passed with zero leakage, so the hardware is solid. The snag is that the printed calibration sheet still lists last month's firmware version (v4.1) instead of v4.3, and our laser printer in Bay 2 just ran out of toner."
          },
          {
            "sender": "Nadia Benitez",
            "time": "2:09 P.M.",
            "alt": false,
            "text": "Good catch. The Astoria harbor master always inspects a signed paper calibration sheet before clearing our test boat to launch at 8:00 A.M. Does anyone upstairs have a working printer before I head to the ferry terminal at 4:30?"
          },
          {
            "sender": "Sora Matsuda",
            "time": "2:11 P.M.",
            "alt": true,
            "text": "My desk is right beside the marketing color copier, and I am heading down to the shipping bay at 3:15 anyway."
          },
          {
            "sender": "Nadia Benitez",
            "time": "2:12 P.M.",
            "alt": false,
            "text": "That saves the whole trip, Sora! Gavin, please upload the revised v4.3 PDF to the shared QA folder right now so Sora can run off two copies and sign the verification line."
          },
          {
            "sender": "Gavin Doyle",
            "time": "2:14 P.M.",
            "alt": true,
            "text": "Uploading the PDF now. I will also leave the padded travel case unlocked on Bench 4 with the power cables coiled inside so you can tuck the certificate right into the lid pocket."
          }
        ]
      }
    ],
    "questions": [
      {
        "id": "exp1-p7-s02-q01",
        "family": "exp1-p7-s02-calibration-snag",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.chat.problem-detail",
        "skillTag": "Chat Operational Bottleneck Detail",
        "jaSkillTag": "チャット内の作業停滞原因の特定",
        "errorTag": "Hardware vs. Documentation Swap",
        "remedialLessonId": "r7-chat-and-insertion",
        "prompt": "Why is the Demo-3 sonar unit not yet ready to be packed at 2:07 P.M.?",
        "evidence": [
          "the printed calibration sheet still lists last month's firmware version (v4.1) instead of v4.3, and our laser printer in Bay 2 just ran out of toner."
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Its calibration sheet is outdated and the Bay 2 printer is out of toner.",
            "explain": "Correct: Accurately summarizes Gavin's 2:07 P.M. report that the printed sheet lists v4.1 instead of v4.3 while the Bay 2 laser printer is out of toner.",
            "jaExplain": "正解: 印刷済み校正書が旧ファームウェア(v4.1)のままになっており、Bay 2のプリンターもトナー切れという2:07の報告と完全一致します。"
          },
          {
            "key": "B",
            "text": "Its waterproof casing developed a minor leak during testing.",
            "explain": "Wrong: Gavin explicitly confirms at 2:07 P.M. that the housing seal passed with zero leakage and the hardware is solid.",
            "jaExplain": "誤り: ケースの防水シールは漏れゼロで合格し、ハードウェア自体は問題ないと明言されています。"
          },
          {
            "key": "C",
            "text": "The power cables for the travel case have been misplaced.",
            "explain": "Wrong: At 2:14 P.M., Gavin states the power cables are already coiled inside the padded travel case on Bench 4.",
            "jaExplain": "誤り: 電源ケーブルはすでにBench 4のケース内に収納済みと2:14の発言にあります。"
          },
          {
            "key": "D",
            "text": "The Astoria harbor master postponed tomorrow's 8:00 A.M. boat launch.",
            "explain": "Wrong: The 8:00 A.M. launch is still scheduled; the harbor master simply inspects a signed paper sheet beforehand.",
            "jaExplain": "誤り: 午前8時の出航延期ではなく、出航前に署名入りの紙の校正証明書を確認されるという運用要件です。"
          }
        ]
      },
      {
        "id": "exp1-p7-s02-q02",
        "family": "exp1-p7-s02-writer-intention",
        "number": 2,
        "docIndex": 0,
        "skill": "p7.chat.writer-intention",
        "skillTag": "Timestamped Chat Writer Intention (Implicit Offer)",
        "jaSkillTag": "チャット時刻指定の発言意図問題（暗黙の引き受け）",
        "errorTag": "Chat Intention Literal Misread",
        "remedialLessonId": "r7-chat-and-insertion",
        "prompt": "At 2:11 P.M., what does Sora Matsuda most likely mean when she writes, \"My desk is right beside the marketing color copier, and I am heading down to the shipping bay at 3:15 anyway\"?",
        "evidence": [
          "My desk is right beside the marketing color copier, and I am heading down to the shipping bay at 3:15 anyway.",
          "so Sora can run off two copies and sign the verification line."
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "She wants Nadia to come upstairs and use the marketing copier herself.",
            "explain": "Wrong: Sora mentions heading down to the shipping bay at 3:15 specifically so she can bring the copies down, and Nadia's 2:12 reply confirms Sora will print them.",
            "jaExplain": "誤り: 自分が3:15に発送エリアへ降りるついでに持っていく申し出であり、Nadiaに上階へ来させる意図ではありません。"
          },
          {
            "key": "B",
            "text": "She is asking Gavin to bring toner cartridges to the marketing floor.",
            "explain": "Wrong: Neither Sora nor Nadia asks for toner replacement; Sora is offering to use the working marketing color copier instead.",
            "jaExplain": "誤り: トナー補充の依頼ではなく、稼働中のマーケティング部のカラーコピー機で代わりに印刷する提案です。"
          },
          {
            "key": "C",
            "text": "She is offering to print and deliver the updated calibration sheet.",
            "explain": "Correct: Directly answers Nadia's 2:09 request for an upstairs printer before 4:30; Nadia's 2:12 reply ('That saves the whole trip... so Sora can run off two copies') confirms the volunteer offer.",
            "jaExplain": "正解: 2:09のNadiaの依頼に応じ、隣のコピー機で校正書を印刷して3:15に下へ届けると申し出ており、直後のNadiaの感謝で裏付けられます。"
          },
          {
            "key": "D",
            "text": "She cannot leave her desk until the ferry departs at 4:30 P.M.",
            "explain": "Wrong: Sora explicitly states she is heading down at 3:15 P.M., well before Nadia leaves for the ferry at 4:30 P.M.",
            "jaExplain": "誤り: Soraは3:15に下に降りると述べており、4:30はNadiaがフェリー乗り場へ出発する時刻です。"
          }
        ]
      },
      {
        "id": "exp1-p7-s02-q03",
        "family": "exp1-p7-s02-gavin-next-action",
        "number": 3,
        "docIndex": 0,
        "skill": "p7.chat.next-action",
        "skillTag": "Closing Action & Location Tracking",
        "jaSkillTag": "チャット終盤の担当者行動と場所の確認",
        "errorTag": "Speaker Responsibility Swap",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "What does Gavin Doyle say he will do with the padded travel case?",
        "evidence": [
          "I will also leave the padded travel case unlocked on Bench 4 with the power cables coiled inside so you can tuck the certificate right into the lid pocket."
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Deliver it directly to the Astoria ferry terminal by 4:30 P.M.",
            "explain": "Wrong: Nadia is the one heading to the ferry terminal at 4:30 P.M., not Gavin.",
            "jaExplain": "誤り: 4:30にフェリー乗り場へ向かうのはNadiaであり、Gavinではありません。"
          },
          {
            "key": "B",
            "text": "Leave it unlocked on Bench 4 for the signed certificate.",
            "explain": "Correct: Directly paraphrases Gavin's 2:14 P.M. message about leaving the unlocked case on Bench 4 with power cables coiled inside so Nadia can place the certificate in the lid pocket.",
            "jaExplain": "正解: 電源ケーブルを入れた状態でケースに鍵をかけずBench 4に置き、Nadiaがフタの内ポケットへ証明書を収められるようにするという2:14の発言と一致します。"
          },
          {
            "key": "C",
            "text": "Lock it immediately and hand it to Sora in the shipping bay.",
            "explain": "Wrong: Contradicts 'leave the padded travel case unlocked' and transfers Nadia's packing step to Sora.",
            "jaExplain": "誤り: 施錠して渡すのではなく、証明書を入れられるよう「無施錠(unlocked)」のままBench 4に置きます。"
          },
          {
            "key": "D",
            "text": "Send it upstairs to the marketing department for final inspection.",
            "explain": "Wrong: Only the revised v4.3 PDF is uploaded digitally for Sora to print upstairs; the travel case stays on Bench 4.",
            "jaExplain": "誤り: 上階へ送るのは共有フォルダ経由のPDFファイルのみであり、ケースはBench 4に置かれます。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p7-exp-s03",
    "section": "reading",
    "part": 7,
    "difficulty": "730-900",
    "targetSeconds": 165,
    "title": "Part 7 Expansion Single 3: Product Launch Press Release (With Vocab-in-Context)",
    "jaTitle": "Part 7 拡充単一文書3: 新製品プレスリリース（製品特徴・文脈語彙 draws・まとめ買い特典）",
    "summary": "Analyze a commercial conference-audio press release (3 Qs) testing technical feature paraphrase, classic dictionary-sense vocabulary in context ('draws'), and volume-order incentive details.",
    "jaSummary": "会議室向け天井マイクアレイの新製品プレスリリース（全3問）を読み、従来機との差別化、文脈語彙問題(draws)、10台以上購入特典の条件を正確に解答します。",
    "remedialLessonId": "r7-paraphrase-not-inference",
    "kind": "part7",
    "family": "exp1-p7-birchwood-quietline-pr",
    "setType": "single",
    "range": [
      1,
      3
    ],
    "docs": [
      {
        "id": "exp1-p7-s03-doc1",
        "tabLabel": "Press Release",
        "genre": "press-release",
        "badge": "PRESS RELEASE · BIRCHWOOD AUDIO SYSTEMS",
        "title": "Birchwood Audio Systems Unveils QuietLine Pro-6 Conference Microphone Array",
        "meta": [
          [
            "For Immediate Release",
            "April 8"
          ],
          [
            "Location",
            "Minneapolis, Minnesota"
          ],
          [
            "Media Contact",
            "Claire Pemberton, Public Relations Director"
          ]
        ],
        "paragraphs": [
          "MINNEAPOLIS - Birchwood Audio Systems today announced the commercial release of its QuietLine Pro-6 ceiling microphone array, engineered specifically for glass-walled boardrooms and open-plan training halls where echo often undermines hybrid video calls. Unlike conventional omnidirectional table microphones, the Pro-6 uses six steerable acoustic beams to isolate active speakers while filtering out air-conditioning hum and keyboard noise.",
          "The unit draws both power and audio transmission through a single Ethernet cable, enabling facilities teams to complete installation in under forty minutes without drilling extra ceiling conduits. Beginning May 12, the Pro-6 will ship through Birchwood's authorized commercial AV dealers across North America and Europe at a suggested retail price of $1,290.",
          "\"Mid-sized organizations have long struggled to capture crisp meeting audio without cluttering conference tables with tangled cables,\" said Chief Product Officer Daisuke Honda. \"By placing adaptive noise cancellation overhead, the QuietLine Pro-6 removes that barrier at a fraction of the cost of custom room reconstruction.\" Customers who place volume orders of ten or more units before June 30 will receive a complimentary three-year firmware support plan and a remote acoustic tuning session."
        ],
        "footerNote": "Full technical specifications, CAD ceiling templates, and dealer directories are available at www.birchwoodaudio.com/pro6."
      }
    ],
    "questions": [
      {
        "id": "exp1-p7-s03-q01",
        "family": "exp1-p7-s03-product-advantage",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.detail.product-feature",
        "skillTag": "Product Differentiation Paraphrase",
        "jaSkillTag": "新製品と従来機の差別化ポイント把握",
        "errorTag": "Comparison Polarity Distortion",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "How does the QuietLine Pro-6 differ from conventional table microphones?",
        "evidence": [
          "Unlike conventional omnidirectional table microphones, the Pro-6 uses six steerable acoustic beams to isolate active speakers while filtering out air-conditioning hum and keyboard noise."
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "It requires custom wall reconstruction before installation.",
            "explain": "Wrong: Paragraph 3 explicitly contrasts the Pro-6 with costly room reconstruction, and Paragraph 2 notes installation takes under 40 minutes without extra ceiling conduits.",
            "jaExplain": "誤り: 大掛かりな室内改装と比べごくわずかな費用で導入でき、天井の追加配管工事も不要と明記されています。"
          },
          {
            "key": "B",
            "text": "It uses overhead acoustic beams to isolate active speakers.",
            "explain": "Correct: Paraphrases 'uses six steerable acoustic beams to isolate active speakers while filtering out air-conditioning hum and keyboard noise' from a ceiling mount.",
            "jaExplain": "正解: 天井から6本の指向性音響ビームで発言者を捉え、空調音やキーボード音を遮断するという従来機との違いを正確に言い換えています。"
          },
          {
            "key": "C",
            "text": "It operates entirely on rechargeable batteries with no wiring needed.",
            "explain": "Wrong: Paragraph 2 states the unit receives both power and audio transmission through a single Ethernet cable.",
            "jaExplain": "誤り: バッテリー駆動ではなく、1本のイーサネットケーブルで給電と音声伝送を行います。"
          },
          {
            "key": "D",
            "text": "It is sold exclusively through Birchwood's Minneapolis retail showroom.",
            "explain": "Wrong: Paragraph 2 specifies it will ship through authorized commercial AV dealers across North America and Europe.",
            "jaExplain": "誤り: 北米および欧州の正規業務用AV販売店を通じて出荷されると記載されています。"
          }
        ]
      },
      {
        "id": "exp1-p7-s03-q02",
        "family": "exp1-p7-s03-vocab-draws",
        "number": 2,
        "docIndex": 0,
        "skill": "p7.vocab-in-context",
        "skillTag": "Vocabulary in Context ('draws')",
        "jaSkillTag": "文脈語彙問題 (draws の文脈上の意味)",
        "errorTag": "Primary-Gloss Vocab Trap",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "The word \"draws\" in paragraph 2, line 1, is closest in meaning to",
        "evidence": [
          "The unit draws both power and audio transmission through a single Ethernet cable"
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "sketches",
            "explain": "Wrong: 'Sketches' reflects the artistic sense of 'draw a picture', which makes no sense for electrical power and audio transmission.",
            "jaExplain": "誤り: 「描く」という第1義の訳であり、イーサネット経由で電力と音声を受ける文脈に合いません。"
          },
          {
            "key": "B",
            "text": "attracts",
            "explain": "Wrong: 'Attracts' fits 'draw a crowd / draw attention', not receiving electrical power through a cable.",
            "jaExplain": "誤り: 「人目や観衆を引きつける」の意味であり、ケーブルからの給電・信号受信には不適です。"
          },
          {
            "key": "C",
            "text": "removes",
            "explain": "Wrong: 'Removes' means to take away or delete, whereas the microphone pulls power from the Ethernet line to operate.",
            "jaExplain": "誤り: 「取り除く」では、機器がケーブル経由で電力供給と音声伝送を受ける文脈と合いません。"
          },
          {
            "key": "D",
            "text": "obtains",
            "explain": "Correct: In engineering and workplace English, 'draws power/transmission through a cable' means 'obtains' or receives power and signal from that source.",
            "jaExplain": "正解: 機器が1本のイーサネットケーブル経由で電力と音声伝送を「得る・供給を受ける(obtains)」という文脈に一致します。"
          }
        ]
      },
      {
        "id": "exp1-p7-s03-q03",
        "family": "exp1-p7-s03-volume-order-bonus",
        "number": 3,
        "docIndex": 0,
        "skill": "p7.condition-detail",
        "skillTag": "Volume-Order Promotional Condition",
        "jaSkillTag": "大口注文特典の適用条件と内容確認",
        "errorTag": "Date & Eligibility Mix-Up",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "What benefit is offered to organizations that order at least ten Pro-6 units before June 30?",
        "evidence": [
          "Customers who place volume orders of ten or more units before June 30 will receive a complimentary three-year firmware support plan and a remote acoustic tuning session."
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Free multi-year software support and remote audio calibration",
            "explain": "Correct: Paraphrases 'a complimentary three-year firmware support plan and a remote acoustic tuning session' in Paragraph 3.",
            "jaExplain": "正解: 3年間のファームウェアサポート無料と遠隔音響チューニングセッション提供の言い換えです。"
          },
          {
            "key": "B",
            "text": "Early shipment ahead of the May 12 commercial release date",
            "explain": "Wrong: Paragraph 2 sets May 12 as the start of shipping with no early-shipment perk for bulk orders.",
            "jaExplain": "誤り: 5月12日出荷開始より前に先行出荷する特典の記載はありません。"
          },
          {
            "key": "C",
            "text": "On-site ceiling installation by Birchwood engineers at no charge",
            "explain": "Wrong: Paragraph 2 notes that customers' own facilities teams can install the unit in under 40 minutes; the tuning session is remote, not on-site installation.",
            "jaExplain": "誤り: 設置は顧客側の施設チームが40分未満で行えるとあり、特典は現地工事ではなく遠隔チューニングです。"
          },
          {
            "key": "D",
            "text": "A discount off the $1,290 suggested retail price per unit",
            "explain": "Wrong: No price reduction below $1,290 is offered; the volume bonus consists of firmware support and remote acoustic tuning.",
            "jaExplain": "誤り: 希望小売価格1,290ドルからの値引きではなく、サポートと遠隔調整の無料付帯が特典です。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p7-exp-s04",
    "section": "reading",
    "part": 7,
    "difficulty": "730-990",
    "targetSeconds": 210,
    "title": "Part 7 Expansion Single 4: Business Article With [1]-[4] Sentence Placement",
    "jaTitle": "Part 7 拡充単一文書4: ビジネス特集記事（要旨・コスト要因・[1]-[4] 文挿入・稼働率推論）",
    "summary": "Read an extended regional commerce feature article (4 Qs) about a converted brick freight depot operating as a shared agricultural cold-storage and rail hub, including a high-precision [1]-[4] sentence placement item.",
    "jaSummary": "旧レンガ造り貨物駅を共同冷蔵・鉄道輸送ハブへ再生した業界紙記事（全4問）で、主題把握・冷蔵費削減の要因・[1]-[4]文挿入・今後の拡張判断を徹底演習します。",
    "remedialLessonId": "r7-chat-and-insertion",
    "kind": "part7",
    "family": "exp1-p7-ironwood-cold-storage-article",
    "setType": "single",
    "range": [
      1,
      4
    ],
    "docs": [
      {
        "id": "exp1-p7-s04-doc1",
        "tabLabel": "Business Article",
        "genre": "article",
        "badge": "REGIONAL BUSINESS FEATURE · MIDWEST COMMERCE CHRONICLE",
        "title": "Converted Duluth Freight Depot Gives Small Farms Shared Cold Storage and Direct Rail Access",
        "subtitle": "By Elena Whitfield · Logistics Correspondent",
        "meta": [
          [
            "Published",
            "September 19"
          ],
          [
            "Dateline",
            "Duluth, Minnesota"
          ]
        ],
        "paragraphs": [
          "For nearly two decades, the red-brick freight depot along Duluth's western rail siding stood vacant after regional grain shipments shifted to larger automated terminals. Last month, however, a coalition of fourteen family-owned orchards and artisan creameries celebrated the reopening of the 45,000-square-foot landmark as the Ironwood Shared Cold-Storage Hub. [1] Instead of paying steep broker fees to haul half-empty refrigerated trucks to Minneapolis, participating producers now chill, palletize, and consolidate perishable goods under a single roof.",
          "The $6.8 million retrofit preserved the building's thick masonry walls, which naturally stabilize interior temperatures during extreme Great Lakes summers and winters. Engineers installed four independent temperature zones ranging from minus eighteen degrees Celsius for frozen berries to four degrees Celsius for aged cheeses and cider. [2] Shared rooftop ammonia-free chillers, powered in part by a municipal wind-energy contract, have cut participating farms' average refrigeration bills by thirty-one percent compared with operating standalone walk-in coolers.",
          "Access to the adjacent freight rail spur has delivered equally dramatic distribution gains. [3] Twice each week, temperature-monitored boxcars depart directly from Ironwood's loading platform for wholesale grocers in Chicago and Detroit, cutting highway fuel consumption in half while extending produce shelf life by up to three days. [4]",
          "Hub director Arthur Kessler says demand from neighboring Wisconsin producers has already pushed locker occupancy to ninety-two percent ahead of the autumn harvest peak. To accommodate waiting-list applicants, the cooperative's board will vote in November on leasing an adjoining steel warehouse for dry-goods packaging and seasonal apple storage."
        ]
      }
    ],
    "questions": [
      {
        "id": "exp1-p7-s04-q01",
        "family": "exp1-p7-s04-main-idea",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.main-idea",
        "skillTag": "Article Main Purpose & Overview",
        "jaSkillTag": "記事全体の主題把握",
        "errorTag": "Narrow Detail Overgeneralization",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "What is the article mainly about?",
        "evidence": [
          "a coalition of fourteen family-owned orchards and artisan creameries celebrated the reopening of the 45,000-square-foot landmark as the Ironwood Shared Cold-Storage Hub.",
          "Twice each week, temperature-monitored boxcars depart directly from Ironwood's loading platform for wholesale grocers in Chicago and Detroit"
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "A historic freight depot converted into a shared farm cold-storage hub",
            "explain": "Correct: Captures the entire article arc: reopening the vacant Duluth brick depot as a shared cold-storage and direct-rail hub for 14 small orchards and creameries.",
            "jaExplain": "正解: 遊休状態だった旧貨物駅を改修し、小規模果樹園や乳業工房が共同冷蔵と鉄道輸送に活用する記事全体の主題を的確に要約しています。"
          },
          {
            "key": "B",
            "text": "A municipal program replacing grain terminals with wind turbines across Minnesota",
            "explain": "Wrong: Grain terminals moved away decades ago, and wind power is mentioned only as a municipal contract helping power the rooftop chillers.",
            "jaExplain": "誤り: 穀物ターミナルの転用計画ではなく、風力発電は屋上チラーの電力契約として一部触れられているだけです。"
          },
          {
            "key": "C",
            "text": "A labor dispute between refrigerated trucking brokers and wholesale grocers",
            "explain": "Wrong: No labor dispute is mentioned; farms simply avoided steep broker fees by consolidating chilled cargo.",
            "jaExplain": "誤り: 労使紛争の記述はなく、高額な冷蔵トラック仲介手数料の削減について書かれています。"
          },
          {
            "key": "D",
            "text": "A regulatory ban on ammonia-based cooling equipment in Great Lakes warehouses",
            "explain": "Wrong: The retrofit voluntarily installed ammonia-free rooftop chillers; no legal ban is reported.",
            "jaExplain": "誤り: アンモニア不使用の冷却機を導入した事実はありますが、法的禁止措置の記述はありません。"
          }
        ]
      },
      {
        "id": "exp1-p7-s04-q02",
        "family": "exp1-p7-s04-cost-savings-cause",
        "number": 2,
        "docIndex": 0,
        "skill": "p7.detail.cause-effect",
        "skillTag": "Energy Cost Reduction Mechanism",
        "jaSkillTag": "冷蔵コスト31%削減の根拠特定",
        "errorTag": "Cost Factor Cross-Paragraph Confusion",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "According to the article, what has reduced participating farms' average refrigeration bills by 31 percent?",
        "evidence": [
          "Shared rooftop ammonia-free chillers, powered in part by a municipal wind-energy contract, have cut participating farms' average refrigeration bills by thirty-one percent"
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Eliminating broker fees on refrigerated highway deliveries to Minneapolis",
            "explain": "Wrong: Avoiding broker fees on half-empty Minneapolis trucks appears in Paragraph 1 as a freight benefit, not the stated driver of the 31% refrigeration-bill drop.",
            "jaExplain": "誤り: ミネアポリス向け仲介手数料の回避は第1段落の輸送面での利点であり、冷蔵費31%削減の直接要因ではありません。"
          },
          {
            "key": "B",
            "text": "Leasing an adjoining steel warehouse for seasonal apple storage",
            "explain": "Wrong: The adjoining steel warehouse has not been leased yet; the board will vote on it in November.",
            "jaExplain": "誤り: 隣接する鉄骨倉庫の賃借は11月に理事会が採決する将来案であり、まだ実施されていません。"
          },
          {
            "key": "C",
            "text": "Sending temperature-monitored railcars twice weekly to Chicago and Detroit",
            "explain": "Wrong: Twice-weekly railcars cut highway fuel use in half and extend shelf life, whereas the 31% drop in refrigeration bills comes from the shared chillers.",
            "jaExplain": "誤り: 週2回の鉄道輸送は高速道路の燃料消費半減と鮮度延長の効果であり、冷蔵費31%削減とは別の要因です。"
          },
          {
            "key": "D",
            "text": "Operating shared rooftop chillers partially supplied with municipal wind power",
            "explain": "Correct: Directly matches Paragraph 2 ('Shared rooftop ammonia-free chillers, powered in part by a municipal wind-energy contract, have cut participating farms' average refrigeration bills by thirty-one percent').",
            "jaExplain": "正解: 市の風力発電契約で一部電力を賄う屋上共用チラーにより、参加農家の平均冷蔵費が31%下がったという第2段落の記述と完全一致します。"
          }
        ]
      },
      {
        "id": "exp1-p7-s04-q03",
        "family": "exp1-p7-s04-sentence-placement",
        "number": 3,
        "docIndex": 0,
        "skill": "p7.sentence-placement",
        "skillTag": "Part 7 [1]-[4] Sentence Placement (Antecedent 'each chamber')",
        "jaSkillTag": "Part 7 [1]-[4] 文挿入（先行詞 each chamber の照合）",
        "errorTag": "Placement Antecedent Lock Miss",
        "remedialLessonId": "r7-chat-and-insertion",
        "prompt": "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Because each chamber regulates humidity separately, delicate greenhouse greens can be stored beside root vegetables without spoiling.\"",
        "evidence": [
          "Engineers installed four independent temperature zones ranging from minus eighteen degrees Celsius for frozen berries to four degrees Celsius for aged cheeses and cider. [2]"
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "[1]",
            "explain": "Wrong: Paragraph 1 introduces the hub's reopening and cargo consolidation before any separate storage zones or chambers have been mentioned, leaving 'each chamber' unanchored.",
            "jaExplain": "誤り: [1]の位置ではまだ温度区画や貯蔵室(chamber)の話題が登場しておらず、each chamber の先行詞がありません。"
          },
          {
            "key": "B",
            "text": "[2]",
            "explain": "Correct: Immediately follows the sentence introducing 'four independent temperature zones', directly anchoring 'each chamber' before the paragraph turns to the rooftop chillers.",
            "jaExplain": "正解: 直前の「4つの独立した温度帯(four independent temperature zones)」を each chamber で自然に受け、屋上チラーの記述へ繋ぐ[2]が最適です。"
          },
          {
            "key": "C",
            "text": "[3]",
            "explain": "Wrong: Paragraph 3 shifts to the adjacent freight rail spur; inserting a storage-humidity sentence between the rail-spur opener and twice-weekly boxcars breaks topic flow.",
            "jaExplain": "誤り: 第3段落は隣接する貨物鉄道引き込み線の話題へ転換しており、[3]に室内湿度調整の文を入れると鉄道輸送の流れが分断されます。"
          },
          {
            "key": "D",
            "text": "[4]",
            "explain": "Wrong: Follows the description of boxcars departing for Chicago and Detroit; discussing indoor humidity chambers for greens and root vegetables does not belong after rail transit.",
            "jaExplain": "誤り: [4]はシカゴ・デトロイト行き貨車運行の直後であり、倉庫内各室の湿度管理の話題は不自然です。"
          }
        ]
      },
      {
        "id": "exp1-p7-s04-q04",
        "family": "exp1-p7-s04-capacity-inference",
        "number": 4,
        "docIndex": 0,
        "skill": "p7.inference.expansion",
        "skillTag": "Capacity Occupancy & Expansion Inference",
        "jaSkillTag": "稼働率92%と増設検討の推論",
        "errorTag": "Status vs. Proposed Vote Trap",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "What is indicated about the Ironwood Shared Cold-Storage Hub in the final paragraph?",
        "evidence": [
          "demand from neighboring Wisconsin producers has already pushed locker occupancy to ninety-two percent ahead of the autumn harvest peak.",
          "the cooperative's board will vote in November on leasing an adjoining steel warehouse"
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "It restricts membership strictly to farms located within Minnesota.",
            "explain": "Wrong: Paragraph 4 explicitly notes strong demand from neighboring Wisconsin producers pushing occupancy to 92 percent.",
            "jaExplain": "誤り: 隣州ウィスコンシンの生産者からの需要が稼働率92%を押し上げており、ミネソタ州限定ではありません。"
          },
          {
            "key": "B",
            "text": "It has already completed construction on a new steel packaging plant.",
            "explain": "Wrong: The board has not even voted yet (vote is in November), and the proposal is to LEASE an existing adjoining steel warehouse, not build a new plant.",
            "jaExplain": "誤り: 建設完了ではなく、既存の隣接鉄骨倉庫を賃借する案について11月に理事会が採決する段階です。"
          },
          {
            "key": "C",
            "text": "It is nearly full and may lease an adjacent warehouse.",
            "explain": "Correct: Paraphrases 92% locker occupancy with a waiting list and the upcoming November board vote on leasing an adjoining steel warehouse.",
            "jaExplain": "正解: ロッカー稼働率が92%に達して待機リストがあり、隣接倉庫の賃借を11月に採決予定という記述の的確な言い換えです。"
          },
          {
            "key": "D",
            "text": "Its director plans to retire after the autumn apple harvest ends.",
            "explain": "Wrong: Paragraph 4 quotes hub director Arthur Kessler on 92% locker occupancy ahead of the autumn harvest peak and the board's November warehouse vote, with no indication that he plans to retire.",
            "jaExplain": "誤り: 第4段落でセンター長Arthur Kesslerは秋の収穫期前の稼働率92%や隣接倉庫の賃借採決について述べており、自身の退任予定の話ではありません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p7-exp-d01",
    "section": "reading",
    "part": 7,
    "difficulty": "730-900",
    "targetSeconds": 250,
    "title": "Part 7 Expansion Double: Workshop Schedule Table + Registration Confirmation E-Mail",
    "jaTitle": "Part 7 拡充ダブル演習: ワークショップ日程表 × 登録確認メール（2文書統合・割引計算）",
    "summary": "Cross-reference an October design-institute workshop table (Doc 1) with a corporate registration confirmation email (Doc 2) to verify lunch eligibility, map instructors, calculate bundle savings, and resolve room-equipment rules.",
    "jaSummary": "デザイン研修機関の日程・受講料表(文書1)と企業向け登録確認メール(文書2)を照合し、昼食対象外講座の特定・講師照合・10%複数割引額の算出・PC持参義務の統合判断を実践します。",
    "remedialLessonId": "r7-double-triple-synthesis",
    "kind": "part7",
    "family": "exp1-p7-hawthorne-workshop-double",
    "setType": "double",
    "range": [
      1,
      5
    ],
    "docs": [
      {
        "id": "exp1-p7-d01-doc1",
        "tabLabel": "Doc 1: Workshop Schedule",
        "genre": "schedule",
        "badge": "DOCUMENT 1 OF 2 · WORKSHOP SCHEDULE & TUITION",
        "title": "Hawthorne Design Institute - October Practical Workshop Series",
        "subtitle": "Back Bay Training Center, Boston · Full-Day & Half-Day Intensive Labs",
        "table": {
          "headers": [
            "Code",
            "Workshop Title",
            "Date & Time",
            "Lead Instructor",
            "Room",
            "Tuition"
          ],
          "rows": [
            [
              "HD-101",
              "Accessible Design Systems",
              "Oct. 14, 9:00 A.M.-4:00 P.M.",
              "Dr. Meera Kulkarni",
              "Studio 2A",
              "$340"
            ],
            [
              "HD-104",
              "Rapid Mobile Prototyping",
              "Oct. 15, 9:00 A.M.-4:00 P.M.",
              "Cormac Donovan",
              "Studio 3C",
              "$380"
            ],
            [
              "HD-108",
              "Data Visualization for Product Teams",
              "Oct. 16, 1:00 P.M.-5:00 P.M.",
              "Ayaka Kojima",
              "Lab 1B",
              "$220"
            ],
            [
              "HD-112",
              "Usability Testing & Research Ops",
              "Oct. 17, 9:00 A.M.-4:00 P.M.",
              "Darius Coleman",
              "Studio 2A",
              "$360"
            ]
          ]
        },
        "bullets": [
          "Multi-Workshop Bundle: Individual participants who enroll in two or more workshops during the same October series receive a 10% discount on their combined tuition.",
          "Equipment Policy: Attendees in Studio 3C and Lab 1B must bring a personal laptop with the latest prototyping suite pre-installed; Studio 2A workstations are provided on site.",
          "Refund & Substitution: Tuition is 100% refundable up to 7 calendar days before a participant's first registered session; attendee substitutions are accepted free of charge up to 24 hours prior."
        ],
        "footerNote": "Full-day labs (9:00 A.M.-4:00 P.M.) include morning coffee and a catered boxed lunch. Half-day afternoon sessions include light refreshments only. Questions: registrar@hawthornedesign.edu."
      },
      {
        "id": "exp1-p7-d01-doc2",
        "tabLabel": "Doc 2: Confirmation E-Mail",
        "genre": "email",
        "badge": "DOCUMENT 2 OF 2 · REGISTRATION CONFIRMATION",
        "title": "Registration Confirmed (#HDI-8821) - October Workshop Series",
        "meta": [
          [
            "From",
            "Valerie Oshiro <registrar@hawthornedesign.edu>"
          ],
          [
            "To",
            "Owen Dalton <o.dalton@creeksidedigital.com>"
          ],
          [
            "Date",
            "October 1"
          ],
          [
            "Subject",
            "Registration Confirmed (#HDI-8821) - October Workshop Series"
          ]
        ],
        "paragraphs": [
          "Dear Mr. Dalton,",
          "Thank you for registering two members of Creekside Digital's product team for our upcoming October workshop series. This message confirms your own enrollment (#HDI-8821) in both Accessible Design Systems on October 14 and Data Visualization for Product Teams on October 16. Your colleague, Camila Reyes, has been enrolled separately in Rapid Mobile Prototyping on October 15 under Registration #HDI-8822.",
          "Because your personal registration includes two sessions within the October series, our multi-workshop discount has already been deducted from your receipt total of $504.00, paid in full by corporate card. Should your schedule shift, please note that requests for a full tuition refund must reach our office no later than October 7.",
          "Finally, please note a room relocation for your October 16 afternoon workshop: owing to heavy demand, Ayaka Kojima's class has been moved from Lab 1B to Auditorium 4D on the fourth floor. Because Auditorium 4D does not supply desktop workstations, the original personal-laptop requirement remains in effect. Printed attendee badges will be ready at the main lobby desk thirty minutes before each workshop begins.",
          "Warm regards, Valerie Oshiro, Senior Program Registrar"
        ]
      }
    ],
    "questions": [
      {
        "id": "exp1-p7-d01-q01",
        "family": "exp1-p7-d01-no-boxed-lunch",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.table-footnote-scan",
        "skillTag": "Schedule Table + Footnote Meal Eligibility",
        "jaSkillTag": "日程表と脚注の照合による昼食対象外講座の特定",
        "errorTag": "Footnote Exception Miss",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "According to the workshop schedule, which session does NOT include a catered boxed lunch?",
        "evidence": [
          "Oct. 16, 1:00 P.M.-5:00 P.M.",
          "Half-day afternoon sessions include light refreshments only."
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "Accessible Design Systems",
            "explain": "Wrong: Accessible Design Systems (HD-101) runs 9:00 A.M.-4:00 P.M., which is a full-day lab including morning coffee and a catered boxed lunch.",
            "jaExplain": "誤り: HD-101は9:00 A.M.-4:00 P.M.の終日ラボであり、朝のコーヒーと弁当形式の昼食が含まれます。"
          },
          {
            "key": "B",
            "text": "Rapid Mobile Prototyping",
            "explain": "Wrong: Rapid Mobile Prototyping (HD-104) runs 9:00 A.M.-4:00 P.M. and qualifies for the full-day catered boxed lunch.",
            "jaExplain": "誤り: HD-104も9:00 A.M.-4:00 P.M.の終日ラボのため昼食付きです。"
          },
          {
            "key": "C",
            "text": "Data Visualization for Product Teams",
            "explain": "Correct: Data Visualization for Product Teams (HD-108) runs 1:00 P.M.-5:00 P.M., making it the only half-day afternoon session, which the footer states includes light refreshments only.",
            "jaExplain": "正解: 午後のみの半日講座(1:00 P.M.-5:00 P.M.)はHD-108だけであり、脚注に半日午後講座は軽食のみ（昼食の弁当なし）と明記されています。"
          },
          {
            "key": "D",
            "text": "Usability Testing & Research Ops",
            "explain": "Wrong: Usability Testing & Research Ops (HD-112) runs 9:00 A.M.-4:00 P.M. and includes a catered boxed lunch.",
            "jaExplain": "誤り: HD-112は終日ラボ(9:00 A.M.-4:00 P.M.)なので昼食が含まれます。"
          }
        ]
      },
      {
        "id": "exp1-p7-d01-q02",
        "family": "exp1-p7-d01-camila-instructor",
        "number": 2,
        "docIndex": 0,
        "skill": "p7.cross-doc-entity-map",
        "skillTag": "Cross-Document Instructor Lookup",
        "jaSkillTag": "2文書照合による同僚受講講座の担当講師特定",
        "errorTag": "Cross-Document Name Mapping Error",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "Who will lead the workshop that Camila Reyes is registered to attend?",
        "evidence": [
          "Cormac Donovan",
          "Camila Reyes, has been enrolled separately in Rapid Mobile Prototyping on October 15"
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "Cormac Donovan",
            "explain": "Correct: Doc 2 confirms Camila Reyes is enrolled in Rapid Mobile Prototyping (October 15), and Doc 1 lists Cormac Donovan as Lead Instructor for HD-104 Rapid Mobile Prototyping.",
            "jaExplain": "正解: 文書2でCamila Reyesの受講講座がRapid Mobile Prototypingと分かり、文書1の表から担当講師Cormac Donovanが特定できます。"
          },
          {
            "key": "B",
            "text": "Dr. Meera Kulkarni",
            "explain": "Wrong: Dr. Meera Kulkarni teaches Accessible Design Systems (Oct. 14), which Owen Dalton (not Camila Reyes) is attending.",
            "jaExplain": "誤り: Dr. Meera KulkarniはOwen Daltonが受講するAccessible Design Systemsの講師です。"
          },
          {
            "key": "C",
            "text": "Ayaka Kojima",
            "explain": "Wrong: Ayaka Kojima leads Data Visualization for Product Teams (Oct. 16), which is Owen Dalton's second session.",
            "jaExplain": "誤り: Ayaka KojimaはOwen Daltonの2つ目の講座（10月16日）の担当講師です。"
          },
          {
            "key": "D",
            "text": "Darius Coleman",
            "explain": "Wrong: Darius Coleman teaches Usability Testing & Research Ops (Oct. 17); neither Owen nor Camila registered for that workshop.",
            "jaExplain": "誤り: Darius Coleman担当の10月17日講座にはOwenもCamilaも申し込んでいません。"
          }
        ]
      },
      {
        "id": "exp1-p7-d01-q03",
        "family": "exp1-p7-d01-bundle-savings-calc",
        "number": 3,
        "docIndex": 0,
        "skill": "p7.cross-doc-calculation",
        "skillTag": "Cross-Document Multi-Workshop Discount Calculation",
        "jaSkillTag": "2文書統合計算（受講料合算からの10%複数割引額）",
        "errorTag": "Percentage Base Calculation Trap",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "How much money did Mr. Dalton save through the multi-workshop bundle discount?",
        "evidence": [
          "Individual participants who enroll in two or more workshops during the same October series receive a 10% discount on their combined tuition.",
          "our multi-workshop discount has already been deducted from your receipt total of $504.00"
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "$34.00",
            "explain": "Wrong: Calculates 10% of Accessible Design Systems ($340) alone, overlooking that the 10% discount applies to the combined tuition of BOTH workshops ($340 + $220 = $560).",
            "jaExplain": "誤り: Accessible Design Systems(340ドル)単独の10%であり、2講座合算額(560ドル)に対する割引を見落としています。"
          },
          {
            "key": "B",
            "text": "$50.40",
            "explain": "Trap: Takes 10% of the already-discounted total ($504.00) rather than 10% of the pre-discount combined tuition ($560.00).",
            "jaExplain": "罠: 割引後の支払総額504ドルの10%を計算してしまう定番ミスです。割引前の合算額560ドルの10%が割引額です。"
          },
          {
            "key": "C",
            "text": "$60.00",
            "explain": "Trap: Takes 10% of $600 ($380 Rapid Mobile Prototyping + $220 Data Visualization), mixing Camila's workshop into Owen's pair ($340 + $220 = $560 -> $56.00 discount).",
            "jaExplain": "罠: Camila受講のRapid Mobile Prototyping(380ドル)と220ドルを合算した600ドルの10%であり、Owen自身の2講座(340ドル＋220ドル＝560ドル)と取り違えています。"
          },
          {
            "key": "D",
            "text": "$56.00",
            "explain": "Correct: Doc 2 lists Owen's two workshops (Accessible Design Systems + Data Visualization for Product Teams) -> Doc 1 tuition = $340 + $220 = $560 -> 10% bundle discount = $56.00 ($560 - $56 = $504.00 paid).",
            "jaExplain": "正解: Owenの受講2講座は340ドル＋220ドル＝560ドル。その10%割引額は56.00ドルで、差引504.00ドルが文書2の支払総額と完全一致します。"
          }
        ]
      },
      {
        "id": "exp1-p7-d01-q04",
        "family": "exp1-p7-d01-laptop-requirement",
        "number": 4,
        "docIndex": 1,
        "skill": "p7.cross-doc-synthesis",
        "skillTag": "Cross-Document Room & Equipment Rule Synthesis",
        "jaSkillTag": "2文書照合による個人ノートPC持参対象講座の特定",
        "errorTag": "Room Relocation Rule Misread",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "For which of Mr. Dalton's registered sessions must he bring a personal laptop?",
        "evidence": [
          "Attendees in Studio 3C and Lab 1B must bring a personal laptop with the latest prototyping suite pre-installed; Studio 2A workstations are provided on site.",
          "Because Auditorium 4D does not supply desktop workstations, the original personal-laptop requirement remains in effect."
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "Both his October 14 and October 16 workshops",
            "explain": "Wrong: His October 14 workshop (Accessible Design Systems) meets in Studio 2A, where Doc 1 states workstations are provided on site.",
            "jaExplain": "誤り: 10月14日の講座はStudio 2Aで開催され、文書1に備え付けのワークステーションが提供されると明記されています。"
          },
          {
            "key": "B",
            "text": "Only his October 16 workshop on data visualization",
            "explain": "Correct: Doc 1 provides on-site computers in Studio 2A (Oct. 14) but requires a personal laptop for Lab 1B (Oct. 16), and Doc 2 confirms the laptop rule still applies after moving Oct. 16 to Auditorium 4D.",
            "jaExplain": "正解: 10月14日(Studio 2A)は会場PCあり、10月16日(旧Lab 1B→変更後Auditorium 4D)は引き続き個人ノートPC持参必須と両文書を統合して導けます。"
          },
          {
            "key": "C",
            "text": "Only his October 14 workshop in Studio 2A",
            "explain": "Wrong: Reverses the equipment policy; Studio 2A provides workstations, whereas the October 16 session requires a personal laptop.",
            "jaExplain": "誤り: 会場設備の条件が逆転しています。Studio 2Aは備え付けPCがあり持参不要です。"
          },
          {
            "key": "D",
            "text": "Neither session, because Auditorium 4D supplies desktop workstations",
            "explain": "Wrong: Directly contradicts Doc 2, which explicitly states Auditorium 4D does NOT supply desktop workstations and keeps the personal-laptop requirement.",
            "jaExplain": "誤り: 文書2にはAuditorium 4Dにはデスクトップ端末がないため持参要件が継続すると明記されています。"
          }
        ]
      },
      {
        "id": "exp1-p7-d01-q05",
        "family": "exp1-p7-d01-room-change-reason",
        "number": 5,
        "docIndex": 1,
        "skill": "p7.detail.schedule-update",
        "skillTag": "E-Mail Schedule Modification Detail",
        "jaSkillTag": "確認メール内の教室変更と理由の把握",
        "errorTag": "Update Cause Distortion",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "Why was Ayaka Kojima's October 16 workshop relocated from Lab 1B?",
        "evidence": [
          "owing to heavy demand, Ayaka Kojima's class has been moved from Lab 1B to Auditorium 4D on the fourth floor."
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "High enrollment required moving the class to a larger space.",
            "explain": "Correct: Paraphrases 'owing to heavy demand, Ayaka Kojima's class has been moved from Lab 1B to Auditorium 4D on the fourth floor'.",
            "jaExplain": "正解: 受講希望が非常に多かったため(owing to heavy demand)4階のAuditorium 4Dへ移動したという理由の言い換えです。"
          },
          {
            "key": "B",
            "text": "Desktop workstations in Lab 1B are undergoing software repairs.",
            "explain": "Wrong: Doc 1 shows Lab 1B never provided desktop workstations (attendees always brought laptops), and no repairs are mentioned.",
            "jaExplain": "誤り: Lab 1Bには元々備え付けPCはなく、修理に関する記述もありません。"
          },
          {
            "key": "C",
            "text": "Rapid Mobile Prototyping needed Lab 1B on the same afternoon.",
            "explain": "Wrong: Rapid Mobile Prototyping takes place on October 15 (a day earlier) in Studio 3C.",
            "jaExplain": "誤り: Rapid Mobile Prototypingは前日の10月15日にStudio 3Cで開催されます。"
          },
          {
            "key": "D",
            "text": "Creekside Digital requested a private room near the main lobby.",
            "explain": "Wrong: Auditorium 4D is on the fourth floor, and the move was prompted by heavy overall demand rather than a private request from Creekside Digital.",
            "jaExplain": "誤り: 4階への移動は全体の高い受講需要によるものであり、Creekside Digitalの個別要望ではありません。"
          }
        ]
      }
    ],
    "tier": "expansion"
  },
  {
    "id": "prac-p7-exp-t01",
    "section": "reading",
    "part": 7,
    "difficulty": "800-990",
    "targetSeconds": 290,
    "title": "Part 7 Expansion Triple: Commercial Printing Catalog + Invoice + Billing Revision E-Mail",
    "jaTitle": "Part 7 拡充トリプル演習: 商業印刷カタログ × 請求書 × 請求改定メール（3文書統合計算）",
    "summary": "Synthesize a commercial printer's catalog (Doc 1), an initial invoice (Doc 2), and a billing-revision email (Doc 3) to identify excluded SKUs, compute pack quantities, calculate a 3-document adjusted balance, and verify pre-press approval steps.",
    "jaSummary": "商業印刷カタログ(文書1)・初回請求書(文書2)・請求修正メール(文書3)の3文書を統合し、割引対象外品目・総部数計算・3文書統合による改定請求額・製版前の校正承認手順を攻略します。",
    "remedialLessonId": "r7-double-triple-synthesis",
    "kind": "part7",
    "family": "exp1-p7-sandstone-print-triple",
    "setType": "triple",
    "range": [
      1,
      5
    ],
    "docs": [
      {
        "id": "exp1-p7-t01-doc1",
        "tabLabel": "Doc 1: Printing Catalog",
        "genre": "ad",
        "badge": "DOCUMENT 1 OF 3 · COMMERCIAL PRINTING CATALOG",
        "title": "Sandstone Commercial Press - Architectural & Corporate Print Catalog",
        "subtitle": "Commercial Offset & Wide-Format Production · Standard Turnaround: 5 Business Days",
        "table": {
          "headers": [
            "SKU",
            "Print Product & Finish",
            "Unit / Pack Size",
            "Standard Price"
          ],
          "rows": [
            [
              "SP-210",
              "Matte Linen Presentation Folders (Pocket Cut)",
              "Box of 250",
              "$240.00"
            ],
            [
              "SP-325",
              "Saddle-Stitched Project Portfolios (32-Page Color)",
              "Lot of 100",
              "$480.00"
            ],
            [
              "SP-440",
              "Heavyweight Archival Blueprint Sheets (24 x 36 in.)",
              "Tube of 50",
              "$175.00"
            ],
            [
              "SP-560",
              "Rigid Foam-Core Exhibition Display Boards",
              "Pack of 10",
              "$290.00"
            ]
          ]
        },
        "bullets": [
          "Annual Retainer Plan: Contracted architecture and engineering firms receive a 15% discount on all offset catalog items (SP-210 through SP-440); rigid display boards (SP-560) are billed at standard catalog rates.",
          "Rush Production Surcharge: Expedited 48-hour turnaround adds a flat $95.00 rush fee per order.",
          "Local Courier Delivery: Complimentary courier delivery within Metro Denver on merchandise subtotals of $1,000.00 or more (after applicable discounts); otherwise $45.00 flat."
        ],
        "footerNote": "All color portfolio jobs require digital proof sign-off before press plates are cut. Contact orders@sandstonepress.com for custom finishes."
      },
      {
        "id": "exp1-p7-t01-doc2",
        "tabLabel": "Doc 2: Initial Invoice",
        "genre": "invoice",
        "badge": "DOCUMENT 2 OF 3 · COMMERCIAL INVOICE",
        "title": "Sandstone Commercial Press - Invoice #SCP-6194",
        "meta": [
          [
            "Invoice Date",
            "November 6"
          ],
          [
            "Client",
            "Briarwood Architectural Studio (Annual Retainer Member #AR-309)"
          ],
          [
            "Attention",
            "Gregory Hoffman, Operations Manager"
          ],
          [
            "Delivery Method",
            "Metro Denver Local Courier (Standard 5-Day Turnaround)"
          ]
        ],
        "table": {
          "headers": [
            "SKU",
            "Item Description",
            "Qty",
            "Unit Rate",
            "Line Total"
          ],
          "rows": [
            [
              "SP-210",
              "Matte Linen Presentation Folders",
              "2",
              "$240.00",
              "$480.00"
            ],
            [
              "SP-325",
              "Saddle-Stitched Project Portfolios",
              "2",
              "$480.00",
              "$960.00"
            ],
            [
              "SP-560",
              "Rigid Foam-Core Exhibition Display Boards",
              "1",
              "$290.00",
              "$290.00"
            ],
            [
              "DEL-01",
              "Metro Denver Local Courier Delivery",
              "1",
              "$45.00",
              "$45.00"
            ],
            [
              "TOTAL",
              "Invoice Amount Due (Net 30)",
              "-",
              "-",
              "$1,775.00"
            ]
          ]
        },
        "footerNote": "Please report any billing discrepancies within 5 business days of receipt. Remit payment by December 6."
      },
      {
        "id": "exp1-p7-t01-doc3",
        "tabLabel": "Doc 3: Billing Revision E-Mail",
        "genre": "email",
        "badge": "DOCUMENT 3 OF 3 · BILLING REVISION E-MAIL",
        "title": "Re: Invoice #SCP-6194 - Retainer Discount & Delivery Adjustment",
        "meta": [
          [
            "From",
            "Sharon McAllister <billing@sandstonepress.com>"
          ],
          [
            "To",
            "Gregory Hoffman <g.hoffman@briarwoodarch.com>"
          ],
          [
            "Date",
            "November 7"
          ],
          [
            "Subject",
            "Re: Invoice #SCP-6194 - Retainer Discount & Delivery Adjustment"
          ]
        ],
        "paragraphs": [
          "Dear Mr. Hoffman,",
          "Thank you for alerting us yesterday about the pricing omissions on Invoice #SCP-6194. After reviewing your Annual Retainer Member account (#AR-309), I confirmed that our billing clerk billed your qualifying offset items at full standard catalog rates and also included a local courier charge by mistake.",
          "Per your contract terms, I have applied the 15% retainer discount to your presentation folders and project portfolios while keeping the rigid foam-core display boards at standard pricing. Because your discounted merchandise subtotal still exceeds our free-delivery threshold, I have also removed the $45.00 Metro Denver courier fee entirely.",
          "In addition, following your phone call this morning requesting that the full order arrive in time for Tuesday's civic design review, our press supervisor has upgraded Order #SCP-6194 to expedited 48-hour production and added the flat rush surcharge to your updated statement. Your revised balance remains due on December 6, and our pre-press desk will e-mail the digital portfolio proofs for your sign-off by 2:00 P.M. today so press plates can be cut tonight.",
          "Best regards, Sharon McAllister, Senior Billing Specialist"
        ]
      }
    ],
    "questions": [
      {
        "id": "exp1-p7-t01-q01",
        "family": "exp1-p7-t01-discount-exclusion",
        "number": 1,
        "docIndex": 0,
        "skill": "p7.catalog-exception-scan",
        "skillTag": "Catalog Discount Exception Scan",
        "jaSkillTag": "カタログ内の割引除外品目スキャン",
        "errorTag": "Exception SKU Confusion",
        "remedialLessonId": "r7-genre-scanning",
        "prompt": "According to the printing catalog, which product is excluded from the 15% Annual Retainer Plan discount?",
        "evidence": [
          "rigid display boards (SP-560) are billed at standard catalog rates."
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Matte Linen Presentation Folders (SP-210)",
            "explain": "Wrong: Bullet 1 states all offset catalog items from SP-210 through SP-440 qualify for the 15% retainer discount.",
            "jaExplain": "誤り: SP-210〜SP-440のオフセット印刷品目は15%割引の対象に含まれます。"
          },
          {
            "key": "B",
            "text": "Saddle-Stitched Project Portfolios (SP-325)",
            "explain": "Wrong: SP-325 falls within SP-210 through SP-440 and receives the 15% retainer discount.",
            "jaExplain": "誤り: SP-325はオフセット品目範囲内であり、15%割引の対象です。"
          },
          {
            "key": "C",
            "text": "Heavyweight Archival Blueprint Sheets (SP-440)",
            "explain": "Wrong: SP-440 is explicitly included in the SP-210 through SP-440 offset range eligible for the 15% discount.",
            "jaExplain": "誤り: SP-440もSP-210〜SP-440の範囲に含まれるため割引対象です。"
          },
          {
            "key": "D",
            "text": "Rigid Foam-Core Exhibition Display Boards (SP-560)",
            "explain": "Correct: Bullet 1 explicitly specifies that rigid display boards (SP-560) are billed at standard catalog rates rather than discounted.",
            "jaExplain": "正解: 箇条書き1で展示用スチレンボード(SP-560)は通常カタログ価格での請求となり15%割引の対象外と明記されています。"
          }
        ]
      },
      {
        "id": "exp1-p7-t01-q02",
        "family": "exp1-p7-t01-folder-quantity-synthesis",
        "number": 2,
        "docIndex": 1,
        "skill": "p7.cross-doc-unit-calc",
        "skillTag": "Cross-Document Pack-Size Multiplication",
        "jaSkillTag": "2文書照合による総数量算出（箱数×1箱入数）",
        "errorTag": "Pack Count vs. Unit Count Trap",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "How many individual presentation folders did Briarwood Architectural Studio order?",
        "evidence": [
          "Box of 250",
          "Matte Linen Presentation Folders"
        ],
        "correctKey": "B",
        "options": [
          {
            "key": "A",
            "text": "250",
            "explain": "Trap: 250 is the count in a single box of SP-210 (Doc 1), overlooking that Doc 2 bills a quantity of 2 boxes.",
            "jaExplain": "罠: 250は1箱あたりの入数であり、文書2の請求書で2箱(Qty: 2)注文している点を見落としています。"
          },
          {
            "key": "B",
            "text": "500",
            "explain": "Correct: Doc 2 lists Qty 2 of SP-210 (Matte Linen Presentation Folders), and Doc 1 specifies each unit of SP-210 is a Box of 250 -> 2 x 250 = 500 individual folders.",
            "jaExplain": "正解: 文書2でSP-210の注文数量は2、文書1の梱包単位は1箱250部(Box of 250)なので、2×250＝500部です。"
          },
          {
            "key": "C",
            "text": "200",
            "explain": "Trap: 200 is the total count of Saddle-Stitched Project Portfolios (2 lots x 100 per lot = 200), not presentation folders.",
            "jaExplain": "罠: 200はプロジェクトポートフォリオ(SP-325: 2ロット×100部)の部数であり、プレゼンフォルダーではありません。"
          },
          {
            "key": "D",
            "text": "480",
            "explain": "Trap: Confuses the dollar line total ($480.00) on Invoice #SCP-6194 with the physical folder count.",
            "jaExplain": "罠: 請求書の金額欄にある$480.00を部数と取り違える引っかけです。"
          }
        ]
      },
      {
        "id": "exp1-p7-t01-q03",
        "family": "exp1-p7-t01-3doc-revised-balance",
        "number": 3,
        "docIndex": 2,
        "skill": "p7.triple-doc-calculation",
        "skillTag": "3-Document Revised Invoice Balance Calculation",
        "jaSkillTag": "3文書統合計算（部分15%割引＋送料免除＋特急料金95ドル加算）",
        "errorTag": "Multi-Adjustment Billing Error",
        "remedialLessonId": "r7-double-triple-synthesis",
        "prompt": "What is Briarwood Architectural Studio's revised balance due for Order #SCP-6194?",
        "evidence": [
          "Expedited 48-hour turnaround adds a flat $95.00 rush fee per order.",
          "applied the 15% retainer discount to your presentation folders and project portfolios while keeping the rigid foam-core display boards at standard pricing"
        ],
        "correctKey": "C",
        "options": [
          {
            "key": "A",
            "text": "$1,514.00",
            "explain": "Trap: Correctly computes the discounted merchandise subtotal ($1,440 x 0.85 = $1,224 + $290 = $1,514) and removes the $45 courier fee, but forgets to add the $95.00 rush surcharge from Doc 1 and Doc 3.",
            "jaExplain": "罠: オフセット15%割引(1,224ドル)＋ボード290ドル＝1,514ドルと送料免除は正確ですが、文書3で追加された48時間特急料金95ドルを足し忘れています。"
          },
          {
            "key": "B",
            "text": "$1,565.50",
            "explain": "Trap: Mistakenly applies the 15% retainer discount to SP-560 rigid display boards as well ($1,730 x 0.85 = $1,470.50 + $95.00 rush = $1,565.50), violating the Doc 1 and Doc 3 exclusion rule.",
            "jaExplain": "罠: 割引対象外の展示ボード(SP-560: 290ドル)にまで15%割引を適用してしまった誤算(1,470.50＋95＝1,565.50ドル)です。"
          },
          {
            "key": "C",
            "text": "$1,609.00",
            "explain": "Correct (3-Document Synthesis): Qualifying offset items SP-210 ($480) + SP-325 ($960) = $1,440; minus 15% retainer discount ($216) = $1,224. Add undiscounted SP-560 ($290) = $1,514 (>= $1,000, so $45 courier fee becomes $0). Add $95.00 48-hour rush fee = $1,609.00.",
            "jaExplain": "正解(3文書統合): 割引対象SP-210(480ドル)＋SP-325(960ドル)＝1,440ドルの15%引(216ドル減)で1,224ドル。対象外SP-560(290ドル)を加え商品計1,514ドル(1,000ドル以上のため送料45ドル免除)。ここに特急料金95ドルを加算して総額1,609.00ドルです。"
          },
          {
            "key": "D",
            "text": "$1,654.00",
            "explain": "Trap: Correctly applies the $216 offset discount and adds the $95 rush fee, but forgets to remove the $45.00 Metro Denver courier fee ($1,609 + $45 = $1,654).",
            "jaExplain": "罠: 15%割引と特急料金95ドルは反映していますが、文書3で免除された市内配送費45ドルを引き忘れた金額です。"
          }
        ]
      },
      {
        "id": "exp1-p7-t01-q04",
        "family": "exp1-p7-t01-rush-reason",
        "number": 4,
        "docIndex": 2,
        "skill": "p7.detail.cause",
        "skillTag": "E-Mail Production Upgrade Reason",
        "jaSkillTag": "特急製作への変更理由の読み取り",
        "errorTag": "Event Purpose Misattribution",
        "remedialLessonId": "r7-paraphrase-not-inference",
        "prompt": "Why did Mr. Hoffman call Sandstone Commercial Press on the morning of November 7?",
        "evidence": [
          "following your phone call this morning requesting that the full order arrive in time for Tuesday's civic design review, our press supervisor has upgraded Order #SCP-6194 to expedited 48-hour production"
        ],
        "correctKey": "A",
        "options": [
          {
            "key": "A",
            "text": "To request expedited printing ahead of Tuesday's civic design review",
            "explain": "Correct: Directly paraphrases the final body paragraph of Doc 3 ('phone call this morning requesting that the full order arrive in time for Tuesday's civic design review').",
            "jaExplain": "正解: 火曜日の市民デザイン審査会に間に合うよう48時間特急製作への変更を依頼したという文書3の本文第3段落の記載と一致します。"
          },
          {
            "key": "B",
            "text": "To add a tube of heavyweight archival blueprint sheets to Order #SCP-6194",
            "explain": "Wrong: Blueprint sheets (SP-440) appear in the Doc 1 catalog, but Briarwood never added them to Order #SCP-6194.",
            "jaExplain": "誤り: 青写真用紙(SP-440)はカタログ掲載品ですが、今回の注文には追加されていません。"
          },
          {
            "key": "C",
            "text": "To request an extension past the December 6 payment deadline",
            "explain": "Wrong: Doc 3 confirms the revised balance remains due on December 6 with no mention of a payment extension.",
            "jaExplain": "誤り: 支払期限は12月6日のままであり、延長依頼の記述はありません。"
          },
          {
            "key": "D",
            "text": "To cancel the rigid foam-core display boards because they were not discounted",
            "explain": "Wrong: Doc 3 confirms the rigid display boards remain on the order at standard pricing as part of the full shipment.",
            "jaExplain": "誤り: 展示ボードは通常価格のまま注文に含まれており、キャンセルされていません。"
          }
        ]
      },
      {
        "id": "exp1-p7-t01-q05",
        "family": "exp1-p7-t01-prepress-signoff",
        "number": 5,
        "docIndex": 2,
        "skill": "p7.cross-doc-next-step",
        "skillTag": "Cross-Document Pre-Press Approval Step",
        "jaSkillTag": "カタログ規定とメール末尾の照合による承認手順確認",
        "errorTag": "Action Sequence Miss",
        "remedialLessonId": "r7-75min-pacing",
        "prompt": "What must happen before Sandstone Commercial Press cuts press plates for the project portfolios tonight?",
        "evidence": [
          "All color portfolio jobs require digital proof sign-off before press plates are cut.",
          "our pre-press desk will e-mail the digital portfolio proofs for your sign-off by 2:00 P.M. today so press plates can be cut tonight."
        ],
        "correctKey": "D",
        "options": [
          {
            "key": "A",
            "text": "Briarwood must wire the revised invoice payment in full before 2:00 P.M.",
            "explain": "Wrong: Doc 3 confirms the revised balance is not due until December 6 (Net 30), not prior to plate cutting.",
            "jaExplain": "誤り: 支払期限は12月6日であり、本日の製版前に全額送金する必要はありません。"
          },
          {
            "key": "B",
            "text": "Mr. Hoffman must pick up printed paper proofs at the Denver press facility.",
            "explain": "Wrong: Both Doc 1 and Doc 3 specify DIGITAL portfolio proofs sent by e-mail, not in-person paper proofs.",
            "jaExplain": "誤り: 紙校正の現地受取ではなく、メール送信されるデジタル校正データでの承認です。"
          },
          {
            "key": "C",
            "text": "Sharon McAllister must renew Briarwood's Annual Retainer Member contract.",
            "explain": "Wrong: Doc 3 confirms Briarwood's Annual Retainer account (#AR-309) is already active and verified.",
            "jaExplain": "誤り: 年間契約(#AR-309)はすでに有効であることが確認済みです。"
          },
          {
            "key": "D",
            "text": "Mr. Hoffman must approve the e-mailed digital portfolio proofs.",
            "explain": "Correct: Connects Doc 1's rule ('All color portfolio jobs require digital proof sign-off before press plates are cut') with Doc 3's schedule ('pre-press desk will e-mail the digital portfolio proofs for your sign-off by 2:00 P.M. today so press plates can be cut tonight').",
            "jaExplain": "正解: 文書1の「カラーポートフォリオは製版前にデジタル校正の承認が必須」という規定と、文書3の「本日午後2時(2:00 P.M.)までに届くデジタル校正への承認」が完全に一致します。"
          }
        ]
      }
    ],
    "tier": "expansion"
  }
]
export default TASKS
