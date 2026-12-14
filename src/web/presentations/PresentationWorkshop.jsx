import { useMemo, useState } from 'react'
import { useLanguage } from '../Language'

const BLUEPRINT_PREFIX = 'application-presentations-blueprint-'
const RUBRIC_PREFIX = 'application-presentations-rubric-'
const MAX_FIELD_LENGTH = 4900

export const WORKSHOP_CONTEXTS = [
  {
    id: 'custom',
    label: 'My own talk',
    jaLabel: '自分の発表 (My own talk)',
    hint: 'Adapt the 6 phases to any upcoming talk, seminar, briefing, or community presentation.',
    jaHint: '予定している発表・セミナー・報告会に合わせて6フェーズを自由に設計します。',
  },
  {
    id: 'science',
    label: 'Conference / Research Talk',
    jaLabel: '学会・研究発表 (Conference / Research Talk)',
    hint: 'Frame the research gap quickly, make controls and uncertainty inspectable, and leave time for critical Q&A.',
    jaHint: '研究の問いと意義を冒頭で示し、対照条件と不確実性を可視化して質疑の時間を確保します。',
  },
  {
    id: 'lab',
    label: 'Lab Meeting / Journal Club',
    jaLabel: 'ラボミーティング・抄読会 (Lab Meeting / Journal Club)',
    hint: 'Focus on the decision or bottleneck ahead: show messy data candidly so peers can help troubleshoot.',
    jaHint: '次の実験判断や課題解決に焦点を当て、途中経過や迷っている点も率直に共有します。',
  },
  {
    id: 'defense',
    label: 'Thesis / Dissertation Defense',
    jaLabel: '学位論文審査 (Thesis / Dissertation Defense)',
    hint: 'Connect chapters into one coherent contribution, state scope boundaries clearly, and prepare backup slides for committee probing.',
    jaHint: '各章を一貫した貢献として統合し、研究の限界を明示しつつ審査員の深掘りに備えます。',
  },
  {
    id: 'business',
    label: 'Executive / Business Briefing',
    jaLabel: '経営層・ビジネスブリーフィング (Executive / Business Briefing)',
    hint: 'Lead with BLUF (Bottom Line Up Front), decision criteria, concrete trade-offs, and a specific requested action.',
    jaHint: '結論ファースト (BLUF) で判断基準・トレードオフ・具体的な依頼事項を簡潔に示します。',
  },
  {
    id: 'product',
    label: 'Live Technical / Product Demo',
    jaLabel: '技術・プロダクトのライブデモ (Live Technical / Product Demo)',
    hint: 'Anchor every click to a user problem, keep workflows clean, and prepare an offline fallback if live systems fail.',
    jaHint: '画面操作の前にユーザー課題を明確にし、通信・動作トラブル時の代替手段を用意します。',
  },
  {
    id: 'teaching',
    label: 'University / Technical Lecture',
    jaLabel: '大学講義・技術レクチャー (University / Technical Lecture)',
    hint: 'Sequence concepts from intuition to formalism, insert active checks with wait time, and name common misconceptions.',
    jaHint: '直感から数式・定義へと段階的に導き、待ち時間付きの理解確認と誤解しやすい点を組み込みます。',
  },
  {
    id: 'proposal',
    label: 'Grant / Project Proposal',
    jaLabel: '研究費・プロジェクト提案 (Grant / Project Proposal)',
    hint: 'Demonstrate feasibility and risk mitigation alongside novelty so reviewers see your team can deliver.',
    jaHint: '新規性だけでなく実現可能性とリスク対策を示し、実行できる根拠を明確に伝えます。',
  },
  {
    id: 'toast',
    label: 'Public / Ceremonial Talk',
    jaLabel: '一般向け・式辞・記念スピーチ (Public / Ceremonial Talk)',
    hint: 'Center the person, community, or shared moment using concrete stories rather than generic praise.',
    jaHint: '抽象的な美辞麗句を避け、対象となる人や場への敬意が伝わる具体的なエピソードを軸にします。',
  },
]

