// Modules 1 through 3 (Lessons 01 to 09) of Artico's Presentation & Public Speaking course.
// Evidence-grounded cognitive science, audience strategy, rhetorical architecture, and visual slide design.
// All videoSegmentIds reference live-verified entries in src/web/presentations/videoRegistry.js.
// All illustrative cross-field teaching datasets are explicitly framed as synthetic teaching scenarios.

export const PRESENTATION_MODULES_A = [
  {
    id: 'm1',
    number: 1,
    title: 'Attention, Audience & Message',
    jaTitle: '認知・聴衆・核心メッセージ',
    summary:
      'Start from how live working memory actually processes speech and visuals, diagnose your audience\'s mental models and trust criteria, and distill an accurate central claim.',
    jaSummary:
      'ライブ発表におけるワーキングメモリの処理限界を出発点に、聴衆の前提モデルと信頼要件を見極め、科学的精度を保った核心メッセージを構築します。',
  },
  {
    id: 'm2',
    number: 2,
    title: 'Architecture & Scientific Storytelling',
    jaTitle: '論理構造と科学的ストーリー設計',
    summary:
      'Match logical architectures (ABT, Minto Pyramid, Fractal Trees, Progressive Discovery) to the room\'s task, open with an Empowerment Promise, and guide live attention through verbal punctuation and clean endings.',
    jaSummary:
      '聴衆の判断タスクに合わせてABT・ピラミッド構造・フラクタルツリーを使い分け、Empowerment Promiseの冒頭、言葉の句読点、Contributionsスライドでの明快な結びを習得します。',
  },
  {
    id: 'm3',
    number: 3,
    title: 'Visual Communication & Slide Studio',
    jaTitle: '視覚伝達とスライド設計スタジオ',
    summary:
      'Engineer projected slides from perception science: Assertion-Evidence design (and its honest exceptions), projection typography, WCAG 2.2 AA contrast, Okabe-Ito colorblind-safe palettes, and purposeful progressive reveals.',
    jaSummary:
      '知覚科学に基づき、Assertion-Evidence設計(および正当な例外基準)、後方座席まで読めるタイポグラフィ、WCAG 2.2 AAコントラスト、Okabe-Ito配色、段階的表示の規律を実践します。',
  },
]

