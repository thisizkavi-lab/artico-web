export const GUIDE_SECTIONS = [
  'overview',
  'study',
  'scenes',
  'practice',
  'rehearsal',
  'check',
  'review',
]

export const GUIDE_COPY = {
  en: {
    pageTitle: 'Visual Guide',
    title: 'How artico works',
    subtitle: 'See where everything lives and how to get the most out of Study and Practice. Click inside any window to try artico live without changing your own progress.',
    tocLabel: 'Guide sections',
    appNote: 'Application courses (exams, interviews, presentations, reading, and writing) are still expanding and will join this guide as they launch.',
    stageUi: {
      play: 'Play demonstration',
      pause: 'Pause demonstration',
      replay: 'Replay from start',
      stepsLabel: 'Demonstration steps',
      tryHint: 'Try it live',
      resumeDemo: 'Replay demo',
      interactiveCaption: 'Live sandbox mode. Explore artico freely inside this window, or replay the guided steps anytime.',
    },
    sections: {
      overview: {
        nav: 'Around the app',
        title: 'Where everything lives',
        body: 'Home holds your daily study, Memory Review, study plan, and saved phrases. Learn is where you switch between Level Zero, Social Fluency, and Application. Account holds your default language, primary voice, six study themes, and study toggles, while the top bar lets you flip languages anytime.',
        cta: 'Open Learn',
        steps: [
          {
            id: 'nav-home',
            shortLabel: 'Home',
            caption: 'Home brings together today’s study shortcut, due Memory Reviews, your study plan, and saved phrases.',
          },
          {
            id: 'nav-learn',
            shortLabel: 'Learn & courses',
            caption: 'Open Learn to browse courses and switch freely between Level Zero, Social Fluency, and Application.',
          },
          {
            id: 'nav-account',
            shortLabel: 'Account & themes',
            caption: 'In Account, choose your default language, primary voice, study theme, Focus mode, and nuance notes.',
          },
          {
            id: 'nav-lang',
            shortLabel: 'Language toggle',
            caption: 'Use the top-bar toggle anywhere in artico to switch between English and your support language on the spot.',
          },
        ],
      },
      study: {
        nav: 'Study mode',
        title: 'Understand first in Study mode',
        body: 'Study mode is where you understand how real speakers phrase everyday moments before drilling them. Click any phrase to hear natural audio, read the short memo underneath to catch tone and nuance, and switch freely between one-card Focus mode and full-page scrolling.',
        cta: 'Open Chapter 01 Study',
        steps: [
          {
            id: 'study-sound',
            shortLabel: 'Tap for audio',
            caption: 'Click any phrase or speaker button to hear natural spoken rhythm and phrasing.',
          },
          {
            id: 'study-memo',
            shortLabel: 'Read memos',
            caption: 'Short memos sit right beneath key phrases to explain why native speakers choose those exact words.',
          },
          {
            id: 'study-focus',
            shortLabel: 'Focus mode',
            caption: 'Open Focus mode when you want to move through the lesson calmly, one card at a time.',
          },
          {
            id: 'study-scroll',
            shortLabel: 'Exit to scroll',
            caption: 'Exit Focus anytime to return to the full scrollable lesson view.',
          },
        ],
      },
      scenes: {
        nav: 'Live scenes',
        title: 'Explore real scenes inside Study',
        body: 'Each chapter shows phrases inside natural everyday scenes. Toggle room ambient sound on or off, play the full conversation, replay any single line, open Nuance for word-by-word tone notes, or expand the full transcript.',
        cta: 'Watch a live scene',
        steps: [
          {
            id: 'scene-ambient',
            shortLabel: 'Ambient sound',
            caption: 'Toggle ambient room sound on or off depending on whether you want real-world background atmosphere.',
          },
          {
            id: 'scene-play',
            shortLabel: 'Play scene',
            caption: 'Press Play to watch and hear the complete scene with synced captions.',
          },
          {
            id: 'scene-replay',
            shortLabel: 'Replay line',
            caption: 'Use Replay line to hear any tricky sentence again right on the spot.',
          },
          {
            id: 'scene-nuance',
            shortLabel: 'Nuance notes',
            caption: 'Open Nuance for color-coded insight into why each phrase sounds warm, casual, or natural.',
          },
          {
            id: 'scene-transcript',
            shortLabel: 'Full transcript',
            caption: 'Expand Full transcript whenever you want to scan or replay any turn in the dialogue.',
          },
        ],
      },
      practice: {
        nav: 'Practice & shadow',
        title: 'Shadow, record, and build real recall',
        body: 'Practice mode is the core of building fluency. Work in Focus mode or full scroll: select or unselect which phrases enter your practice and spaced-repetition queue, then listen, loop to shadow repeatedly, hide text, record and hear your own voice, rate each card, and move through to the next.',
        cta: 'Open Chapter 01 Practice',
        steps: [
          {
            id: 'prac-select',
            shortLabel: 'Select phrases',
            caption: 'Select or unselect any phrases you want to drill and include in your spaced-repetition review queue.',
          },
          {
            id: 'prac-start',
            shortLabel: 'Focus cards',
            caption: 'Launch focused cards to work through your chosen phrases one by one without distraction.',
          },
          {
            id: 'prac-loop',
            shortLabel: 'Loop & shadow',
            caption: 'Turn on Loop (and adjust speed if needed) to shadow the phrase again and again until the rhythm clicks.',
          },
          {
            id: 'prac-record',
            shortLabel: 'Record & review',
            caption: 'Tap Record to speak aloud, then play back your own voice to compare timing and intonation.',
          },
          {
            id: 'prac-rate',
            shortLabel: 'Categorize & next',
            caption: 'Rate each phrase as Needs practice, Getting closer, or Easy to say, then tap Next. Rated cards return later for Memory Review.',
          },
        ],
      },
      rehearsal: {
        nav: 'Scene rehearsal',
        title: 'Step into the scene and rehearse',
        body: 'In Rehearsal, choose any scene you studied and play one of the roles live. Dial hints down from full lines to cue words or no hints, turn your camera on or off, record yourself on video or audio, review or download your take, and mark the scene done.',
        cta: 'Try Scene Rehearsal',
        steps: [
          {
            id: 'reh-open',
            shortLabel: 'Choose a scene',
            caption: 'Open Rehearsal to pick any dialogue scene from the chapter and choose your role.',
          },
          {
            id: 'reh-hints',
            shortLabel: 'Set hint level',
            caption: 'Lower hints from Full line to Cue words or No hints as the conversation feels more natural.',
          },
          {
            id: 'reh-camera',
            shortLabel: 'Video on / off',
            caption: 'Toggle your private on-device camera on or off to practice eye contact and delivery.',
          },
          {
            id: 'reh-record',
            shortLabel: 'Record & download',
            caption: 'Switch on recording to capture your take, play it back to review, download it if you like, and mark it done.',
          },
          {
            id: 'reh-start',
            shortLabel: 'Run the scene',
            caption: 'Start rehearsal to listen to your partner and deliver your own lines on cue.',
          },
        ],
      },
      check: {
        nav: 'Check & continue',
        title: 'Check your understanding and move on',
        body: 'Finish Practice with quick real-life situation checks. Pick the most natural reply, tap other options to see why they feel off, then mark the chapter complete and move straight into the next lesson.',
        cta: 'Try Situation Check',
        steps: [
          {
            id: 'chk-pick',
            shortLabel: 'Pick a reply',
            caption: 'Read the real-life situation and choose the response that sounds most natural.',
          },
          {
            id: 'chk-compare',
            shortLabel: 'Compare options',
            caption: 'Tap any other option to see why it fits or feels unnatural, and listen to compare.',
          },
          {
            id: 'chk-next',
            shortLabel: 'Next situation',
            caption: 'Step cleanly through each scenario to lock in your instincts.',
          },
          {
            id: 'chk-done',
            shortLabel: 'Complete & next',
            caption: 'Mark the chapter complete when ready, or head directly into the next lesson.',
          },
        ],
      },
      review: {
        nav: 'Vocabulary & review',
        title: 'Vocabulary cards and spaced Memory Review',
        body: 'Flip illustrated vocabulary cards to see and hear words inside personal everyday sentences. Everything you practice and rate comes back quietly on Home inside Memory Review right before it fades.',
        cta: 'Open Vocabulary',
        steps: [
          {
            id: 'rev-vocab',
            shortLabel: 'Flip vocab card',
            caption: 'Tap any illustrated vocabulary card to flip it and hear the word used in a real sentence.',
          },
          {
            id: 'rev-home',
            shortLabel: 'Return to review',
            caption: 'When phrases are due, launch Memory Review directly from the 7-day forecast card on Home.',
          },
          {
            id: 'rev-recall',
            shortLabel: 'Recall & rate',
            caption: 'Say the phrase from the cue first, reveal the answer, and rate how easily it came back.',
          },
        ],
      },
    },
  },
  ja: {
    pageTitle: 'ビジュアルガイド',
    title: 'artico の使い方',
    subtitle: '各画面の役割と、学習モード・練習モードの活かし方を実際の画面で確かめられます。画面の中をクリックすると、自分の学習記録を変えずにそのまま試せます。',
    tocLabel: 'ガイドの目次',
    appNote: '実践コース（試験対策・面接・プレゼン・読解・ライティング）は順次拡充しており、公開に合わせてこのガイドにも追加されます。',
    stageUi: {
      play: 'デモを再生',
      pause: '一時停止',
      replay: '最初から再生',
      stepsLabel: 'デモのステップ',
      tryHint: '実際に触ってみる',
      resumeDemo: 'デモを再生',
      interactiveCaption: 'サンドボックス体験中です。実際の画面を自由に操作できます。右上のボタンでいつでもデモを再開できます。',
    },
    sections: {
      overview: {
        nav: 'アプリ全体の案内',
        title: 'どこに何があるかを知る',
        body: '「ホーム」では今日の学習、記憶レビュー、学習プラン、保存した表現をまとめて確認できます。「学ぶ」ではレベルゼロ・日常会話・実践コースを行き来でき、「アカウント」では言語・音声・6つのテーマや各種表示スイッチを調整できます。',
        cta: '学ぶを開く',
        steps: [
          {
            id: 'nav-home',
            shortLabel: 'ホーム',
            caption: 'ホームには今日の学習、期限の来た記憶レビュー、学習プラン、保存済み表現がまとまっています。',
          },
          {
            id: 'nav-learn',
            shortLabel: '学ぶ・コース',
            caption: '「学ぶ」を開くと、レベルゼロ・日常会話・実践の各コースを自由に行き来できます。',
          },
          {
            id: 'nav-account',
            shortLabel: 'アカウント設定',
            caption: 'アカウントでは既定の言語、メインの声、6つのテーマ、集中モードやニュアンス表示を設定できます。',
          },
          {
            id: 'nav-lang',
            shortLabel: '言語切替',
            caption: '画面上部のトグルを使えば、どのページでも英語と日本語の解説をその場で切り替えられます。',
          },
        ],
      },
      study: {
        nav: '学習モード',
        title: '学習モードでまず理解を深める',
        body: '学習モードは、暗記や反復の前に自然な英語の感覚を掴む場所です。表現を押して音声を聞き、すぐ下のメモでニュアンスを確かめ、1枚ずつ集中するフォーカスモードと全体スクロールを自由に切り替えられます。',
        cta: '第1章の学習を開く',
        steps: [
          {
            id: 'study-sound',
            shortLabel: '押して聞く',
            caption: '表現や再生ボタンを押すと、自然なスピードとリズムの音声をすぐ確認できます。',
          },
          {
            id: 'study-memo',
            shortLabel: 'メモを見る',
            caption: '短いメモで、なぜネイティブがその言い回しを選ぶのか背景や距離感を掴めます。',
          },
          {
            id: 'study-focus',
            shortLabel: '集中モード',
            caption: '集中モードを開くと、1枚ずつ落ち着いて聞き読みを進められます。',
          },
          {
            id: 'study-scroll',
            shortLabel: 'スクロールに戻る',
            caption: '集中を終了すると、いつでも全体を見渡せるスクロール表示に戻れます。',
          },
        ],
      },
      scenes: {
        nav: '会話シーン',
        title: '会話シーンの便利な機能を使いこなす',
        body: '各章の会話シーンでは、現場の環境音のオン・オフ、通し再生、1文ごとのリプレイ、語句ごとのニュアンス解説、会話全文のトランスクリプトをすべて同じ画面で使えます。',
        cta: '会話シーンを見る',
        steps: [
          {
            id: 'scene-ambient',
            shortLabel: '環境音',
            caption: '環境音ボタンで、カフェや街角などの背景音のオン・オフを切り替えられます。',
          },
          {
            id: 'scene-play',
            shortLabel: 'シーン再生',
            caption: '再生ボタンを押すと、字幕に合わせて会話全体を自然な流れで聞けます。',
          },
          {
            id: 'scene-replay',
            shortLabel: 'もう一度聞く',
            caption: '聞き取りにくかったセリフは、その場で1文だけ何度でもリプレイできます。',
          },
          {
            id: 'scene-nuance',
            shortLabel: 'ニュアンス',
            caption: 'ニュアンスを開くと、表現ごとの色分け解説で細かいトーンの違いまでわかります。',
          },
          {
            id: 'scene-transcript',
            shortLabel: '全文表示',
            caption: '会話の全文を開けば、好きなセリフを見比べたり選んで再生したりできます。',
          },
        ],
      },
      practice: {
        nav: '練習・シャドーイング',
        title: '声に出して定着させる練習モード',
        body: '練習モードは上達の要です。集中表示とスクロール表示のどちらでも使え、練習や間隔復習に入れたい表現を自由に選択・解除できます。各カードで音声のループ再生、シャドーイング、自分の声の録音と聞き返し、定着度の分類まで一気に行えます。',
        cta: '第1章の練習を開く',
        steps: [
          {
            id: 'prac-select',
            shortLabel: '表現を選ぶ',
            caption: '練習したい表現や間隔復習に回したい表現を、カード一覧から自由に選択・解除できます。',
          },
          {
            id: 'prac-start',
            shortLabel: '練習を開始',
            caption: '選んだ表現で集中カードを開始し、1フレーズずつ声に出して練習します。',
          },
          {
            id: 'prac-loop',
            shortLabel: 'ループで真似る',
            caption: 'ループ再生や速度調整を使い、口に馴染むまで何度でもシャドーイングできます。',
          },
          {
            id: 'prac-record',
            shortLabel: '録音して確認',
            caption: '自分の声を録音して聞き返すことで、リズムやイントネーションのズレにすぐ気づけます。',
          },
          {
            id: 'prac-rate',
            shortLabel: '分類して次へ',
            caption: '手応えを3段階で分類して次へ進みます。評価した表現は忘れる前に記憶レビューへ届きます。',
          },
        ],
      },
      rehearsal: {
        nav: 'シーンリハーサル',
        title: '学んだシーンに入ってリハーサルする',
        body: 'リハーサルでは学習モードで見たシーンを選び、自分の役を演じながら声に出せます。カメラのオン・オフ、動画や音声の録画、再生チェックや保存、完了マークまでこの場で完結します。',
        cta: 'リハーサルを試す',
        steps: [
          {
            id: 'reh-open',
            shortLabel: '場面を選ぶ',
            caption: 'リハーサルを開いて、章の中で学んだシーンと自分が担当する役を選びます。',
          },
          {
            id: 'reh-hints',
            shortLabel: 'ヒントを調整',
            caption: '慣れるに合わせて、ヒントを「全文」から「キーワード」「ヒントなし」へと下げられます。',
          },
          {
            id: 'reh-camera',
            shortLabel: 'カメラ切替',
            caption: '端末内だけで動くカメラのオン・オフを切り替え、表情や目線も意識して練習できます。',
          },
          {
            id: 'reh-record',
            shortLabel: '録画と保存',
            caption: '録画をオンにすると通し練習を記録でき、終了後に見返したり動画をダウンロードしたりできます。',
          },
          {
            id: 'reh-start',
            shortLabel: '本番スタート',
            caption: 'リハーサルを始めると、相手のセリフに続いて自分の番で自然なタイミングで話せます。',
          },
        ],
      },
      check: {
        nav: '理解チェックと次へ',
        title: '場面チェックで仕上げて次の章へ',
        body: '練習の仕上げに、実際の場面でいちばん自然な返し方を選ぶチェックを行います。他の選択肢がなぜズレるのかも確認でき、そのまま章を完了して次のレッスンへ進めます。',
        cta: '場面チェックを試す',
        steps: [
          {
            id: 'chk-pick',
            shortLabel: '返答を選ぶ',
            caption: '提示された日常の場面に対して、いちばん自然だと思う返答を選びます。',
          },
          {
            id: 'chk-compare',
            shortLabel: '他の案を比較',
            caption: '別の選択肢も押して、なぜ少し不自然になるのか理由と音声を比べられます。',
          },
          {
            id: 'chk-next',
            shortLabel: '次の場面へ',
            caption: 'テンポよく次の質問へ進み、場面ごとの感覚を仕上げます。',
          },
          {
            id: 'chk-done',
            shortLabel: '完了して次へ',
            caption: '準備ができたら章を完了にして、次のレッスンへそのまま進めます。',
          },
        ],
      },
      review: {
        nav: '語彙と記憶レビュー',
        title: '語彙カードと忘却前の記憶レビュー',
        body: 'イラスト付きの語彙カードをめくると身近な会話例文と音声が確認できます。練習で分類した表現は、忘れかけるタイミングでホームの記憶レビューに静かに戻ってきます。',
        cta: '語彙を開く',
        steps: [
          {
            id: 'rev-vocab',
            shortLabel: '語彙をめくる',
            caption: '語彙カードを押して裏返すと、日常会話の例文と音声が現れます。',
          },
          {
            id: 'rev-home',
            shortLabel: '復習に戻る',
            caption: '復習の時期が来たら、ホームの7日間予測カードから記憶レビューをすぐ開けます。',
          },
          {
            id: 'rev-recall',
            shortLabel: '思い出して評価',
            caption: '場面のヒントから声に出してから答えを確認し、今の定着度を選びます。',
          },
        ],
      },
    },
  },
  zh: {
    pageTitle: '可视化指南',
    title: 'artico 使用指南',
    subtitle: '通过真实画面了解每个区域的作用，以及如何高效使用学习模式与练习模式。点击任意画面即可亲自体验，不会改变你的实际进度。',
    tocLabel: '指南目录',
    appNote: '实际应用课程（考试、面试、演讲、阅读与写作）正在持续完善中，上线后会同步加入本指南。',
    stageUi: {
      play: '播放演示',
      pause: '暂停演示',
      replay: '重新播放',
      stepsLabel: '演示步骤',
      tryHint: '亲自试一试',
      resumeDemo: '重播演示',
      interactiveCaption: '独立沙盒体验模式。你可以自由操作真实界面，随时点击右上角重播演示。',
    },
    sections: {
      overview: {
        nav: '应用导览',
        title: '先熟悉每个功能的位置',
        body: '“首页”汇总今日学习、记忆复习、学习计划与收藏表达；“学习”用于浏览并在零基础、日常会话与实际应用间切换；“账户”提供默认语言、主讲声音、六款主题及学习开关，顶部栏随时可切换语言。',
        cta: '打开学习页',
        steps: [
          {
            id: 'nav-home',
            shortLabel: '首页',
            caption: '首页集中呈现今日学习入口、待复习提醒、学习计划和收藏句子。',
          },
          {
            id: 'nav-learn',
            shortLabel: '学习与课程',
            caption: '打开“学习”查看全部课程，在零基础、日常会话与实际应用间自由切换。',
          },
          {
            id: 'nav-account',
            shortLabel: '账户设置',
            caption: '在账户中调整默认语言、主讲声音、六款主题以及专注模式、语气解读等开关。',
          },
          {
            id: 'nav-lang',
            shortLabel: '语言开关',
            caption: '在任意页面点顶部语言开关，都可以立刻在纯英文与讲解语言间切换。',
          },
        ],
      },
      study: {
        nav: '学习模式',
        title: '在学习模式先彻底听懂',
        body: '学习模式重在理解真实语境。点击表达即可听原声，查看下方的简短笔记理解语气与分寸，并随时在逐张卡片的专注模式与完整滚动视图之间切换。',
        cta: '打开第 01 课学习',
        steps: [
          {
            id: 'study-sound',
            shortLabel: '点击听音',
            caption: '轻点句子或喇叭图标，立即听见自然语速与真实节奏。',
          },
          {
            id: 'study-memo',
            shortLabel: '阅读笔记',
            caption: '每组表达下方都有简短提示，说明母语者为何这样说。',
          },
          {
            id: 'study-focus',
            shortLabel: '专注模式',
            caption: '打开专注模式，一次只看一张卡片，减少界面干扰。',
          },
          {
            id: 'study-scroll',
            shortLabel: '切回滚动',
            caption: '随时退出专注模式，回到整章可自由上下浏览的滚动页面。',
          },
        ],
      },
      scenes: {
        nav: '真实场景',
        title: '善用学习模式里的情景对话',
        body: '每一章都把表达放进真实日常场景中。你可以开关环境背景音、完整播放、单句重听、查看分色语气解读，或展开完整对话文本。',
        cta: '体验真实场景',
        steps: [
          {
            id: 'scene-ambient',
            shortLabel: '环境音开关',
            caption: '自由开启或关闭场景环境音，决定是否带有真实空间的背景氛围。',
          },
          {
            id: 'scene-play',
            shortLabel: '播放场景',
            caption: '点击播放，跟随同步字幕完整收听整段对话。',
          },
          {
            id: 'scene-replay',
            shortLabel: '重听单句',
            caption: '遇到没听清的句子，点单句重听即可反复精听。',
          },
          {
            id: 'scene-nuance',
            shortLabel: '语气解读',
            caption: '点开语气解读，用色块拆解整句的口吻、礼貌度与地道用法。',
          },
          {
            id: 'scene-transcript',
            shortLabel: '完整对话',
            caption: '展开完整对话文本，方便随时对照或跳转重听任意一句。',
          },
        ],
      },
      practice: {
        nav: '跟读与练习',
        title: '在练习模式练到脱口而出',
        body: '练习模式是真正形成口语能力的核心。无论在专注视图还是滚动视图中，都可以勾选或取消要练并加入间隔复习的表达；在单张卡片里循环跟读、隐藏英文、录音回听，再按掌握程度分类进入下一张。',
        cta: '打开第 01 课练习',
        steps: [
          {
            id: 'prac-select',
            shortLabel: '挑选表达',
            caption: '自由勾选或取消表达，决定哪些句子进入本次练习与后续间隔复习。',
          },
          {
            id: 'prac-start',
            shortLabel: '进入卡片',
            caption: '点击开始练习，逐张专注攻克你选出的高频表达。',
          },
          {
            id: 'prac-loop',
            shortLabel: '循环跟读',
            caption: '开启循环播放并配合语速调节，反复跟读直到顺口自然。',
          },
          {
            id: 'prac-record',
            shortLabel: '录音回听',
            caption: '录下自己的发音并回放对比，是最快发现节奏差异的方法。',
          },
          {
            id: 'prac-rate',
            shortLabel: '分类并继续',
            caption: '按顺畅程度归类后进入下一张；已评价的表达会自动进入记忆复习队列。',
          },
        ],
      },
      rehearsal: {
        nav: '情景排练',
        title: '走进学过的场景亲自排练',
        body: '排练室让你直接扮演学习过的场景角色。你可以调低台词提示、开关摄像头、录制视频或音频、回看或下载自己的演练录像，完成后标记为已完成。',
        cta: '体验情景排练',
        steps: [
          {
            id: 'reh-open',
            shortLabel: '选择场景',
            caption: '打开排练室，从本章学过的对话场景中挑选一段并确定你的角色。',
          },
          {
            id: 'reh-hints',
            shortLabel: '调节提示',
            caption: '随着熟练度提升，把提示从完整台词逐步降为关键词或无提示。',
          },
          {
            id: 'reh-camera',
            shortLabel: '视频开关',
            caption: '自由开启或关闭本地私密摄像头，练习自然神态与表达。',
          },
          {
            id: 'reh-record',
            shortLabel: '录制与下载',
            caption: '开启录制后可保存整段演练，结束后随时回看、下载视频并标为完成。',
          },
          {
            id: 'reh-start',
            shortLabel: '开始排练',
            caption: '点击开始排练，听对方说完后轮到你自然接话。',
          },
        ],
      },
      check: {
        nav: '理解检测与下一课',
        title: '情境自测，然后进入下一课',
        body: '用真实生活情境题检验语感：选出最自然的回答、点击其他选项了解为何略显生硬，完成后标记本章完毕并直接前往下一课。',
        cta: '体验情境检测',
        steps: [
          {
            id: 'chk-pick',
            shortLabel: '选择回应',
            caption: '阅读具体情境，选出最贴合真实对话习惯的回应。',
          },
          {
            id: 'chk-compare',
            shortLabel: '对比选项',
            caption: '点看其他选项的解析与发音，清楚分辨细微语感差别。',
          },
          {
            id: 'chk-next',
            shortLabel: '下一题',
            caption: '顺畅进入下一道场景题，巩固你的临场反应。',
          },
          {
            id: 'chk-done',
            shortLabel: '完成并继续',
            caption: '标为已完成并直接进入下一章，保持清晰学习节奏。',
          },
        ],
      },
      review: {
        nav: '词汇与记忆复习',
        title: '词汇卡与恰时的记忆复习',
        body: '翻转插画词汇卡查看生活化例句与原声；你在练习中分类过的句子，会在快遗忘前安静地回到首页的记忆复习中。',
        cta: '打开词汇',
        steps: [
          {
            id: 'rev-vocab',
            shortLabel: '翻转词卡',
            caption: '点击词汇卡即可翻转，看到并听见该词在真实日常句子里的用法。',
          },
          {
            id: 'rev-home',
            shortLabel: '回到复习',
            caption: '到了复习窗口时，直接从首页的 7 天预测卡片进入记忆复习。',
          },
          {
            id: 'rev-recall',
            shortLabel: '回忆评分',
            caption: '先看情境提示说出口，再核对答案并记录掌握程度。',
          },
        ],
      },
    },
  },
  ko: {
    pageTitle: '비주얼 가이드',
    title: 'artico 사용법',
    subtitle: '각 메뉴의 역할과 학습·연습 모드를 제대로 활용하는 법을 실제 화면으로 확인하세요. 화면 안을 클릭하면 내 기록을 바꾸지 않고 직접 체험할 수 있습니다.',
    tocLabel: '가이드 목차',
    appNote: '실전 코스(시험, 면접, 발표, 읽기, 쓰기)는 순차적으로 확장 중이며 준비되는 대로 이 가이드에도 반영됩니다.',
    stageUi: {
      play: '데모 재생',
      pause: '일시 정지',
      replay: '처음부터 재생',
      stepsLabel: '데모 단계',
      tryHint: '직접 해보기',
      resumeDemo: '데모 재생',
      interactiveCaption: '독립 샌드박스 모드입니다. 실제 artico 화면을 자유롭게 눌러 보고 오른쪽 위 버튼으로 안내를 다시 재생하세요.',
    },
    sections: {
      overview: {
        nav: '앱 둘러보기',
        title: '어디에 무엇이 있는지 한눈에',
        body: '홈에는 오늘의 학습, 기억 복습, 학습 계획, 저장한 표현이 모여 있습니다. 학습에서는 레벨 제로, 일상 대화, 실전 코스를 오갈 수 있고, 계정에서는 기본 언어, 목소리, 6가지 테마와 각종 스위치를 설정합니다.',
        cta: '학습 열기',
        steps: [
          {
            id: 'nav-home',
            shortLabel: '홈',
            caption: '홈에서 오늘의 학습 바로가기, 예정된 기억 복습, 학습 계획, 저장한 표현을 확인합니다.',
          },
          {
            id: 'nav-learn',
            shortLabel: '학습과 코스',
            caption: '학습을 열면 레벨 제로, 일상 대화, 실전 코스를 자유롭게 탐색할 수 있습니다.',
          },
          {
            id: 'nav-account',
            shortLabel: '계정과 설정',
            caption: '계정에서 기본 언어, 학습 목소리, 6가지 테마, 집중 모드, 뉘앙스 표시를 바꿉니다.',
          },
          {
            id: 'nav-lang',
            shortLabel: '언어 토글',
            caption: '어느 화면에서나 상단 토글로 영어와 내 언어를 즉시 전환할 수 있습니다.',
          },
        ],
      },
      study: {
        nav: '학습 모드',
        title: '학습 모드에서 먼저 제대로 이해하기',
        body: '학습 모드는 무작정 외우기 전에 자연스러운 표현 감각을 익히는 곳입니다. 표현을 눌러 소리를 듣고, 아래 메모로 맥락을 이해하며, 한 카드씩 보는 집중 모드와 전체 스크롤 보기를 자유롭게 오갑니다.',
        cta: '챕터 01 학습 열기',
        steps: [
          {
            id: 'study-sound',
            shortLabel: '눌러서 듣기',
            caption: '표현이나 재생 버튼을 눌러 자연스러운 속도와 억양을 바로 확인합니다.',
          },
          {
            id: 'study-memo',
            shortLabel: '메모 확인',
            caption: '표현 아래의 짧은 메모에서 원어민이 그 말을 고르는 이유를 익힙니다.',
          },
          {
            id: 'study-focus',
            shortLabel: '집중 모드',
            caption: '집중 모드를 열면 한 장씩 방해 없이 차분하게 보고 들을 수 있습니다.',
          },
          {
            id: 'study-scroll',
            shortLabel: '스크롤 복귀',
            caption: '집중 종료를 누르면 언제든 전체 스크롤 보기로 돌아옵니다.',
          },
        ],
      },
      scenes: {
        nav: '실제 장면',
        title: '학습 모드의 대화 장면 100% 활용하기',
        body: '실제 일상 장면 속에서 표현이 쓰이는 흐름을 익히세요. 현장 배경음 켜기/끄기, 전체 재생, 한 줄 다시 듣기, 색으로 구분된 뉘앙스 해설, 전체 대본까지 한곳에서 조작할 수 있습니다.',
        cta: '장면 보러 가기',
        steps: [
          {
            id: 'scene-ambient',
            shortLabel: '배경음',
            caption: '현장 배경음을 켜거나 꺼서 원하는 집중 환경으로 맞출 수 있습니다.',
          },
          {
            id: 'scene-play',
            shortLabel: '장면 재생',
            caption: '재생을 눌러 자막과 함께 대화 전체를 자연스럽게 감상합니다.',
          },
          {
            id: 'scene-replay',
            shortLabel: '한 줄 반복',
            caption: '놓친 문장은 다시 듣기로 그 자리에서 바로 반복해 들을 수 있습니다.',
          },
          {
            id: 'scene-nuance',
            shortLabel: '뉘앙스',
            caption: '뉘앙스를 열면 단어와 어조가 주는 느낌을 색상별로 깔끔하게 살펴봅니다.',
          },
          {
            id: 'scene-transcript',
            shortLabel: '전체 대본',
            caption: '전체 대화를 펼쳐 모든 대사를 훑어보거나 원하는 줄을 다시 들으세요.',
          },
        ],
      },
      practice: {
        nav: '연습과 섀도잉',
        title: '소리 내어 섀도잉하고 내 말로 만들기',
        body: '연습 모드는 회화 실력이 실제로 쌓이는 핵심 공간입니다. 집중 보기와 스크롤 보기를 모두 지원하며, 연습과 간격 복습에 넣을 표현을 직접 선택·해제할 수 있습니다. 카드마다 반복 섀도잉, 텍스트 가리기, 내 목소리 녹음과 듣기, 난이도 분류 후 다음 카드로 이어집니다.',
        cta: '챕터 01 연습 열기',
        steps: [
          {
            id: 'prac-select',
            shortLabel: '표현 선택',
            caption: '연습하고 간격 복습에 넣을 표현을 목록에서 자유롭게 선택하거나 해제합니다.',
          },
          {
            id: 'prac-start',
            shortLabel: '집중 카드',
            caption: '선택한 표현으로 집중 연습을 시작해 한 문장씩 입에 익힙니다.',
          },
          {
            id: 'prac-loop',
            shortLabel: '반복 섀도잉',
            caption: '루프 재생과 속도 조절로 리듬이 몸에 밸 때까지 따라 말합니다.',
          },
          {
            id: 'prac-record',
            shortLabel: '녹음과 확인',
            caption: '내 목소리를 직접 녹음하고 다시 들으며 발음과 호흡을 점검합니다.',
          },
          {
            id: 'prac-rate',
            shortLabel: '분류 후 다음',
            caption: '말해 본 느낌을 분류하고 다음 카드로 넘어갑니다. 기록된 표현은 나중에 기억 복습으로 돌아옵니다.',
          },
        ],
      },
      rehearsal: {
        nav: '장면 리허설',
        title: '배운 장면에 직접 들어가 리허설하기',
        body: '리허설에서는 학습한 장면을 골라 역할을 맡아 직접 연기해 봅니다. 힌트를 줄이고, 비디오 카메라를 켜거나 끄며, 영상이나 음성을 녹화해 다시 보고 다운로드한 뒤 완료할 수 있습니다.',
        cta: '리허설 해보기',
        steps: [
          {
            id: 'reh-open',
            shortLabel: '장면 선택',
            caption: '리허설을 열어 학습한 장면 중 하나를 고르고 맡을 역할을 선택합니다.',
          },
          {
            id: 'reh-hints',
            shortLabel: '힌트 조절',
            caption: '익숙해질수록 대사 전체에서 핵심 단어, 힌트 없음으로 단계를 낮출 수 있습니다.',
          },
          {
            id: 'reh-camera',
            shortLabel: '카메라 켜기/끄기',
            caption: '기기 안에서만 동작하는 카메라를 켜거나 꺼서 자연스러운 시선과 전달력을 연습합니다.',
          },
          {
            id: 'reh-record',
            shortLabel: '녹화와 저장',
            caption: '녹화를 켜면 연습 장면을 저장해 다시 보거나 영상 파일로 다운로드하고 완료 표시를 남길 수 있습니다.',
          },
          {
            id: 'reh-start',
            shortLabel: '리허설 시작',
            caption: '리허설을 시작해 상대 대사를 듣고 내 차례에 맞춰 자연스럽게 말합니다.',
          },
        ],
      },
      check: {
        nav: '이해 체크와 다음',
        title: '상황 퀴즈로 점검하고 다음 레슨으로',
        body: '실제 상황에 가장 자연스러운 응답을 고르고, 다른 보기가 왜 어색한지 바로 확인하세요. 마무리되면 챕터를 완료하고 다음 레슨으로 이어갑니다.',
        cta: '상황 체크 해보기',
        steps: [
          {
            id: 'chk-pick',
            shortLabel: '응답 고르기',
            caption: '주어진 상황에서 가장 자연스럽게 들리는 표현을 선택합니다.',
          },
          {
            id: 'chk-compare',
            shortLabel: '보기 비교',
            caption: '다른 보기를 눌러 이유를 읽고 음성도 함께 비교해 봅니다.',
          },
          {
            id: 'chk-next',
            shortLabel: '다음 상황',
            caption: '다음 문제로 넘어가며 상황별 감각을 단단히 다집니다.',
          },
          {
            id: 'chk-done',
            shortLabel: '완료 및 다음',
            caption: '준비가 되면 챕터를 완료하고 바로 다음 레슨으로 이동합니다.',
          },
        ],
      },
      review: {
        nav: '어휘와 기억 복습',
        title: '어휘 카드와 잊기 전 기억 복습',
        body: '일러스트 어휘 카드를 뒤집어 실제 예문과 음성을 확인하세요. 연습에서 분류한 표현은 잊기 직전 홈의 기억 복습에 조용히 다시 찾아옵니다.',
        cta: '어휘 열기',
        steps: [
          {
            id: 'rev-vocab',
            shortLabel: '카드 뒤집기',
            caption: '어휘 카드를 눌러 뒤집으면 일상 대화 예문과 음성이 나타납니다.',
          },
          {
            id: 'rev-home',
            shortLabel: '복습 시작',
            caption: '복습할 표현이 생기면 홈의 7일 예측 카드에서 바로 기억 복습을 엽니다.',
          },
          {
            id: 'rev-recall',
            shortLabel: '회상 후 평가',
            caption: '힌트를 보고 먼저 말한 뒤 정답을 확인하고 기억 상태를 평가합니다.',
          },
        ],
      },
    },
  },
  ne: {
    pageTitle: 'दृश्य गाइड',
    title: 'artico कसरी काम गर्छ',
    subtitle: 'एपको कुन भागमा के छ र अध्ययन तथा अभ्यास मोडबाट कसरी अधिकतम फाइदा लिने भन्ने वास्तविक स्क्रिनमै हेर्नुहोस्। आफ्नो प्रगति नबदलीकनै भित्र क्लिक गरेर चलाउन पनि सकिन्छ।',
    tocLabel: 'गाइड खण्डहरू',
    appNote: 'व्यवहारिक अभ्यास कोर्सहरू (परीक्षा, अन्तर्वार्ता, प्रस्तुति, पढाइ र लेखाइ) क्रमशः थपिँदैछन् र तयार भएपछि यस गाइडमा जोडिनेछन्।',
    stageUi: {
      play: 'डेमो चलाउनुहोस्',
      pause: 'रोक्नुहोस्',
      replay: 'फेरि सुरु गर्नुहोस्',
      stepsLabel: 'डेमो चरणहरू',
      tryHint: 'आफैँ चलाउनुहोस्',
      resumeDemo: 'डेमो फेरि हेर्नुहोस्',
      interactiveCaption: 'स्वतन्त्र स्यान्डबक्स मोड। वास्तविक artico यहाँ ढुक्कसँग चलाउनुहोस् वा माथिबाट डेमो फेरि चलाउनुहोस्।',
    },
    sections: {
      overview: {
        nav: 'एपको परिचय',
        title: 'कुन सुविधा कहाँ छ भनेर चिन्नुहोस्',
        body: 'होममा आजको अभ्यास, स्मरण रिभ्यु, अध्ययन योजना र सेभ गरिएका वाक्य हुन्छन्। सिक्नुहोस्बाट लेभल जिरो, सामाजिक संवाद र व्यवहारिक अभ्यासबीच सर्न सकिन्छ, र खातामा भाषा, आवाज, थिम तथा अन्य सेटिङ रहन्छन्।',
        cta: 'सिक्नुहोस् खोल्नुहोस्',
        steps: [
          {
            id: 'nav-home',
            shortLabel: 'होम',
            caption: 'होममा आजको मुख्य अभ्यास, रिभ्यु गर्नुपर्ने वाक्य, अध्ययन योजना र सेभ गरिएका अभिव्यक्ति हुन्छन्।',
          },
          {
            id: 'nav-learn',
            shortLabel: 'सिक्नुहोस्',
            caption: 'सिक्नुहोस् खोलेर लेभल जिरो, सामाजिक संवाद र व्यवहारिक अभ्यासका कोर्सबीच सजिलै सर्नुहोस्।',
          },
          {
            id: 'nav-account',
            shortLabel: 'खाता र सेटिङ',
            caption: 'खातामा मुख्य भाषा, आवाज, छवटा अध्ययन थिम, फोकस मोड र भावार्थ स्विच मिलाउन सकिन्छ।',
          },
          {
            id: 'nav-lang',
            shortLabel: 'भाषा स्विच',
            caption: 'माथिल्लो पट्टीको स्विचबाट जुनसुकै पृष्ठमा अङ्ग्रेजी र आफ्नो भाषा तुरुन्तै बदल्न सकिन्छ।',
          },
        ],
      },
      study: {
        nav: 'अध्ययन मोड',
        title: 'अध्ययन मोडमा पहिले गहिराइमा बुझ्नुहोस्',
        body: 'अध्ययन मोड अर्थ र शैली बुझ्नका लागि हो। वाक्यांशमा थिचेर वास्तविक आवाज सुन्नुहोस्, मुनिको छोटो टिप्पणीबाट सन्दर्भ बुझ्नुहोस्, र एक-एक कार्डको फोकस मोड तथा पूरै स्क्रोल दृश्यबीच सजिलै सर्नुहोस्।',
        cta: 'अध्याय ०१ अध्ययन खोल्नुहोस्',
        steps: [
          {
            id: 'study-sound',
            shortLabel: 'आवाज सुन्नुहोस्',
            caption: 'कुनै पनि वाक्यांश वा स्पिकरमा थिचेर स्वाभाविक उच्चारण र लय सुन्नुहोस्।',
          },
          {
            id: 'study-memo',
            shortLabel: 'टिप्पणी पढ्नुहोस्',
            caption: 'वाक्यांशमुनिको छोटो मेमोले त्यो अभिव्यक्ति किन र कहिले उपयुक्त हुन्छ भन्ने बुझाउँछ।',
          },
          {
            id: 'study-focus',
            shortLabel: 'फोकस मोड',
            caption: 'एक पटकमा एउटा मात्र कार्ड हेरेर शान्तपूर्वक पढ्न फोकस मोड खोल्नुहोस्।',
          },
          {
            id: 'study-scroll',
            shortLabel: 'स्क्रोलमा फर्कनुहोस्',
            caption: 'कुनै पनि बेला फोकस बन्द गरेर पूरा पाठ स्क्रोल गरेर हेर्न फर्कनुहोस्।',
          },
        ],
      },
      scenes: {
        nav: 'जीवन्त दृश्य',
        title: 'अध्ययनभित्रका वास्तविक दृश्यहरू बुझ्नुहोस्',
        body: 'हरेक अध्यायले दैनिक दृश्यमार्फत संवाद देखाउँछ। परिवेश ध्वनि अन वा अफ गर्नुहोस्, पूरै दृश्य चलाउनुहोस्, एक हरफ फेरि सुन्नुहोस्, भावार्थ खोल्नुहोस् वा पूरा संवाद पढ्नुहोस्।',
        cta: 'दृश्य हेर्नुहोस्',
        steps: [
          {
            id: 'scene-ambient',
            shortLabel: 'परिवेश ध्वनि',
            caption: 'आफ्नो रुचि अनुसार कोठा वा वरपरको हल्का पृष्ठभूमि ध्वनि अन वा अफ गर्नुहोस्।',
          },
          {
            id: 'scene-play',
            shortLabel: 'दृश्य चलाउनुहोस्',
            caption: 'प्ले थिचेर साथसाथै चल्ने संवादसहित पूरा दृश्य सुन्नुहोस् र हेर्नुहोस्।',
          },
          {
            id: 'scene-replay',
            shortLabel: 'फेरि सुन्नुहोस्',
            caption: 'कुनै हरफ फेरि सुन्न मन लागे तुरुन्तै त्यही वाक्य रिप्ले गर्नुहोस्।',
          },
          {
            id: 'scene-nuance',
            shortLabel: 'भावार्थ',
            caption: 'भावार्थ खोलेर शब्द र लवजको सूक्ष्म अर्थ रङसहित स्पष्ट हेर्नुहोस्।',
          },
          {
            id: 'scene-transcript',
            shortLabel: 'पूरा कुराकानी',
            caption: 'कुनै पनि बेला पूरा कुराकानी खोलेर सबै हरफ एकैसाथ हेर्नुहोस्।',
          },
        ],
      },
      practice: {
        nav: 'अभ्यास र दोहोर्‍याइ',
        title: 'दोहोर्‍याउनुहोस्, रेकर्ड गर्नुहोस् र पक्का बनाउनुहोस्',
        body: 'अभ्यास मोड नै बोल्ने सीप बनाउने मुख्य ठाउँ हो। फोकस वा स्क्रोल दुवैमा अभ्यास गर्न मिल्छ: रिभ्युका लागि चाहिने वाक्य छान्नुहोस् वा हटाउनुहोस्, लुपमा दोहोर्‍याउनुहोस्, पाठ लुकाउनुहोस्, आफ्नै आवाज रेकर्ड गरी सुन्नुहोस् र वर्गीकरण गरेर अर्को कार्डमा जानुहोस्।',
        cta: 'अध्याय ०१ अभ्यास खोल्नुहोस्',
        steps: [
          {
            id: 'prac-select',
            shortLabel: 'वाक्य छान्नुहोस्',
            caption: 'अभ्यास र स्मरण रिभ्युमा राख्न चाहेको वाक्य छान्नुहोस् वा नचाहेको हटाउनुहोस्।',
          },
          {
            id: 'prac-start',
            shortLabel: 'फोकस कार्ड',
            caption: 'छानिएका वाक्यहरू एक-एक गरी ध्यान दिएर बोल्न सत्र सुरु गर्नुहोस्।',
          },
          {
            id: 'prac-loop',
            shortLabel: 'लुपमा दोहोर्‍याउनुहोस्',
            caption: 'लुप अन गरेर लय नमिलेसम्म बारम्बार सँगै बोलेर अभ्यास गर्नुहोस्।',
          },
          {
            id: 'prac-record',
            shortLabel: 'रेकर्ड र जाँच',
            caption: 'आफ्नै आवाज रेकर्ड गरी फेरि सुनेर उच्चारण र गति दाँज्नुहोस्।',
          },
          {
            id: 'prac-rate',
            shortLabel: 'वर्गीकरण र अर्को',
            caption: 'कति सहज भयो भनी श्रेणी छान्नुहोस् र अर्कोमा जानुहोस्; यिनै वाक्य पछि रिभ्युमा फर्कन्छन्।',
          },
        ],
      },
      rehearsal: {
        nav: 'दृश्य रिहर्सल',
        title: 'पढेको दृश्यमै पसेर पूर्वाभ्यास गर्नुहोस्',
        body: 'रिहर्सलमा अध्ययन गरेको दृश्य छानेर आफैँ पात्र बन्नुहोस्। सङ्केत घटाउँदै लैजानुहोस्, क्यामेरा अन वा अफ गर्नुहोस्, भिडियो वा अडियो रेकर्ड गरी हेर्नुहोस् वा डाउनलोड गर्नुहोस्, अनि पूरा भएको चिन्ह लगाउनुहोस्।',
        cta: 'रिहर्सल प्रयास गर्नुहोस्',
        steps: [
          {
            id: 'reh-open',
            shortLabel: 'दृश्य छान्नुहोस्',
            caption: 'रिहर्सल खोलेर अध्यायको दृश्य र आफ्नो भूमिका छान्नुहोस्।',
          },
          {
            id: 'reh-hints',
            shortLabel: 'सङ्केत मिलाउनुहोस्',
            caption: 'बानी पर्दै गएपछि सङ्केत पूरै वाक्यबाट मुख्य शब्द वा सङ्केतविहीनमा झार्नुहोस्।',
          },
          {
            id: 'reh-camera',
            shortLabel: 'भिडियो अन / अफ',
            caption: 'निजी क्यामेरा अन वा अफ गरेर हाउभाउ र आत्मविश्वाससहित अभ्यास गर्नुहोस्।',
          },
          {
            id: 'reh-record',
            shortLabel: 'रेकर्ड र डाउनलोड',
            caption: 'रेकर्ड अन गरेर आफ्नो अभ्यास सुरक्षित गर्नुहोस्, फेरि हेर्नुहोस्, डाउनलोड गर्नुहोस् र पूरा गर्नुहोस्।',
          },
          {
            id: 'reh-start',
            shortLabel: 'अभ्यास सुरु',
            caption: 'पूर्वाभ्यास सुरु गरी अर्को पात्रको कुरा सुनेर आफ्नो पालोमा स्वाभाविक रूपमा बोल्नुहोस्।',
          },
        ],
      },
      check: {
        nav: 'बुझाइ जाँच र अर्को',
        title: 'परिस्थिति जाँच्नुहोस् र अर्को पाठमा जानुहोस्',
        body: 'अभ्यासको अन्त्यमा वास्तविक परिस्थितिका प्रश्नबाट आफ्नो समझ जाँच्नुहोस्। अरू विकल्प किन अलि मिल्दैनन् भनेर पनि बुझ्नुहोस्, अनि अध्याय पूरा गरी अर्को पाठमा जानुहोस्।',
        cta: 'परिस्थिति जाँच्नुहोस्',
        steps: [
          {
            id: 'chk-pick',
            shortLabel: 'जवाफ छान्नुहोस्',
            caption: 'परिस्थिति पढेर सबैभन्दा स्वाभाविक सुनिने जवाफ रोज्नुहोस्।',
          },
          {
            id: 'chk-compare',
            shortLabel: 'विकल्प दाँज्नुहोस्',
            caption: 'अरू विकल्पमा पनि थिचेर किन उपयुक्त वा अनुपयुक्त छ भनी सुन्नुहोस् र हेर्नुहोस्।',
          },
          {
            id: 'chk-next',
            shortLabel: 'अर्को प्रश्न',
            caption: 'अर्को परिस्थितिमा अघि बढ्दै स्वाभाविक निर्णय गर्ने बानी बसाल्नुहोस्।',
          },
          {
            id: 'chk-done',
            shortLabel: 'पूरा गरी अघि बढ्नुहोस्',
            caption: 'अध्याय पूरा भएको चिन्ह लगाउनुहोस् वा सिधै अर्को पाठमा जानुहोस्।',
          },
        ],
      },
      review: {
        nav: 'शब्दावली र रिभ्यु',
        title: 'शब्दावली कार्ड र स्मरण रिभ्यु',
        body: 'चित्रसहितका शब्दावली कार्ड पल्टाएर दैनिक वाक्य सुन्नुहोस्। अभ्यासमा वर्गीकरण गरेका वाक्य बिर्सनुअघि नै होमको स्मरण रिभ्युमा फर्कन्छन्।',
        cta: 'शब्दावली खोल्नुहोस्',
        steps: [
          {
            id: 'rev-vocab',
            shortLabel: 'कार्ड पल्टाउनुहोस्',
            caption: 'शब्दावली कार्ड थिचेर पल्टाउनुहोस् र वास्तविक वाक्य तथा अडियो हेर्नुहोस्।',
          },
          {
            id: 'rev-home',
            shortLabel: 'रिभ्युमा फर्कनुहोस्',
            caption: 'समय भएपछि होमको ७-दिने कार्डबाट सिधै स्मरण रिभ्यु सुरु गर्नुहोस्।',
          },
          {
            id: 'rev-recall',
            shortLabel: 'सम्झेर जाँच्नुहोस्',
            caption: 'पहिले सङ्केत हेरेर बोल्नुहोस्, अनि उत्तर खोलेर कति सजिलो भयो मूल्याङ्कन गर्नुहोस्।',
          },
        ],
      },
    },
  },
}

export function getGuideCopy(lang) {
  return GUIDE_COPY[lang] ?? GUIDE_COPY.en
}