export const BLUEPRINT_PHASES = [
  {
    id: 'frame',
    number: '01',
    shortLabel: '1. Frame',
    jaShortLabel: '1. 聴衆と前提',
    title: 'Phase 1: Frame Audience & Context',
    jaTitle: 'フェーズ1: 聴衆・場面・目的の設定',
    summary: 'Define the room, prior knowledge, constraints, and observable audience outcome before outlining a single slide.',
    jaSummary: 'スライドを作る前に、聴衆の前提知識・制約条件・発表後に達成したい変化を具体化します。',
    fields: [
      {
        key: 'occasion',
        number: '01',
        label: 'Occasion, format and time limit',
        jaLabel: '場面・形式・持ち時間',
        cue: 'State the event type, exact speaking minutes, Q&A length, and whether delivery is in-person, hybrid, or remote.',
        jaCue: '発表の場、本編の正確な分数、質疑応答の時間、対面・ハイブリッド・オンラインの形式を書きます。',
        placeholder: 'Example: 12-minute conference talk + 3-minute Q&A, in-person auditorium with dual projection screens and lapel mic.',
        jaPlaceholder: '例: 学会口頭発表12分 + 質疑3分。大講堂での対面発表、ピンマイクあり、16:9スクリーン。',
        rows: 3,
      },
      {
        key: 'audience',
        number: '02',
        label: 'Audience profile and prior knowledge',
        jaLabel: '聴衆のプロフィールと前提知識',
        cue: 'Separate what you know from what you assume. Note disciplines represented and which core concepts listeners already understand.',
        jaCue: '事実として分かっていることと推測を分け、聴衆の専門分野や既知の概念を整理します。',
        placeholder: 'Example: ~60 mixed biomedical researchers. Most know cell signaling assays; ~70% do not run molecular dynamics simulations.',
        jaPlaceholder: '例: 生命科学系の研究者約60名。細胞アッセイは熟知しているが、約7割は分子動力学計算の非専門家。',
        rows: 3,
      },
      {
        key: 'audienceNeeds',
        number: '03',
        label: 'Audience interests, concerns and likely objections',
        jaLabel: '聴衆の関心事・懸念・想定される反論',
        cue: 'Ask what decision or question matters to this room, and where skeptical listeners will press hardest.',
        jaCue: '聴衆が何を知りたいか、どの前提や手法に対して最も厳しい質問が来そうかを予測します。',
        placeholder: 'Example: Want to know if the pipeline saves bench time; skeptical about simulation timescale and experimental validation.',
        jaPlaceholder: '例: 実験コスト削減に効くかが関心事。計算時間の短さと実験検証の有無を疑問視されやすい。',
        rows: 3,
      },
      {
        key: 'constraints',
        number: '04',
        label: 'Accessibility, venue and technology constraints',
        jaLabel: 'アクセシビリティ・会場・機材の制約',
        cue: 'Check room depth, font readability from the back row, live captions, colorblind-safe palettes, audio playback, and aspect ratio.',
        jaCue: '最後列からの文字視認性、字幕対応、色覚多様性への配慮、音声再生やアスペクト比 (16:9) を確認します。',
        placeholder: 'Example: Deep room (min 24pt slide text), Okabe-Ito colors, live auto-captions enabled, bring USB-C adapter and PDF backup.',
        jaPlaceholder: '例: 広い会場のため本文24pt以上、Okabe-Ito配色、字幕ON、USB-C変換アダプタとPDF予備を持参。',
        rows: 3,
      },
      {
        key: 'goal',
        number: '05',
        label: 'One or two presentation goals',
        jaLabel: '発表のゴール (1〜2個)',
        cue: 'Name an observable audience outcome: what should listeners understand, evaluate, decide, or do after you finish?',
        jaCue: '発表後に聴衆が理解・判断・決定・行動できることを具体的に書きます。',
        placeholder: 'Example: Help the lab decide whether to run our candidate screen next month, with full clarity on current false-positive rates.',
        jaPlaceholder: '例: 偽陽性率の限界を踏まえた上で、来月この候補スクリーニングを実施すべきかラボで判断できるようにする。',
        rows: 3,
        wide: true,
      },
    ],
  },
  {
    id: 'message',
    number: '02',
    shortLabel: '2. Message',
    jaShortLabel: '2. 核心と根拠',
    title: 'Phase 2: Core Message & Evidence Boundary',
    jaTitle: 'フェーズ2: 核心メッセージと根拠の境界',
    summary: 'Distill one defensible central claim, explain why it matters to this room, and mark the boundary of what your evidence proves.',
    jaSummary: '根拠で支えられる1つの核心メッセージを研ぎ澄まし、意義と「まだ言えないこと」の境界を明示します。',
    fields: [
      {
        key: 'message',
        number: '06',
        label: 'Core message: one defensible sentence',
        jaLabel: '核心メッセージ (根拠で守れる1文)',
        cue: 'Run the 15-word working-message test to expose the spine of your talk, then restore every qualification needed to keep the claim scientifically or factually accurate.',
        jaCue: 'まず15語以内で骨格を抽出し、その後に正確性を保つための限定条件・前提を必ず戻します。',
        placeholder: 'Example: Under our tested temperature range, the hybrid controller cuts peak latency by 28% without raising energy draw, though multi-node scaling remains untested.',
        jaPlaceholder: '例: 検証した温度範囲では新制御手法が消費電力を増やさず最大遅延を28%削減したが、複数ノード拡張は未検証である。',
        rows: 3,
        wide: true,
        showWordHelper: true,
      },
      {
        key: 'soWhat',
        number: '07',
        label: 'Why this audience should care',
        jaLabel: 'この聴衆にとっての意義 (So What?)',
        cue: "Connect your finding or proposal directly to the listeners' work, costs, open questions, or next decisions within the first 60-90 seconds.",
        jaCue: '開始60〜90秒以内に、この内容が聴衆の業務・研究・次の判断にどう関わるかを結びつけます。',
        placeholder: 'Example: Teams deploying edge sensors currently over-provision battery capacity by 2x to absorb latency spikes.',
        jaPlaceholder: '例: 現場のセンサ運用では遅延スパイクに備えてバッテリー容量を2倍過剰設計している課題に直結する。',
        rows: 3,
      },
      {
        key: 'evidence',
        number: '08',
        label: 'Evidence that supports the message',
        jaLabel: 'メッセージを支える根拠・データ',
        cue: 'List the primary measurements, controls, sample sizes (n), comparisons, or real case results listeners need in order to evaluate your claim.',
        jaCue: '聴衆が妥当性を判断するために不可欠な測定値、対照群、サンプル数 (n)、比較条件を挙げます。',
        placeholder: 'Example: 48-hour bench benchmark across 3 hardware units (n = 1,200 load cycles), paired against baseline PID controller under identical thermal profiles.',
        jaPlaceholder: '例: 実機3台での48時間ベンチマーク (n=1,200負荷サイクル) と、同一温度プロファイル下での従来PID制御との比較。',
        rows: 3,
      },
      {
        key: 'limits',
        number: '09',
        label: 'Evidence limitations and open questions',
        jaLabel: '根拠の限界・未解決の問い',
        cue: 'Naming uncertainties upfront builds credibility (van der Bles et al., 2020). Distinguish clearly between measured facts, informed inferences, and unknowns.',
        jaCue: '不確実性や適用範囲を明示するほど信頼性が高まります。測定事実・推測・未検証領域を明確に分けます。',
        placeholder: 'Example: Single-node lab chamber only; outdoor humidity drift and firmware recovery after power loss are not yet measured.',
        jaPlaceholder: '例: 実験室内の単一ノード検証のみ。屋外の湿度ドリフトや停電復帰後の挙動は未測定。',
        rows: 3,
        wide: true,
      },
    ],
  },
  {
    id: 'structure',
    number: '03',
    shortLabel: '3. Structure',
    jaShortLabel: '3. 構成と流れ',
    title: 'Phase 3: Narrative Architecture & Flow',
    jaTitle: 'フェーズ3: 論理構成・ストーリー設計とタイトル',
    summary: 'Organize the talk into a navigable oral arc (ABT, Pyramid/BLUF, or modular episodes) with crisp signposts and a full-circle ending.',
    jaSummary: 'ABT構造・結論先行ピラミッド・モジュール型展開などを選び、聴衆が迷わない導線と余韻のある結びを作ります。',
    fields: [
      {
        key: 'structure',
        number: '10',
        label: 'Chosen structure and logical sequence',
        jaLabel: '採用する構成パターンと論理順',
        cue: 'Choose a structure that fits the job (e.g., ABT: And-But-Therefore, Pyramid/BLUF, Problem-Mechanism-Proof, or 2-3 modular chapters with "coming up for air" recaps).',
        jaCue: '目的に合う型を選びます (ABT、結論先行BLUF、課題-仕組み-検証、2〜3章のモジュール構成+小括など)。',
        placeholder: 'Example: ABT macro-arc → 3 modular evidence chapters (1. Bottleneck, 2. Mechanism, 3. Benchmark & Limits) → Decision takeaway.',
        jaPlaceholder: '例: ABT全体設計 → 3つの証拠モジュール (1. ボトルネック, 2. 制御原理, 3. 実測と限界) → 次のアクション提案。',
        rows: 3,
      },
      {
        key: 'narrative',
        number: '11',
        label: 'Research narrative or explanatory path',
        jaLabel: '説明の道筋・論理的なつなぎ方',
        cue: 'Plan the exact transition signposts ("Now that we see why X fails, let us look at how Y responds...") so listeners never wonder why a slide appeared.',
        jaCue: '各セクションを結ぶ口頭サインポスト (例: "Now that we see why X fails, let\'s look at...") を設計します。',
        placeholder: 'Example: Start with the failure mode everyone recognizes → isolate the timing bottleneck → show the mechanism intuitively → test against baseline → define next pilot.',
        jaPlaceholder: '例: 共通の課題から入る → 遅延原因を特定 → 仕組みを直感的に図解 → 従来比の実測 → 次期パイロット計画へ。',
        rows: 3,
      },
      {
        key: 'vignette',
        number: '12',
        label: 'Optional story vignette or hook',
        jaLabel: '導入のフック・具体的なエピソード (任意)',
        cue: 'Use a concrete, truthful scenario or observable tension that illuminates the problem without exaggerating or substituting anecdote for data.',
        jaCue: '誇張や逸話の一般化を避け、課題の本質を直感的に伝える具体的な場面や問いかけを用意します。',
        placeholder: 'Example: "Last winter, a 4-second telemetry stall forced three remote stations offline at once. Here is what happened inside the queue."',
        jaPlaceholder: '例: 「昨冬、わずか4秒の通信滞留が原因で遠隔局3か所が同時停止しました。その時キュー内部で起きていたのは...」',
        rows: 3,
      },
      {
        key: 'opening',
        number: '13',
        label: 'Introduction and necessary background',
        jaLabel: '冒頭の導入と必要最小限の背景',
        cue: 'Earn attention in 60 seconds, state what listeners gain, and supply only the background required to understand the first claim.',
        jaCue: '最初の60秒で聴衆のメリットを示し、最初の主張を理解するのに必要な背景だけを厳選して提示します。',
        placeholder: 'Example: Opening 3 sentences memorized verbatim; roadmap slide showing the 3 questions we will answer in 12 minutes.',
        jaPlaceholder: '例: 冒頭3文は暗唱レベルで準備。12分間で答える3つの問いをロードマップとして提示。',
        rows: 3,
      },
      {
        key: 'body',
        number: '14',
        label: 'Body sections: claim, evidence, explanation, implication',
        jaLabel: '本論セクション: 主張・根拠・説明・示唆',
        cue: 'Outline 2-4 focused episodes. For each episode, name the claim, the primary visual/data proof, the plain-English explanation, and the takeaway before moving on.',
        jaCue: '2〜4個の塊に分け、各塊で「主張 → 視覚/データ根拠 → 平易な説明 → 小括」のサイクルを明記します。',
        placeholder: 'Example:\n1) Bottleneck: Queue spike occurs during thermal throttling (Fig 1).\n2) Mechanism: Predictive buffer smooths writes (Schematic 2).\n3) Validation: -28% p99 latency vs PID baseline; single-node scope (Fig 3).',
        jaPlaceholder: '例:\n1) 課題: 熱制御時にキュー滞留が発生 (図1)。\n2) 仕組み: 予測バッファによる平滑化 (概念図2)。\n3) 検証: 従来比でp99遅延28%減。単一ノード限定 (図3)。',
        rows: 4,
        wide: true,
      },
      {
        key: 'ending',
        number: '15',
        label: 'Conclusion and next step',
        jaLabel: '結び・要約と次のステップ',
        cue: 'Avoid ending weakly on a blank "Thank You" slide. Restate the core takeaway cleanly, state the concrete next question or requested action, and leave a summary anchor slide visible during Q&A.',
        jaCue: '「Thank You」だけのスライドで終わらせず、核心メッセージと次のステップを明示し、質疑中は要約スライドを表示したままにします。',
        placeholder: 'Example: Callback to the winter outage → 3-point visual summary slide stays up for Q&A → "I welcome your questions on the benchmark or the field pilot."',
        jaPlaceholder: '例: 冒頭の事例へ回収 → 3点要約スライドを質疑中も表示 → 「実測条件や現場試験についてご質問をどうぞ」で締める。',
        rows: 3,
      },
      {
        key: 'title',
        number: '16',
        label: 'Talk title',
        jaLabel: '発表タイトル',
        cue: 'Set an accurate, compelling expectation that signals both the topic and the angle or main contribution without overclaiming.',
        jaCue: '誇大表現を避けつつ、対象領域と独自の切り口・貢献が一目で伝わる正確なタイトルにします。',
        placeholder: 'Example: Cutting Edge-Sensor Latency Under Thermal Load: A Predictive Buffer Approach (and Its Scaling Limits)',
        jaPlaceholder: '例: 熱負荷下のエッジセンサ遅延を28%削減する予測バッファ制御: 実測検証と拡張性の課題',
        rows: 2,
      },
    ],
  },
  {
    id: 'visuals',
    number: '04',
    shortLabel: '4. Visuals',
    jaShortLabel: '4. 視覚とデータ',
    title: 'Phase 4: Visual Design & Data Integrity',
    jaTitle: 'フェーズ4: スライド視覚設計とデータ誠実性',
    summary: 'Design high-signal 16:9 frames that minimize extraneous cognitive load, respect colorblind accessibility, and present data transparently.',
    jaSummary: '認知負荷を抑えた16:9スライド設計、色覚バリアフリー配色、誤解を生まないデータ図表の点検を行います。',
    fields: [
      {
        key: 'visuals',
        number: '17',
        label: 'Slide and visual plan',
        jaLabel: 'スライド・ビジュアル設計プラン',
        cue: 'Use Assertion-Evidence layouts (concise sentence headline + visual evidence) where appropriate, enforce Okabe-Ito colorblind-safe palettes and WCAG AA contrast, and use progressive reveals instead of laser pointers.',
        jaCue: 'Assertion-Evidence形式 (主張1文の見出し+視覚根拠) を基本に、Okabe-Ito配色・WCAG AAコントラスト・段階的表示でレーザーポインタ依存をなくします。',
        placeholder: 'Example: 11 slides max (~1 min/slide). Sentence headlines on data slides; Okabe-Ito blue (#0072B2) vs vermilion (#D55E00) with direct line labels; 2-step progressive reveal on architecture diagram.',
        jaPlaceholder: '例: 全11枚 (約1分/枚)。データスライドは主張文の見出し。Okabe-Ito青(#0072B2)と朱(#D55E00)+直接ラベル。構成図は2段階で段階表示。',
        rows: 4,
      },
      {
        key: 'dataCheck',
        number: '18',
        label: 'Data-figure integrity checklist',
        jaLabel: 'データ図表の誠実性チェックリスト',
        cue: 'Verify every chart: explicit axis labels and units, zero baseline for bar charts, sample size n, error/uncertainty definitions, direct annotations, and a planned 4-step graph narration (axes → signal → claim → limit).',
        jaCue: '軸名と単位、棒グラフのゼロ基点、サンプル数n、誤差棒の定義、直接注記、そして4段階グラフ説明 (軸 → 注目点 → 主張 → 限界) を確認します。',
        placeholder: 'Example: Fig 1 bar chart starts at 0 ms; Fig 3 scatter shows all 3 units + 95% CI + n=1,200; direct callout arrow highlights thermal-throttling threshold at 68 C.',
        jaPlaceholder: '例: 図1の棒グラフは0ms起点。図3は全3台の分布・95%信頼区間・n=1,200を明記。68度付近の閾値に注記矢印を配置。',
        rows: 4,
      },
    ],
  },
  {
    id: 'english',
    number: '05',
    shortLabel: '5. English & Delivery',
    jaShortLabel: '5. 英語表現と音声',
    title: 'Phase 5: Spoken English, Prosody & Delivery',
    jaTitle: 'フェーズ5: 話し言葉の英語・プロソディ・デリバリー',
    summary: 'Translate written prose into crisp spoken General American English with audited jargon, calibrated hedging, natural word stress, and grounded presence.',
    jaSummary: '書き言葉を自然な口語英語に変換し、専門用語の定義、適切なヘッジ表現、強勢・間・身体表現を整えます。',
    fields: [
      {
        key: 'language',
        number: '19',
        label: 'Jargon, definitions, analogies and spoken English',
        jaLabel: '専門用語の整理・比喩・口語英語とヘッジ表現',
        cue: 'Audit insider jargon (keep & define on first use vs cut), test where analogies break down, and prepare calibrated English hedging ("These measurements indicate...", "Under these conditions...", "We cannot yet conclude...").',
        jaCue: '専門用語を「残して初出で定義 / 削除」に仕分けし、比喩の限界を確認。適切なヘッジ表現 ("These data indicate...", "We cannot yet rule out...") も準備します。',
        placeholder: 'Example: Define "p99 latency" aloud ("the slowest 1% of responses"). Analogy: highway merge lane (breaks down at hardware interrupt priority). Hedge: "This suggests improved stability in single-node tests, not yet fleet-wide."',
        jaPlaceholder: '例: "p99 latency" は初出で「最も遅い上位1%の応答時間」と言い換え。高速道路の合流車線の比喩 (割り込み優先度では成立しない点も意識)。',
        rows: 4,
      },
      {
        key: 'delivery',
        number: '20',
        label: 'Delivery, prosody and speaking-style priorities',
        jaLabel: 'デリバリー・音声プロソディ・話し方の重点',
        cue: 'Target ~130-150 wpm conversational pace, mark primary stress on contrast/claim words, insert 1-2s silent pauses at slide advances, maintain 3-5s gaze zones (or eye-level webcam), and use anxiety reappraisal ("I am excited to share this").',
        jaCue: '130〜150 wpmの会話調ペース、対比語・主張語への強勢、スライド切替時の1〜2秒の沈黙、3〜5秒ごとの視線配分 (またはカメラ目線)、緊張の再評価を意識します。',
        placeholder: 'Example: Slow down before Fig 3; pause 2 full seconds after advancing to the benchmark slide; stress "WITHOUT raising energy draw"; plant feet instead of pacing; check webcam eye-level.',
        jaPlaceholder: '例: 図3の前で意図的に減速。ベンチマーク表示後に2秒沈黙。"WITHOUT raising energy draw" を強勢。足元を安定させカメラ高さと目線を合わせる。',
        rows: 4,
      },
    ],
  },
  {
    id: 'rehearsal',
    number: '06',
    shortLabel: '6. Rehearsal, Q&A & Credits',
    jaShortLabel: '6. リハ・質疑・謝辞',
    title: 'Phase 6: Rehearsal, Q&A, Revision & Credits',
    jaTitle: 'フェーズ6: 意図的リハーサル・質疑応答・改訂・謝辞',
    summary: 'Plan out-loud deliberate practice, prepare evidence-grounded Q&A stems, build a technical fallback, capture feedback, and verify all credits.',
    jaSummary: '声に出す意図的練習、根拠に基づく質疑対策、トラブル時の代替策、フィードバックからの改訂、そして謝辞・出典を確定します。',
    fields: [
      {
        key: 'rehearsal',
        number: '21',
        label: 'Rehearsal plan',
        jaLabel: 'リハーサル計画 (声出し・時間計測・録音確認)',
        cue: 'Schedule out-loud runs (not silent slide clicking): Run 1 rough structure + timing checkpoints, Run 2 split-channel self-review (audio-only for prosody, muted video for posture), Run 3 live peer run with Q&A.',
        jaCue: '黙読ではなく声出し練習を計画します: 第1回は時間配分、第2回は音声のみ/無音映像の分離自己点検、第3回はピア相手の模擬質疑。',
        placeholder: 'Example: Tue: timed out-loud run targeting 11:00 (1-min buffer). Thu: record 3-min opening & Fig 3 narration; review audio-only for pace. Fri: peer run with 2 colleagues.',
        jaPlaceholder: '例: 火曜: 11分目標で声出し計測 (1分余裕)。木曜: 冒頭と図3を録音し音声のみでペース確認。金曜: 同僚2名と模擬発表・質疑。',
        rows: 3,
      },
      {
        key: 'feedback',
        number: '22',
        label: 'Feedback observers and evaluation questions',
        jaLabel: 'レビュアーと事前に依頼する確認項目',
        cue: 'Choose at least one domain peer and one outside-field listener. Give them specific lenses (e.g., "Mark the exact slide where you lost the thread") instead of asking "Was it good?"',
        jaCue: '同分野と異分野の聴き手を各1名ずつ頼み、「良かった？」ではなく「どのスライドで論理が途切れたか」など具体的な観点を渡します。',
        placeholder: 'Example: Ask Maya (systems peer) to challenge methodology gaps; ask Kenji (ML colleague) to flag undefined acronyms and tell me my core message in his own words.',
        jaPlaceholder: '例: 同分野の同僚に手法の穴を指摘してもらい、異分野の同僚には未定義の略語と「一言で要約した主張」を返してもらう。',
        rows: 3,
      },
      {
        key: 'questions',
        number: '23',
        label: 'Likely Q&A and evidence-based responses',
        jaLabel: '想定質問と根拠に基づく回答',
        cue: 'Prepare concise 4-step responses (pause → paraphrase for the room → concise evidence-backed answer → clear scope boundary). Include at least one "I do not know from these data" stem.',
        jaCue: '「一呼吸 → 会場向けに復唱 → 根拠に基づく簡潔な回答 → 限界の明示」の4手順で準備。分からない場合の英語フレーズも含めます。',
        placeholder: 'Example:\nQ1: Why not test across 10 nodes?\nA1: "That is a key next step. Here we isolated single-node thermal dynamics first so network jitter would not confound the buffer timing. Multi-node testing is scheduled for Q3."',
        jaPlaceholder: '例:\nQ1: なぜ10ノードで検証しなかったのか？\nA1: 「重要なご指摘です。今回はネットワーク遅延の影響を切り分けるため単一ノードの熱挙動に限定しました。複数ノード検証は第3四半期に予定しています。」',
        rows: 4,
        wide: true,
      },
      {
        key: 'fallback',
        number: '24',
        label: 'Venue and technology fallback',
        jaLabel: '会場・機材トラブル時の代替プラン',
        cue: 'Prepare for missing fonts, broken live demos, dead clickers, or sudden time cuts (know which modular section you can trim cleanly in 30 seconds without rushing).',
        jaCue: 'フォント崩れ、ライブデモ停止、クリッカー不調、突然の時間短縮 (どのモジュールを削れば破綻しないか) への対策を明記します。',
        placeholder: 'Example: Export 16:9 static PDF with embedded fonts on USB + cloud link; pre-recorded 20s clip if live terminal fails; if cut from 12 to 8 min, summarize Chapter 2 in 1 slide and keep Benchmark + Limits intact.',
        jaPlaceholder: '例: フォント埋め込みPDFをUSBとクラウド両方に保存。デモ不調時は20秒録画に切替。8分に短縮された場合は第2章を1枚に圧縮し検証と限界を残す。',
        rows: 3,
      },
      {
        key: 'review',
        number: '25',
        label: 'Feedback received',
        jaLabel: '受け取ったフィードバック',
        cue: 'Log specific timestamp/slide observations from your self-review or peer reviewers: 2 strengths to keep and the moments where listeners lost clarity.',
        jaCue: '自己点検やピアレビューで得た「維持すべき強み2点」と「スライド番号/時刻付きの改善指摘」を記録します。',
        placeholder: 'Example: Keep: clean winter-outage opening and 2s pause on Fig 3. Fix: At Slide 6 (05:10), listener could not tell which bar was the PID baseline; sped up during limitations.',
        jaPlaceholder: '例: 維持: 冒頭の事例導入と図3の2秒ポーズ。改善: スライド6 (05:10) で従来手法の棒がどれか分かりにくく、限界説明で早口になった。',
        rows: 3,
      },
      {
        key: 'revision',
        number: '26',
        label: 'Revision to make and retest',
        jaLabel: '次回の修正点と再検証プラン',
        cue: 'Commit to the top 2-3 highest-leverage changes, state why each change helps the audience, and specify how you will verify the improvement in the next run.',
        jaCue: '優先度の高い修正を2〜3点に絞り、なぜ聴衆の理解が上がるのか、次回リハーサルでどう確認するかを書きます。',
        placeholder: 'Example: 1) Add direct "Baseline PID" vs "Predictive Buffer" labels on Slide 6. 2) Insert a 1.5s pause before stating limitations on Slide 9. Retest with Kenji tomorrow.',
        jaPlaceholder: '例: 1) スライド6に「従来PID」「提案手法」の直接ラベルを追加。2) スライド9の限界説明の前に1.5秒のポーズを入れる。明日再テスト。',
        rows: 3,
      },
      {
        key: 'acknowledgements',
        number: '27',
        label: 'Acknowledgements, funding, collaborators and image/source credits',
        jaLabel: '謝辞・助成金・共同研究者・画像/出典クレジット',
        cue: 'Verify every co-author, mentor, lab member, funding agency/grant ID, dataset license, and external figure or photo attribution before you present.',
        jaCue: '共同研究者、指導教員、助成金番号、データセットのライセンス、引用図版・写真の出典表記を漏れなく確認します。',
        placeholder: 'Example: Co-authors: Dr. A. Sato, M. Lin. Funding: Grant #XYZ-2025. Icons/diagrams original; thermal profile dataset CC-BY-4.0 (OpenBench 2024).',
        jaPlaceholder: '例: 共同研究者: 佐藤博士、M. Lin。助成: 科研費/Grant #XYZ-2025。図表は自作、温度データセットはOpenBench 2024 (CC-BY-4.0)。',
        rows: 3,
        wide: true,
      },
    ],
  },
]