export const PRESENTATION_LESSONS_A = [
  // =========================================================================
  // MODULE 1: ATTENTION, AUDIENCE & MESSAGE
  // =========================================================================
  {
    id: '01',
    slug: 'cognition-and-attention',
    moduleId: 'm1',
    kind: 'cognition-lab',
    title: 'How Audiences Actually Process Live Talks',
    jaTitle: '聴衆はライブ発表をどう処理しているか',
    subtitle:
      'Working memory limits, dual-channel bottlenecks, transient speech, and debunking viral presentation myths.',
    jaSubtitle:
      'ワーキングメモリの容量限界、二重チャネルの衝突、消えゆく音声(一過性情報)、そして流布する発表俗説の検証。',
    estimatedMinutes: 16,
    prerequisites: [],
    videoSegmentIds: ['vid-fnd-01', 'vid-fnd-02'],
    slideIds: [],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'A live talk is a real-time cognitive event where listeners cannot rewind.',
        jaHeadline: 'ライブ発表は聴衆が巻き戻せないリアルタイムの認知イベントである',
        body:
          'Unlike a paper or memo that a reader can pause, skim, and re-read, spoken language vanishes the instant a sentence ends. Human working memory processes live talks through two narrow subsystems coordinated by a central executive (Baddeley, 2000): the phonological loop handles spoken words and read text, while the visuospatial sketchpad handles spatial layouts, diagrams, and charts. Because both live speech and dense on-screen prose compete for the same verbal channel (Paivio, 1986; Sweller et al., 2019), projecting paragraphs while speaking overloads working memory and drives comprehension down. Designing a strong talk starts by reducing extraneous cognitive load so listeners have mental bandwidth left to integrate your actual argument.',
        jaBody:
          '読み返せる論文や報告書と違い、話し言葉は発声した瞬間に消え去ります。聴衆のワーキングメモリは、音声と文字言語を扱う「音韻ループ」と図表・空間配置を扱う「視空間スケッチパッド」の2つの狭いチャネルで動作します。スライドの長い文章を読みながら同時に口頭説明を聞くと、両者が同じ言語チャネルで衝突して理解度が急落します。優れた発表設計の第一歩は、不要な外在的負荷を取り除き、本質的な理解に使える認知余白を確保することです。',
      },
      conceptualPillars: [
        {
          label: 'Working Memory & Dual-Channel Collision',
          jaLabel: 'ワーキングメモリと二重チャネルの衝突',
          detail:
            'Active working memory holds roughly 3 to 5 ungrouped chunks at once (Cowan, 2001), not seven to nine. Spoken narration and projected prose both enter the phonological loop; pairing concise spoken explanation with a relevant visual diagram splits load cleanly across verbal and visual channels.',
          jaDetail:
            '人間のワーキングメモリが同時に保持できる未整理の塊はおよそ3〜5個(Cowan, 2001)です。音声とスライドの文章は同じ音韻ループを奪い合いますが、簡潔な口頭説明と関連する図解を組み合わせれば言語と視覚の両チャネルへ負荷を分散できます。',
          citation: 'Baddeley (2000); Paivio (1986); Cowan (2001)',
        },
        {
          label: 'Cognitive Load Theory & Transient Information',
          jaLabel: '認知負荷理論と一過性情報効果',
          detail:
            'Sweller distinguishes intrinsic load (inherent topic complexity), extraneous load (clutter and poor design, our primary cut target), and germane processing (building durable mental schemas). Spoken speech triggers the transient information effect: long nested clauses vanish before listeners can connect them unless anchored by simple visuals and pauses.',
          jaDetail:
            'Swellerは負荷を内在的(題材自体の難しさ)、外在的(設計不良による無駄な負担)、学習関連的(スキーマ統合)に分類します。話し言葉は瞬時に消えるため、長すぎる複文は統合前に記憶からこぼれ落ちます。簡潔な視覚アンカーと適切な間がこの一過性を補います。',
          citation: 'Sweller, van Merrienboer, & Paas (2019); Leahy & Sweller (2011)',
        },
        {
          label: 'Mayer\'s Multimedia Principles & Live Boundaries',
          jaLabel: 'Mayerのマルチメディア原則とライブ適用境界',
          detail:
            'Meta-analytic evidence across 181 studies (g = 0.37) supports coherence (cut seductive detail), signaling (highlight structure), spatial contiguity (label graphics directly), segmenting (stage complexity), and avoiding verbatim prose redundancy. In live rooms, however, brief assertion headlines, key terms, and captions remain vital for accessibility, non-native listeners, and re-entry.',
          jaDetail:
            '181研究のメタ分析(g = 0.37)により、余分な装飾の削除、構造の明示、図上への直接注釈、段階表示、長文重複の回避が有効と示されています。ただしライブ会場では、短い主張見出しや重要な専門語の表記、字幕はアクセシビリティや非母語話者の理解を支える不可欠な補助となります。',
          citation: 'Mayer (2021); Cromley & Chen (2025, Educational Research Review)',
        },
        {
          label: 'Why Talks Are Not Spoken Papers',
          jaLabel: 'なぜ口頭発表は「論文の音読」ではないのか',
          detail:
            'Written papers archive exhaustive methods and secondary caveats for self-paced inspection. Live talks must curate the core reasoning path, keep validity-critical controls intact, separate word-rate from idea-pace, and move exhaustive supplementary tables to backup slides or written appendices.',
          jaDetail:
            '論文は読者が自分の速度で検証できる網羅的記録です。一方、口頭発表では聴衆がリアルタイムで判断できる核となる論理を厳選し、妥当性に関わる重要対照群は残しつつ、網羅的な補足表はバックアップスライドや論文へ委ねる必要があります。',
          citation: 'Stanford Oral Communication Program (Paper != Presentation); Allen (2008)',
        },
      ],
      ruleAndExceptions: {
        rule: 'Eliminate extraneous visual and verbal clutter so listeners spend working memory on your reasoning, not decoding competing prose.',
        jaRule: '外在的な文字・視覚ノイズを削ぎ落とし、聴衆のワーキングメモリを「文章の解読」ではなく「論理の理解」に使わせる。',
        rationale:
          'When projected prose competes with live narration, listeners either stop listening to read or stop looking to listen, cutting conceptual comprehension and multiplying errors.',
        jaRationale:
          'スライドの長文と口頭説明が競合すると、聴衆は読むために聞くのをやめるか、聞くために画面を無視せざるを得なくなり、理解度が低下して誤解が増えます。',
        exceptions: [
          'Brief 1-to-2-line assertion headlines, unfamiliar technical terms, and equations do not trigger the prose-redundancy penalty; they anchor non-native listeners and help drifting minds rejoin.',
          'Live closed captions and verbatim legal, clinical safety, or historical quotations require exact visible text under web accessibility standards (WCAG 2.2, covered in Lesson 08), paired with a short silent pause so listeners can read cleanly.',
          'Expertise reversal (Sweller et al., 2019): introductory visual scaffolding that helps novices can become extraneous clutter for domain specialists who already share the mental model.',
          'Asynchronous pre-read decks and reference handouts must stand alone without a speaker, so author them as separate documents rather than projecting them live.',
        ],
      },
      englishIntegration: {
        focus: 'Clausal Spoken Syntax & Idea-Pace Control for Evanescent Speech',
        jaFocus: '消えゆく音声に耐える「短い節の連鎖」と情報密度(Idea-Pace)の制御',
        contrasts: [
          {
            context: 'Framing a dense experimental finding live',
            writtenProse:
              'Subsequent to the implementation of asynchronous batching, a substantial reduction in tail-latency variance was observed across distributed nodes.',
            awkward:
              'Today I would like to explain about the implementation of asynchronous batching which made a very big latency variance reduction in the nodes.',
            naturalSpoken:
              'Once we switched to asynchronous batching, two things happened. Median response time stayed flat, and our worst-case spikes dropped by sixty percent.',
            why: 'Natural spoken General American English breaks dense written nominalizations ("implementation of", "substantial reduction") into short active clauses paced at one new idea per breath.',
            jaWhy: '論文調の名詞句の連続やぎこちない直訳を解き、1呼吸に1つの新情報となる能動態の短い節へ分けることで、聴衆の音韻ループが溢れなくなります。',
          },
          {
            context: 'Signaling what stays in the talk vs. backup material',
            writtenProse:
              'Comprehensive sensitivity analyses across twenty-four secondary hyperparameters are tabulated in Supplementary Table 4.',
            awkward:
              'Sorry, this slide has too many small numbers, so please do not read it now and look at our paper later.',
            naturalSpoken:
              'I am focusing here on the two parameters that actually move accuracy. I have all twenty-four sensitivity runs in the backup slides if you want to inspect them during Q&A.',
            why: 'Replaces defensive apologies for clutter with calm, transparent curation that respects working memory and signals full rigor.',
            jaWhy: '「細かくてすみません」という謝罪を避け、「本質的な2変数に絞り、全24条件は質疑用バックアップに用意している」と明示することで知的な信頼を保ちます。',
          },
        ],
        reusableFrames: [
          {
            frame: 'Let us unpack this one piece at a time: first [factor A], then [factor B].',
            purpose: 'Segmenting high-intrinsic-load ideas',
            jaPurpose: '複雑な概念を段階的に分割提示する',
          },
          {
            frame: 'Put simply, [plain causal mechanism] drives [observable outcome].',
            purpose: 'Inline code gloss lowering verbal load',
            jaPurpose: '専門概念をその場で平易に言い換える',
          },
          {
            frame: 'I have moved the full parameter table to the backup slides so we can focus on the core mechanism here.',
            purpose: 'Curating live scope without hiding rigor',
            jaPurpose: '厳密さを保ちつつ本編の認知負荷を絞る',
          },
          {
            frame: 'Before we add the second variable, let us make sure this baseline is clear.',
            purpose: 'Controlling idea-pace in real time',
            jaPurpose: '情報投入速度(Idea-Pace)を意図的に整える',
          },
        ],
      },
      interactiveData: {
        myths: [
          {
            myth: 'Humans now have an 8-second attention span, shorter than a goldfish.',
            verdict: 'Debunked Myth (No Empirical Study Exists)',
            evidence:
              'In 2017, BBC journalist Simon Maybin (More or Less) traced the viral 2015 Microsoft Canada graphic to a website whose cited sources (including the U.S. National Library of Medicine) contained no such study. Goldfish retain spatial and feeding tasks for weeks, and Bradbury (2016) likewise exposed the rigid "10-minute lecture drop-off" rule as circular misquotation.',
            jaEvidence:
              '2017年にBBCの検証番組が2015年のMicrosoft Canada報告書を遡った結果、引用元に該当研究は一切存在しませんでした。金魚も数週間記憶を保持でき、Bradbury(2016)も「10分で必ず集中が切れる」説の根拠薄弱さを指摘しています。',
            talkImplication:
              'Attention is task- and relevance-dependent, not a countdown clock. Design for natural fluctuations and easy re-entry with clear signposts rather than frantic 8-second gimmicks.',
          },
          {
            myth: 'Good speakers tailor their talks to Visual, Auditory, and Kinesthetic learning styles (VARK).',
            verdict: 'Debunked by Randomized Controlled Studies',
            evidence:
              'Pashler, McDaniel, Rohrer, and Bjork (2008) reviewed the literature and found no credible evidence for the meshing hypothesis. Direct randomized trials by Rogowsky, Calhoun, and Tallal (2015 in adults; 2020 in children) confirmed zero learning gain from matching instruction to self-reported sensory preferences.',
            jaEvidence:
              'Pashlerら(2008)の総説およびRogowskyら(2015, 2020)の無作為化実験により、学習者の自己申告スタイル(視覚型・聴覚型など)に指導を合わせても理解度は上がらないことが実証されています。',
            talkImplication:
              'Match representation to the nature of the content, not fictional audience types: show spatial and quantitative patterns visually, explain causality cleanly in speech, and pair both via dual coding.',
          },
          {
            myth: '93% of communication is nonverbal: 7% words, 38% tone, and 55% body language.',
            verdict: 'Widely Misapplied Single-Word Emotion Study',
            evidence:
              'Psychologist Albert Mehrabian (1967) tested tiny samples judging emotional liking when a single spoken word ("maybe" or "dear") contradicted facial expression or vocal tone. Mehrabian himself explicitly warned that his 7-38-55 ratio applies only to ambiguous, incongruent feelings and never to lectures or technical talks.',
            jaEvidence:
              'Mehrabian(1967)の実験は、単一の短い単語と表情・口調が矛盾する感情判断を調べたものであり、本人も「講義や技術発表に7:38:55の比率を当てはめるのは誤用だ」と明言しています。',
            talkImplication:
              'Substance, logical structure, and precise wording carry immense weight in live talks. Delivery and gestures matter because they align with and clarify your words, not because words are only 7%.',
          },
          {
            myth: 'Putting more than 6 objects on a slide forces working memory to spend 500% more cognitive energy.',
            verdict: 'Distorted Viral Statistic (Keep Restraint, Drop Fake Math)',
            evidence:
              'Vision science places rapid effortless subitizing at roughly 3 to 4 ungrouped items (Kaufman et al., 1949; Trick & Pylyshyn, 1994) and adult working-memory capacity at about 4 chunks (Cowan, 2001). Shifting from instant subitizing to serial counting slows visual search, but no neuroscience study measures a literal "500% energy jump" at object seven.',
            jaEvidence:
              '視覚科学で一瞬で把握できる数(サブタイジング)は3〜4個、ワーキングメモリも約4チャンク(Cowan, 2001)です。要素が増えると探索速度は落ちますが、「7個目で認知エネルギーが500%増える」という実証値はありません。',
            talkImplication:
              'Aim for 1 focal claim and 3 to 5 visually grouped elements per slide based on real chunking and visual-search limits, without repeating pseudoscientific percentages.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'In a seminar, a presenter projects five full-sentence bullet points detailing an experimental protocol and reads them aloud word-for-word. According to working memory and multimedia research, why does audience comprehension typically drop?',
        jaQuestion:
          'セミナーで発表者が実験手順を長文の箇条書き5項目でスライドに映し、それをそのまま音読しました。ワーキングメモリとマルチメディア学習の研究によれば、聴衆の理解度が低下する主因は何でしょうか。',
        options: [
          'Audiences have an 8-second attention span and stop listening before bullet two.',
          'Projected prose and spoken narration compete inside the same phonological loop, creating verbal overload and split attention.',
          'Auditory learners prefer listening while visual learners prefer reading, so half the room is mismatched.',
        ],
        answerIndex: 1,
        explanation:
          'Both spoken words and dense projected sentences enter Baddeley\'s phonological loop. When projected prose competes with live speech (Sweller\'s redundancy effect and Paivio\'s dual-channel bottleneck), reading-plus-listening comprehension drops sharply. Neither the 8-second myth nor VARK learning styles explains the effect.',
        jaExplanation:
          '音声とスライドの長い文章はどちらも音韻ループで処理されるため、同時に提示すると言語チャネルが衝突して認知過負荷(冗長性効果)が起きます。8秒俗説やVARK学習スタイル説は実証的に否定されています。',
      },
      workshopTitle: 'Audit Live Cognitive Load & Occasion Constraints',
      jaWorkshopTitle: '自分の発表の認知負荷と実施条件を診断する',
      workshopPrompt:
        'Pick an upcoming or past talk. Write four concise lines: (1) the exact occasion, format, and time limit; (2) the two highest intrinsic-load concepts listeners must track; (3) two sources of extraneous load you will cut (dense prose bullets, paper-style nested sentences, unexplained jargon); and (4) what secondary detail belongs in backup slides instead of the main talk.',
      jaWorkshopPrompt:
        '予定している(または過去の)発表を1つ選び、次の4点を簡潔に書き出してください：(1)発表の場・形式・持ち時間、(2)聴衆が理解すべき最も難度の高い2概念(内在的負荷)、(3)今回削る外在的負荷2つ(長文箇条書き・論文調の複文など)、(4)本編から外しバックアップへ移す詳細データ。',
      blueprintField: 'occasion',
      criteria: [
        'Names a concrete occasion, time limit, and observable listener outcome',
        'Separates necessary complexity (intrinsic load) from avoidable clutter (extraneous load)',
        'Identifies at least one visual anchor or backup-slide boundary that protects working memory',
      ],
      spokenPrompt:
        'Because we only have twelve minutes together, I am going to focus on the two mechanisms that drive our main result, and I have kept the full sensitivity tables in my backup slides for Q&A.',
      sampleDraft:
        'Occasion & Time: 12-minute weekly cross-lab engineering seminar (mixed hardware and software researchers).\nIntrinsic Load (Must Keep): (1) Queueing saturation cliff above 75% CPU; (2) Why median latency hides tail failures.\nExtraneous Load (Cut): Replace 6-bullet methodology slide and raw 15-quantile Prometheus screenshot with 1 clean p50-vs-p99 line chart.\nBackup Boundary: Move cluster node specs and full load-generator configs to Appendix Slides B1-B2.',
    },
  },

  // =========================================================================
  // LESSON 02
  // =========================================================================
  {
    id: '02',
    slug: 'audience-mental-models-and-trust',
    moduleId: 'm1',
    kind: 'audience-lab',
    title: 'Audience Mental Models, Purpose & Trust',
    jaTitle: '聴衆のメンタルモデル・判断タスク・信頼設計',
    subtitle:
      'Moving past surface demographics and the deficit model to map prior knowledge, decision tasks, values, and epistemic trust.',
    jaSubtitle:
      '属性の当て推量や「欠如モデル」を超え、聴衆の既存メンタルモデル・評価タスク・価値観・信頼の3本柱を分析する。',
    estimatedMinutes: 16,
    prerequisites: ['01'],
    videoSegmentIds: ['vid-fnd-03', 'vid-del-08'],
    slideIds: [],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'Audiences are not empty vessels waiting for facts; they filter new claims through existing mental models, decisions, and trust.',
        jaHeadline: '聴衆は事実を注ぐ空の器ではない：既存のメンタルモデル・判断タスク・信頼を通じて解釈する',
        body:
          'Surface demographic guesses (age, job title, department) routinely fail because they tell you almost nothing about how listeners actually reason. In its consensus report Communicating Science Effectively, the National Academies of Sciences, Engineering, and Medicine (NASEM, 2017) refutes the information deficit model, showing that simply supplying more facts rarely changes minds or clarifies decisions. Even specialists inside the same broad field hold sharp intra-field knowledge gaps (a microtubule biologist may know very little about actin assays). Effective speakers map four real variables before outlining: what causal mental model the audience already brings, what evaluation or decision task they face, what values or risks are at stake, and how to earn trust across expertise, integrity, and benevolence.',
        jaBody:
          '年齢や肩書きといった表面的な属性だけでは、聴衆がどう思考するかは分かりません。米国科学アカデミー(NASEM, 2017)は「知識が足りないから事実を教えればよい」という欠如モデルを明確に否定しています。同じ専門領域内でも隣接サブ分野の前提知識には大きな隔たりがあります。効果的な発表者は構成を組む前に、聴衆が持つ既存の因果モデル、その場で求められている判断タスク、重視する価値観やリスク、そして「専門性・誠実さ・善意(相手への配慮)」という信頼の3本柱を設計します。',
      },
      conceptualPillars: [
        {
          label: 'Refuting the Information Deficit Model',
          jaLabel: '情報欠如モデルからの脱却',
          detail:
            'Skepticism or hesitation rarely stems from ignorance alone. Listeners weigh technical claims alongside institutional risk, opportunity cost, ethics, and worldview. Treating values as irrational noise triggers resistance rather than persuasion.',
          jaDetail:
            '聴衆の慎重さや懐疑は単なる知識不足から生まれるとは限りません。費用対効果、リスク許容度、倫理や価値観と照らし合わせて判断するため、価値観を無視して事実だけを押し付けると反発を生みます。',
          citation: 'National Academies of Sciences, Engineering, and Medicine (NASEM, 2017)',
        },
        {
          label: 'Prior Mental Models & Intra-Field Boundaries',
          jaLabel: '既存メンタルモデルと分野内ギャップ',
          detail:
            'New evidence that clashes with an audience\'s existing model causes silent confusion unless you surface and bridge the old model first. Never assume a broad label like "biologists" or "engineers" guarantees shared assays, acronyms, or notation.',
          jaDetail:
            '聴衆の既存モデルと矛盾する新知見は、古い前提を明示して橋渡ししない限り静かな混乱を生みます。「同じ理系・同じ業界だから通じる」という思い込みが専門用語の断絶を招きます。',
          citation: 'NASEM (2017); iBiology Share Your Research (03. Know Your Audience)',
        },
        {
          label: 'Matching Communication Goals to Evaluation Tasks',
          jaLabel: 'コミュニケーション目標と聴衆の判断タスクの一致',
          detail:
            'NASEM identifies five distinct goals: sharing findings, building appreciation, clarifying a specific decision, influencing action or policy, and two-way dialogue. Peers judge controls and validity; executives weigh trade-offs and timelines; students build transferable models.',
          jaDetail:
            'NASEMは科学コミュニケーションの目的を「知見共有・関心喚起・課題理解・意思決定支援・双方向対話」の5種に整理しています。同業者は統制条件と妥当性を、経営層は選択肢とリスクを、学生は応用可能な基本モデルを求めています。',
          citation: 'NASEM (2017); Stanford Oral Communication Program',
        },
        {
          label: 'Three Pillars of Trust: Expertise, Integrity, Benevolence',
          jaLabel: '信頼を支える3本柱：専門性・誠実さ・善意',
          detail:
            'Because live audiences cannot audit every raw dataset on the spot, credibility relies on three cues: demonstrated competence (expertise), candid disclosure of limits and uncertainty (integrity), and visible respect for the audience\'s real stakes (benevolence).',
          jaDetail:
            '聴衆は発表中に全生データを検証できないため、話し手の信頼を「専門的能力」「限界や不確実性を隠さない誠実さ」「聴衆の関心や懸念を尊重する善意」の3側面から評価します。',
          citation: 'NASEM (2017) Trust & Credibility Synthesis',
        },
      ],
      ruleAndExceptions: {
        rule: 'Separate what you know about your listeners from what you assume, then tailor terminology, stakes, and evidence to their exact evaluation task.',
        jaRule: '聴衆について「確認済みの事実」と「仮定」を分け、語彙・意義・証拠の粒度を相手の評価タスクに合わせて調整する。',
        rationale:
          'Translating jargon into accessible English without dumbing down logic preserves full rigor for experts while allowing adjacent and decision-making audiences to judge your contribution accurately.',
        jaRationale:
          '論理を薄めずに専門語を平易な英語へ橋渡しすることで、専門家には厳密さを示しつつ、隣接分野や意思決定者にも正確な判断材料を提供できます。',
        exceptions: [
          'In mixed rooms (such as faculty job talks or interdisciplinary grant reviews), orient adjacent specialists briefly in plain language before zooming into depth for domain experts so neither group feels excluded.',
          'When presenting to an unfamiliar open audience with no organizer briefing, open with a quick 10-second calibration check or explicitly state your assumed starting point so listeners can orient immediately.',
          'In celebratory or ceremonial talks (awards, tributes, toasts), shared community values and human recognition replace analytical evaluation tasks as the primary purpose.',
        ],
      },
      englishIntegration: {
        focus: 'Plain-English Precision Without Dumbing Down & Trust-Building Candor',
        jaFocus: '内容を薄めない平易な英語表現と信頼を築く誠実なスタンス',
        contrasts: [
          {
            context: 'Replacing opaque Latinate jargon with clear spoken English (inspired by Melissa Marshall)',
            writtenProse:
              'The device monitors spatiotemporal perturbations across trabecular microarchitecture to quantify structural degradation.',
            awkward:
              'We use spatiotemporal measurement of trabeculae so you can understand osteoporosis research better.',
            naturalSpoken:
              'Think of the inside of healthy bone like a honeycomb of tiny struts, called trabeculae. Our sensor tracks how those struts weaken across space and time, giving doctors an earlier warning for osteoporosis.',
            why: 'Keeps the one load-bearing technical term (trabeculae), defines it immediately with a crisp concrete image, and replaces "spatial and temporal" with natural "space and time".',
            jaWhy: '必須の専門語(trabeculae)は1語だけ残して即座に身近な比喩で定義し、不要に硬い「spatiotemporal」を「space and time」へ開くことで正確さと分かりやすさを両立しています。',
          },
          {
            context: 'Signaling shared stakes and integrity to a skeptical or cross-functional room',
            writtenProse:
              'Notwithstanding deployment constraints, the algorithmic pipeline exhibits statistically favorable false-alarm attenuation.',
            awkward:
              'You might disagree with our AI system, but actually the data proves our alarm rate is much better.',
            naturalSpoken:
              'If you work an ICU shift, you already know alarm fatigue is a daily risk. Our model cut false alerts by twenty-eight percent in retrospective records, though we still have to prove that holds up in a live ward trial.',
            why: 'Demonstrates benevolence (recognizing the clinician\'s daily burden), expertise (exact 28% metric), and integrity (explicit retrospective boundary) in two natural spoken sentences.',
            jaWhy: '現場の負担への共感(善意)、具体的な28%という数値(専門性)、後ろ向き検証という限界の明示(誠実さ)を自然な2文に収めています。',
          },
        ],
        reusableFrames: [
          {
            frame: 'For those of you outside [subfield], [term] simply means [plain functional role].',
            purpose: 'Bridging intra-field jargon gracefully without patronizing specialists',
            jaPurpose: '専門家を退屈させずに隣接分野へ用語を橋渡しする',
          },
          {
            frame: 'What you need to judge today is whether [evidence] justifies [concrete decision].',
            purpose: 'Naming the audience\'s evaluation task explicitly',
            jaPurpose: '聴衆がその場で判断すべき論点を明確化する',
          },
          {
            frame: 'Let me be upfront about where our evidence stops today: we know [X], and we are still testing [Y].',
            purpose: 'Building integrity trust proactively',
            jaPurpose: '証拠の境界を先回りして示し誠実な信頼を築く',
          },
          {
            frame: 'You may already be familiar with [common model]; here is the one place where our data behave differently.',
            purpose: 'Respecting and updating a prior mental model',
            jaPurpose: '既存のメンタルモデルを尊重しつつ差分を示す',
          },
        ],
      },
      interactiveData: {
        fiveAudiences: [
          {
            audience: 'Same-Field Specialist (Clinical AI & Critical Care)',
            jaAudience: '同分野の専門家 (医療AI・集中治療)',
            spoken:
              'Across three external ICU cohorts totaling forty-two thousand admissions, our gradient-boosted model flagged Sepsis-3 onset a median of four point two hours ahead of qSOFA while cutting false alarms twenty-eight percent at fixed sensitivity. External calibration drifted slightly on surgical ICUs, so we are running a prospective silent-shadow trial before live alerts.',
            whatChanged:
              'Leads directly with Sepsis-3 ground-truth criteria, external validation sample size, fixed-sensitivity operating point, and subgroup calibration drift.',
            jaWhatChanged:
              'Sepsis-3定義、外部検証コホート規模、感度固定時の偽陽性削減率、外科系ICUでの較正ドリフトという検証論点から直接入っています。',
            trustMove:
              'Expertise + Integrity: cites exact clinical benchmark (qSOFA), fixed-sensitivity comparison, and surgical-ICU calibration limit unprompted.',
          },
          {
            audience: 'Adjacent-Field Scientist (Hospital Microbiologist)',
            jaAudience: '隣接分野の研究者 (院内微生物学)',
            spoken:
              'You already track how fast bloodstream infections escalate once cultures turn positive. Our machine-learning tool watches routine bedside vitals and lab trends continuously, flagging high-risk sepsis roughly four hours earlier than standard warning rules while trimming false alarms by twenty-eight percent, which could buy lab and ICU teams an earlier window for blood-culture draws.',
            whatChanged:
              'Drops ML hyperparameter terminology (gradient-boosted, qSOFA calibration) and bridges directly from bloodstream-culture workflows they already understand.',
            jaWhatChanged:
              '機械学習の細部用語を省き、微生物学者が日常的に扱う血液培養ワークフローと早期採取ウィンドウという接点から語っています。',
            trustMove:
              'Mental-Model Bridge + Benevolence: connects computational prediction directly to microbiology\'s practical role in patient care.',
          },
          {
            audience: 'Undergraduate Student (Data Science & Pre-Med)',
            jaAudience: '学部生 (データサイエンス・医学系)',
            spoken:
              'Sepsis happens when the body\'s response to infection spins out of control, and every hour of delayed antibiotics raises risk. Existing hospital alerts rely on fixed cutoff rules that cry wolf constantly. We trained a pattern-recognition model on routine vital signs that spots trouble four hours earlier with far fewer false alarms, though it still needs real-world bedside testing before doctors rely on it.',
            whatChanged:
              'Defines sepsis and the false-alarm trade-off cleanly from first principles before naming the computational solution and clinical validation step.',
            jaWhatChanged:
              '敗血症の定義と固定閾値ルールの欠点(オオカミ少年問題)を基礎から説明し、その上でパターン認識の仕組みと臨床検証の必要性を結んでいます。',
            trustMove:
              'Conceptual Clarity: builds a transferable model of why false-alarm rates matter in real clinical deployment.',
          },
          {
            audience: 'Executive Decision-Maker (Hospital CMIO & Budget Board)',
            jaAudience: '意思決定者 (病院CMIO・予算委員会)',
            spoken:
              'Two numbers matter for your Q3 IT budget. In retrospective testing across three hospital systems, this sepsis model gave nurses a four-hour head start while cutting false-alarm workload by twenty-eight percent without new bedside hardware. Today I am asking for approval on a six-month silent shadow pilot inside existing EHR workflows to verify safety and nurse adoption before any full rollout.',
            whatChanged:
              'Leads with workflow impact (no new hardware, 28% fewer false alarms) and states the exact governance decision requested (a 6-month silent pilot, not immediate rollout).',
            jaWhatChanged:
              '新規ハード不要・警報負荷28%減という導入要件と、「全面導入ではなく既存EHR上での6か月サイレント試験の承認」という明確な決裁事項を前面に出しています。',
            trustMove:
              'Risk Discipline + Integrity: recommends a gated shadow pilot rather than overselling retrospective metrics as immediate ROI.',
          },
          {
            audience: 'General Public (Patient Advocacy & Community Forum)',
            jaAudience: '一般聴衆 (患者支援団体・市民講座)',
            spoken:
              'Sepsis is a life-threatening reaction to infection where catching warning signs even a few hours sooner can help care teams respond faster. We are studying computer software that helps nurses spot subtle changes in routine checkups about four hours earlier while causing fewer distracting false alarms. It never replaces a doctor or nurse, and we are testing it carefully in hospital trials before using it for patient care.',
            whatChanged:
              'Uses everyday vocabulary ("routine checkups", "subtle changes"), explicitly reassures human clinician oversight, and frames trial timelines transparently.',
            jaWhatChanged:
              '日常語に置き換え、「医師や看護師の代わりではなく補助ツールである」「慎重な病院検証を経てから使う」という市民の関心事に誠実に答えています。',
            trustMove:
              'Benevolence + Transparency: directly addresses public concern about automated healthcare replacing human judgment.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'You are invited to present your computational simulation work to a department of experimental cell biologists. Which preparation strategy best avoids the deficit-model trap?',
        jaQuestion:
          'あなたの計算シミュレーション研究を、実験系細胞生物学の学科セミナーで発表することになりました。「欠如モデル」の罠を避ける最も有効な準備方針はどれでしょうか。',
        options: [
          'Verify what biological questions are shared, define the core simulation assumption once in plain English, and focus evidence on what experimentalists need to judge biological relevance.',
          'Keep your full mathematical derivation intact because everyone in the room has a science PhD and can look up unfamiliar algorithms afterward.',
          'Remove all technical controls and limitations so the audience stays entertained and walks away impressed with your accuracy.',
        ],
        answerIndex: 0,
        explanation:
          'Even within the life sciences, subfields carry distinct mental models and evaluation tasks. Defining the single load-bearing computational assumption in plain terms while centering on biological controls and validity respects both their expertise and their decision task.',
        jaExplanation:
          '同じ生命科学の博士号保持者でも、実験系と計算系では前提モデルと評価基準が異なります。共有された生物学的課題から出発し、計算の核心仮定を平易に一度定義した上で、生物学的妥当性を判断できる証拠を提示するのが最適です。',
      },
      workshopTitle: 'Map Your Audience\'s Mental Model, Task & Trust Profile',
      jaWorkshopTitle: '聴衆のメンタルモデル・判断タスク・信頼設計シート',
      workshopPrompt:
        'For your target presentation, create a three-part audience brief: (1) Known facts vs. untested assumptions about the room (and one question you will ask the organizer to verify); (2) Their current mental model and exact evaluation or decision task; (3) One jargon term you will cut, one you will define inline, and one honest limitation you will surface proactively to earn integrity trust.',
      jaWorkshopPrompt:
        'あなたの発表対象について3項目を整理してください：(1)確認済みの事実と未検証の仮定(および主催者へ確認する質問1つ)、(2)聴衆の既存メンタルモデルと当日の評価・判断タスク、(3)完全に削る専門語1つ・平易に定義して残す語1つ・誠実さを示すため先回りして開示する限界1つ。',
      blueprintField: 'audience',
      criteria: [
        'Explicitly separates verified audience facts from assumptions',
        'Identifies a real evaluation or decision task rather than generic demographics',
        'Addresses at least two pillars of trust (expertise, integrity, benevolence)',
      ],
      spokenPrompt:
        'You already know how costly false alarms are during a busy shift. What I want you to evaluate today is whether a four-hour early warning with twenty-eight percent fewer alerts is strong enough to justify a six-month silent pilot.',
      sampleDraft:
        'Known Facts: 25 hospital informatics leaders and nurse managers; 15-minute review; familiar with EHR alert fatigue, not ML loss functions.\nAssumptions to Verify: Ask the CMIO whether surgical and medical ICUs use the same sepsis order set.\nEvaluation Task: Decide whether retrospective gains justify funding a 6-month silent shadow pilot.\nJargon & Trust Plan: Cut "L2-regularized gradient boosting"; define "silent shadow pilot" inline; disclose surgical-ICU calibration drift proactively.',
    },
  },

  // =========================================================================
  // LESSON 03
  // =========================================================================
  {
    id: '03',
    slug: 'topic-goal-message-qualification',
    moduleId: 'm1',
    kind: 'halflife-lab',
    title: 'Topic, Goal, Central Message & Qualifying Truth',
    jaTitle: 'テーマ・目的・核心メッセージと科学的限定条件の復元',
    subtitle:
      'Separating subject from claim, discovering your spine via Half-Life Your Message, and restoring essential qualifications.',
    jaSubtitle:
      'テーマ・目的・主張・So Whatを明確に分け、Half-Life法(60/30/15/8秒)で核を掘り出した後に科学的限定条件を復元する二段階プロトコル。',
    estimatedMinutes: 18,
    prerequisites: ['02'],
    videoSegmentIds: ['vid-fnd-04', 'vid-fnd-09'],
    slideIds: [],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'Compression should reveal what matters most, never erase what makes your claim true.',
        jaHeadline: '圧縮は「最も重要な核」を炙り出すための道具であり、真実を支える限定条件を消すためではない',
        body:
          'Most rambling presentations fail before slide one because the speaker mistakes a Topic ("Neuroinflammation in Parkinson\'s") for a Goal ("Help peers judge whether blocking pathway X slows neuron loss") or a Central Message (a complete, defensible sentence claim). Rapid compression tools such as the 15-word working-message test and Half-Life Your Message (Aurbach et al., 2018: delivering the same idea in 60, 30, 15, and 8 seconds without talking faster) are powerful discovery exercises for stripping away clutter. Yet compression introduces a real epistemic hazard: oversimplification drift. artico pairs compression with a mandatory Two-Step Qualification Protocol so you first discover the load-bearing spine and then immediately restore the exact model, baseline, magnitude, or uncertainty boundary that keeps your claim honest.',
        jaBody:
          '焦点のぼやけた発表の大半は、「テーマ(話題の領域)」「目的(聴衆に起こしたい変化)」「核心メッセージ(根拠ある1文の主張)」「So What(この聴衆にとっての意義)」を混同したまま始まります。15語テストやHalf-Life Your Message(60秒→30秒→15秒→8秒と早口にせず削ぎ落とす演習)は核を掘り出す強力な発見ツールですが、短くしすぎると実験モデル・比較対象・不確実性が抜け落ち誇張に傾く危険があります。articoでは「第1段階:圧縮で核を発見」「第2段階:必須の科学的限定条件を即座に復元」という二段階プロトコルを徹底します。',
      },
      conceptualPillars: [
        {
          label: 'Four Distinct Planning Anchors',
          jaLabel: '混同厳禁の4要素：Topic / Goal / Central Message / So What',
          detail:
            'Topic names the domain; Goal names the observable evaluation or decision change you seek in this room; Central Message is the single complete, defensible claim; "So What?" explains why this specific audience should care right now. The exact same dataset legitimately yields different central messages for two different audiences.',
          jaDetail:
            'Topicは対象領域、Goalは聴衆の理解・判断に起こしたい変化、Central Messageは根拠で支えられる1文の結論、So Whatは目の前の聴衆が気にかけるべき理由です。同じデータでも聴衆が違えば適切な核心メッセージは変わります。',
          citation: 'iBiology Share Your Research (05. Know and Distill Your Message)',
        },
        {
          label: 'The 15-Word Working Test (Drafting Aid, Not Law)',
          jaLabel: '15語テストは「発見用の仮枠」であり絶対規則ではない',
          detail:
            'Drafting a rough 15-word version exposes vague nouns and missing verbs quickly. Treat it strictly as a diagnostic lens during drafting, never as a rigid cap that forbids necessary scientific boundaries in your final spoken claim.',
          jaDetail:
            '15語以内で仮書きすると曖昧な名詞止まりや主張の不在が一瞬で露呈します。ただし最終稿の文字数制限ではなく、論点の芯を確かめる下書きツールとして使います。',
          citation: 'iBiology My Talk Plan Exercise',
        },
        {
          label: 'Half-Life Your Message (60 / 30 / 15 / 8 Seconds)',
          jaLabel: 'Half-Life Your Message (60 / 30 / 15 / 8秒圧縮演習)',
          detail:
            'Aurbach, Prater, Patterson, and Zikmund-Fisher (2018) created Half-Life as a workshop-tested message-discovery exercise (practitioner tool, not an RCT). Speaking the same idea across four halving rounds without accelerating forces real-time triage until only the true spine survives.',
          jaDetail:
            'Aurbachら(2018)が提唱した実践ワークショップ手法(RCTではなく現場検証済みの発見ツール)です。早口にせず制限時間を半分ずつ減らすことで、削れない論理の背骨だけが残ります。',
          citation: 'Aurbach et al. (2018, Science Communication) [Practitioner Discovery Tool]',
        },
        {
          label: 'The Two-Step Qualification Protocol',
          jaLabel: '二段階限定条件プロトコル (Spine + Shield)',
          detail:
            'Step 1 (Compress to Discover): uncover the irreducible core claim or open question. Step 2 (Restore Essential Boundaries): immediately add back the minimal qualifying shield (model organism, comparison baseline, effect magnitude, or pending validation) so clarity never turns into hype.',
          jaDetail:
            '第1段階で極限まで削って核(Spine)を掴み、第2段階で主張を科学的に守る最小限の境界(対象モデル・比較基準・効果量・未検証点というShield)を直ちに復元します。',
          citation: 'artico Epistemic Integrity Standard; Wasserstein & Lazar (2016)',
        },
      ],
      ruleAndExceptions: {
        rule: 'State one primary goal and one defensible central message tailored to the room, using compression to find the spine and qualification to protect accuracy.',
        jaRule: '発表ごとに主目的と核心メッセージを1つに絞り、圧縮法で芯を見つけたあと必ず科学的限定条件を復元する。',
        rationale:
          'Listeners rarely recall more than one overarching claim a day later; pairing a crisp core sentence with an explicit evidence boundary makes that takeaway both memorable and trustworthy.',
        jaRationale:
          '翌日まで聴衆の記憶に残る結論は通常1つだけです。明快な核に正確な証拠境界を添えることで、記憶に残るうえに専門家からも信頼される主張になります。',
        exceptions: [
          'Exploratory, negative-result, or methods-troubleshooting talks do not require a bold triumph; a sharp central message can state precisely which hypothesis was ruled out or what open question remains.',
          'Executive decision briefings often deliver the crisp action recommendation first and state operational risk boundaries in the immediate follow-up sentence rather than overloading one breath.',
          'Two-way stakeholder dialogues (NASEM Goal 5) may center on a shared problem definition and trade-off map rather than advocating one pre-set answer.',
        ],
      },
      englishIntegration: {
        focus: 'Delivering a Crisp Central Claim Paired With Natural Spoken Scope Boundaries',
        jaFocus: '明快な核心主張と自然な口頭限定表現(Scope Boundary)の連結',
        contrasts: [
          {
            context: 'Stating the central takeaway with its scientific scope',
            writtenProse:
              'The present findings tentatively indicate an association between receptor inhibition and attenuated neurodegeneration within a murine model system.',
            awkward:
              'Our research is about Parkinson\'s disease and maybe it proves that blocking this receptor can cure neuron death in the future.',
            naturalSpoken:
              'Here is the core finding: blocking this immune signal cut dopaminergic neuron loss by thirty-eight percent in our mouse model. Human clinical trials are still years away, but it gives us a concrete upstream target.',
            why: 'Replaces both vague topic framing ("is about") and reckless overclaiming ("proves", "cure") with an active verb, exact magnitude, explicit model boundary, and calm "so what".',
            jaWhy: '単なるテーマ説明や根拠のない誇張(cure/proves)を避け、具体的な効果量(38%)・マウスモデルという範囲・臨床までの距離感を落ち着いた口頭英語で一体表現しています。',
          },
          {
            context: 'Introducing an honest negative or bounded result',
            writtenProse:
              'Empirical evaluation failed to demonstrate statistically meaningful superiority of the proposed architecture under low-memory constraints.',
            awkward:
              'Sorry, unfortunately our new algorithm did not really work very well on small phones, so this result is maybe disappointing.',
            naturalSpoken:
              'The takeaway here is a useful boundary: our pruning method cuts cloud GPU memory in half, but on edge phones it adds too much overhead to beat standard quantization.',
            why: 'Frames a negative or bounded finding as high-value engineering knowledge using decisive, non-apologetic contemporary American English.',
            jaWhy: '「残念ながら失敗した」と謝るのではなく、「クラウドGPUでは半減するがエッジ端末では上回れない」という有用な技術境界として堂々と報告しています。',
          },
        ],
        reusableFrames: [
          {
            frame: 'If you leave with one takeaway today, it is this: [core claim], at least under [scope boundary].',
            purpose: 'Delivering a qualified central message cleanly',
            jaPurpose: '限定条件付きの核心メッセージを明確に届ける',
          },
          {
            frame: 'In short, [compressed 8-second spine]. Now, the key boundary to keep in mind is [model or caveat].',
            purpose: 'Executing the Two-Step Qualification Protocol aloud',
            jaPurpose: '核の提示と限定条件の復元を2文で滑らかに行う',
          },
          {
            frame: 'Why does that matter for [this audience]? Because right now, [status-quo bottleneck].',
            purpose: 'Articulating an audience-specific "So What?"',
            jaPurpose: '目の前の聴衆に即した意義(So What)を結ぶ',
          },
          {
            frame: 'Our goal in the next [ten minutes] is not to cover every dataset, but to help you decide whether [specific question].',
            purpose: 'Separating presentation goal from exhaustive coverage',
            jaPurpose: '網羅ではなく聴衆の判断目的に焦点を絞る',
          },
        ],
      },
      interactiveData: {
        distillationExamples: [
          {
            field: 'Biology (Molecular Genetics)',
            topic: 'CRISPR-Cas9 enzyme engineering at the PCSK9 locus.',
            goal: 'Help molecular biologists evaluate whether engineered eSpCas9-v3 improves specificity enough to justify in vivo mouse testing.',
            rough8s: 'Our engineered Cas9 eliminates dangerous off-target DNA cuts without losing gene-editing power.',
            qualifiedFinal:
              'In primary human hepatocytes across six donors, eSpCas9-v3 cut off-target cleavage at the top homologous site 14-fold (from 4.2% to 0.3%) while maintaining 78% on-target editing, though genome-wide off-target profiling and in vivo delivery remain next steps.',
            soWhat:
              'Earlier high-fidelity variants forced a steep efficiency drop (down to 61%); this candidate preserves therapeutic editing potency while shrinking off-target risk enough to merit animal testing.',
          },
          {
            field: 'CS Systems (Distributed API)',
            topic: 'Microservices checkout API tail latency under high concurrency.',
            goal: 'Enable platform engineers to approve lowering the autoscaling trigger from 85% to 65% CPU before peak holiday traffic.',
            rough8s: 'Our checkout API crashes under heavy load because our dashboards lie about latency.',
            qualifiedFinal:
              'In single-region synthetic load tests, median checkout latency stays flat near 14 ms up to 90% CPU, while p99 latency spikes 30-fold to 420 ms once utilization crosses 75%, breaching our 100 ms SLA.',
            soWhat:
              'Monitoring medians masks a queueing saturation cliff that silently times out our slowest 1% of shoppers during surges; autoscaling at 65% CPU prevents checkout abandonment without rewriting the service.',
          },
          {
            field: 'Climate Policy (Regional Grid Operations)',
            topic: '2035 grid decarbonization and battery storage across U.S. regions.',
            goal: 'Support utility planners in prioritizing near-term capital allocation for 4-hour lithium-ion storage.',
            rough8s: 'Four-hour batteries solve grid carbon emissions everywhere at minimal cost.',
            qualifiedFinal:
              'Across four modeled regional grids, pairing existing solar with 4-hour storage cuts CAISO emissions intensity 62% by 2035 at the lowest marginal abatement cost ($11/MWh), whereas winter-peaking wind grids still require multi-day firm clean power.',
            soWhat:
              'Deploying 4-hour storage first in solar-dominant evening-ramp grids delivers the largest verified emissions cut per capital dollar while buying time to mature long-duration storage elsewhere.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'After completing a 60/30/15/8-second Half-Life Your Message exercise, your 8-second sentence says: "Our compound stops Parkinson\'s neuron death." Your real evidence is a 38% reduction in a mouse model with human testing years away. What is the right next step?',
        jaQuestion:
          '60/30/15/8秒のHalf-Life圧縮演習の末、「我々の化合物はパーキンソン病の神経細胞死を止める」という8秒文が出ました。しかし実際の根拠はマウスモデルでの38%減少で、臨床試験は数年先です。次に取るべき最善の対応はどれでしょうか。',
        options: [
          'Keep the 8-second sentence unchanged on your title slide because punchy claims improve audience recall.',
          'Abandon the Half-Life exercise and revert to a vague topic title like "Neuroinflammation in Parkinson\'s Disease."',
          'Keep the clear causal spine you uncovered, then immediately restore the mouse model, the 38% magnitude, and the pre-clinical boundary.',
        ],
        answerIndex: 2,
        explanation:
          'Half-Life Your Message is a discovery exercise, not a license to overclaim. Under the Two-Step Qualification Protocol, you preserve the clear focus discovered in the 8-second round while restoring the minimal scope, model, and magnitude boundaries that keep the claim scientifically accurate.',
        jaExplanation:
          'Half-Life法は論点の芯を発見する演習であり、誇張を正当化する手法ではありません。二段階プロトコルに従い、見つけた明確な芯を保ちつつマウスモデル・38%という規模・前臨床という境界を即座に復元します。',
      },
      workshopTitle: 'Run Half-Life & Apply the Two-Step Qualification Protocol',
      jaWorkshopTitle: 'Half-Life演習と二段階限定条件の復元ワーク',
      workshopPrompt:
        'Use the interactive 60 → 30 → 15 → 8 second timer above (or practice aloud with a partner keeping time). Do not talk faster as the timer halves; shed secondary details. Then write four crisp lines below: Topic, Primary Goal, Qualified Central Message (spine + restored boundaries), and Audience-Specific "So What?".',
      jaWorkshopPrompt:
        '上の60→30→15→8秒タイマーを使い、早口にせず削ぎ落とす練習を声に出して行ってください。その上で、(1)テーマ、(2)主目的、(3)限定条件を復元した核心メッセージ、(4)この聴衆にとってのSo Whatの4行を下に仕上げてください。',
      blueprintField: 'message',
      criteria: [
        'Clearly separates Topic (noun phrase) from Goal (audience change) and Central Message (complete claim)',
        'Restores essential scope, model, baseline, or uncertainty boundaries after 8-second compression',
        'Connects the "So What?" directly to this specific audience\'s stakes or next decision',
      ],
      spokenPrompt:
        'The core message is simple: lowering our autoscale trigger to sixty-five percent CPU keeps p99 checkout latency under our hundred-millisecond limit. One boundary to note is that these runs cover single-region traffic, and cross-region failover adds about twenty-five milliseconds.',
      sampleDraft:
        'Topic: Electrolyte additives for cold-weather lithium-ion EV batteries.\nGoal: Enable battery-pack engineers to judge whether fluorinated co-solvent B merits full pack-level thermal abuse testing.\nQualified Central Message: Adding 4% co-solvent B retained 84% discharge capacity at minus 20 C across 200 coin-cell cycles (versus 51% for baseline), though full pouch-cell gassing and cycle-life stability above 45 C remain under evaluation.\nSo What: Cold-climate EV range loss is our top customer complaint; this drop-in formulation improves low-temperature performance without changing cathode chemistry or factory tooling.',
    },
  },

  // =========================================================================
  // MODULE 2: ARCHITECTURE & SCIENTIFIC STORYTELLING
  // =========================================================================
  {
    id: '04',
    slug: 'structuring-reasoning-abt-pyramids',
    moduleId: 'm2',
    kind: 'structure-lab',
    title: 'Structuring Reasoning: ABT, Pyramids & Fractal Trees',
    jaTitle: '論理の建築：ABT・ピラミッド構造・フラクタルツリー',
    subtitle:
      'Choosing the right architecture for your audience\'s task while honoring the ethical line between story and statistics.',
    jaSubtitle:
      '聴衆の懐疑度と判断タスクに応じた構造選択(ABT / BLUF / フラクタルツリー / 発見型)と、物語と統計証拠の倫理的使い分け。',
    estimatedMinutes: 18,
    prerequisites: ['03'],
    videoSegmentIds: ['vid-fnd-08', 'vid-fnd-10'],
    slideIds: [],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'Structure is not a single universal template; it is a logical architecture matched to how your room evaluates evidence.',
        jaHeadline: '構成は万能の1テンプレートではない：聴衆が証拠を評価する順序に合わせて選ぶ論理建築である',
        body:
          'Many technical talks fail by defaulting to "And, And, And" (AAA) chronological listing: background, then dataset one, then dataset two, leaving listeners wondering why any fact matters. Practitioner frameworks solve distinct architectural jobs: Randy Olson\'s ABT (And-But-Therefore) introduces honest causal tension; Barbara Minto\'s Pyramid Principle leads top-down (BLUF) for time-pressed decision-makers; Jean-luc Doumont\'s Fractal Trees organize arguments into 2 to 4 prunable branches aligned with working memory and attention contours; and Progressive Discovery with a brief Preview works best when skeptical peers must inspect premises before accepting a surprising conclusion. Crucially, meta-analytic persuasion science proves that narratives increase engagement and behavioral intention while statistical evidence drives factual belief (Zebregs et al., 2015; Oschatz & Marker, 2020), creating an ethical duty never to let one vivid anecdote disguise weak base rates (Dahlstrom, 2014).',
        jaBody:
          '多くの技術発表は「背景があり、そしてデータ1があり、そしてデータ2がある」という平坦な羅列(AAA)に陥り、聴衆が因果の重要度を追えなくなります。実務フレームワークはそれぞれ異なる課題を解決します：Randy OlsonのABTは誠実な因果の緊張を生み、Barbara Mintoのピラミッド原則(BLUF)は多忙な意思決定者に結論から提示し、Jean-luc Doumontのフラクタルツリーはワーキングメモリに合う2〜4本の枝で時間短縮にも耐える構造を作り、段階的発見＋全体予告型は懐疑的な専門家に前提から納得を積み上げます。さらにメタ分析研究により、物語は行動意図を高め統計証拠は事実認識を動かすことが示されており、極端な逸話で母集団の確率を誤認させない倫理的責任が求められます。',
      },
      conceptualPillars: [
        {
          label: 'Olson\'s ABT Engine vs. AAA & DHY',
          jaLabel: 'OlsonのABT構造 vs. 平坦なAAAと混乱のDHY',
          detail:
            'AAA ("And, And, And") lists accurate facts without tension; DHY ("Despite, However, Yet") piles contradictions into whiplash. ABT establishes shared ground (And), names the real anomaly, gap, or obstacle (But), and derives the logical investigation or recommendation (Therefore) at both talk scale and between body sections.',
          jaDetail:
            'AAAは事実を並べるだけで推進力がなく、DHY(しかし・けれども・だがの連打)は論点を霧散させます。ABTは共有前提(And)→未解決の矛盾や壁(But)→論理的対応や検証(Therefore)という因果の推進力を発表全体にも各節の繋ぎにも通します。',
          citation: 'Olson (2015, Houston, We Have a Narrative) [Practitioner Narrative Model]',
        },
        {
          label: 'Minto Pyramid (BLUF) vs. Progressive Discovery',
          jaLabel: 'Mintoピラミッド(結論先行BLUF)と発見型構成の使い分け',
          detail:
            'In executive, funding, and engineering-decision briefings, Minto\'s BLUF puts the governing recommendation up front backed by 2 to 4 MECE pillars. In skeptical peer-reviewed seminars, leading prematurely with a bold claim can trigger mental counter-arguing before listeners see your controls; use Progressive Discovery or a Hybrid Preview instead.',
          jaDetail:
            '経営・予算・設計決裁の場では結論先行(BLUF)＋重複漏れのない2〜4本の柱(MECE)が最適です。一方、懐疑的な学会発表では統制条件を示す前に大胆な結論だけ投げると反論モードに入るため、根拠を積み上げる発見型やハイブリッド予告型が有効です。',
          citation: 'Minto (2009, The Pyramid Principle) [Practitioner Logic Model]',
        },
        {
          label: 'Doumont\'s Fractal Trees & Attention Contours',
          jaLabel: 'Doumontのフラクタルツリーと注意曲線の活用',
          detail:
            'Organizing a talk as a hierarchical tree of 2 to 4 main branches (matching Cowan\'s chunk limit) lets you cut lower leaves cleanly if your time slot shrinks, without decapitating the main claim. Treat the opening and closing attention peaks as prime real estate rather than wasting them on housekeeping.',
          jaDetail:
            '主張を頂点に2〜4本の主枝へ分岐させるツリー構造にすると、当日持ち時間が削られても末端の葉だけ間引いて幹を守れます。聴衆の注意が高まりやすい冒頭と終盤を事務連絡で浪費せず、核心の設計に充てます。',
          citation: 'Doumont (2009, Trees, Maps, and Theorems); Cowan (2001)',
        },
        {
          label: 'Ethical Persuasion: Story for Stakes, Data for Truth',
          jaLabel: '倫理的説得の基準：物語は意義に、統計は事実認定に',
          detail:
            'Meta-analyses show narratives reliably nudge attitudes and intentions (Braddock & Dillard, 2016; Oschatz & Marker, 2020), while statistical evidence has stronger weight on factual beliefs (Zebregs et al., 2015). Because narrative transportation lowers critical scrutiny (Dahlstrom, 2014), always pair illustrative cases with representative base rates, denominators, and limitations.',
          jaDetail:
            'メタ分析では、物語は態度や行動意図に影響しやすく、統計証拠は事実認識への影響が強いことが確認されています。物語への没入は批判的検証を弱める(Dahlstrom, 2014)ため、個別事例を語る際は必ず母集団の割合・分母・限界を併記します。',
          citation: 'Dahlstrom (2014, PNAS); Zebregs et al. (2015); Braddock & Dillard (2016); Oschatz & Marker (2020)',
        },
      ],
      ruleAndExceptions: {
        rule: 'Pick the logical architecture that fits your audience\'s evaluation task, keep body branches to 2 to 4 clear chunks, and never let dramatic storytelling override representative evidence.',
        jaRule: '聴衆の判断タスクに合う構成を選び、本論の柱を2〜4本に収め、演出的な物語で代表的なデータや母集団の確率を歪めない。',
        rationale:
          'Mismatching structure to audience skepticism creates immediate friction (bored executives in discovery talks, skeptical scientists in BLUF pitches), while ungrounded anecdotes violate scientific trust.',
        jaRationale:
          '構造と聴衆の期待がズレると摩擦が生じ(経営層への長い前置き、専門家への性急な断言)、代表性のない逸話だけの説得は科学的信頼を損ないます。',
        exceptions: [
          'Nancy Duarte\'s "what is vs. what could be" sparkline (2010, practitioner persuasion model) works well for transformational advocacy or product-vision talks, but should never be forced onto neutral status updates or unresolved experiments.',
          'Chronological narrative is legitimately useful in incident post-mortems, clinical case histories, or field expeditions where temporal sequence itself explains causality.',
          'ABT does not demand manufactured drama: in research, the "But" can be a quiet, honest measurement gap and the "Therefore" can be a careful feasibility check.',
        ],
      },
      englishIntegration: {
        focus: 'Causal Pivot Language & Honest Story-to-Data Grounding',
        jaFocus: '因果の転換語(Pivot)と事例・統計の誠実な接続表現',
        contrasts: [
          {
            context: 'Connecting a physical constraint to an engineering method (modeled on Katie Bouman)',
            writtenProse:
              'Angular resolution limitations precluded single-aperture imaging; consequently, interferometric synthesis was adopted.',
            awkward:
              'The black hole is very far away, and the ring is very small, and we cannot build an Earth-sized dish, and we used multiple telescopes.',
            naturalSpoken:
              'From Earth, that glowing ring looks as small as an orange sitting on the surface of the moon. To see something that tiny, you would need a telescope the size of the entire Earth. Obviously we cannot build one giant dish, so instead we linked observatories across the globe into a single computational telescope.',
            why: 'Replaces flat AAA ("and... and...") with crisp causal hinges ("To see...", "Obviously we cannot...", "so instead...") plus a vivid quantitative scale anchor.',
            jaWhy: '平坦なandの羅列を排し、物理的制約から工学的解決へ必然的に導く因果の転換表現と、直感的なスケール比喩を組み合わせています。',
          },
          {
            context: 'Grounding an illustrative human case inside representative statistics',
            writtenProse:
              'Case 14 exemplifies severe acute readmission; aggregate cohort incidence was quantified at 11.4%.',
            awkward:
              'Let me tell you a heartbreaking story about one patient who came back to the ER, which proves our current discharge system is completely broken.',
            naturalSpoken:
              'To see what this delay looks like at the bedside, consider one representative case from our cohort. Now, one patient alone is just an anecdote, so let us check the base rate across all twelve hundred discharges: eleven point four percent returned within thirty days.',
            why: 'Honors Dahlstrom\'s ethical standard explicitly: uses a case to build concrete intuition while immediately signaling its status relative to the full sample denominator.',
            jaWhy: '個別事例で具体的なイメージを共有しつつ、「1人の話は逸話にすぎないため全1,200例の母集団で確認する」と明言することで高い倫理性と説得力を両立します。',
          },
        ],
        reusableFrames: [
          {
            frame: 'We already know [shared premise], and [established fact]. But [exact unresolved gap]. Therefore, we tested [method].',
            purpose: 'Delivering an honest ABT thesis statement',
            jaPurpose: '誇張のない誠実なABT主張文を組み立てる',
          },
          {
            frame: 'My recommendation up front is [action], for three independent reasons: [1], [2], and [3].',
            purpose: 'Opening a Minto Pyramid (BLUF) briefing',
            jaPurpose: 'ピラミッド原則(結論先行)で3本柱を提示する',
          },
          {
            frame: 'Why is that a problem? Because once [condition crosses threshold], [consequence].',
            purpose: 'Creating mid-body ABT causal pull',
            jaPurpose: '本論の途中で因果的な関心を引き寄せる',
          },
          {
            frame: 'That single case illustrates the mechanism, and across our full sample of [N], the pattern holds in [X] percent of cases.',
            purpose: 'Pairing narrative intuition with representative base rates',
            jaPurpose: '個別事例と代表統計を倫理的に接続する',
          },
        ],
      },
      interactiveData: {
        structures: [
          {
            id: 'abt',
            name: 'ABT Scientific Narrative',
            bestFor:
              'Conference research talks, grant pitches, science communication, and any talk where flat background exposition risks losing causal momentum.',
            avoidWhen:
              'The occasion is a simple factual status dashboard with no unresolved tension, or when forcing drama would exaggerate a modest incremental finding.',
            skeleton: [
              'AND: Establish shared domain knowledge and why the system works today.',
              'BUT: Introduce the specific anomaly, bottleneck, or knowledge gap.',
              'THEREFORE: Present the method, evidence, and bounded conclusion that resolves or narrows that gap.',
              'Repeat mini-ABT hinges between major body sections.',
            ],
            exampleOpening:
              'Lithium-ion batteries power modern EVs reliably in mild weather, and fast chargers now cut road-trip stops under twenty minutes. But once temperatures drop below freezing, standard electrolytes lose nearly half their usable range. Therefore, we screened three fluorinated co-solvents to keep ions moving in sub-zero conditions.',
          },
          {
            id: 'pyramid',
            name: 'Minto Pyramid (BLUF)',
            bestFor:
              'Executive reviews, budget approvals, engineering architecture decisions, clinical operations meetings, and time-compressed leadership briefings.',
            avoidWhen:
              'Facing skeptical academic peers who need to inspect controls and methodology before accepting a counterintuitive conclusion.',
            skeleton: [
              'Apex (First 45 seconds): State the governing recommendation or decision cleanly.',
              'Level 2 (2 to 4 MECE Pillars): Present mutually exclusive, collectively exhaustive supporting reasons.',
              'Level 3 (Targeted Evidence): Unpack one chart, cost table, or risk check under each pillar.',
              'Close: Confirm the exact decision, owner, and fallback risk trigger.',
            ],
            exampleOpening:
              'We recommend moving our checkout autoscaler threshold from eighty-five percent down to sixty-five percent CPU before November. Three findings support that move: tail latency spikes thirty-fold past seventy-five percent, extra compute adds less than two percent to monthly cost, and rolling it out requires zero application code changes.',
          },
          {
            id: 'fractal',
            name: 'Doumont Fractal Tree',
            bestFor:
              'Complex multi-part technical briefings, thesis defenses, and variable-time meetings where a moderator or executive may abruptly cut your slot in half.',
            avoidWhen:
              'Ultra-short 2-to-3-minute lightning talks where only one single evidence branch fits.',
            skeleton: [
              'Root: One clear governing takeaway anchored at the opening.',
              'Main Branches (2 to 4): Independent thematic pillars matching working-memory chunk limits.',
              'Sub-Leaves: Supporting experiments, sensitivity checks, or secondary examples cleanly nested below.',
              'Maps: Brief transition recaps showing which branch just closed and which opens next.',
            ],
            exampleOpening:
              'To decide whether this grid plan holds up by 2035, we need to evaluate three independent dimensions: emissions reduction, marginal capital cost, and winter reliability. I will walk through each branch in turn so you can see where 4-hour storage wins and where it stops.',
          },
          {
            id: 'hybrid',
            name: 'Progressive Discovery + Preview',
            bestFor:
              'Interdisciplinary seminars, faculty job talks, public science lectures (like Jennifer Doudna\'s CRISPR TED talk), and mixed expert/non-expert rooms.',
            avoidWhen:
              'A 5-minute executive stand-up that needs an immediate binary go/no-go verdict in sentence one.',
            skeleton: [
              'High-Level Orientation: Name the central stake and plain-language breakthrough early.',
              '3-to-4-Part Preview: Lay out the exact roadmap so listeners have a mental map.',
              'Progressive Evidence Build: Unpack mechanism, controls, and empirical results step by step.',
              'Earned Synthesis & Implications: Deliver the qualified conclusion and open ethical or scientific questions.',
            ],
            exampleOpening:
              'New gene-editing tools let researchers rewrite specific DNA letters inside living cells, raising both clinical promise and serious ethical questions. Over the next fifteen minutes, I will walk through how the mechanism works, what our hepatocyte specificity data actually show, where off-target risks remain, and what testing comes next.',
          },
        ],
        abtTransform: {
          aaa: 'Urban trees cool city streets in summer, and we collected surface temperature data across forty-two neighborhoods in Phoenix and Osaka, and we measured canopy density using satellite imagery, and we compared income brackets across census tracts, and we also ran an energy-use simulation for residential air conditioning.',
          abt: 'Urban tree canopy can cool summer street temperatures by up to four degrees Celsius, and cities are investing millions in planting campaigns. But across forty-two neighborhoods we mapped, new plantings clustered in already shaded, wealthier tracts while the hottest low-income blocks stayed bare. Therefore, we built a heat-equity routing model showing how redirecting thirty percent of planting budgets cuts peak residential cooling demand twice as much per tree.',
        },
      },
    },
    practice: {
      decision: {
        question:
          'Meta-analyses comparing narrative and statistical evidence (Zebregs et al., 2015; Oschatz & Marker, 2020) and Dahlstrom (2014) reveal a crucial asymmetry. How should a presenter ethically deploy stories and statistics in a health or engineering policy talk?',
        jaQuestion:
          '物語証拠と統計証拠を比較したメタ分析(Zebregs et al., 2015; Oschatz & Marker, 2020)およびDahlstrom(2014)は重要な非対称性を示しています。医療や工学の政策発表で物語と統計を倫理的にどう組み合わせるべきでしょうか。',
        options: [
          'Replace statistics with a single dramatic personal story because stories always win on factual beliefs as well as emotion.',
          'Use narrative structure and a representative case to clarify human stakes and causal flow, while warranting factual claims with representative statistics, denominators, and uncertainty.',
          'Eliminate all narrative tension and read raw tables sequentially so listeners remain completely detached from human outcomes.',
        ],
        answerIndex: 1,
        explanation:
          'Empirical meta-analyses show statistical evidence has stronger impact on factual beliefs, whereas narratives exert stronger influence on engagement and behavioral intentions while lowering counter-arguing. Ethical presenters use ABT flow and representative vignettes for intelligibility while grounding factual claims in transparent statistics and base rates.',
        jaExplanation:
          'メタ分析では事実認識には統計証拠が、行動意図や関与には物語が強く作用し、物語は批判的検証を弱めやすいことが示されています。ABT構成や代表的事例で理解と意義を助けつつ、事実主張は母集団の統計と不確実性で裏づけるのが倫理的基準です。',
      },
      workshopTitle: 'Convert a Flat AAA Outline Into an Honest Architecture',
      jaWorkshopTitle: '平坦なAAA構成を聴衆適合型の論理建築へ組み替える',
      workshopPrompt:
        'Choose the best-fit structure for your talk (ABT, Minto Pyramid BLUF, Doumont Fractal Tree, or Progressive Discovery + Preview) and state in one sentence why it matches your audience\'s evaluation task. Then write a single honest ABT spine (And / But / Therefore) plus 2 to 4 main body branches.',
      jaWorkshopPrompt:
        '自分の発表に最も適した構成(ABT / ピラミッドBLUF / フラクタルツリー / 発見＋予告型)を1つ選び、聴衆の評価タスクと合致する理由を1文で書いてください。続けて誠実なABT1文(And / But / Therefore)と2〜4本の本論の柱を設計してください。',
      blueprintField: 'structure',
      criteria: [
        'Explicitly justifies the chosen architecture based on audience skepticism and decision task',
        'Includes a genuine "But" tension grounded in evidence rather than fabricated hype',
        'Limits top-level body branches to 2 to 4 clean, prunable chunks',
      ],
      spokenPrompt:
        'Standard blood-pressure monitors work well in quiet clinics, and home cuffs are inexpensive. But nearly a third of home readings miss cuff-position errors, skewing medication adjustments. Therefore, we built a lightweight pressure-wave check that flags misplacement before logging the number.',
      sampleDraft:
        'Chosen Architecture: Hybrid Progressive Discovery + Preview (mixed clinical engineering review panel; peers need validation controls before trusting an algorithm).\nHonest ABT Spine: Standard home blood-pressure cuffs are widely used, and clinicians rely on their logs for dosing. But in our 300-patient audit, 31% of home readings were skewed by improper arm height or cuff tightness. Therefore, we tested a two-second pulse-wave quality gate that flags invalid readings in real time.\n3 Fractal Body Branches:\n1. Quantifying real-world home cuff error (n = 300 audit).\n2. How the two-second pulse-wave quality check works.\n3. Accuracy, false-rejection trade-offs, and clinic pilot boundary.',
    },
  },

  // =========================================================================
  // LESSON 05
  // =========================================================================
  {
    id: '05',
    slug: 'openings-empowerment-background',
    moduleId: 'm2',
    kind: 'opening-lab',
    title: 'Openings, Empowerment Promises & Essential Background',
    jaTitle: '冒頭60秒・Empowerment Promise・必要最小限の背景',
    subtitle:
      'Replacing cold jokes and 10-minute textbook dumps with clear stakes, an Empowerment Promise, and a body-first roadmap.',
    jaSubtitle:
      '場が温まっていない冒頭ジョークや長すぎる教科書的背景説明を断ち、Empowerment Promise・4つの冒頭マイルストーン・簡潔な全体地図で掴む。',
    estimatedMinutes: 15,
    prerequisites: ['04'],
    videoSegmentIds: ['vid-fnd-05', 'vid-fnd-hook'],
    slideIds: [],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'Use the opening attention peak to promise real intellectual value, not to tell a cold joke or recite a textbook chapter.',
        jaHeadline: '冒頭の注意のピークは、唐突なジョークや教科書的復習ではなく「確かな知的価値の約束」に使う',
        body:
          'During the first 30 to 60 seconds of a talk, listeners are closing laptops, adjusting posture, and calibrating to your vocal cadence and accent. That is why Patrick Winston (MIT OpenCourseWare) cautions against opening with a rehearsed joke: the room is not calibrated to you yet. Instead, open with an Empowerment Promise that tells listeners concretely what they will understand, evaluate, or be able to do by the end of your talk. Follow Jean-luc Doumont\'s four opening milestones (Need, Task, Main Message, Preview) and apply iBiology\'s body-first design rule: build your 2 to 4 core evidence blocks first so you only include the exact background terms needed to decode them, cutting the notorious 10-minute literature dump.',
        jaBody:
          '発表開始からの30〜60秒間、聴衆はまだパソコンを閉じたり話し手の声質や速度に耳を慣らしたりしている段階です。MITのPatrick Winston教授が冒頭ジョークを避けるべきだと説く理由はまさにここにあります。代わりに、この発表が終わる頃には何が理解でき、何を判断できるようになるのかを具体的に告げる「Empowerment Promise」で始めます。さらにDoumontの4つの冒頭マイルストーン(必要性・課題・核心・予告)と、iBiologyの「本論先行設計」を組み合わせることで、10分間も続く冗長な背景説明を根絶できます。',
      },
      conceptualPillars: [
        {
          label: 'Winston\'s Empowerment Promise Over Cold Jokes',
          jaLabel: 'WinstonのEmpowerment Promise (冒頭ジョークの回避)',
          detail:
            'Opening jokes routinely misfire because listeners are still tuning into your voice. Telling the room immediately what new capability, decision lens, or insight they will take away earns instant, respectful attention across cultures and disciplines.',
          jaDetail:
            '聴衆が話し手の声とリズムに馴染む前のジョークは滑りやすく、国際会場では文化差の危険もあります。「この15分で何が判断できるようになるか」を最初に約束する方が普遍的に機能します。',
          citation: 'Winston, MIT OpenCourseWare (How to Speak) [Practitioner Heuristic]',
        },
        {
          label: 'Doumont\'s Four Opening Milestones',
          jaLabel: 'Doumontの4つの冒頭マイルストーン',
          detail:
            'A complete, disciplined introduction covers four beats cleanly: (1) Need (why a real gap matters), (2) Task (what you investigated or built), (3) Main Message (your governing claim or question), and (4) Preview (a crisp 2-to-4-part roadmap for talks longer than ~5 minutes).',
          jaDetail:
            '過不足のない導入は「Need(なぜその課題が重要か)→Task(自分たちが何に取り組んだか)→Main Message(核心の主張や問い)→Preview(5分超の発表での2〜4部の全体地図)」の4拍で完結します。',
          citation: 'Doumont (2009, Trees, Maps, and Theorems)',
        },
        {
          label: 'Body-First Design Cuts the 10-Minute Background Dump',
          jaLabel: '本論先行設計で「10分の背景ダンプ」を削ぎ落とす',
          detail:
            'Speakers who design linearly from Slide 1 exhaust half their time reciting textbook history. Design your core evidence slides first, then ask ruthlessly: "What is the minimum background a listener truly needs right before Evidence Block 1?" Everything else gets cut or deferred just-in-time.',
          jaDetail:
            'スライド1枚目から順番に作ると背景紹介が肥大化します。先に本論の主要証拠スライドを確定させ、「最初の証拠を理解するために本当に不可欠な前提知識は何か」を逆算して導入を最小化します。',
          citation: 'iBiology Share Your Research Curriculum',
        },
        {
          label: 'Optional Authentic Hooks & Informative Talk Titles',
          jaLabel: '無理のないフックと正確な発表タイトル',
          detail:
            'A good hook (a relatable everyday object, surprising discrepancy, or concise case) is strictly optional and works only when it connects organically to your core question. Likewise, make your talk title informative and accurate so the right audience shows up with the right mental model.',
          jaDetail:
            '身近な現象や意外な事実で引くフックは必須ではなく、核心の問いと自然につながる場合だけ使います。タイトルも奇をてらわず内容を正確に予告することで、適切な期待を持った聴衆が集まります。',
          citation: 'iBiology (14. The Hook); Stanford Oral Communication Program',
        },
      ],
      ruleAndExceptions: {
        rule: 'Deliver a clear Empowerment Promise, stakes, and a question-driven roadmap inside the first 60 to 90 seconds, keeping background strictly proportional to what your first evidence slide requires.',
        jaRule: '冒頭60〜90秒以内にEmpowerment Promise・課題の意義・問いベースの全体地図を示し、背景説明は最初の証拠スライドの解読に必須な量だけに絞る。',
        rationale:
          'When listeners know where the talk is going and what they stand to gain, working memory allocates attention efficiently instead of burning capacity wondering when the real point will begin.',
        jaRationale:
          '行き先と得られる価値が冒頭で見えていれば、聴衆は「いつ本題に入るのか」と探る無駄な認知負荷を払わずに済みます。',
        exceptions: [
          'A brief, organic light remark can work if it responds naturally to an immediate shared event in the room or the host\'s introduction rather than a canned joke.',
          'Teaching lectures and tutorials intentionally devote several minutes to foundational pre-training, delivered through concrete examples and active checks rather than passive literature slides.',
          'In 3-minute lightning or 3MT talks, skip a formal multi-item roadmap and move directly from a 10-second shared anchor into the core mechanism and stakes.',
        ],
      },
      englishIntegration: {
        focus: 'Zero-Throat-Clearing Openings & Question-Driven Roadmaps',
        jaFocus: '前置きゼロの直球導入と「問い」で予告するロードマップ英語',
        contrasts: [
          {
            context: 'Opening a 15-minute technical seminar',
            writtenProse:
              'The objective of the current presentation is to elucidate recent methodological advances pertaining to lithium-ion separator stability.',
            awkward:
              'Good morning everyone. Thank you so much for inviting me today. Can everyone hear me in the back? Okay, great. Today I am going to talk about my research on battery separators. Here is my outline: Introduction, Methods, Results, Conclusion.',
            naturalSpoken:
              'By the end of these fifteen minutes, you will see why most lithium-ion runaway chains start at one hundred thirty-five degrees, and how a ceramic coating buys fifty degrees of safety margin. I will walk through three questions: where standard separators fail, what we changed, and how the cell held up under nail-penetration testing.',
            why: 'Eliminates empty throat-clearing and generic paper headings ("Introduction, Methods, Results"), delivering Winston\'s Empowerment Promise and a 3-question roadmap immediately.',
            jaWhy: '「聞こえますか」「構成は導入・方法・結果です」という無内容な定型句を削り、15分後に得られる知見の約束と3つの具体的な問いで即座に引き込んでいます。',
          },
          {
            context: 'Introducing only essential just-in-time background',
            writtenProse:
              'Before proceeding, a comprehensive twenty-year historical overview of superconducting cavity fabrication is warranted.',
            awkward:
              'Before I show my data, I have to spend eight slides explaining the whole history of this field from 1995 so please bear with me.',
            naturalSpoken:
              'You only need one piece of background to read the plots ahead: thermal conductivity in silicon depends on how far crystal vibrations travel before hitting a wall.',
            why: 'Signals respect for the room\'s time ("You only need one piece of background") and activates Mayer\'s pre-training principle cleanly.',
            jaWhy: '「これから見るグラフを読むのに必要な前提は1つだけです」と宣言することで、聴衆の安心感と集中力を同時に引き上げます。',
          },
        ],
        reusableFrames: [
          {
            frame: 'By the end of these [twelve] minutes, you will know how to evaluate [core trade-off] and where [method] breaks down.',
            purpose: 'Delivering a concrete Empowerment Promise',
            jaPurpose: '具体的なEmpowerment Promiseを提示する',
          },
          {
            frame: 'To answer that, I will walk through three questions: first [Q1], second [Q2], and third [Q3].',
            purpose: 'Replacing a dry Table-of-Contents slide with a question roadmap',
            jaPurpose: '単調な目次を「3つの問い」の地図へ変える',
          },
          {
            frame: 'You only need one piece of background before we look at the data: [single key concept].',
            purpose: 'Scoping essential just-in-time background cleanly',
            jaPurpose: '必要最小限の前提知識だけを端的に導入する',
          },
          {
            frame: 'Let us skip the textbook history and jump straight to the bottleneck that still blocks [practical goal].',
            purpose: 'Cutting a background dump decisively in specialist rooms',
            jaPurpose: '専門家向け会場で冗長な歴史説明を潔く省く',
          },
        ],
      },
      interactiveData: {
        openingContrasts: [
          {
            field: 'Medicine (Clinical Oncology)',
            weakJokeOrDump:
              'So a radiologist and an oncologist walk into a conference... Anyway, lung cancer is the leading cause of cancer death worldwide. In 1978, the first platinum regimens were introduced, and over the next six slides I will review four decades of chemotherapy guidelines.',
            strongEmpowerment:
              'Over the next twelve minutes, I want to give you the evidence to judge whether adding a targeted kinase inhibitor to standard chemotherapy delivers enough survival benefit to justify its toxicity profile in advanced lung cancer.',
            roadmapSentence:
              'We will look at three pieces: the Phase II survival curve across one hundred eighty patients, the adverse-event trade-off, and which biomarker subgroup drove the gain.',
            why: 'Replaces a flat cold joke and 40-year textbook recap with the exact clinical decision oncologists actually care about.',
          },
          {
            field: 'Engineering (Structural Bridge Audit)',
            weakJokeOrDump:
              'Hello everyone, thanks for having me. As engineers we all love bridges, right? Slide two shows the complete construction blueprint of the Route 9 viaduct from 1986 and twelve pages of finite-element mesh settings.',
            strongEmpowerment:
              'In the next ten minutes, you will see exactly which single span of the Route 9 viaduct falls below safety code and why focusing our entire Q3 retrofit budget there removes the immediate structural risk.',
            roadmapSentence:
              'I will cover the load-rating audit across all twelve girders, isolate why Pier Span G-04 crossed eighty-eight percent fatigue life, and outline our gusset-plate retrofit timeline.',
            why: 'Gives decision-makers an immediate operational stake and puts finite-element mesh parameters in backup slides where they belong.',
          },
          {
            field: 'Physics (Condensed Matter / Thermoelectrics)',
            weakJokeOrDump:
              'Good afternoon. Today I will present about phonon transport in silicon nanostructures. First, let us derive the Boltzmann transport equation from scratch on the next four slides.',
            strongEmpowerment:
              'Silicon conducts electricity well, which is great for thermoelectrics, but it normally conducts heat too well to hold a temperature gradient. By the end of this talk, you will see how shrinking silicon to fifty-nanometer nanowires cuts heat conduction eight-fold while keeping electrical flow intact.',
            roadmapSentence:
              'First I will tie that drop to one variable in Fourier\'s law, then walk through our cryogenic measurements from twenty to three hundred Kelvin, and finally note the fabrication yield limit we still need to solve.',
            why: 'Frames the core physical paradox in two plain sentences before touching a single equation, earning immediate curiosity across physics subfields.',
          },
          {
            field: 'Business / AI (Production LLM Systems)',
            weakJokeOrDump:
              'Hi everyone, AI is changing the world faster than ever, as we all know! Today I want to walk through our team\'s journey over the past two quarters and all fifteen models we benchmarked.',
            strongEmpowerment:
              'When teams deploy long-context language models on standard servers, the real cost bottleneck is rarely raw compute; it is key-value cache memory. Today you will leave with a concrete rule of thumb for cutting serving memory in half without degrading retrieval accuracy.',
            roadmapSentence:
              'I will show where memory balloons during multi-turn prompts, walk through our eviction policy, and share the exact edge case where aggressive pruning hurts accuracy.',
            why: 'Cuts generic AI hype and chronological "team journey" rambling in favor of a sharp operational takeaway and honest failure boundary.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'You have 15 minutes at an interdisciplinary symposium and realize your first draft spends seven slides reviewing textbook background before showing your first experiment. What is the strongest revision?',
        jaQuestion:
          '異分野合同シンポジウムで持ち時間15分の発表を準備したところ、最初の実験結果に辿り着くまでに教科書的な背景説明スライドが7枚も続いてしまいました。最も適切な修正方針はどれでしょうか。',
        options: [
          'Speak 35% faster through those seven background slides so you still finish on time.',
          'Open with a rehearsed icebreaker joke to buy goodwill before walking through all seven background slides.',
          'Redesign body-first: cut textbook history down to the one or two concepts strictly needed to decode your first result, and open with an Empowerment Promise plus a 3-part roadmap.',
        ],
        answerIndex: 2,
        explanation:
          'Speeding up increases idea-pace overload, and cold jokes rarely rescue bloated openings. Body-first triage removes every background detail not required to interpret your core evidence, leaving room for a sharp Empowerment Promise and clear roadmap.',
        jaExplanation:
          '早口で乗り切ろうとすると聴衆の情報処理が破綻し、冒頭ジョークも長い前置きを救えません。本論の証拠から逆算して不可欠な1〜2概念だけに背景を絞り、Empowerment Promiseと3部地図で端的に始めるのが最善です。',
      },
      workshopTitle: 'Draft Your First 60 Seconds & Accurate Talk Title',
      jaWorkshopTitle: '冒頭60秒スクリプトと正確な発表タイトルの設計',
      workshopPrompt:
        'Write four compact elements for your talk: (1) an informative, non-clickbait talk title; (2) a two-sentence Empowerment Promise naming what listeners will understand or be able to judge; (3) the single piece of essential background needed right before Evidence Block 1 (and note one textbook background item you cut); and (4) a 3-part question-driven roadmap sentence.',
      jaWorkshopPrompt:
        '自分の発表について4要素を作成してください：(1)煽りのない正確な発表タイトル、(2)聴衆が終盤に得られる理解・判断力を約束する2文のEmpowerment Promise、(3)最初の証拠ブロック直前に本当に必要な前提知識1つ(および今回削った教科書的背景1つ)、(4)3つの問いで予告するロードマップ1文。',
      blueprintField: 'opening',
      criteria: [
        'Eliminates empty throat-clearing, cold jokes, and generic "Introduction / Methods / Results" outlines',
        'States an explicit Empowerment Promise matched to the audience\'s task',
        'Includes only background strictly needed to decode the first evidence block',
      ],
      spokenPrompt:
        'By the end of these twelve minutes, you will see why median dashboards hide peak checkout failures, and where we should set our autoscale threshold instead. I will cover three pieces: the saturation cliff, the cost trade-off, and the rollout risk check.',
      sampleDraft:
        'Talk Title: Why Median Latency Masks Checkout Timeouts Above 75% CPU (and How Earlier Autoscaling Fixes It)\nEmpowerment Promise: Over the next ten minutes, you will see exactly why our median dashboard stayed green during last month\'s checkout timeouts, and how one threshold change prevents repeats.\nEssential Background Only: Define p50 (median) vs. p99 (slowest 1% of shoppers) in 15 seconds. (Cut: 4 slides on Kubernetes cluster history.)\nRoadmap: First we will trace where queueing spikes nonlinearly, second we will price lowering the autoscale trigger to 65% CPU, and third we will check cross-region failover bounds.',
    },
  },

  // =========================================================================
  // LESSON 06
  // =========================================================================
  {
    id: '06',
    slug: 'verbal-punctuation-cycling-endings',
    moduleId: 'm2',
    kind: 'transition-lab',
    title: 'Verbal Punctuation, Cycling & Memorable Endings',
    jaTitle: '言葉の句読点・反復・境界線・記憶に残る結び',
    subtitle:
      'Helping drifting listeners re-enter live talks, fencing your contribution, and closing on a high-signal Contributions slide.',
    jaSubtitle:
      '途中で集中が切れた聴衆を復帰させる言葉の句読点・サイクリング・概念のフェンス、そして謝辞の位置とContributionsスライドでの着地。',
    estimatedMinutes: 15,
    prerequisites: ['05'],
    videoSegmentIds: ['vid-fnd-06', 'vid-fnd-07'],
    slideIds: [],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'Attention drifts naturally in every live room; strong speakers build deliberate boarding stops and finish on their core contributions.',
        jaHeadline: 'ライブ空間では聴衆の集中が自然に揺らぐ：明快な「再乗車ポイント」とContributionsでの終結を設計する',
        body:
          'Even in an engaging talk, listeners momentarily "fog out" when decoding a tough term or glancing at a note. Patrick Winston\'s MIT heuristics operationalize live attention recovery: cycle back to your central idea from complementary angles, build a conceptual fence separating your approach from similar methods, announce explicit verbal punctuation seams so listeners can "get back on the bus," and hold roughly 7 seconds of calm silence after a calibrated question. (artico labels Winston\'s numerical rules such as 7 seconds as practitioner heuristics supported by broader mind-wandering and wait-time research, never rigid psychophysical laws.) Just as crucially, both Winston and Stanford\'s Susan McConnell warn against wasting the final screen on "Thank you / Any questions?" or giant collaborator grids: move acknowledgements before the close, leave a concise Contributions or Takeaways Anchor Slide visible throughout Q&A, and stop cleanly with a deliberate closing sentence.',
        jaBody:
          'どれほど優れた発表でも、聴衆は専門語の解釈やメモ取りの瞬間に一時的に意識が途切れます。MITのPatrick Winston教授は、この自然な揺らぎを前提に4つの実践技法を体系化しました：核心を別角度から繰り返す「サイクリング」、類似手法との違いを明確にする「概念のフェンス」、途中復帰の目印となる「言葉の句読点」、そして的確な問いのあとに約7秒待つ沈黙です(数値は固定法則ではなく現場の経験則として位置づけます)。さらに結びでは、質疑応答中ずっと画面に残る最終スライドを「Thank you / Questions?」や巨大な謝辞一覧で浪費せず、謝辞を結びの直前へ移し、核心を要約したContributionsスライドを映したまま明快に終える設計が議論の質を大きく高めます。',
      },
      conceptualPillars: [
        {
          label: 'Cycling & Verbal Punctuation ("Get Back on the Bus")',
          jaLabel: 'サイクリングと言葉の句読点(途中復帰ポイント)',
          detail:
            'Revisit your core mechanism across complementary views (intuition, visual evidence, synthesis) and speak crisp backward-forward section landmarks aloud every 3 to 5 minutes so anyone whose attention drifted can rejoin immediately without embarrassment.',
          jaDetail:
            '核心概念を直感・視覚証拠・要約と角度を変えて反復し、3〜5分ごとに「ここまででAが分かった、次はBを見る」と口頭の区切りを入れることで、一瞬集中が途切れた聴衆も即座に話へ戻れます。',
          citation: 'Winston, MIT OCW [Practitioner Heuristic]; Swales (2001); Mauranen (2001)',
        },
        {
          label: 'Building a Conceptual Fence',
          jaLabel: '概念のフェンスを張る',
          detail:
            'Listeners naturally assimilate new methods into the closest familiar idea they already know. Drawing an explicit boundary ("Unlike X, which operates offline after training, our approach prunes during pre-training") prevents negative schema transfer and clarifies originality.',
          jaDetail:
            '聴衆は新しい手法を既存の似た手法と混同しがちです。「既存手法Xとは異なり、我々の手法は〜の点が違う」と明示的に境界線(フェンス)を張ることで、誤分類を防ぎ独自性を鮮明にできます。',
          citation: 'Winston, MIT OCW (How to Speak)',
        },
        {
          label: 'Calibrated Questions & Holding Wait Time',
          jaLabel: '適切な難度の問いと沈黙の保持(約7秒の目安)',
          detail:
            'A mid-talk question re-engages active retrieval only if it is neither patronizingly trivial nor impossibly obscure. Holding ~5 to 7 seconds of unhurried silence gives listeners real time to retrieve and formulate a response instead of answering your own question in two seconds.',
          jaDetail:
            '易しすぎて見下されたと感じる問いや難しすぎる問いは機能しません。ちょうど考えたくなる問いを投げ、2秒で自答せず5〜7秒ほど落ち着いて待つことで思考が動き出します。',
          citation: 'Winston, MIT OCW [Practitioner Heuristic]; Instructional Wait-Time Research',
        },
        {
          label: 'Early Acknowledgements & Contributions Anchor Close',
          jaLabel: '謝辞の前倒しとContributionsアンカースライド',
          detail:
            'Your last slide often stays projected for 5 to 15 minutes during Q&A. Place collaborator and funding acknowledgements on Slide 1 or immediately before the conclusion, end on a clean 3-point Contributions or Takeaways slide, and close decisively without trailing off into an apologetic "Thank you for listening."',
          jaDetail:
            '最終スライドは質疑応答のあいだ最も長く見られます。共同研究者や資金への謝辞は冒頭か結びの直前に置き、最後は2〜3項目のContributions/Takeawaysスライドを残して言い切ることで、質の高い質問を引き出せます。',
          citation: 'Winston, MIT OCW; Susan McConnell (Stanford); Evidence note: strong closes aid synthesis, not via Kahneman\'s (1993) cold-water pain study.',
        },
      ],
      ruleAndExceptions: {
        rule: 'Replace mechanical slide announcements with backward-forward verbal punctuation, place acknowledgements before your final synthesis, and leave a crisp Contributions slide on screen for Q&A.',
        jaRule: '「次のスライドです」という機械的な繋ぎをやめて前後を結ぶ言葉の句読点を使い、謝辞は結びの前に置き、質疑応答中はContributionsスライドを残す。',
        rationale:
          'Explicit oral seams counter the transience of speech, and keeping your core contributions visible during Q&A frees questioners from relying on memory so discussions stay focused on substance.',
        jaRationale:
          '口頭の区切りは消えゆく音声の構造を見える化し、質疑中に核心要約を画面へ残すことで聴衆が記憶を頼りに質問する負担が減り、本質的な議論が生まれます。',
        exceptions: [
          'In 3-to-5-minute lightning talks with no dedicated Q&A, placing compact collaborator and funding credits neatly along the footer of your Takeaways slide honors contributors without adding a separate slide.',
          'In community, patient-partnership, or ceremonial events where thanking hosts and partners is a vital cultural norm, express gratitude warmly at the opening and briefly before your final takeaway.',
          'In fast-moving executive reviews where classroom-style quiz questions feel awkward, replace calibrated questions with concise decision checkpoints ("Any questions on the failure threshold before we review budget?").',
        ],
      },
      englishIntegration: {
        focus: 'Backward-Forward Bridges, Contrastive Fences & Composed Closing Cadence',
        jaFocus: '前後を結ぶ橋渡し表現・境界線の明示・言い切る結びの英語',
        contrasts: [
          {
            context: 'Transitioning from problem diagnosis to your experimental fix',
            writtenProse:
              'Having delineated the primary failure etiology in Section 2, the subsequent section addresses mitigation protocols.',
            awkward:
              'Okay, next slide please. Now I want to move on to the next part. In this slide I will talk about our solution.',
            naturalSpoken:
              'That pins down why standard separators melt at one hundred thirty-five degrees. Now let us shift to the second piece: how a thin ceramic layer delays that cascade by fifty-two degrees.',
            why: 'Summarizes the earned takeaway in clause one and opens the exact causal question in clause two, creating an effortless re-entry landmark without robotic "next slide" filler.',
            jaWhy: '前節で得た結論を短く回収し、次の節の因果的な問いへ滑らかに渡すことで、「次のスライドです」という無意味な繋ぎを排除しつつ途中復帰点を作っています。',
          },
          {
            context: 'Closing the talk and handing off cleanly to Q&A',
            writtenProse:
              'In summation, the aforementioned results substantiate our primary hypothesis. The authors gratefully acknowledge funding grants listed below.',
            awkward:
              'So, yeah, that is basically all I have today. Thank you very much for your kind listening. Um, do you have any questions?',
            naturalSpoken:
              'Before I wrap up, I want to credit Maya Chen and our battery-testing lab for running the calorimetry trials. If you remember one takeaway today, it is this: delaying separator meltdown buys the fifty-degree margin packs need for safe venting. I will leave our three core contributions up here, and I would be glad to take your questions.',
            why: 'Places acknowledgements cleanly right before the close, synthesizes the core claim in decisive falling cadence, anchors the persistent slide, and invites Q&A with calm authority.',
            jaWhy: '結び直前で共同研究者に的確に謝意を述べ、核心主張を1文で言い切り、画面に3つの貢献を残したまま堂々と質疑応答へ移行しています。',
          },
        ],
        reusableFrames: [
          {
            frame: 'That wraps up [Point 1: takeaway]. Next, let us see how [Point 2: causal question].',
            purpose: 'Backward-forward verbal punctuation seam',
            jaPurpose: '前節の要約と次節の予告を結ぶ言葉の句読点',
          },
          {
            frame: 'Unlike [related method], which assumes [X], our approach [exact distinguishing feature].',
            purpose: 'Building a crisp conceptual fence',
            jaPurpose: '類似手法との決定的な違いを明確に区切る',
          },
          {
            frame: 'Before I leave you with our key takeaways, I want to thank [collaborators and funders] who made these measurements possible.',
            purpose: 'Handling acknowledgements cleanly before the final close',
            jaPurpose: '偽の終わりを防ぎつつ結び直前に謝辞を収める',
          },
          {
            frame: 'I will leave these three takeaways up on screen while we open the floor for questions.',
            purpose: 'Activating the Contributions Anchor Slide for Q&A',
            jaPurpose: '最終要約スライドを質疑応答の土台として機能させる',
          },
        ],
      },
      interactiveData: {
        landmarks: [
          {
            name: 'Verbal Punctuation Seam',
            jaName: '言葉の句読点 (復帰ポイント)',
            weakHabit:
              'So moving on to the next slide... here we have another graph showing the next set of numbers.',
            strongSpoken:
              'If you were tracking all three variables there, here is the single takeaway before we move on: bulk silicon conducts too much heat at room temperature. Now let us look at step two: what happens when we shrink it to fifty-nanometer wires.',
            why: 'Gives momentarily distracted listeners a clean summary boarding stop and announces the next branch of the tree explicitly.',
          },
          {
            name: 'Conceptual Fence',
            jaName: '概念のフェンス (境界の明示)',
            weakHabit:
              'Our caching algorithm improves memory efficiency for transformer inference.',
            strongSpoken:
              'This may sound similar to model distillation, which trains a smaller network offline. Our fence is simple: we leave the trained weights completely untouched and only evict low-attention cache tokens at runtime.',
            why: 'Preempts the exact misclassification a specialist audience would otherwise make, clarifying novelty in two sentences.',
          },
          {
            name: 'Pre-Close Acknowledgements',
            jaName: '結び直前の謝辞配置',
            weakHabit:
              'So those are my conclusions. Thank you. Oh, wait, one more slide: let me quickly click to this crowded collage of twenty-four lab photos and funding logos and leave it up for Q&A.',
            strongSpoken:
              'Everything I just showed rests on work from Dr. Ortiz\'s imaging core and NIH grant R01-4421, and I am deeply grateful to that team. Let me bring everything together on one final slide.',
            why: 'Eliminates the notorious "false ending" (McConnell) and ensures your substantive work, not a logo wall, stays projected during Q&A.',
          },
          {
            name: 'Contributions Anchor Close',
            jaName: 'Contributionsスライドでの明快な結び',
            weakHabit:
              'Yeah, so that is pretty much all I have today. Thank you very much for listening. Um, does anyone have any questions?',
            strongSpoken:
              'To close, three contributions define this study: a 14-fold drop in off-target cutting, preserved 78% editing efficiency across six human donors, and an open screening protocol your lab can run tomorrow. I will keep those three points up here and welcome your questions.',
            why: 'Replaces trailing off over a blank "Thank You / Questions?" screen with a clear synthesis, persistent Q&A anchor, and confident finality.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'Which final slide should remain projected on screen throughout your 5-to-10-minute Q&A session?',
        jaQuestion:
          '5〜10分間の質疑応答のあいだ、スクリーンに映し続けておくべき最終スライドはどれでしょうか。',
        options: [
          'A clean Key Contributions or Takeaways Anchor Slide summarizing 2 to 3 supported findings so listeners can anchor substantive questions.',
          'A clean full-screen slide reading "Thank You! Any Questions?" in large decorative type.',
          'A dense 30-person collaborator photo collage and funding logo wall so everyone gets maximum screen time.',
        ],
        answerIndex: 0,
        explanation:
          'Both Patrick Winston (MIT) and Susan McConnell (Stanford) emphasize that the final slide stays on screen longer than almost any other slide. Placing acknowledgements earlier and keeping 2 to 3 crisp contributions visible lowers memory load and noticeably raises the quality of Q&A.',
        jaExplanation:
          'Winston教授とMcConnell教授の双方が強調するように、最終スライドは発表中で最も長く投影されます。謝辞を直前へ移し、2〜3点の核心的貢献を画面へ残すことで、聴衆の記憶負荷が下がり本質的な質問が集まります。',
      },
      workshopTitle: 'Script Your Verbal Landmarks, Fence & Contributions Close',
      jaWorkshopTitle: '言葉の句読点・概念のフェンス・最終着地のスクリプト作成',
      workshopPrompt:
        'Draft four live connective scripts for your talk: (1) one backward-forward verbal punctuation seam between your two most important sections; (2) one conceptual fence separating your method/idea from the closest alternative listeners might confuse it with; (3) where you will place acknowledgements; and (4) your exact final 2-sentence close plus the 3 short lines on your Contributions Anchor Slide.',
      jaWorkshopPrompt:
        '自分の発表用に4つの実戦パーツを書き出してください：(1)主要2セクションを結ぶ前後橋渡し型の言葉の句読点1つ、(2)類似手法と区別する概念のフェンス1つ、(3)謝辞を配置する位置、(4)最後の言い切り2文とContributionsスライドに載せる短い3項目。',
      blueprintField: 'ending',
      criteria: [
        'Replaces "next slide" filler with a backward-forward logical bridge',
        'Draws an explicit conceptual boundary against a realistic neighboring approach',
        'Places acknowledgements before the final slide and closes cleanly without trailing off',
      ],
      spokenPrompt:
        'That covers why standard alerts miss early sepsis. Next, let us see how continuous trend tracking buys a four-hour head start without doubling alarm fatigue. Unlike fixed cutoff scores, our model weighs rate of change across vitals rather than single snapshots.',
      sampleDraft:
        'Verbal Punctuation Seam: "That shows why median latency looked healthy even during peak timeouts. Next, let us check the cost and safety trade-off of moving our autoscale trigger from 85% down to 65% CPU."\nConceptual Fence: "Unlike full service rewrites that take two quarters, this change touches one configuration threshold and rolls back in under two minutes."\nAcknowledgements Placement: Slide 1 (core SRE team credited beside title) plus one 10-second verbal thank-you right before the final slide.\nContributions Anchor Slide (3 lines): 1. Diagnosed 30x p99 queueing cliff above 75% CPU; 2. Validated 65% autoscale trigger keeping p99 under 90 ms; 3. Documented +25 ms cross-region failover bound.\nFinal Closing Line: "Lowering one threshold solves the tail-latency cliff today for under two percent added compute. I will leave those three takeaways up here and welcome your questions."',
    },
  },

  // =========================================================================
  // MODULE 3: VISUAL COMMUNICATION & SLIDE STUDIO
  // =========================================================================
  {
    id: '07',
    slug: 'assertion-evidence-and-exceptions',
    moduleId: 'm3',
    kind: 'slide-studio',
    title: 'Assertion-Evidence Architecture & Its Exceptions',
    jaTitle: 'Assertion-Evidence構成と正当な例外判断',
    subtitle:
      'Replacing topic-and-bullet defaults with sentence headlines and visual evidence, backed by controlled recall studies and honest exceptions.',
    jaSubtitle:
      '項目名＋箇条書きの既定レイアウトを「主張文見出し＋視覚証拠」へ転換する根拠(理解度59%対42%、誤解10分の1)と、あえて例外を選ぶ4条件。',
    estimatedMinutes: 16,
    prerequisites: ['06'],
    videoSegmentIds: ['vis-alley-ae-contrast', 'vis-alley-empirical-study'],
    slideIds: ['crispr-ae'],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'Build live slides on clear sentence assertions backed by visual evidence, not topic phrases above bulleted scripts.',
        jaHeadline: 'ライブ発表のスライドは「項目名＋箇条書き」ではなく「1文の主張見出し＋視覚的証拠」で組む',
        body:
          'Default presentation templates push speakers into topic-subtopic layouts ("Results" followed by six prose bullets). Michael Alley\'s Assertion-Evidence (AE) architecture replaces that habit with two disciplined parts: a left-aligned, 1-to-2-line complete sentence headline stating the slide\'s single supported takeaway, paired with visual evidence in the body (a clean chart, schematic, photograph, annotated equation, or compact table) while speech supplies the connective reasoning. In controlled Penn State studies holding the spoken script identical (Garner & Alley, 2013; MRI comprehension experiments), viewers of AE slides scored 59% vs. 42% on conceptual comprehension (p < 0.01), reported lower cognitive load, retained more on delayed recall, and formed roughly 10 times fewer misconceptions. Just as importantly, artico teaches AE without dogma by specifying four clear cases where alternative layouts are genuinely better.',
        jaBody:
          'スライド作成ソフトの既定テンプレートは、「結果」「手法」といった名詞句タイトルの下に箇条書きを並べる構造へ誘導します。ペンシルベニア州立大学のMichael Alleyらが提唱したAssertion-Evidence(AE)方式は、スライド上部に「1〜2行の完結した主張文(Assertion)」を置き、本文は箇条書きではなくグラフ・図解・写真・注釈付き数式などの「視覚的証拠(Evidence)」だけで支え、論理の繋がりは口頭で語ります。全く同じ口頭原稿で比較した統制実験では、AE群は理解度が42%から59%へ有意上昇(p < 0.01)し、誤解の発生率が約10分の1に激減しました。同時にarticoでは、AEを教条化せず正当に例外を選ぶ4条件も明確に学びます。',
      },
      conceptualPillars: [
        {
          label: 'The Sentence Headline Acts as an Editorial Filter',
          jaLabel: '主張文見出しが強力な編集フィルターになる',
          detail:
            'A topic header like "Electron Acceptors" or "Results" invites dumping every stray bullet onto the canvas. A crisp 1-to-2-line assertion headline forces ruthless focus: any chart element or text phrase that does not prove or clarify that exact sentence gets cut.',
          jaDetail:
            '「結果」のような名詞タイトルでは関係ない情報まで際限なく載せてしまいます。1〜2行の完結した主張文を見出しに置くと、その文の立証に不要な要素を即座に削れるフィルターが働きます。',
          citation: 'Alley (2013, The Craft of Scientific Presentations)',
        },
        {
          label: 'Empirical Comprehension & 10x Misconception Drop',
          jaLabel: '統制実験が示す理解度向上と誤解の10分の1化',
          detail:
            'Holding the exact spoken words constant across rooms, Garner & Alley (2013) and Penn State MRI experiments found AE slides lifted blinded conceptual scores from ~42% to 59% (p < 0.01) and cut technical misconceptions roughly tenfold by eliminating reading-while-listening desynchronization.',
          jaDetail:
            '話す原稿を一字一句統一したペンシルベニア州立大学のMRI講義実験で、AE群は従来箇条書き群に対し理解度59%対42%(p < 0.01)、誤解発生率約10分の1という明確な差を示しました。箇条書きの別項目を読みながら話を聞く混線が消えるためです。',
          citation: 'Garner & Alley (2013, Int. J. Engineering Education); Alley MRI study',
        },
        {
          label: 'Visual Evidence Replaces Speaker-Note Bullets',
          jaLabel: '発表者メモ代わりの箇条書きを視覚証拠へ置換する',
          detail:
            'Projected bullets usually serve as a teleprompter for the presenter rather than a learning aid for the audience. Moving narrative connective tissue to your voice (and presenter notes) frees the slide canvas for legible, uncluttered visual evidence.',
          jaDetail:
            'スライド上の長い箇条書きの多くは聴衆のためではなく話し手のカンペとして置かれています。接続の語りを声と発表者ノートへ移すことで、画面は明快な視覚証拠の専用空間になります。',
          citation: 'Mayer (2021) Coherence, Signaling & Modality Principles',
        },
        {
          label: 'Four Non-Dogmatic Exceptions & Artifact Separation',
          jaLabel: '教条主義を避ける4つの例外と「配布資料との分離」',
          detail:
            'Strict AE is built for live spoken explanation. Intentionally depart from it for (1) dense reference or Q&A appendix slides, (2) asynchronous executive pre-read decks meant to be read silently, (3) title/section/ceremonial backdrops, and (4) pure visual storytelling or verbatim legal/clinical quotes. Separate live slides from handouts instead of creating hybrid "slideuments."',
          jaDetail:
            'AEはあくまでライブ発表向けです。(1)質疑用の詳細バックアップ・参照資料、(2)話し手なしで黙読する非同期エグゼクティブ資料、(3)表紙・セクション区切り・式典用背景、(4)純粋な視覚ストーリーや法規・臨床警告の原文引用では意図的に別設計を選びます。ライブ用と配布資料を分離し、中途半端な「スライド兼文書」を避けます。',
          citation: 'Alley (2013); Reynolds (Presentation Zen); Doumont (2009)',
        },
      ],
      ruleAndExceptions: {
        rule: 'Write every core content slide\'s headline as a 1-to-2-line, left-aligned, sentence-case assertion backed by visual evidence rather than prose bullets.',
        jaRule: '本論スライドの見出しはすべて1〜2行・左揃え・文頭大文字(Sentence Case)の完結した主張文とし、本文は箇条書きではなく視覚的証拠で構成する。',
        rationale:
          'Assertion headlines signal the governing claim instantly (Mayer Signaling) while visual evidence engages the visuospatial sketchpad without colliding with your spoken narration.',
        jaRationale:
          '主張見出しが核となる結論を即座に明示し、視覚証拠が視空間スケッチパッドを活かすことで、口頭説明と衝突せず深い理解が生まれます。',
        exceptions: [
          'Dense reference tables, sensitivity matrices, and Q&A backup appendix slides are intentionally data-rich and summoned only when a specific deep-dive question arises.',
          'Asynchronous executive pre-read decks and investment memos designed for silent reading require full self-contained prose; author them separately from your live presentation deck.',
          'Title slides, section dividers, visual roadmaps, and ceremonial backdrops serve orientation or atmosphere and work better with concise phrases or clean imagery than forced claims.',
          'Pure visual storytelling (single full-bleed photograph during an anecdote) and verbatim regulatory, IRB, or historical quotations require exact text paired with a brief silent reading beat.',
        ],
      },
      englishIntegration: {
        focus: 'Writing Tight Active-Voice Headlines & Narrating Visuals Without Reading Slides Verbatim',
        jaFocus: '能動態の簡潔な主張見出しの作成と、見出しを棒読みしない視覚解説英語',
        contrasts: [
          {
            context: 'Presenting an Assertion-Evidence slide ("eSpCas9-v3 cuts off-target edits 14-fold...") without reading bullets',
            writtenProse:
              'The present slide summarizes our evaluation of eSpCas9-v3 editing efficiency and off-target specificity parameters across primary hepatocyte cultures.',
            awkward:
              'In this slide titled CRISPR-Cas9 Editing Results, I have five bullet points. Bullet one says wild-type had eighty-two percent, and bullet two says HF1 dropped to sixty-one percent.',
            naturalSpoken:
              'The headline gives you the main finding; let me walk you through the evidence underneath. On the left is desired editing at PCSK9, and on the right is unwanted off-target cutting, where lower is safer. Compare wild-type in gray with our engineered variant in blue.',
            why: 'The assertion headline anchors the claim in 12 active words while spoken narration guides the eye across the paired evidence instead of reciting bullet prose.',
            jaWhy: '主張見出しが結論を短く固定し、口頭では箇条書きを棒読みせず左右の視覚比較へ聴衆の視線を案内しています。',
          },
          {
            context: 'Handling a legitimate exception (a verbatim clinical safety statement or backup table)',
            writtenProse:
              'Regulatory criteria mandate verbatim display of contraindication clause 4.2.',
            awkward:
              'Sorry this slide has lots of text, I know we are not supposed to use text slides, let me read every word super fast.',
            naturalSpoken:
              'Because the exact FDA warning wording is what governs clinical eligibility here, I put the full sentence on screen. Take five seconds to scan the bolded exclusion line, and then I will show how our screening workflow checks it.',
            why: 'Models confident non-dogmatic restraint: explains why the text is there, gives a clean silent reading pause (McConnell\'s rule), and never apologizes.',
            jaWhy: '原文表示が必要な正当な理由を明示し、読み上げ競争をせず5秒の黙読時間を確保する洗練された運用です。',
          },
        ],
        reusableFrames: [
          {
            frame: '[Subject] [strong active verb] [exact quantitative change] while [key trade-off or boundary].',
            purpose: 'Drafting a crisp 1-to-2-line Assertion Headline',
            jaPurpose: '1〜2行の明快な主張見出しを組み立てる型',
          },
          {
            frame: 'The headline gives you the punchline; let me show you the evidence underneath it.',
            purpose: 'Bridging an Assertion Headline into visual evidence naturally',
            jaPurpose: '主張見出しを棒読みせず視覚証拠へ視線を移す',
          },
          {
            frame: 'Take a quick moment to read this exact wording, because the threshold clause drives our design.',
            purpose: 'Managing a legitimate verbatim-quote exception cleanly',
            jaPurpose: '原文引用の例外スライドで静かな黙読時間を確保する',
          },
          {
            frame: 'I have put the complete cohort breakdown in the companion handout so this slide stays readable from the back row.',
            purpose: 'Separating live projection slides from asynchronous handouts',
            jaPurpose: 'ライブ用スライドと詳細配布資料の役割分離を伝える',
          },
        ],
      },
      interactiveData: {
        headlineConversions: [
          {
            field: 'Molecular Biology',
            topicTitle: 'CRISPR-Cas9 Editing Results',
            assertionHeadline: 'eSpCas9-v3 cuts off-target edits 14-fold while keeping 78% on-target efficiency',
            visualEvidenceNeeded:
              'Paired horizontal strip/dot plot (on-target % left, off-target % right) with all 6 donor replicates, 95% CI whiskers, gray baselines, and a colorblind-safe blue highlight (see Lesson 08).',
          },
          {
            field: 'Clinical Oncology',
            topicTitle: 'Kaplan-Meier Survival Analysis',
            assertionHeadline: 'Adding the targeted inhibitor extends median overall survival by 7.4 months',
            visualEvidenceNeeded:
              'Clean 2-curve Kaplan-Meier plot with 95% CI bands, 50% median drop lines (11.2 vs. 18.6 mo), direct curve labels, and a 4-timepoint patients-at-risk strip.',
          },
          {
            field: 'Distributed Systems',
            topicTitle: 'API Latency Performance',
            assertionHeadline: 'Median latency stays flat at 14 ms while p99 spikes 30-fold above 75% CPU load',
            visualEvidenceNeeded:
              'Zero-baseline line chart comparing muted gray dashed p50 against solid Okabe-Ito Vermilion p99, a 100 ms dashed SLA line, and a shaded saturation zone.',
          },
          {
            field: 'Structural Engineering',
            topicTitle: 'Girder Audit Summary Table',
            assertionHeadline: 'Only Pier Span G-04 falls below the 1.5 safety threshold and requires immediate retrofit',
            visualEvidenceNeeded:
              '4-column, 5-row grid-free table rounded to two effective digits, sorted by lowest safety factor, with row G-04 spotlighted via pale tint, bold ink, and [RETROFIT] tag.',
          },
          {
            field: 'Climate Operations',
            topicTitle: '2035 Grid Decarbonization Overview',
            assertionHeadline: 'Four-hour storage cuts CAISO emissions 62% by 2035 at the lowest marginal cost ($11/MWh)',
            visualEvidenceNeeded:
              'Small-multiples grid of 4 aligned regional slopegraphs (2025 to 2035 on shared y-axis) with peer grids muted gray, CAISO in Bluish Green, and aligned marginal-cost bars below.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'In Michael Alley\'s controlled Penn State MRI slide experiments, both groups heard the exact same spoken script, yet participants viewing traditional topic-and-bullet slides formed roughly 10 times more misconceptions than the Assertion-Evidence group. What cognitive mechanism best accounts for this gap?',
        jaQuestion:
          'Michael Alleyらによるペンシルベニア州立大学のMRI講義統制実験では、口頭原稿を一字一句同じにしたにもかかわらず、従来の項目名＋箇条書き群はAssertion-Evidence群の約10倍の誤解を生じました。この差を生む最も的確な認知メカニズムはどれでしょうか。',
        options: [
          'Traditional slides used smaller brand logos, which weakened speaker authority.',
          'Listeners read one projected bullet while the speaker was explaining a different point, causing split-attention desynchronization and scrambled conceptual links.',
          'Traditional slides lacked decorative animations to keep the audience entertained.',
        ],
        answerIndex: 1,
        explanation:
          'When a bullet list sits on screen, listeners scan ahead or re-read an earlier bullet while the speaker explains a different step. That verbal-channel collision and temporal desynchronization scrambles causal relationships, generating far more misconceptions than a single assertion headline paired with aligned visual evidence.',
        jaExplanation:
          '箇条書きが並ぶと、聴衆は話し手が説明している項目とは別の行を先読みしたり読み返したりしてしまい、言語チャネルの衝突と時間的なズレが概念の誤結合(誤解)を引き起こします。',
      },
      workshopTitle: 'Convert Three Topic Slides Into Assertion-Evidence Plans',
      jaWorkshopTitle: '3枚の項目タイトルスライドをAssertion-Evidence設計へ転換する',
      workshopPrompt:
        'Pick three slides from your current or planned deck (for example, Background, Key Result, and Limitation/Next Step). For each slide, replace the topic phrase with a crisp 1-to-2-line sentence-case assertion headline and name the exact visual evidence that replaces body bullets. Then note one slide in your deck that legitimately qualifies as an exception (such as a roadmap, verbatim quote, or Q&A backup table).',
      jaWorkshopPrompt:
        '自分の発表から3枚のスライド(例：課題背景、主要結果、限界・次の一手)を選び、それぞれ項目ラベルを1〜2行の完結した主張見出しへ書き換え、箇条書きの代わりに載せる具体的な視覚証拠を指定してください。さらに正当な例外(全体地図、原文引用、質疑用バックアップ表など)に該当するスライドも1枚明記してください。',
      blueprintField: 'visuals',
      criteria: [
        'Each content headline is a complete 1-to-2-line active sentence rather than a vague noun phrase',
        'Names specific visual evidence (chart, diagram, photo, clean table) instead of prose bullets',
        'Documents at least one legitimate exception without slipping into a hybrid "slideument"',
      ],
      spokenPrompt:
        'Our headline summarizes the result: eSpCas9-v3 cuts off-target edits fourteen-fold while keeping seventy-eight percent on-target efficiency. Let us compare the gray baseline on the left with our engineered variant in blue across all six donor replicates.',
      sampleDraft:
        'Slide 1 Makeover: "Background" → "Standard cold-weather electrolytes lose half their capacity below minus 10 C" | Visual: 2-curve discharge comparison (25 C gray vs. -20 C vermilion).\nSlide 2 Makeover: "Results" → "Adding 4% fluorinated co-solvent B retains 84% capacity across 200 cycles at -20 C" | Visual: Aligned replicate dot plot with 95% CI bars, zero bullets.\nSlide 3 Makeover: "Limitations" → "High-temperature gassing above 45 C remains our main gate before pack rollout" | Visual: 3-stage validation checklist + pouch-cell thermal chamber photo.\nDocumented Exception: Appendix Slide B1 (full 12-formulation screening matrix) kept hidden strictly for Q&A lookup.',
    },
  },

  // =========================================================================
  // LESSON 08
  // =========================================================================
  {
    id: '08',
    slug: 'typography-contrast-colorblind-design',
    moduleId: 'm3',
    kind: 'slide-studio',
    title: 'Typography, Whitespace, Hierarchy & Colorblind Accessibility',
    jaTitle: 'タイポグラフィ・余白・コントラスト・色覚アクセシビリティ',
    subtitle:
      'Optical projection sizing, why ALL CAPS slows reading, room-smart polarity, WCAG 2.2 AA contrast, and the Okabe-Ito palette.',
    jaSubtitle:
      '視角に基づく後方座席対応フォントサイズ、全大文字が読む速度を落とす根拠、会場照明に応じた明暗選択、WCAG 2.2 AA基準とOkabe-Ito配色。',
    estimatedMinutes: 17,
    prerequisites: ['07'],
    videoSegmentIds: ['vis-mcconnell-contrast-color', 'vis-phillips-contrast-focus'],
    slideIds: ['typography-contrast'],
    progressiveScenarioIds: [],
    study: {
      corePrinciple: {
        headline: 'Slide typography, spacing, and color are optical engineering problems grounded in vision science and accessibility, not personal taste.',
        jaHeadline: 'スライドの文字サイズ・余白・配色は個人の好みではなく、視覚科学とアクセシビリティに基づく光学設計である',
        body:
          'Vision science establishes exact thresholds for fluent reading at projection distance. Legge and Bigelow (2011) showed that fluent reading requires a lowercase x-height spanning at least 0.2 degrees of visual angle; in a 12-meter lecture hall on a 2-meter screen, nominal font sizes below 18 to 20 pt drop beneath that threshold and force back-row viewers to squint. Similarly, Paterson and Tinker (1940) proved continuous ALL CAPS text slows reading by 13 to 14% by erasing ascender and descender word silhouettes. Pair high x-height sans-serifs, flush-left 12-column grids, and a 12 to 15% bottom headroom/caption clearance zone with disciplined 60-30-10 color restraint, context-smart light vs. dark polarity, WCAG 2.2 AA contrast (4.5:1 normal text, 3.0:1 large text and graphical marks), the colorblind-safe Okabe-Ito palette (Okabe & Ito, 2008; Bang Wong, 2011), and selective contrast dimming to guide the eye effortlessly.',
        jaBody:
          '投影距離における視認性には明確な視覚科学的基準があります。Legge & Bigelow(2011)は流暢な読書に小文字xハイトで視角0.2度以上が必要と示しており、奥行12mの講堂(高さ2mスクリーン)では18〜20pt未満の文字が流暢読解の下限を割り込みます。またPaterson & Tinker(1940)は連続する全大文字が単語の輪郭を平坦化し読書速度を13〜14%低下させることを実証しています。xハイトの高いサンセリフ体、12カラム左揃えグリッド、下部12〜15%の字幕・頭かぶり回避領域に加え、60-30-10の配色抑制、会場照明に応じた明暗選択、WCAG 2.2 AAコントラスト比(通常文字4.5:1・大文字や図形3.0:1)、色覚多様性対応のOkabe-Itoパレットと選択的ディミングを組み合わせることで、全員にとって迷いのない画面が完成します。',
      },
      conceptualPillars: [
        {
          label: 'Optical Typography: Visual Angle & Sentence Case',
          jaLabel: '視角に基づく文字設計とSentence Caseの優位性',
          detail:
            'Keep assertion headlines at 28 to 36 pt, primary labels and table cells at 18 to 24 pt, and axis ticks at a 16 pt floor using high x-height sans-serifs (Inter, Atkinson Hyperlegible, Source Sans 3, IBM Plex Sans, Helvetica). Use sentence case throughout because continuous ALL CAPS slows reading by 13 to 14%.',
          jaDetail:
            '主張見出しは28〜36pt、主要ラベルや表は18〜24pt、軸目盛りは最低16ptを基準に、xハイトが高く字形の紛らわしくないサンセリフ体を選びます。全大文字の連続は読書速度を13〜14%落とすため文頭大文字(Sentence Case)を徹底します。',
          citation: 'Legge & Bigelow (2011, Journal of Vision); Paterson & Tinker (1940)',
        },
        {
          label: '12-Column Grids, Whitespace & Bottom Caption Safe-Zone',
          jaLabel: '12カラムグリッド・余白・下部12〜15%の安全帯',
          detail:
            'Align text flush-left (avoid justified spacing "rivers" and centered multi-line blocks), preserve generous outer margins (6 to 8%), and keep essential x-axis labels and takeaways above the bottom 12 to 15% of the slide so audience heads in flat rooms and live Zoom/CART caption bars never block data.',
          jaDetail:
            'テキストは左揃えを基本とし、周囲に6〜8%の余白を確保します。さらにフラットな会場での前列の頭やZoom・会場のリアルタイム字幕バーと重ならないよう、重要な軸ラベルや結論は画面下端12〜15%より上に配置します。',
          citation: 'Susan McConnell (Stanford); Garr Reynolds; Jean-luc Doumont',
        },
        {
          label: 'Room-Smart Polarity & 60-30-10 Restraint',
          jaLabel: '会場・データ適合の明暗選択と60-30-10配色規律',
          detail:
            'Use a light canvas (dark ink on white/off-white) in lit seminar rooms, daytime hybrid calls, or with black-on-white publication plots. Use a dark charcoal canvas in darkened auditoriums or for fluorescence microscopy and astronomy imagery. Budget 60% neutral canvas, 30% muted structural grays, and 10% semantic accent, plus selective dimming to steer focus.',
          jaDetail:
            '明るい教室やオンライン会議、白地グラフ中心の発表では白背景を、暗転した大講堂や蛍光顕微鏡・天体画像では濃灰〜黒背景を選びます。背景60%・構造ニュートラル30%・強調色10%の比率と非焦点部のディミングで視線を導きます。',
          citation: 'McConnell (Stanford); David JP Phillips (TEDx contrast focus)',
        },
        {
          label: 'WCAG 2.2 AA Contrast, Okabe-Ito & Dual Encoding',
          jaLabel: 'WCAG 2.2 AAコントラスト・Okabe-Ito・非色冗長化',
          detail:
            'Enforce >= 4.5:1 contrast for normal text, >= 3.0:1 for large text and graphical marks (aiming higher to survive projector washout). Because roughly 8% of males and 0.5% of females have red-green color vision deficiency, ban pure red-green pairings in favor of the Okabe-Ito palette combined with distinct shapes, dashes, or direct labels (WCAG SC 1.4.1).',
          jaDetail:
            '通常文字4.5:1以上、大文字と図形マーク3.0:1以上(プロジェクタ劣化を見越しさらに高め)を確保します。男性の約8%・女性の約0.5%が赤緑色覚特性を持つため赤緑単独の識別を禁じ、Okabe-Ito配色に線種(実線・破線)やマーカー形状、直接ラベルを併用します。',
          citation: 'W3C WCAG 2.2 (SC 1.4.1, 1.4.3, 1.4.11); Okabe & Ito (2008); Bang Wong (2011, Nature Methods)',
        },
      ],
      ruleAndExceptions: {
        rule: 'Size primary slide text at 18 pt or larger in sentence case, respect the bottom 12 to 15% caption safe-zone, meet WCAG 2.2 AA contrast, and pair Okabe-Ito color with non-color cues.',
        jaRule: '主要文字は18pt以上のSentence Case、下端12〜15%の安全帯、WCAG 2.2 AAコントラスト、Okabe-Ito配色＋形状・線種の併用を標準とする。',
        rationale:
          'Back-row attendees, colorblind colleagues, remote viewers on small screens, and captions users all depend on optical legibility and luminance contrast to decode your evidence without strain.',
        jaRationale:
          '後方座席、色覚特性のある同僚、小型ノート画面の遠隔参加者、字幕利用者の全員がストレスなく証拠を読み取るには、光学的視認性と輝度コントラストの設計が不可欠です。',
        exceptions: [
          'Non-focal provenance citations and source footnotes may sit at 12 to 14 pt (McConnell\'s citation exception) as long as they remain muted yet readable (>= 4.5:1 contrast) and never carry the main argument.',
          'Ultra-short 1-to-3-word category kickers (such as "CASE STUDY" or "STAGE 2") may use ALL CAPS with +5% to +8% letter-spacing because viewers recognize them as brief badges rather than reading prose.',
          'High-luminance Okabe-Ito colors like Orange (#E69F00, 2.3:1 on white) and Yellow (#F0E442, 1.3:1 on white) fail contrast on light backgrounds and should be used only on dark charcoal canvases (7.9:1 and 13.5:1) or with dark borders.',
          'Dark-field scientific modalities (fluorescence microscopy, astronomy, fMRI slices) strongly favor dark charcoal or black backgrounds so listeners stay dark-adapted to faint signal intensities.',
        ],
      },
      englishIntegration: {
        focus: 'Inclusive Visual Narration Using Color + Non-Color Redundancy',
        jaFocus: '色だけに頼らないユニバーサルな視覚案内英語(色＋線種・位置・形状)',
        contrasts: [
          {
            context: 'Directing attention on a two-curve chart inclusively',
            writtenProse:
              'The green trajectory demonstrates superior retention relative to the red control curve.',
            awkward:
              'As you can see here, the red line goes up and the green line stays down, so obviously green is better.',
            naturalSpoken:
              'Compare the two curves directly: the baseline is the dashed gray line on the bottom, and our ceramic-coated cell is the solid blue line rising cleanly above it.',
            why: 'Pairs Okabe-Ito color (blue vs. gray) with non-color cues (solid vs. dashed, top vs. bottom) so colorblind, low-vision, and audio-only listeners follow 100% of the comparison.',
            jaWhy: '色名(青・灰)だけでなく線種(実線・破線)と空間位置(上・下)を同時に言語化するため、色覚特性のある聴衆や音声中心の視聴者も完全に比較を追えます。',
          },
          {
            context: 'Guiding gaze through a contrast-dimmed table (Phillips technique)',
            writtenProse:
              'Row 1 exhibits sub-threshold safety performance across audited bridge segments.',
            awkward:
              'Please look somewhere in this big table at number G-04, which is highlighted in yellow.',
            naturalSpoken:
              'I have dimmed the eleven passing spans in gray so we can isolate the single row that matters today: Pier Span G-04 at the top, marked with the retrofit tag, drops to a safety factor of one point three.',
            why: 'Explains the visual dimming move explicitly and anchors the row by position ("at the top") and non-color tag ("retrofit tag"), removing visual hunting completely.',
            jaWhy: '「他の11行は灰色に落とし、最上段のRETROFIT印の行だけに絞った」と口頭で視覚階層を明示し、表探しの負担をゼロにしています。',
          },
        ],
        reusableFrames: [
          {
            frame: 'Focus on the solid blue curve at the top; the dashed gray line below is our baseline.',
            purpose: 'Dual-encoding color, line style, and spatial position aloud',
            jaPurpose: '色・線種・上下位置を組み合わせて確実に視線誘導する',
          },
          {
            frame: 'I have muted the other [four] benchmarks in gray so you can see the contrast with [focal case] immediately.',
            purpose: 'Narrating selective contrast dimming cleanly',
            jaPurpose: '選択的ディミングの意図を明快に伝える',
          },
          {
            frame: 'Notice the filled triangles for [Group A] versus the open circles for [Group B].',
            purpose: 'Anchoring non-color marker redundancy on scatter and dot plots',
            jaPurpose: '散布図・ドットプロットで形状の違いを言葉でも示す',
          },
          {
            frame: 'I kept the x-axis lifted above the bottom caption bar so everyone in the back and on Zoom can read the timepoints.',
            purpose: 'Confirming accessible framing transparently when relevant',
            jaPurpose: '字幕・後方視認性への配慮を自然に共有する',
          },
        ],
      },
      interactiveData: {
        paletteGuide: [
          {
            name: 'Okabe-Ito Blue',
            hex: '#0072B2',
            contrastOnWhite: '5.2:1 (Passes WCAG AA Normal & Large)',
            bestRole: 'Primary focal data series, solid trend curves, key bars, and active diagram nodes on white slides.',
            avoid: 'Avoid pairing directly with dark charcoal text backgrounds without lightening (#56B4E9 works better on dark).',
          },
          {
            name: 'Okabe-Ito Vermilion',
            hex: '#D55E00',
            contrastOnWhite: '3.9:1 (Passes WCAG AA Large Text & Graphical Marks)',
            bestRole: 'High-salience alerts, failure cliffs, upregulated tails, and binary contrast paired with Blue (replaces pure red).',
            avoid: 'Avoid for small body text under 18 pt on white (darken to #9A3412 for small warning text) and never pair with pure green.',
          },
          {
            name: 'Okabe-Ito Bluish Green',
            hex: '#009E73',
            contrastOnWhite: '3.4:1 (Passes WCAG AA Large Text & Graphical Marks)',
            bestRole: 'Positive operational outcomes, second treatment arms, and clean-energy focal curves (replaces neon green).',
            avoid: 'Avoid for tiny 12-14 pt body captions on white; pair with distinct marker shapes or line styles alongside Blue.',
          },
          {
            name: 'Okabe-Ito Reddish Purple',
            hex: '#CC79A7',
            contrastOnWhite: '3.1:1 (Passes WCAG AA Large Text & Graphical Marks)',
            bestRole: 'Secondary categorical comparison series or fluorescence overlays (replaces harsh pure magenta) and strong on dark slides (5.8:1).',
            avoid: 'Avoid thin 1 px hairlines or small text on white canvases where projector washout can drop contrast below 3.0:1.',
          },
          {
            name: 'Okabe-Ito Orange',
            hex: '#E69F00',
            contrastOnWhite: '2.3:1 on white (Fails AA); 7.9:1 AAA on dark #0F172A',
            bestRole: 'High-visibility accent on dark charcoal auditorium slides, or shaded fills with dark #1E293B outlines on light slides.',
            avoid: 'Never use bare Orange (#E69F00) or Yellow (#F0E442) for text, axes, or thin lines on a white slide background.',
          },
        ],
        typographySpecs: [
          {
            element: 'Assertion Headline',
            sizeRange: '28-36 pt',
            weightAndCase: 'Semibold / Bold, Sentence case, flush-left (1-2 lines max)',
            rationale: 'Anchors top-left hierarchy and clears Legge & Bigelow\'s 0.2-degree visual angle effortlessly from 12 m.',
          },
          {
            element: 'Primary Labels, Callouts & Table Cells',
            sizeRange: '18-24 pt',
            weightAndCase: 'Regular / Medium high x-height sans-serif, tabular numerals',
            rationale: 'Guarantees fluent back-row reading speed even under projector softness and mild ambient glare.',
          },
          {
            element: 'Axis Tick Labels & Direct Series Labels',
            sizeRange: '16-20 pt (16 pt floor)',
            weightAndCase: 'Medium sans-serif placed directly beside curves or bars',
            rationale: 'Replaces default 8-10 pt matplotlib/R/Excel exports that collapse into blur past row four.',
          },
          {
            element: 'Source Citations & Footnotes',
            sizeRange: '12-14 pt',
            weightAndCase: 'Muted slate (#475569 or darker on white for >= 4.5:1 contrast)',
            rationale: 'McConnell\'s documented provenance exception for non-focal attribution.',
          },
          {
            element: 'Bottom Headroom & Live-Caption Clearance',
            sizeRange: 'Bottom 12-15% clear',
            weightAndCase: 'Keep x-axis titles, legends, and takeaways above the safe line',
            rationale: 'Prevents heads in flat rooms and Zoom/Teams/CART caption overlays from hiding essential axes.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'A teammate exports an RNA-seq volcano plot straight from default software onto a white slide for a 12-meter lecture hall: upregulated dots are bright red, downregulated dots are neon green, and axis labels sit at 9 pt along the very bottom edge. Which redesign fixes all three visual-perception failures?',
        jaQuestion:
          '同僚がデフォルト設定のRNA-seqボルケーノプロットを奥行12mの講堂用白スライドへそのまま貼りました。上昇遺伝子が真っ赤、下降遺伝子が蛍光緑で、軸ラベルは9ptのまま画面最下端ギリギリに配置されています。3つの視覚的欠陥をすべて解決する修正はどれでしょうか。',
        options: [
          'Set the entire chart title in 24 pt ALL CAPS red text and add a dark outer border box so the plot stands out.',
          'Keep red and green dots because biologists are used to them, and simply enlarge the whole screenshot by 15% without re-typesetting.',
          'Re-typeset axes to 16-18 pt sentence case above the bottom 12-15% safe zone, switch to Okabe-Ito Vermilion and Blue with distinct marker shapes, mute unchanged points to light gray, and directly label only 3 to 4 focal genes.',
        ],
        answerIndex: 2,
        explanation:
          'Re-typesetting to 16-18 pt clears back-row visual-angle thresholds, lifting the x-axis clears heads and live captions, and pairing Okabe-Ito Vermilion + Blue with distinct shapes and muted gray background fixes both colorblind accessibility and visual clutter.',
        jaExplanation:
          '16〜18ptへの打ち直しで後方視認性を満たし、下部12〜15%を空けることで字幕・頭かぶりを防ぎ、Okabe-Itoのバーミリオンと青＋マーカー形状＋非有意点の薄灰色化によって色覚アクセシビリティと視認性負荷を同時に解決できます。',
      },
      workshopTitle: 'Run an Optical, Polarity & Accessibility Audit on One Slide',
      jaWorkshopTitle: '自分のスライド1枚の光学・明暗・色覚アクセシビリティ監査',
      workshopPrompt:
        'Inspect one data-heavy or diagram slide you plan to present. Document five concrete upgrades: (1) Room lighting & modality check (light vs. dark canvas polarity and why); (2) Exact font sizes you will set for Headline, Labels, and Axis Ticks (plus lifting content above the bottom 12-15% safe zone); (3) Your 60-30-10 color budget using 1 or 2 Okabe-Ito accents + muted gray context; (4) Non-color redundancy (line dash, marker shape, or direct tag); and (5) One selective-dimming move to control audience gaze.',
      jaWorkshopPrompt:
        '発表予定のデータ図・模式図スライドを1枚選び、5つの具体的改善を記録してください：(1)会場照明とデータ性質に応じた明暗選択と理由、(2)見出し・ラベル・軸目盛りの設定サイズと下部12〜15%安全帯の確保、(3)Okabe-Ito強調色1〜2色＋薄灰背景による60-30-10設計、(4)線種・形状・直接ラベルによる非色冗長化、(5)視線を誘導する選択的ディミング箇所。',
      blueprintField: 'constraints',
      criteria: [
        'Specifies projection-legible sizes (>= 18 pt body/labels, >= 16 pt axis floor) in sentence case',
        'Matches background polarity to room lighting and visual modality without dogma',
        'Eliminates red-green dependence via Okabe-Ito color paired with non-color cues and WCAG contrast',
      ],
      spokenPrompt:
        'Each dot represents one gene. Non-significant genes sit in muted gray, while the three activated rescue genes stand out in vermilion circles on the upper right, and our suppressed regulator drops on the left in solid blue squares.',
      sampleDraft:
        'Polarity Choice: Clean white canvas (#FFFFFF) because this is a daytime lit seminar room plus Zoom livestream with line charts.\nTypography & Safe-Zone: Inter Semibold 30 pt headline (sentence case); 20 pt direct curve labels; 18 pt axis ticks; x-axis raised 14% above bottom edge to clear Zoom captions.\n60-30-10 Okabe-Ito Budget: 60% white canvas, 30% slate text (#1E293B) and gray control series (#94A3B8), 10% Okabe-Ito Blue (#0072B2, 5.2:1 contrast) focal curve.\nNon-Color Redundancy: Control = dashed gray line + open circles; Treatment = solid blue line + filled triangles + direct endpoint labels.\nContrast Dimming: Dim 3 historical benchmark rows to 35% opacity when spotlighting the 2026 pilot row.',
    },
  },

  // =========================================================================
  // LESSON 09
  // =========================================================================
  {
    id: '09',
    slug: 'progressive-disclosure-and-restraint',
    moduleId: 'm3',
    kind: 'progressive-studio',
    title: 'Progressive Disclosure, Animation & Visual Restraint',
    jaTitle: '段階的表示・アニメーションの規律・視覚的節制',
    subtitle:
      'Enacting Mayer\'s Segmenting principle live with clean Appear builds, baked-in callouts, click-pause-speak cadence, and clean PDF exports.',
    jaSubtitle:
      'Mayerの分節化原則をシンプルな「表示」ビルドで実践し、図上コールアウト・1秒の静止・配布PDF対応まで整える。',
    estimatedMinutes: 16,
    prerequisites: ['08'],
    videoSegmentIds: ['vis-mcconnell-progressive-panels', 'vis-ibiology-build-slides'],
    slideIds: [],
    progressiveScenarioIds: ['battery-progressive', 'attention-progressive'],
    study: {
      corePrinciple: {
        headline: 'In a live room, you are the audience\'s pause button: reveal complex visuals one causal step at a time with zero decorative motion.',
        jaHeadline: 'ライブ会場では話し手自身が「一時停止ボタン」：複雑な図解は装飾モーションなしで1因果ずつ段階表示する',
        body:
          'When you dump a finished multi-panel figure, 3-stage engineering cascade, or neural-network mechanism onto the screen all at once, listeners visually scan ahead while you are still explaining Step 1, breaking Mayer\'s Temporal Contiguity and Segmenting principles (median effect size d = 0.60 to 0.80+). Purposeful progressive disclosure solves this cleanly: start with an empty coordinate frame or spatial landmark, add the baseline path, dim inactive context, and reveal the focal bottleneck or intervention one click at a time using instant Appear or a crisp Fade (under 250 ms). Ban flying, bouncing, and spinning animations that hijack involuntary visual attention and trigger vestibular discomfort, bake crisp highlight callouts onto the slide instead of shaking a laser pointer across a distant screen, and always prepare a clean flat PDF export for handouts.',
        jaBody:
          '複数パネルの研究図や多段階のメカニズム図を完成形で一気に出すと、話し手が段階1を説明している間に聴衆の目が段階3へ飛んでしまい、Mayerの分節化原則(効果量d = 0.60〜0.80超)と時間的近接原則が崩れます。意図的な段階的表示(プログレッシブ・ディスクロージャー)はこれを明快に解決します：まず空の軸や位置の目印を示し、ベースラインを出し、不要部をディミングして焦点の介入や変化点を1クリックずつシンプルな「表示(Appear)」か0.2秒以内の「フェード」で出現させます。回転・バウンド・飛び込み等の装飾アニメは視覚注意を強制奪取し酔いも誘発するため禁止し、震えるレーザーポインターの代わりに図上へ直接ハイライトを組み込み、配布用PDFでは重なりのない最終状態を用意します。',
      },
      conceptualPillars: [
        {
          label: 'Enacting Mayer\'s Segmenting Principle Live',
          jaLabel: 'ライブ発表におけるMayerの分節化原則の実践',
          detail:
            'In e-learning, learners press Next when ready. In a live room, progressive slide builds enact segmenting externally: Click 1 orients empty axes or context; Click 2 adds the baseline; Click 3 spotlights the focal shift or mechanism step so working memory integrates each layer cleanly.',
          jaDetail:
            'eラーニングでは学習者が自分で「次へ」を押しますが、ライブ発表では段階表示クリックが分節化を担います。第1クリックで軸と位置関係、第2クリックで基準線、第3クリックで焦点変化を提示し、各層の統合を確実にします。',
          citation: 'Mayer (2021); Cromley & Chen (2025); Susan McConnell (Stanford)',
        },
        {
          label: 'Appear / Subtle Fade vs. Bottom-Up Motion Distraction',
          jaLabel: '即時表示・短フェード vs. 不随意注意を奪う装飾モーション',
          detail:
            'Rapid peripheral trajectories (fly-ins, bounces, swivels, 3D cube turns) trigger involuntary bottom-up attentional capture in the visual system, interrupting auditory comprehension and causing discomfort for motion-sensitive viewers (honoring prefers-reduced-motion accessibility). Use instant Appear or <= 250 ms Fade exclusively.',
          jaDetail:
            '横からの飛び込み・弾み・回転・3D切替などの派手な動きは視覚系の不随意注意を奪って音声理解を断ち切り、前庭過敏の視聴者に不快感も与えます(prefers-reduced-motion原則)。使うのは「表示(Appear)」または250ms以下の静かなフェードに限定します。',
          citation: 'Visual Attention Science; W3C WCAG Motion Accessibility',
        },
        {
          label: 'Baked-In Visual Callouts Replace Shaky Laser Pointers',
          jaLabel: '震えるレーザーポインターを図上コールアウトへ置き換える',
          detail:
            'Waving a tiny red laser dot across a large auditorium magnifies hand tremor, is invisible to remote Zoom attendees and many red-green colorblind viewers, and pulls your body away from the room. Bake a crisp highlight ring, shaded band, or direct arrow into the next build step instead.',
          jaDetail:
            '赤いレーザーポインターは手の震えを増幅させ、遠隔オンライン参加者や赤緑色覚特性者には見えず、話し手も画面へ背を向けがちになります。丸囲み・薄色帯・矢印を次の段階表示としてスライド自体に焼き込む方がはるかに精密です。',
          citation: 'iBiology (11. Build Effective Slides); Franconeri et al. (2021)',
        },
        {
          label: 'Click-Pause-Speak Cadence & Flat Handout Hygiene',
          jaLabel: 'クリック→1秒の静止→発話のリズムと配布PDFの整合',
          detail:
            'Advance the build click, pause 0.8 to 1.2 seconds silently so eyes register what changed, verbally anchor where to look, then explain the causal action. When sharing slides as PDF handouts afterward, export a clean single final-state slide per build (or clean stacked states without overlapping layers).',
          jaDetail:
            'クリックして要素を出したら0.8〜1.2秒だけ黙って聴衆の目が変化を捉えるのを待ち、視線位置を言葉で示してから因果を説明します。終了後のPDF配布では重なり崩れを防ぐため、完成状態1枚に整理した配布版を出力します。',
          citation: 'artico Multimodal Synchronization Standard',
        },
      ],
      ruleAndExceptions: {
        rule: 'Stage multi-part visuals in 2 to 4 instant Appear or brief Fade builds with a 1-second pause after each click, replace laser pointing with baked-in callouts, and export clean final-state PDFs.',
        jaRule: '複雑な視覚資料は2〜4段階の「表示」または短いフェードで出し、クリック後に約1秒間を置き、レーザーの代わりに図上コールアウトを組み込み、配布用は崩れない最終状態PDFにする。',
        rationale:
          'Paced visual reveals keep speech and eyes locked to the same element (temporal contiguity), eliminating both visual ahead-scanning and peripheral motion fatigue.',
        jaRationale:
          '統制された段階表示によって声と視線が常に同じ要素へ同期し、先読みによる混線も不要な動きによる疲労も同時に防げます。',
        exceptions: [
          'Continuous trajectory animations (like Hans Rosling\'s time-evolving Gapminder bubbles or fluid-flow simulations) are purposeful when motion directly encodes time or physical kinematics, provided you orient static axes first.',
          'When a conference requires static PDF upload with no animation engine, build each progressive stage as its own consecutive static slide on an identical grid so stepping forward replicates Appear builds seamlessly.',
          'Simple single-comparison visuals (such as a clean 3-bar chart or one photograph) need zero build clicks; reveal them cleanly at once instead of over-animating trivial points.',
        ],
      },
      englishIntegration: {
        focus: 'Synchronized Visual Staging Cues & Spatial Anchoring Across Clicks',
        jaFocus: 'クリックと視線を完全に同期させる段階案内・空間指示の英語',
        contrasts: [
          {
            context: 'Stepping through a multi-stage mechanism or graph build live',
            writtenProse:
              'Figure 3 delineates the tripartite thermal cascade and subsequent stabilization achieved by ceramic separation.',
            awkward:
              'Look right here where my laser dot is shaking, you can see the red line goes way up here, oh wait sorry let me go back one slide, okay look over here...',
            naturalSpoken:
              'Start just with the three-stage cascade across the top: self-heating at ninety degrees, separator meltdown at one hundred thirty-five, and oxygen release past one eighty-five. Now look down at the temperature trace for the uncoated cell in vermilion: right at one thirty-five, it shoots vertically to five forty. Finally, watch what changes when we add the ceramic-coated layer in dashed blue.',
            why: 'Pairs each build click (with a silent 1-second pause before speaking) with clear spatial direction ("across the top", "look down at") and dual-encoded visual cues, eliminating laser-pointer fumbling.',
            jaWhy: 'クリック直後の1秒の静止と明確な空間指示(across the top / look down at)、色＋線種指定を組み合わせることで、ポインターに頼らず完璧に視線を誘導しています。',
          },
          {
            context: 'Directing attention to a baked-in callout ring or shaded zone',
            writtenProse:
              'The highlighted locus denotes the onset of nonlinear queueing divergence.',
            awkward:
              'As you can see somewhere on the right side of this chart, the curve becomes very bad.',
            naturalSpoken:
              'Hold your eye inside that shaded zone on the right past seventy-five percent CPU. That is the exact point where p99 jumps thirty-fold while the gray median stays completely flat.',
            why: 'Uses an engaging imperative ("Hold your eye inside...") tied to a persistent visual enclosure baked into the build.',
            jaWhy: '図上に焼き込んだ薄色帯(shaded zone)を「Hold your eye inside...」と自然に示すことで、聴衆全員の視線が瞬時に1点へ揃います。',
          },
        ],
        reusableFrames: [
          {
            frame: 'Start with just [Stage 1 baseline or landmark] before we add [Stage 2].',
            purpose: 'Opening a progressive build cleanly',
            jaPurpose: '段階表示の最初の土台へ視線を合わせる',
          },
          {
            frame: 'Now watch what shifts when we add [intervention or second curve] in [color and style].',
            purpose: 'Synchronizing a build click with causal focus',
            jaPurpose: '次のクリックで加わる変化へ注意を集中させる',
          },
          {
            frame: 'Hold your eye inside that highlighted box on the [left/right]: that single step drives [outcome].',
            purpose: 'Replacing a laser pointer with a baked-in callout cue',
            jaPurpose: 'レーザーポインターの代わりに図上ハイライトで誘導する',
          },
          {
            frame: 'Let us dim the background pathway for a second and isolate just the bottleneck.',
            purpose: 'Narrating spotlight dimming on complex mechanisms',
            jaPurpose: '背景のディミングによって焦点箇所を切り出す',
          },
        ],
      },
      interactiveData: {
        animationAudit: [
          {
            scenario: 'Comparing baseline vs. new treatment on a scientific curve',
            gratuitousMotion: 'Bouncing both curves and six text boxes in from alternating screen edges with a 3D zoom transition.',
            purposefulReveal: 'Click 1: Empty oriented axes + SLA/threshold line. Click 2: Muted gray baseline curve. Click 3: Instant Appear of solid Okabe-Ito focal curve + baked-in direct gap callout.',
            why: 'Lets listeners decode axes and baseline mentally before introducing the key divergence, eliminating reading-ahead and motion distraction.',
          },
          {
            scenario: 'Explaining a 3-stage biological, battery, or neural-network mechanism',
            gratuitousMotion: 'Spinning arrows and pulsing icons flashing continuously while the speaker reads all three stages from a bulleted list.',
            purposefulReveal: 'Reveal one causal node per click (Appear or 200 ms Fade) left-to-right, dimming completed baseline steps to 35% opacity when spotlighting the active failure or intervention node.',
            why: 'Matches Mayer\'s Segmenting principle and keeps working memory anchored to <= 4 active components at every click.',
          },
          {
            scenario: 'Walking through a 5-row engineering or clinical comparison table',
            gratuitousMotion: 'Flying individual table cells onto the slide row by row from the bottom of the screen.',
            purposefulReveal: 'Show the clean full table structure at once, then apply one instant contrast-dimming step that fades the 4 non-focal rows to light gray while spotlighting the decision row with a left accent bar.',
            why: 'Preserves big-picture context so listeners see rank order immediately while contrast steers involuntary gaze to the decisive row.',
          },
          {
            scenario: 'Pointing out one critical peak or anatomical landmark in a large auditorium',
            gratuitousMotion: 'Waving a shaky red laser dot in circles or triggering an exploding starburst animation over the chart.',
            purposefulReveal: 'Trigger a crisp 200 ms Appear of a high-contrast Okabe-Ito highlight ring and a 3-word direct callout label anchored to the exact coordinate.',
            why: 'Visible to back-row, remote Zoom, and colorblind viewers alike, while keeping the speaker facing the audience with steady posture.',
          },
        ],
      },
    },
    practice: {
      decision: {
        question:
          'A conference requires uploading your deck as a static PDF (so PowerPoint/Keynote animations will not run), yet your central mechanism slide needs a 3-stage progressive reveal to avoid overwhelming listeners. What is the cleanest technical solution?',
        jaQuestion:
          '学会の規定で静的PDFでの提出が義務付けられており、PowerPointやKeynoteのアニメーションは動きません。しかし核心メカニズムの図解は3段階で提示しないと聴衆が圧倒されてしまいます。最も堅実な技術的解決策はどれでしょうか。',
        options: [
          'Split the progressive build into three consecutive static slides on an identical layout grid so each advance acts as an instant Appear build, and provide only the single completed state in your shared handout PDF.',
          'Dump the entire completed 3-stage mechanism onto one crowded slide and wave a laser pointer rapidly to show the order.',
          'Convert the mechanism into three slides of bulleted prose paragraphs so no diagrams are needed.',
        ],
        answerIndex: 0,
        explanation:
          'Consecutive static slides locked to identical pixel coordinates replicate instant Appear builds reliably in any PDF viewer on any conference laptop, with zero animation glitches, while a flat final-state export keeps downloadable handouts tidy.',
        jaExplanation:
          '全く同じ座標グリッド上に段階ごとの静的スライドを3枚連ねれば、どのPDFビューアでもアニメーション不具合ゼロで完璧な即時「表示」ビルドを再現でき、配布用PDFでは完成1枚だけを残せます。',
      },
      workshopTitle: 'Storyboard a 3-Click Progressive Build & Spoken Cadence',
      jaWorkshopTitle: '3クリック段階表示と発話リズムの絵コンテ設計',
      workshopPrompt:
        'Select the most complex chart, diagram, or mechanism in your talk. Design a clean 3-to-4-click progressive reveal storyboard: specify exactly what appears (or dims) at Click 1, Click 2, Click 3 (and optional Click 4), write the exact baked-in callout replacing a laser pointer, script your click → 1-second pause → spoken cue transition, and note how your flat PDF handout handles the slide.',
      jaWorkshopPrompt:
        '自分の発表の中で最も複雑なグラフやメカニズム図を1つ選び、3〜4クリックの段階表示絵コンテを設計してください：各クリックで出現・ディミングする要素、レーザーポインターの代わりに焼き込むコールアウト、クリック→1秒静止→口頭案内のスクリプト、そして配布PDFでの処理方法を明記してください。',
      blueprintField: 'body',
      criteria: [
        'Uses only instant Appear, <= 250 ms Fade, or consecutive static PDF frames (zero gratuitous motion)',
        'Stages context/axes first, baseline second, and focal shift or callout third',
        'Includes an explicit ~1-second post-click visual pause and a clean flat handout export plan',
      ],
      spokenPrompt:
        'Start with the empty axes: temperature on the vertical axis, time across the bottom. Now watch the uncoated baseline cell in vermilion spike sharply at one hundred thirty-five degrees. Finally, add our ceramic-coated separator in dashed blue, holding steady with fifty-two degrees of extra margin.',
      sampleDraft:
        'Target Slide: Transformer Self-Attention Pronoun Resolution ("The violin did not fit in the suitcase because it was too big.")\nClick 1 (Concrete Grounding): Sentence on clean white grid + thick Okabe-Ito Blue arc from "it" to "violin" (0.68) and thin gray arc to "suitcase" (0.14). Pause 1s, explain intuition before any math.\nClick 2 (Annotated Equation): Reveal Q*K^T (Blue), dimmed softmax scaling (Muted Slate), and V (Bluish Green) with inline plain-English brackets directly beneath each term.\nClick 3 (Quantitative Verification + Callout): Reveal aligned horizontal weight bar strip highlighting "violin: 68%" with baked-in callout arrow (no laser pointer).\nPDF Export Plan: Present from 3 consecutive static frames if venue requires PDF; include only Frame 3 in the shared post-talk handout.',
    },
  },
]