export const PRESENTATION_RUBRIC_DIMENSIONS = [
  {
    number: 1,
    id: 'audience-framing',
    title: 'Audience Framing & Genre Fit',
    jaTitle: '聴衆設定とジャンル適合',
    focusPrompt: 'Did the opening earn attention for this specific room and match the expectations of the genre?',
    jaFocusPrompt: '冒頭でこの聴衆にとっての意義を示し、発表ジャンルの長さ・深さ・トーンに合っていたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Opens with narrow insider detail; fails to answer "so what?" or mismatches genre norms (e.g., dense raw tables in a public talk).',
        jaDescriptor: '内輪の細部から始まり「なぜ重要か」が伝わらない。一般向け発表に生の数値表を詰め込むなどジャンル規範と不一致。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'States topic and general context; mostly fits genre length and tone, though relevance to non-core listeners is uneven.',
        jaDescriptor: 'テーマと一般的背景は述べ、長さやトーンも概ね適切だが、専門外の聴衆にとっての関連付けにムラがある。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Explicitly connects topic to audience stakes in the first 60-90 seconds; structure, depth, and tone align well with the target genre.',
        jaDescriptor: '最初の60〜90秒で聴衆の関心・課題に明確に結びつけ、構成・専門深度・トーンがジャンルとよく合致している。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Immediate, compelling hook tailored to audience prior knowledge; balances accessibility and rigor seamlessly across mixed stakeholders.',
        jaDescriptor: '聴衆の前提知識に即した明快な導入で惹きつけ、多様な立場が混在する場でも分かりやすさと厳密さを両立している。',
      },
    ],
  },
  {
    number: 2,
    id: 'logical-arc',
    title: 'Logical Arc & Signposting',
    jaTitle: '論理展開とサインポスティング',
    focusPrompt: 'Could a listener track the central claim and transitions at every point without getting lost?',
    jaFocusPrompt: '聴衆がどの時点でも核心主張とのつながりや章の移行を見失わずに追えたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Chronological data dump without clear throughline; listeners lose track of how sections connect; abrupt or weak ending.',
        jaDescriptor: '時系列のデータ羅列で一本の筋が見えず、セクション間の関係を見失う。結びも唐突または弱い。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'Recognizable intro-body-conclusion structure; occasional verbal transitions, though middle sections blur together.',
        jaDescriptor: '序論・本論・結論の骨格は分かるが、口頭でのつなぎが少なく中盤の展開がやや平板になる。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Clear claim-driven narrative arc (e.g., ABT or episodic data dives); explicit transition signposts and strong closing takeaway.',
        jaDescriptor: '主張主導の明快な構成 (ABTや章ごとの小括など) で、明示的なつなぎ言葉と力強い結びのメッセージがある。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Effortlessly navigable architecture with recurring roadmap anchors ("coming up for air"), crisp episode summaries, and a full-circle high-impact close.',
        jaDescriptor: '全体地図へ定期的に戻る構成と簡潔な小括により聴衆が迷わず、冒頭の問いを鮮やかに回収して締めくくっている。',
      },
    ],
  },
  {
    number: 3,
    id: 'visual-design',
    title: 'Visual Design & Signal-to-Noise',
    jaTitle: '視覚設計とS/N比 (情報対ノイズ比)',
    focusPrompt: 'Did every slide and figure support comprehension rather than compete with the spoken explanation?',
    jaFocusPrompt: '各スライドと図表が話し言葉と競合せず、主張と根拠の理解を直接助けていたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Text-heavy bullet slides, illegible fonts, unexplained multipanel figures, or red-green accessibility clashes that compete with speech.',
        jaDescriptor: '文字過多の箇条書き、読めない小文字、未説明の多パネル図、赤緑の配色衝突などにより聴解を妨げている。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'Readable slides with some visual variety, but occasional cluttered graphics, vague topic headlines, or decorative filler remain.',
        jaDescriptor: '文字は読めるが、抽象的な見出し (例: "Results")、煩雑な図、意味のない装飾要素が部分的に残る。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Clean Assertion-Evidence style visuals; legible typography, colorblind-safe contrast, and baked-in visual callouts guiding attention.',
        jaDescriptor: 'Assertion-Evidence型の整理された画面設計。高い視認性・色覚配慮配色・図中の注記で視線を的確に導いている。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Every frame minimizes extraneous cognitive load (Mayer CTML): 1 clear takeaway plus high-signal visual evidence; progressive reveals eliminate need for laser pointers.',
        jaDescriptor: '全スライドで余計な認知負荷を極小化 (1枚1主張+高S/N図表)。段階表示によりレーザーポインタ不要で注目点が即座に伝わる。',
      },
    ],
  },
  {
    number: 4,
    id: 'verbal-clarity',
    title: 'Verbal Clarity, Jargon & Explanation',
    jaTitle: '言語の明瞭性・専門用語・説明力',
    focusPrompt: 'Were technical terms defined on first use, graphs narrated clearly, and claims hedged accurately?',
    jaFocusPrompt: '専門用語が初出で噛み砕かれ、図表や仕組みが自然で正確な口語英語で説明されていたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Heavy undefined jargon and acronyms; vague references ("this thing here"); analogies absent or misleading.',
        jaDescriptor: '未定義の専門用語・略語が多く、「これ・ここ」など曖昧な指示語に依存。比喩がないか誤解を招く。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'Core technical terms mostly accurate, though occasional insider phrases go unexplained and complex mechanisms stay abstract.',
        jaDescriptor: '基本用語は正確だが、一部の専門表現が未説明のまま進み、複雑な仕組みが抽象的な説明にとどまる。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Concise, spoken-register English; essential technical terms defined on first use; concrete examples clarify abstract concepts.',
        jaDescriptor: '簡潔な話し言葉の英語で、必須の専門用語を初出で定義し、具体例によって抽象概念を分かりやすく伝えている。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Precision without bloat ("as simple as possible, but no simpler"); vivid, tested analogies and concrete explanations make complex mechanisms intuitive.',
        jaDescriptor: '正確さと簡潔さを高度に両立。限界も踏まえた的確な比喩と具体描写で、複雑な仕組みを直感的に理解させている。',
      },
    ],
  },
  {
    number: 5,
    id: 'vocal-prosody',
    title: 'Vocal Prosody, Pacing & Pauses',
    jaTitle: '音声プロソディ・話速・間 (ポーズ)',
    focusPrompt: 'Did pace, vocal stress, and deliberate silence help listeners process key claims and slide changes?',
    jaFocusPrompt: '話速・強勢・意図的な沈黙が、重要主張やスライド切替時の理解を助けていたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Monotone or rushed delivery (>170 wpm); frequent filler clusters; no silence after key claims or slide advances.',
        jaDescriptor: '単調または早口すぎる (170 wpm超)。フィラーが連続し、重要主張やスライド切替の直後に間がない。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'Intelligible volume and moderate pace; some vocal emphasis, though pacing accelerates under pressure or complex slides.',
        jaDescriptor: '音量と基本ペースは聞き取りやすく強調も一部あるが、複雑な図や緊張時に早口になりやすい。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Controlled conversational tempo (~130-150 wpm); clear vocal stress on key claims; purposeful 1-2s pauses at slide changes and transitions.',
        jaDescriptor: '落ち着いた会話調ペース (130〜150 wpm) で核心語に明確な強勢を置き、スライド切替や転換点で1〜2秒の間を取っている。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Dynamic, natural prosodic variation (pitch, tempo, volume) that illuminates hierarchy of ideas; poised silence used strategically for emphasis and listener processing.',
        jaDescriptor: '抑揚・緩急・声量の自然な変化で情報の軽重を立体的に伝え、落ち着いた沈黙を強調と理解の余白として自在に使っている。',
      },
    ],
  },
  {
    number: 6,
    id: 'physical-presence',
    title: 'Physical Presence, Gaze & Gesture',
    jaTitle: '身体性・視線・ジェスチャー',
    focusPrompt: 'Did posture, eye contact (or camera alignment), and hand gestures reinforce communication rather than distract?',
    jaFocusPrompt: '姿勢・視線配分 (またはカメラ目線)・手振りが、聴衆との対話と内容理解を支えていたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Reads slides or notes continuously; back turned with laser pointer; rigid arms or distracting fidgeting; off-axis webcam in remote talks.',
        jaDescriptor: '原稿や画面をほぼ見続け、聴衆に背を向ける。身体の硬直や癖が目立つ、あるいはオンラインで視線がカメラから大きく外れる。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'Faces audience intermittently; generally stable posture, though gaze favors one side of the room or gestures remain repetitive.',
        jaDescriptor: '聴衆の方を向き姿勢も概ね安定しているが、視線が片側に偏ったりジェスチャーが単調になりがち。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Grounded open posture; conversational 3-5s eye contact across room zones (or eye-level camera lens); natural representational and beat gestures.',
        jaDescriptor: '開かれた安定した姿勢で会場全体へ3〜5秒ずつ自然な視線を配り (オンラインでは目線高さのレンズ)、意味に沿うジェスチャーを使う。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Composed, approachable authority; deliberate stillness between meaningful spatial gestures that aid comprehension; polished hybrid or in-room physical craft.',
        jaDescriptor: '落ち着きと親しみやすさを兼ね備え、意味のある空間ジェスチャーと静止のメリハリで理解を深める。対面・ハイブリッド双方で洗練されている。',
      },
    ],
  },
  {
    number: 7,
    id: 'live-engagement',
    title: 'Live Engagement, Time Control & Adaptability',
    jaTitle: 'ライブ対話・時間管理・対応力',
    focusPrompt: 'Did the speaker manage time cleanly, read room cues, and handle minor snags with composure?',
    jaFocusPrompt: '持ち時間を的確に管理し、聴衆の反応を読み取りながら、小さなトラブルにも冷静に対応できたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Ignores room cues; runs significantly over time (cutting Q&A) or panics and apologizes excessively during glitches.',
        jaDescriptor: '会場の反応に気づかず大幅な時間超過で質疑を圧迫する。機材や言い間違いの際に慌てて過剰に謝罪する。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'Finishes near allotted time; handles minor hiccups adequately, though engagement stays largely one-directional.',
        jaDescriptor: 'ほぼ予定時間内に収まり小さなハプニングにも対応できるが、全体として一方通行の進行にとどまる。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Hits time checkpoints cleanly; reads room cues and uses specific calibration checks with proper wait time (3-7s); recovers smoothly from minor snags.',
        jaDescriptor: '時間チェックポイントを正確に通過し、3〜7秒の待ち時間を置いた理解確認や反応観察を行い、小さな支障も滑らかに立て直す。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Poised pacing with modular time control; genuine conversational responsiveness to audience cues; graceful recovery from tech, time, or memory surprises.',
        jaDescriptor: 'モジュール単位で時間を自在に調整し、聴衆の反応に自然に応答。機材・時間・記憶の想定外も崩れずに処理している。',
      },
    ],
  },
  {
    number: 8,
    id: 'qa-composure',
    title: 'Q&A Composure, Listening & Epistemic Rigor',
    jaTitle: '質疑応答の落ち着き・傾聴・認識論的厳密さ',
    focusPrompt: 'Did the speaker listen completely, clarify for the room, answer concisely from evidence, and handle unknowns candidly?',
    jaFocusPrompt: '質問を最後まで聴いて復唱し、根拠に基づき簡潔に答えつつ、未検証の領域を明確に区別できたか。',
    levels: [
      {
        level: '1',
        shortLabel: '1 · Developing',
        jaShortLabel: '1 · 発展途上',
        label: '1 - Developing',
        jaLabel: '1 - 発展途上 (Developing)',
        descriptor: 'Interrupts questioners, grows defensive, rambles off-point, or bluffs when unsure; leaves a blank "Thank You" slide up.',
        jaDescriptor: '質問を遮ったり防衛的になり、論点が逸れて長引く、あるいは不確かなことを取り繕う。質疑中に空白の「Thank You」画面を放置。',
      },
      {
        level: '2',
        shortLabel: '2 · Competent',
        jaShortLabel: '2 · 基礎達成',
        label: '2 - Competent',
        jaLabel: '2 - 基礎達成 (Competent)',
        descriptor: 'Listens respectfully and answers straightforward clarifications clearly; occasionally forgets to repeat questions or rambles on hard critiques.',
        jaDescriptor: '丁寧に聴いて基本的な確認質問には明快に答えるが、質問の復唱を忘れたり厳しい批判に対して回答が長くなりやすい。',
      },
      {
        level: '3',
        shortLabel: '3 · Proficient',
        jaShortLabel: '3 · 習熟',
        label: '3 - Proficient',
        jaLabel: '3 - 習熟 (Proficient)',
        descriptor: 'Listens completely, repeats or paraphrases for the room, delivers structured concise answers to the whole audience, and states scope limits clearly.',
        jaDescriptor: '最後まで聴いて会場全体に質問を共有し、構造化された簡潔な回答を会場全体へ向けて返し、限界も率直に認めている。',
      },
      {
        level: '4',
        shortLabel: '4 · Exemplary',
        jaShortLabel: '4 · 模範',
        label: '4 - Exemplary',
        jaLabel: '4 - 模範 (Exemplary)',
        descriptor: 'Displays summary anchor slide, reframes tough questions cleanly, distinguishes shared premises from divergence, and states clear boundaries on unknowns.',
        jaDescriptor: '要約スライドを掲示し、厳しい質問や対立点も冷静に整理して共通前提と相違点を切り分け、未知の領域への明確な姿勢を示している。',
      },
    ],
  },
]

const ALL_FIELDS = BLUEPRINT_PHASES.flatMap((phase) => phase.fields)

function getBlueprintKey(caseId, fieldKey) {
  return `${BLUEPRINT_PREFIX}${caseId}-${fieldKey}`
}

function getRubricKey(caseId, dimNumber) {
  return `${RUBRIC_PREFIX}${caseId}-${dimNumber}`
}

function resolveContext(caseId) {
  return WORKSHOP_CONTEXTS.find((ctx) => ctx.id === caseId) || WORKSHOP_CONTEXTS[0]
}

function countWords(text) {
  const trimmed = (text || '').trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatParagraphsHtml(text) {
  const trimmed = (text || '').trim()
  if (!trimmed) {
    return '<p class="empty">Not yet drafted</p>'
  }
  return trimmed
    .split(/\n{2,}/)
    .map((block) => `<p>${escapeHtml(block).replace(/\n/g, '<br/>')}</p>`)
    .join('')
}

export function buildBlueprintMarkdown(learning, caseId) {
  const responses = learning?.responses || {}
  const ctx = resolveContext(caseId)
  const filledCount = ALL_FIELDS.filter(
    (field) => (responses[getBlueprintKey(ctx.id, field.key)] || '').trim().length > 0,
  ).length
  const ratedCount = PRESENTATION_RUBRIC_DIMENSIONS.filter((dim) =>
    ['1', '2', '3', '4'].includes(responses[getRubricKey(ctx.id, dim.number)]),
  ).length

  const lines = [
    '# artico Presentation Blueprint & Evaluation Summary',
    '',
    `- **Presentation Context:** ${ctx.label}`,
    `- **Blueprint Progress:** ${filledCount} / ${ALL_FIELDS.length} fields drafted`,
    `- **Rubric Self / Peer Review:** ${ratedCount} / ${PRESENTATION_RUBRIC_DIMENSIONS.length} dimensions rated`,
    '',
  ]

  for (const phase of BLUEPRINT_PHASES) {
    lines.push(`## ${phase.title}`)
    lines.push('')
    for (const field of phase.fields) {
      const value = (responses[getBlueprintKey(ctx.id, field.key)] || '').trim()
      lines.push(`### ${field.number}. ${field.label}`)
      lines.push('')
      lines.push(value || '_Not yet drafted_')
      lines.push('')
    }
  }

  lines.push('## 8-Dimension Presentation Evaluation Rubric (PSCR / CSSEF Adapted)')
  lines.push('')
  lines.push('> Structured self-review and peer feedback grounded in observable listener outcomes.')
  lines.push('')

  for (const dim of PRESENTATION_RUBRIC_DIMENSIONS) {
    const rating = responses[getRubricKey(ctx.id, dim.number)] || ''
    const matched = dim.levels.find((lvl) => lvl.level === rating)
    lines.push(`### ${dim.number}. ${dim.title}`)
    lines.push('')
    if (matched) {
      lines.push(`- **Rating:** ${matched.label}`)
      lines.push(`- **Observed Standard:** ${matched.descriptor}`)
    } else {
      lines.push('- **Rating:** Not yet reviewed')
    }
    lines.push('')
  }

  lines.push('---')
  lines.push('Exported locally from artico Presentation Workshop.')
  lines.push('')
  return lines.join('\n')
}

export function buildBlueprintPrintHtml(learning, caseId) {
  const responses = learning?.responses || {}
  const ctx = resolveContext(caseId)
  const talkTitle = (responses[getBlueprintKey(ctx.id, 'title')] || '').trim()
  const filledCount = ALL_FIELDS.filter(
    (field) => (responses[getBlueprintKey(ctx.id, field.key)] || '').trim().length > 0,
  ).length
  const ratedCount = PRESENTATION_RUBRIC_DIMENSIONS.filter((dim) =>
    ['1', '2', '3', '4'].includes(responses[getRubricKey(ctx.id, dim.number)]),
  ).length

  const briefItems = [
    ['Audience', responses[getBlueprintKey(ctx.id, 'audience')] || ''],
    ['Goal', responses[getBlueprintKey(ctx.id, 'goal')] || ''],
    ['Occasion, format and time limit', responses[getBlueprintKey(ctx.id, 'occasion')] || ''],
  ]

  const phasesHtml = BLUEPRINT_PHASES.map((phase) => {
    const fieldsHtml = phase.fields
      .map((field) => {
        const value = responses[getBlueprintKey(ctx.id, field.key)] || ''
        return `
          <div class="field">
            <h4><span class="num">${escapeHtml(field.number)}</span> ${escapeHtml(field.label)}</h4>
            ${formatParagraphsHtml(value)}
          </div>`
      })
      .join('')
    return `
      <section class="phase">
        <h3>${escapeHtml(phase.title)}</h3>
        <div class="fields">${fieldsHtml}</div>
      </section>`
  }).join('')

  const rubricRowsHtml = PRESENTATION_RUBRIC_DIMENSIONS.map((dim) => {
    const rating = responses[getRubricKey(ctx.id, dim.number)] || ''
    const matched = dim.levels.find((lvl) => lvl.level === rating)
    return `
      <tr>
        <td><strong>${dim.number}. ${escapeHtml(dim.title)}</strong></td>
        <td class="level-cell">${matched ? escapeHtml(matched.label) : '<span class="empty">Not reviewed</span>'}</td>
        <td>${matched ? escapeHtml(matched.descriptor) : '<span class="empty">Select a rating after self-review or peer rehearsal.</span>'}</td>
      </tr>`
  }).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(talkTitle || `Presentation Blueprint - ${ctx.label}`)}</title>
  <style>
    @page { margin: 16mm 15mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Hanken Grotesk", "Noto Sans JP", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #0f1f38;
      line-height: 1.5;
      font-size: 10.5pt;
      background: #ffffff;
    }
    header {
      border-bottom: 2px solid #285bcc;
      padding-bottom: 10pt;
      margin-bottom: 14pt;
    }
    .eyebrow {
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #285bcc;
      margin: 0 0 4pt;
    }
    h1 {
      margin: 0 0 4pt;
      font-size: 18pt;
      color: #1b2d45;
      line-height: 1.2;
    }
    .meta {
      font-size: 9pt;
      color: #4b5e76;
      margin: 0;
    }
    .brief {
      background: #f7f9fc;
      border: 1px solid #e2e8f0;
      border-radius: 6pt;
      padding: 10pt 12pt;
      margin-bottom: 14pt;
      break-inside: avoid;
    }
    .brief h2 {
      margin: 0 0 6pt;
      font-size: 11pt;
      color: #1b2d45;
    }
    .brief-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10pt;
    }
    .brief-item strong {
      display: block;
      font-size: 8.5pt;
      color: #285bcc;
      margin-bottom: 2pt;
    }
    .brief-item p {
      margin: 0;
      font-size: 9.2pt;
    }
    section.phase {
      margin-bottom: 14pt;
    }
    section.phase h3 {
      margin: 0 0 8pt;
      font-size: 12pt;
      color: #1b2d45;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 3pt;
      break-after: avoid;
    }
    .field {
      margin-bottom: 8pt;
      padding: 7pt 9pt;
      border: 1px solid #e2e8f0;
      border-radius: 5pt;
      break-inside: avoid;
    }
    .field h4 {
      margin: 0 0 3pt;
      font-size: 9.5pt;
      color: #1b2d45;
    }
    .field .num {
      display: inline-block;
      font-size: 8pt;
      background: #eef4ff;
      color: #285bcc;
      padding: 1pt 4pt;
      border-radius: 3pt;
      margin-right: 4pt;
    }
    .field p {
      margin: 0 0 4pt;
      font-size: 9.6pt;
    }
    .field p:last-child {
      margin-bottom: 0;
    }
    .empty {
      color: #64748b;
      font-style: italic;
    }
    section.rubric {
      margin-top: 16pt;
      break-before: auto;
    }
    section.rubric h2 {
      margin: 0 0 4pt;
      font-size: 12.5pt;
      color: #1b2d45;
    }
    .rubric-note {
      margin: 0 0 8pt;
      font-size: 8.8pt;
      color: #4b5e76;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9pt;
    }
    th, td {
      border: 1px solid #e2e8f0;
      padding: 6pt 7pt;
      text-align: left;
      vertical-align: top;
    }
    thead th {
      background: #f7f9fc;
      color: #1b2d45;
      font-weight: 700;
    }
    tr { break-inside: avoid; }
    .level-cell {
      white-space: nowrap;
      font-weight: 600;
      color: #285bcc;
    }
    footer {
      margin-top: 16pt;
      padding-top: 8pt;
      border-top: 1px solid #e2e8f0;
      font-size: 8.5pt;
      color: #64748b;
    }
  </style>
</head>
<body>
  <header>
    <p class="eyebrow">Presentation Blueprint &amp; Evaluation Plan</p>
    <h1>${escapeHtml(talkTitle || `Your Presentation Blueprint (${ctx.label})`)}</h1>
    <p class="meta">Context: ${escapeHtml(ctx.label)} &middot; ${filledCount} / ${ALL_FIELDS.length} fields drafted &middot; ${ratedCount} / ${PRESENTATION_RUBRIC_DIMENSIONS.length} rubric dimensions reviewed</p>
  </header>

  <section class="brief">
    <h2>Reviewer Context Brief</h2>
    <div class="brief-grid">
      ${briefItems
        .map(
          ([label, val]) => `
        <div class="brief-item">
          <strong>${escapeHtml(label)}</strong>
          ${formatParagraphsHtml(val)}
        </div>`,
        )
        .join('')}
    </div>
  </section>

  ${phasesHtml}

  <section class="rubric">
    <h2>8-Dimension Presentation Evaluation Rubric</h2>
    <p class="rubric-note">Adapted from the Public Speaking Competence Rubric (PSCR; Schreiber et al., 2012) and Competent Speaker Speech Evaluation Form (CSSEF; Morreale et al., 2007).</p>
    <table>
      <thead>
        <tr>
          <th style="width: 24%;">Dimension</th>
          <th style="width: 18%;">Rating</th>
          <th>Observable Criterion</th>
        </tr>
      </thead>
      <tbody>
        ${rubricRowsHtml}
      </tbody>
    </table>
  </section>

  <footer>
    Prepared locally by the speaker. Printed without watermarks.
  </footer>
</body>
</html>`
}

function downloadMarkdownFile(filename, content) {
  if (typeof document === 'undefined' || typeof Blob === 'undefined') return false
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}

/**
 * Safari-safe hidden same-origin iframe PDF print with idempotent onafterprint cleanup
 * and a 60s safety fallback timer (never removes the iframe early in a finally block).
 */
function printHtmlViaHiddenIframe(html) {
  if (typeof document === 'undefined') return false
  const iframe = document.createElement('iframe')
  iframe.setAttribute('aria-hidden', 'true')
  iframe.style.position = 'fixed'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = '0'
  iframe.style.right = '0'
  iframe.style.bottom = '0'
  document.body.appendChild(iframe)

  const win = iframe.contentWindow
  if (!win) {
    iframe.remove()
    return false
  }

  win.document.open()
  win.document.write(html)
  win.document.close()

  let cleaned = false
  let fallbackTimer = null
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    if (fallbackTimer) window.clearTimeout(fallbackTimer)
    iframe.remove()
  }

  win.onafterprint = cleanup
  fallbackTimer = window.setTimeout(cleanup, 60000)

  window.setTimeout(() => {
    try {
      win.focus()
      win.print()
    } catch {
      cleanup()
    }
  }, 150)

  return true
}

export default function PresentationWorkshop({ learning, update, caseId, setCaseId }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const [openPhases, setOpenPhases] = useState(() => ({ frame: true }))
  const [actionStatus, setActionStatus] = useState('')

  const responses = learning?.responses || {}
  const activeContext = resolveContext(caseId)
  const activeCaseId = activeContext.id

  const handleFieldChange = (fieldKey, nextValue) => {
    if (typeof update !== 'function') return
    const responseKey = getBlueprintKey(activeCaseId, fieldKey)
    const clipped = String(nextValue ?? '').slice(0, MAX_FIELD_LENGTH)
    update((prev) => ({
      ...prev,
      responses: {
        ...(prev?.responses || {}),
        [responseKey]: clipped,
      },
    }))
  }

  const handleRubricSelect = (dimNumber, level) => {
    if (typeof update !== 'function') return
    const responseKey = getRubricKey(activeCaseId, dimNumber)
    update((prev) => {
      const current = prev?.responses?.[responseKey] || ''
      const next = current === level ? '' : level
      return {
        ...prev,
        responses: {
          ...(prev?.responses || {}),
          [responseKey]: next,
        },
      }
    })
  }

  const handleClearRubric = () => {
    if (typeof update !== 'function') return
    update((prev) => {
      const nextResponses = { ...(prev?.responses || {}) }
      for (const dim of PRESENTATION_RUBRIC_DIMENSIONS) {
        nextResponses[getRubricKey(activeCaseId, dim.number)] = ''
      }
      return {
        ...prev,
        responses: nextResponses,
      }
    })
    setActionStatus(
      isJa
        ? 'この発表コンテキストの評価チェックをリセットしました。'
        : 'Rubric selections cleared for this talk context.',
    )
  }

  const handleExportMarkdown = () => {
    const markdown = buildBlueprintMarkdown(learning, activeCaseId)
    const ok = downloadMarkdownFile(`artico-presentation-blueprint-${activeCaseId}.md`, markdown)
    if (ok) {
      setActionStatus(
        isJa
          ? `Markdownファイル (artico-presentation-blueprint-${activeCaseId}.md) を書き出しました。`
          : `Exported artico-presentation-blueprint-${activeCaseId}.md.`,
      )
    }
  }

  const handlePrintPdf = () => {
    const html = buildBlueprintPrintHtml(learning, activeCaseId)
    const ok = printHtmlViaHiddenIframe(html)
    if (ok) {
      setActionStatus(
        isJa
          ? '印刷 / PDF保存ダイアログを開きました。'
          : 'Opened print / Save as PDF dialog.',
      )
    }
  }

  const stats = useMemo(() => {
    const phaseCounts = Object.fromEntries(
      BLUEPRINT_PHASES.map((phase) => {
        const filled = phase.fields.filter(
          (field) => (responses[getBlueprintKey(activeCaseId, field.key)] || '').trim().length > 0,
        ).length
        return [phase.id, { filled, total: phase.fields.length }]
      }),
    )
    const totalFilled = ALL_FIELDS.filter(
      (field) => (responses[getBlueprintKey(activeCaseId, field.key)] || '').trim().length > 0,
    ).length
    const ratedDims = PRESENTATION_RUBRIC_DIMENSIONS.filter((dim) =>
      ['1', '2', '3', '4'].includes(responses[getRubricKey(activeCaseId, dim.number)]),
    )
    const revisionPriorities = PRESENTATION_RUBRIC_DIMENSIONS.filter((dim) =>
      ['1', '2'].includes(responses[getRubricKey(activeCaseId, dim.number)]),
    )
    return {
      phaseCounts,
      totalFilled,
      totalFields: ALL_FIELDS.length,
      ratedCount: ratedDims.length,
      revisionPriorities,
    }
  }, [responses, activeCaseId])

  const allExpanded = BLUEPRINT_PHASES.every((phase) => Boolean(openPhases[phase.id]))

  const togglePhase = (phaseId) => {
    setOpenPhases((prev) => ({ ...prev, [phaseId]: !prev[phaseId] }))
  }

  const handleToggleAllPhases = () => {
    if (allExpanded) {
      setOpenPhases({ frame: true })
    } else {
      setOpenPhases(Object.fromEntries(BLUEPRINT_PHASES.map((phase) => [phase.id, true])))
    }
  }

  const jumpToPhase = (phaseId, targetInputKey) => {
    setOpenPhases((prev) => ({ ...prev, [phaseId]: true }))
    if (typeof document !== 'undefined') {
      window.setTimeout(() => {
        const target = targetInputKey
          ? document.getElementById(`pr2-bp-${activeCaseId}-${targetInputKey}`)
          : document.getElementById(`pr2-phase-${phaseId}`)
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 40)
    }
  }

  const readField = (fieldKey) => responses[getBlueprintKey(activeCaseId, fieldKey)] || ''
  const briefAudience = readField('audience').trim()
  const briefGoal = readField('goal').trim()
  const briefOccasion = readField('occasion').trim()
  const briefMessage = readField('message').trim()

  return (
    <div className="pr2-stack">
      {/* 1. Editorial Page Header */}
      <header className="pr2-page-head">
        <p className="pr2-kicker">
          {isJa ? '発表設計ワークショップ' : 'Presentation Workshop'}
        </p>
        <h1>
          {isJa
            ? '発表設計図 (Your presentation blueprint)'
            : 'Your presentation blueprint'}
        </h1>
        <p>
          {isJa
            ? 'スライドを開く前に、聴衆・核心メッセージ・論理構成・視覚設計・口語英語・リハーサル計画を6フェーズで整理し、8次元ルーブリックで自己点検やピアレビューを行えます。'
            : 'Map audience, core claim, oral flow, visual design, spoken English, and rehearsal across six phases, then review with the 8-dimension rubric.'}
        </p>
      </header>

      {/* 2. Single Clean Context & Export Toolbar */}
      <section className="pr2-panel" aria-label={isJa ? '発表コンテキストと書き出し操作' : 'Talk context and export controls'}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
          }}
        >
          <div style={{ flex: '1 1 280px', maxWidth: '460px' }}>
            <div className="pr2-field" style={{ marginBottom: 0 }}>
              <label htmlFor="pr2-workshop-context-select">
                {isJa ? '発表コンテキスト (場面別に下書きを切替)' : 'Presentation context (separate draft per genre)'}
              </label>
              <select
                id="pr2-workshop-context-select"
                className="pr2-select"
                value={activeCaseId}
                onChange={(event) => {
                  if (typeof setCaseId === 'function') {
                    setCaseId(event.target.value)
                  }
                  setActionStatus('')
                }}
              >
                {WORKSHOP_CONTEXTS.map((ctx) => (
                  <option key={ctx.id} value={ctx.id}>
                    {isJa ? ctx.jaLabel : ctx.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <button
              type="button"
              className="pr2-btn"
              onClick={handleExportMarkdown}
            >
              {isJa ? 'Markdown (.md) 書き出し' : 'Export Markdown (.md)'}
            </button>
            <button
              type="button"
              className="pr2-btn pr2-btn-primary"
              onClick={handlePrintPdf}
            >
              {isJa ? '印刷 / PDF保存' : 'Print / Save as PDF'}
            </button>
          </div>
        </div>

        <p style={{ margin: '0.7rem 0 0', fontSize: '0.87rem', color: 'var(--p-ink-soft)', lineHeight: 1.56 }}>
          <strong style={{ color: 'var(--p-heading)' }}>
            {isJa ? 'ジャンルの焦点: ' : 'Genre focus: '}
          </strong>
          {isJa ? activeContext.jaHint : activeContext.hint}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.6rem',
            marginTop: '0.85rem',
            paddingTop: '0.8rem',
            borderTop: '1px solid var(--p-hairline)',
          }}
        >
          <div className="pr2-meta-inline">
            <span>
              {isJa
                ? `設計項目 ${stats.totalFilled} / ${stats.totalFields} 記入済み`
                : `Drafted ${stats.totalFilled} / ${stats.totalFields} fields`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isJa
                ? `ルーブリック ${stats.ratedCount} / ${PRESENTATION_RUBRIC_DIMENSIONS.length} 評価済み`
                : `Rubric ${stats.ratedCount} / ${PRESENTATION_RUBRIC_DIMENSIONS.length} reviewed`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isJa ? 'この端末に自動保存' : 'Saved locally in your browser'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm"
              onClick={() => document.getElementById('workshop-rubric')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {isJa ? '8次元ルーブリックへ ↓' : 'Jump to Rubric ↓'}
            </button>
          </div>
        </div>

        {actionStatus && (
          <p
            role="status"
            style={{
              margin: '0.6rem 0 0',
              fontSize: '0.83rem',
              fontWeight: 600,
              color: 'var(--p-brand)',
            }}
          >
            {actionStatus}
          </p>
        )}
      </section>

      {/* 3. 6-Phase Native <details> Accordion Blueprint */}
      <section id="workshop-blueprint" className="pr2-stack" style={{ gap: '0.85rem' }} aria-labelledby="pr2-blueprint-section-heading">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div>
            <h2 id="pr2-blueprint-section-heading" className="pr2-panel-title">
              {isJa ? '6フェーズ発表設計シート' : '6-Phase Presentation Blueprint'}
            </h2>
            <p className="pr2-panel-sub">
              {isJa
                ? '必要なフェーズを開いて記入できます。すべての項目は書き出しとPDFに反映されます。'
                : 'Open any phase to draft or revise. All 27 prompts carry into your Markdown and PDF exports.'}
            </p>
          </div>

          <button
            type="button"
            className="pr2-btn pr2-btn-sm"
            onClick={handleToggleAllPhases}
          >
            {allExpanded
              ? isJa ? 'フェーズ2〜6を折りたたむ' : 'Collapse Phases 2-6'
              : isJa ? '全フェーズを展開' : 'Expand all'}
          </button>
        </div>

        <div className="pr2-accordion-group">
          {BLUEPRINT_PHASES.map((phase) => {
            const counts = stats.phaseCounts[phase.id]
            const isOpen = Boolean(openPhases[phase.id])

            return (
              <details
                key={phase.id}
                id={`pr2-phase-${phase.id}`}
                className="pr2-phase-accordion"
                open={isOpen}
              >
                <summary
                  onClick={(event) => {
                    event.preventDefault()
                    togglePhase(phase.id)
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--p-brand)', letterSpacing: '0.04em' }}>
                        {isJa ? `PHASE ${phase.number}` : `PHASE ${phase.number}`}
                      </span>
                      <strong style={{ fontSize: '0.98rem', color: 'var(--p-heading)' }}>
                        {isJa ? phase.jaTitle : phase.title}
                      </strong>
                    </div>
                    <p style={{ margin: '0.18rem 0 0', fontSize: '0.83rem', color: 'var(--p-ink-soft)', lineHeight: 1.48 }}>
                      {isJa ? phase.jaSummary : phase.summary}
                    </p>
                  </div>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
                    <span className={counts.filled > 0 ? 'pr2-tag' : 'pr2-tag pr2-tag-neutral'}>
                      {counts.filled}/{counts.total}
                    </span>
                    <span className="pr2-jumper-chevron" aria-hidden="true" />
                  </div>
                </summary>

                <div className="pr2-phase-body">
                  {phase.fields.map((field) => {
                    const value = readField(field.key)
                    const inputId = `pr2-bp-${activeCaseId}-${field.key}`
                    const wordCount = field.showWordHelper ? countWords(value) : 0

                    return (
                      <div
                        key={field.key}
                        className="pr2-field"
                        style={{
                          marginBottom: 0,
                          gridColumn: field.wide ? '1 / -1' : undefined,
                        }}
                      >
                        <label htmlFor={inputId}>
                          <span style={{ color: 'var(--p-brand)', marginRight: '0.38rem', fontVariantNumeric: 'tabular-nums' }}>
                            {field.number}.
                          </span>
                          {isJa ? field.jaLabel : field.label}
                        </label>
                        <p className="pr2-field-cue">
                          {isJa ? field.jaCue : field.cue}
                        </p>
                        <textarea
                          id={inputId}
                          className="pr2-textarea"
                          rows={field.rows || 3}
                          maxLength={MAX_FIELD_LENGTH}
                          value={value}
                          placeholder={isJa ? field.jaPlaceholder : field.placeholder}
                          onChange={(event) => handleFieldChange(field.key, event.target.value)}
                        />
                        {field.showWordHelper && (
                          <small style={{ fontSize: '0.78rem', color: 'var(--p-muted)', lineHeight: 1.45 }}>
                            {isJa
                              ? `現在の語数目安: ${wordCount}語 (15語テストで骨格を確認した後、正確さに必要な限定条件を戻してください)`
                              : `Current draft: ${wordCount} ${wordCount === 1 ? 'word' : 'words'} (use the 15-word working test to reveal the spine, then restore any qualification needed for accuracy).`}
                          </small>
                        )}
                        {value.length > 3600 && (
                          <small style={{ fontSize: '0.76rem', color: 'var(--p-muted)' }}>
                            {value.length} / {MAX_FIELD_LENGTH}
                          </small>
                        )}
                      </div>
                    )
                  })}
                </div>
              </details>
            )
          })}
        </div>
      </section>

      {/* 4. Compact 8-Dimension Self & Peer Evaluation Rubric */}
      <section id="workshop-rubric" className="pr2-panel" aria-labelledby="pr2-rubric-section-heading">
        <div className="pr2-panel-head">
          <div>
            <p className="pr2-kicker">
              {isJa ? '自己点検・ピアレビュー (PSCR / CSSEF)' : 'Self & Peer Review · PSCR / CSSEF Adapted'}
            </p>
            <h2 id="pr2-rubric-section-heading" className="pr2-panel-title">
              {isJa
                ? '8次元プレゼンテーション評価ルーブリック (8-Dimension Presentation Evaluation Rubric)'
                : '8-Dimension Presentation Evaluation Rubric'}
            </h2>
            <p className="pr2-panel-sub">
              {isJa
                ? '録音・録画の振り返りや同僚との模擬発表で、聴衆にとって観察可能な8つの観点を4段階で点検します (Schreiber et al., 2012; Morreale et al., 2007)。'
                : 'Rate rehearsal recordings or live peer runs across eight observable dimensions adapted from Schreiber et al. (2012) and Morreale et al. (2007).'}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm"
              onClick={() => jumpToPhase('rehearsal', 'review')}
            >
              {isJa ? 'フェーズ6にフィードバックを記録 →' : 'Log notes in Phase 6 →'}
            </button>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm"
              disabled={stats.ratedCount === 0}
              onClick={handleClearRubric}
            >
              {isJa ? '評価をクリア' : 'Clear ratings'}
            </button>
          </div>
        </div>

        {/* Quiet Reviewer Context Strip (Pulled from Phase 1 & 2, Zero Nested Cards) */}
        <div
          style={{
            padding: '0.85rem 0',
            borderTop: '1px solid var(--p-hairline)',
            borderBottom: '1px solid var(--p-hairline)',
            marginBottom: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem' }}>
            <strong style={{ fontSize: '0.83rem', color: 'var(--p-heading)' }}>
              {isJa ? 'レビュアー共有ブリーフ (フェーズ1より自動反映)' : 'Reviewer Context Brief (from Phase 1)'}
            </strong>
            {(!briefAudience || !briefGoal || !briefOccasion) && (
              <button
                type="button"
                className="pr2-btn pr2-btn-sm"
                onClick={() => jumpToPhase('frame', 'occasion')}
              >
                {isJa ? 'フェーズ1を記入 →' : 'Complete Phase 1 →'}
              </button>
            )}
          </div>

          <div className="pr2-grid-3" style={{ gap: '0.85rem' }}>
            {[
              { label: isJa ? '聴衆' : 'Audience', value: briefAudience },
              { label: isJa ? 'ゴール' : 'Goal', value: briefGoal },
              { label: isJa ? '場面・持ち時間' : 'Occasion & time', value: briefOccasion },
            ].map((item) => (
              <div key={item.label}>
                <span style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: 'var(--p-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {item.label}
                </span>
                <p
                  style={{
                    margin: '0.15rem 0 0',
                    fontSize: '0.85rem',
                    lineHeight: 1.48,
                    color: item.value ? 'var(--p-body)' : 'var(--p-muted)',
                  }}
                >
                  {item.value || (isJa ? 'フェーズ1で未設定' : 'Not yet drafted in Phase 1')}
                </p>
              </div>
            ))}
          </div>

          {briefMessage && (
            <p style={{ margin: '0.65rem 0 0', fontSize: '0.85rem', color: 'var(--p-body)' }}>
              <strong style={{ color: 'var(--p-heading)' }}>
                {isJa ? '核心メッセージ: ' : 'Core message: '}
              </strong>
              {briefMessage}
            </p>
          )}
        </div>

        {stats.revisionPriorities.length > 0 && (
          <div className="pr2-note pr2-note-blue" style={{ marginBottom: '0.75rem' }}>
            <strong className="pr2-note-title">
              {isJa
                ? '次回リハーサルの優先改善ポイント (レベル1・2)'
                : 'Priority Focus for Next Rehearsal (Rated 1-2)'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--p-body)', lineHeight: 1.52 }}>
              {stats.revisionPriorities
                .map((dim) => `${dim.number}. ${isJa ? dim.jaTitle : dim.title}`)
                .join(' · ')}
            </p>
          </div>
        )}

        {/* 8 Compact Horizontal Rubric Rows */}
        <div className="pr2-rubric-list">
          {PRESENTATION_RUBRIC_DIMENSIONS.map((dim) => {
            const selectedLevel = responses[getRubricKey(activeCaseId, dim.number)] || ''
            const matchedLevel = dim.levels.find((lvl) => lvl.level === selectedLevel)

            return (
              <div
                key={dim.id}
                className="pr2-rubric-row"
                aria-labelledby={`pr2-rubric-dim-${dim.number}`}
              >
                <div className="pr2-rubric-main">
                  <div style={{ flex: '1 1 280px', minWidth: 0 }}>
                    <h3
                      id={`pr2-rubric-dim-${dim.number}`}
                      style={{
                        margin: '0 0 0.15rem',
                        fontSize: '0.96rem',
                        fontWeight: 700,
                        color: 'var(--p-heading)',
                      }}
                    >
                      <span style={{ color: 'var(--p-brand)', marginRight: '0.4rem', fontVariantNumeric: 'tabular-nums' }}>
                        {String(dim.number).padStart(2, '0')}
                      </span>
                      {isJa ? dim.jaTitle : dim.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--p-ink-soft)', lineHeight: 1.48 }}>
                      {isJa ? dim.jaFocusPrompt : dim.focusPrompt}
                    </p>
                  </div>

                  <div
                    className="pr2-rubric-options"
                    role="group"
                    aria-label={`${dim.number}. ${dim.title}`}
                  >
                    {dim.levels.map((criterion) => {
                      const isSelected = selectedLevel === criterion.level
                      return (
                        <button
                          key={criterion.level}
                          type="button"
                          className={`pr2-rubric-btn${isSelected ? ' is-selected' : ''}`}
                          aria-pressed={isSelected}
                          onClick={() => handleRubricSelect(dim.number, criterion.level)}
                        >
                          {isJa ? criterion.jaShortLabel : criterion.shortLabel}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {matchedLevel && (
                  <p className="pr2-rubric-desc">
                    <strong style={{ color: 'var(--p-heading)' }}>
                      {isJa ? matchedLevel.jaLabel : matchedLevel.label}:{' '}
                    </strong>
                    {isJa ? matchedLevel.jaDescriptor : matchedLevel.descriptor}
                  </p>
                )}

                <details style={{ marginTop: '0.38rem' }}>
                  <summary
                    style={{
                      fontSize: '0.79rem',
                      fontWeight: 600,
                      color: 'var(--p-muted)',
                      cursor: 'pointer',
                      width: 'fit-content',
                    }}
                  >
                    {isJa ? '1〜4の基準を比較' : 'Compare 1-4 criteria'}
                  </summary>
                  <div
                    style={{
                      marginTop: '0.45rem',
                      display: 'grid',
                      gap: '0.32rem',
                      fontSize: '0.81rem',
                      color: 'var(--p-ink-soft)',
                      lineHeight: 1.48,
                    }}
                  >
                    {dim.levels.map((criterion) => (
                      <div key={criterion.level}>
                        <strong style={{ color: 'var(--p-heading)' }}>
                          {isJa ? criterion.jaLabel : criterion.label}:{' '}
                        </strong>
                        {isJa ? criterion.jaDescriptor : criterion.descriptor}
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
