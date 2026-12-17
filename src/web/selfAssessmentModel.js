// Calm, honest multiple-choice self-reflection for Artico learners.
// Private and local; recommends a starting path without fake proficiency scores.

export const SELF_ASSESSMENT_KEY = 'home-self-assessment'

const LOCALES = ['en', 'ja', 'ne', 'zh', 'ko']
const pick = (tuple, lang) => tuple[Math.max(0, LOCALES.indexOf(lang))] ?? tuple[0]

const UI_STRINGS = {
  pageTitle: ['Self-assessment', '自己チェック', 'आत्म-मूल्याङ्कन', '自我评估', '자가 점검'],
  subtitle: [
    'A quiet 2-minute reflection on where your English feels right now — no score, no timer.',
    '今の英語の感覚を2分で振り返ります。テストや採点ではありません。',
    'अहिले तपाईंको अङ्ग्रेजी कस्तो लाग्छ भनेर २ मिनेटमा शान्तपूर्वक नियाल्नुहोस् — कुनै अङ्क वा समयसीमा छैन।',
    '花两分钟静下心感受一下你目前的英语状态——没有打分，也不限时。',
    '지금 내 영어 감각을 2분 동안 차분히 돌아보세요. 점수나 시간제한은 없어요.',
  ],
  stepOf: [
    'Question {n} of {total}',
    '質問 {n} / {total}',
    'प्रश्न {n} / {total}',
    '第 {n} 题，共 {total} 题',
    '질문 {n} / {total}',
  ],
  back: ['Back', '戻る', 'पछाडि', '上一步', '이전'],
  next: ['Continue', '次へ', 'अगाडि', '继续', '다음'],
  seeResult: ['See my reflection', '結果を見る', 'मेरो निष्कर्ष हेर्नुहोस्', '查看我的评估', '내 점검 결과 보기'],
  retake: ['Retake self-assessment', 'もう一度やり直す', 'फेरि मूल्याङ्कन गर्नुहोस्', '重新评估', '다시 점검하기'],
  backHome: ['Back to Home', 'ホームに戻る', 'गृहपृष्ठमा फर्कनुहोस्', '返回首页', '홈으로 돌아가기'],
  recommendedLabel: ['Suggested starting point', 'おすすめのスタート地点', 'सुझाइएको सुरुआत', '建议起点', '추천 시작점'],
  snapshotHeading: ['Your reflection at a glance', '今の感覚のまとめ', 'तपाईंको आत्म-मूल्याङ्कनको झलक', '当前状态一览', '나의 현재 감각 한눈에 보기'],
  focusHeading: ['One calm focus for this week', '今週意識してみるひとつのこと', 'यो हप्ता ध्यान दिने एउटा कुरा', '本周可以专注的一件事', '이번 주에 집중해 볼 한 가지'],
  historyHeading: ['Previous reflections', 'これまでの記録', 'अघिल्ला मूल्याङ्कनहरू', '过往记录', '이전 점검 기록'],
  note: [
    'This is your own self-reflection, not an official level test. Come back anytime to notice how your comfort changes.',
    'これはあなた自身の振り返りであり、公式のレベル判定ではありません。いつでもやり直して変化を確かめられます。',
    'यो तपाईंको आफ्नै आत्म-मूल्याङ्कन हो, आधिकारिक परीक्षा होइन। समयसँगै आएको परिवर्तन हेर्न जहिले पनि फर्कन सक्नुहुन्छ।',
    '这是你的自我观察，而非正式水平测试。随时可以再来做一次，看看自己的舒适度发生了什么变化。',
    '이 결과는 공식 레벨 테스트가 아닌 나만의 점검 기록이에요. 언제든 다시 돌아와 변화를 느껴 보세요.',
  ],
  homeSubtitle: [
    'Reflect on your English in 2 minutes.',
    '今の英語力を2分で自己チェック。',
    '२ मिनेटमा आफ्नो अङ्ग्रेजी नियाल्नुहोस्।',
    '花 2 分钟自我评估当前英语状态。',
    '2분 만에 내 영어 감각 돌아보기.',
  ],
  secondaryOutline: ['Browse course outline', 'コース一覧を見る', 'पाठ्यक्रम सूची हेर्नुहोस्', '浏览课程大纲', '코스 개요 둘러보기'],
  tryFreeGreeting: ['Try Chapter 01 free', '第1章を無料で試す', 'अध्याय ०१ निःशुल्क हेर्नुहोस्', '免费试学第 01 章', '챕터 01 무료 체험'],
  exploreLevelZero: ['Open Level Zero', 'レベルゼロを開く', 'लेभल जिरो खोल्नुहोस्', '打开零基础阶段', '레벨 제로 열기'],
  exploreSocial: ['Explore Social Fluency', '日常のやりとりを見る', 'सोसल फ्लुएन्सी हेर्नुहोस्', '浏览日常交流课程', '일상 회화 둘러보기'],
  exploreApplication: ['Explore Application', '実践コースを見る', 'एप्लिकेसन कोर्स हेर्नुहोस्', '浏览实战应用课程', '실전 코스 둘러보기'],
  openVocab: ['Browse Vocabulary', '語彙を見る', 'शब्दावली हेर्नुहोस्', '浏览词汇', '어휘 둘러보기'],
  savedToday: ['Saved', '保存済み', 'सुरक्षित भयो', '已保存', '저장됨'],
  bandLabels: [
    ['Just starting', 'Building up', 'Getting steady', 'Comfortable'],
    ['これから', '少しずつ', '安定してきた', '自然にいける'],
    ['सुरु गर्दै', 'बढ्दै छ', 'स्थिर हुँदै', 'सहज लाग्छ'],
    ['刚起步', '积累中', '趋于稳定', '比较自如'],
    ['막 시작', '쌓아 가는 중', '안정되는 중', '편안함'],
  ],
}

export const DIMENSIONS = [
  {
    id: 'listening',
    label: ['Listening ease', '聞き取りやすさ', 'सुनेर बुझ्ने सहजता', '听力轻松度', '듣기 편안함'],
  },
  {
    id: 'speaking',
    label: ['Speaking flow', 'とっさの一言', 'बोलाइको प्रवाह', '开口流畅度', '말하기 흐름'],
  },
  {
    id: 'rhythm',
    label: ['Sound & rhythm', '発音とリズム', 'उच्चारण र लय', '语音与节奏', '발음과 리듬'],
  },
  {
    id: 'nuance',
    label: ['Everyday phrasing', '自然な言い回し', 'दैनिक अभिव्यक्ति', '地道表达', '자연스러운 표현'],
  },
]

export const QUESTIONS = [
  {
    id: 'listening',
    dimension: 'listening',
    tag: ['Listening', '聞く', 'सुनाइ', '听力', '듣기'],
    prompt: [
      'When someone speaks English at normal speed, what usually happens?',
      '普段の速さの英語を聞いたとき、いちばん近い感覚はどれですか？',
      'कसैले सामान्य गतिमा अङ्ग्रेजी बोल्दा प्रायः के हुन्छ?',
      '当别人用正常语速说英语时，你通常会是什么感觉？',
      '누군가 보통 속도로 영어를 말할 때 보통 어떤 느낌인가요?',
    ],
    options: [
      {
        id: 'l1',
        score: 1,
        weights: { foundation: 3 },
        text: [
          'Most of it blurs together — I miss more than I catch.',
          '音がつながって聞こえてしまい、ほとんど聞き取れない。',
          'धेरैजसो शब्द मिसिएर बुझ्न गाह्रो हुन्छ।',
          '大部分听起来糊成一片，听懂的很少。',
          '소리가 뭉개져 들려서 대부분 놓치는 편이에요.',
        ],
      },
      {
        id: 'l2',
        score: 2,
        weights: { foundation: 1, socialStart: 2 },
        text: [
          'I catch familiar words, but lose the thread when they speed up.',
          '知っている単語は拾えるけれど、速くなると見失う。',
          'चिनेका शब्द बुझ्छु, तर छिटो बोल्दा विषय हराउँछ।',
          '能抓到熟悉的词，但对方一说快就跟不上。',
          '아는 단어는 들리지만 빨라지면 흐름을 놓쳐요.',
        ],
      },
      {
        id: 'l3',
        score: 3,
        weights: { socialFlow: 3 },
        text: [
          'I follow everyday talk fairly well, though casual phrases or fast groups still trip me up.',
          '日常会話はだいたい追えるが、くだけた表現や複数人の会話はまだ迷う。',
          'दैनिक कुराकानी राम्रै बुझ्छु, तर छिटो वा अनौपचारिक बोलीमा अड्किन्छु।',
          '日常对话大致能跟上，但口语俚语或多人快节奏聊天容易卡住。',
          '일상 대화는 대체로 따라가지만 캐주얼한 표현이나 빠른 대화는 아직 헷갈려요.',
        ],
      },
      {
        id: 'l4',
        score: 4,
        weights: { application: 3 },
        text: [
          'I follow natural speech comfortably, including podcasts, meetings, or talks.',
          '会議やポッドキャスト、自然な会話も落ち着いて聞き取れる。',
          'सामान्य संवाद, बैठक वा पडकास्टहरू सहजै बुझ्न सक्छु।',
          '能轻松听懂自然对话，包括播客、会议或讲座。',
          '자연스러운 대화는 물론 팟캐스트나 회의 내용도 편하게 들려요.',
        ],
      },
    ],
  },
  {
    id: 'responding',
    dimension: 'speaking',
    tag: ['Speaking', '反応する', 'तुरुन्त बोल्ने', '开口反应', '즉각 반응'],
    prompt: [
      'Someone unexpectedly asks you a casual question in English. What happens in that moment?',
      '英語でふいに話しかけられたとき、とっさにどうなりますか？',
      'कसैले अचानक अङ्ग्रेजीमा सामान्य प्रश्न सोध्यो भने त्यो पलमा के हुन्छ?',
      '如果有人突然用英语随口问你一个问题，那一刻你会怎样？',
      '누군가 갑자기 영어로 가벼운 질문을 건네면 그 순간 어떤가요?',
    ],
    options: [
      {
        id: 'r1',
        score: 1,
        weights: { foundation: 2, socialStart: 1 },
        text: [
          'I freeze up or hesitate because I worry about saying it wrong.',
          '間違えるのが気になって固まってしまい、声が出ない。',
          'गल्ती होला कि भनेर अड्किन्छु र बोल्न हिचकिचाउँछु।',
          '怕说错，一下子卡住说不出口。',
          '틀릴까 봐 걱정돼서 얼어붙거나 말문이 막혀요.',
        ],
      },
      {
        id: 'r2',
        score: 2,
        weights: { socialStart: 3 },
        text: [
          'I manage a short one- or two-word answer, then run out of things to say.',
          'ひとこと・ふたことは返せるけれど、その先が続かない。',
          'एक-दुई शब्दमा उत्तर दिन्छु, तर कुरा अगाडि बढाउन सक्दिनँ।',
          '能答一两个词，但接下来就不知道怎么接话了。',
          '짧게 한두 마디는 답하지만 그다음에 할 말이 막혀요.',
        ],
      },
      {
        id: 'r3',
        score: 3,
        weights: { socialFlow: 3 },
        text: [
          'I can answer clearly, though I translate in my head or sound stiffer than I want.',
          '言いたいことは伝えられるが、頭で訳したり教科書っぽくなったりする。',
          'स्पष्ट जवाफ दिन सक्छु, तर मनमनै अनुवाद गर्दा अलि औपचारिक सुनिन्छ।',
          '能说清楚意思，但会在脑子里翻译，听起来有点像课本。',
          '뜻은 전할 수 있지만 머릿속으로 번역하거나 조금 딱딱하게 들려요.',
        ],
      },
      {
        id: 'r4',
        score: 4,
        weights: { application: 3 },
        text: [
          'I reply naturally and keep the back-and-forth moving without overthinking.',
          '構えすぎず自然に返せて、そのまま会話を広げられる。',
          'धेरै नसोची स्वाभाविक रूपमा जवाफ दिएर कुराकानी अघि बढाउन सक्छु।',
          '能自然回应，不用反复琢磨就能把来回对话接下去。',
          '크게 고민하지 않고 자연스럽게 답하며 대화를 이어 갈 수 있어요.',
        ],
      },
    ],
  },
  {
    id: 'pronunciation',
    dimension: 'rhythm',
    tag: ['Sound & rhythm', '発音とリズム', 'उच्चारण र लय', '语音节奏', '발음과 리듬'],
    prompt: [
      'How does speaking English out loud actually feel in your mouth?',
      '英語を声に出して話すとき、口やリズムの感覚はどうですか？',
      'अङ्ग्रेजी स्वर निकालेर बोल्दा तपाईंलाई कस्तो अनुभव हुन्छ?',
      '把英语大声说出来时，你的口腔和语调感觉如何？',
      '영어를 소리 내어 말할 때 입과 리듬 감각은 어떤 편인가요?',
    ],
    options: [
      {
        id: 'p1',
        score: 1,
        weights: { foundation: 3 },
        text: [
          'Unfamiliar — many English sounds feel awkward to form aloud.',
          '英語特有の音やリズムにまだ慣れておらず、声に出すとぎこちない。',
          'धेरै अङ्ग्रेजी ध्वनिहरू उच्चारण गर्न अझै असहज लाग्छ।',
          '不太适应，很多英语发音张口说出来觉得别扭。',
          '아직 낯설어서 영어 소리를 입으로 내는 게 어색해요.',
        ],
      },
      {
        id: 'p2',
        score: 2,
        weights: { foundation: 1, socialStart: 2 },
        text: [
          'Okay for short phrases, though longer sentences make me stumble or slow down.',
          '短いフレーズなら言えるが、長くなるとつっかえたり途切れたりする。',
          'छोटा वाक्य ठीकै लाग्छन्, तर लामो वाक्यमा अड्किन्छु।',
          '短句还行，一到长句就容易磕巴或放慢速度。',
          '짧은 표현은 괜찮지만 문장이 길어지면 더듬거나 끊겨요.',
        ],
      },
      {
        id: 'p3',
        score: 3,
        weights: { socialFlow: 3 },
        text: [
          'People generally understand me, though I want smoother rhythm and natural stress.',
          '相手には伝わるけれど、もっと自然なリズムや抑揚で話したい。',
          'मानिसहरूले बुझ्छन्, तर अझ स्वाभाविक लय र प्रवाह चाहन्छु।',
          '别人大多能听懂，但我想说得更有节奏感和自然重音。',
          '상대가 대체로 이해하지만 더 부드러운 리듬과 억양을 원해요.',
        ],
      },
      {
        id: 'p4',
        score: 4,
        weights: { application: 3 },
        text: [
          'Steady and comfortable even across longer explanations or discussions.',
          '少し長い説明や議論でも、落ち着いたリズムで話せる。',
          'लामो व्याख्या वा छलफलमा पनि मेरो बोली स्थिर र सहज रहन्छ।',
          '即使做较长的解释或讨论，节奏也很稳很顺。',
          '긴 설명이나 토론에서도 안정적이고 편안하게 말해요.',
        ],
      },
    ],
  },
  {
    id: 'phrasing',
    dimension: 'nuance',
    tag: ['Phrasing', '表現の選び方', 'अभिव्यक्ति', '表达选择', '표현 감각'],
    prompt: [
      'When you want to express a thought in English, what gets in the way most?',
      '英語で言いたいことを表現するとき、いちばん壁になりやすいのはどれですか？',
      'अङ्ग्रेजीमा आफ्नो कुरा राख्न खोज्दा सबैभन्दा बढी के कुराले रोक्छ?',
      '想用英语表达想法时，最常卡住你的是哪一点？',
      '영어로 생각을 말하려 할 때 가장 자주 걸리는 부분은 무엇인가요?',
    ],
    options: [
      {
        id: 'w1',
        score: 1,
        weights: { foundation: 3 },
        text: [
          'I am still building basic everyday words and simple sentence patterns.',
          '基本的な単語や、シンプルな文の形をこれから身につける段階。',
          'म अझै आधारभूत शब्द र सरल वाक्य बनाउने चरणमा छु।',
          '我还在积累基础日常词汇和简单句型。',
          '기초 일상 단어와 간단한 문장 틀을 익히는 단계예요.',
        ],
      },
      {
        id: 'w2',
        score: 2,
        weights: { socialStart: 3 },
        text: [
          'I recognize words when reading, yet the natural everyday phrase won’t come out in speech.',
          '読めばわかる単語が多いのに、話すときに自然な一言が出てこない。',
          'पढ्दा शब्द चिन्छु, तर बोल्दा स्वाभाविक वाक्यांश फुर्दैन।',
          '阅读时都认识，但一开口就是想不起最自然的日常说法。',
          '읽으면 아는 단어인데 막상 말할 때 자연스러운 표현이 안 떠올라요.',
        ],
      },
      {
        id: 'w3',
        score: 3,
        weights: { socialFlow: 3 },
        text: [
          'I can get my point across, yet softening requests, disagreeing politely, or humor feels tricky.',
          '用件は伝えられるが、丁寧な断り方・クッション言葉・軽い冗談などニュアンスが難しい。',
          'कुरा बुझाउन सक्छु, तर नम्र अनुरोध, असहमति वा हल्का ठट्टामा सही टोन मिलाउन गाह्रो हुन्छ।',
          '意思能表达，但委婉请求、礼貌反对或开玩笑的分寸感还拿捏不准。',
          '핵심은 전하지만 부드러운 부탁, 정중한 반대, 유머 같은 뉘앙스가 어려워요.',
        ],
      },
      {
        id: 'w4',
        score: 4,
        weights: { application: 3 },
        text: [
          'Everyday speech feels fine — I want sharper structure for exams, interviews, writing, or work.',
          '日常表現は困らない。試験・面接・プレゼン・ライティングなど目的に特化して磨きたい。',
          'दैनिक कुराकानी सहज छ — अब परीक्षा, अन्तर्वार्ता, लेखन वा कामका लागि निखार चाहन्छु।',
          '日常交流没问题，我想在考试、面试、写作或职场表达上更精准。',
          '일상 표현은 괜찮고 시험, 면접, 글쓰기, 업무에 맞는 정교한 표현을 원해요.',
        ],
      },
    ],
  },
  {
    id: 'situation',
    dimension: 'speaking',
    tag: ['Real life', '今の場面', 'वास्तविक परिस्थिति', '现实场景', '실제 상황'],
    prompt: [
      'Which situation feels like your clearest next step right now?',
      '今の自分にとって、いちばん伸ばしたい場面はどれですか？',
      'अहिलेका लागि तपाईंको अर्को स्पष्ट कदम कुन परिस्थिति जस्तो लाग्छ?',
      '下面哪种场景最像你当下最想迈出的下一步？',
      '지금 나에게 가장 분명한 다음 단계로 느껴지는 상황은 무엇인가요?',
    ],
    options: [
      {
        id: 's1',
        score: 1,
        weights: { foundation: 3 },
        text: [
          'Getting comfortable with letters, sounds, and speaking basic lines aloud with zero pressure.',
          '文字と音に慣れ、プレッシャーなしで短い英語を声に出せるようになること。',
          'अक्षर, ध्वनि र सरल वाक्यहरू बिना दबाब स्वर निकालेर बोल्ने बानी बसाल्नु।',
          '熟悉字母和发音，毫无压力地大声说出基本句子。',
          '알파벳과 소리에 익숙해지고 부담 없이 기본 문장을 소리 내어 말해 보는 것.',
        ],
      },
      {
        id: 's2',
        score: 2,
        weights: { socialStart: 3 },
        text: [
          'Everyday moments — greetings, ordering coffee, small talk, and asking for help.',
          '挨拶、カフェでの注文、ちょっとした雑談、助けを求めるなどの日常シーン。',
          'दैनिक पलहरू — हाई-हेल्लो, कफी अर्डर, सामान्य गफगाफ र मद्दत माग्ने।',
          '日常片刻——打招呼、点咖啡、轻松寒暄和开口求助。',
          '일상 순간들 — 인사, 카페 주문, 가벼운 스몰톡, 도움 요청하기.',
        ],
      },
      {
        id: 's3',
        score: 3,
        weights: { socialFlow: 3 },
        text: [
          'Deeper conversations — sharing opinions, telling stories, friendships, and workplace talk.',
          '意見を伝える、体験を語る、友人関係や職場での自然なやりとり。',
          'गहिरो कुराकानी — विचार राख्ने, कथा सुनाउने, मित्रता र कार्यस्थलको संवाद।',
          '更深入的交流——表达看法、讲故事、交朋友和职场沟通。',
          '더 깊은 대화 — 의견 나누기, 경험담 들려주기, 친구·직장 동료와의 소통.',
        ],
      },
      {
        id: 's4',
        score: 4,
        weights: { application: 3 },
        text: [
          'Structured goals — IELTS, TOEIC, job interviews, presentations, or deeper reading & writing.',
          'IELTS・TOEIC・英語面接・プレゼン・精読やライティングなどの実践目標。',
          'लक्षित तयारी — IELTS, TOEIC, जागिरको अन्तर्वार्ता, प्रस्तुति वा पठन-लेखन।',
          '专项实战目标——IELTS、TOEIC、求职面试、演讲或深度读写。',
          '구체적인 목표 — IELTS, TOEIC, 영어 면접, 발표, 깊이 있는 읽기·쓰기.',
        ],
      },
    ],
  },
  {
    id: 'goal',
    dimension: 'nuance',
    tag: ['Your goal', '目指す姿', 'तपाईंको लक्ष्य', '你的目标', '나의 목표'],
    prompt: [
      'A few months from now, what would feel like a genuine win for you?',
      '数か月後、「できるようになった」と実感できたら一番うれしいことは何ですか？',
      'केही महिनापछि के हासिल हुँदा तपाईंलाई साँचो जित जस्तो लाग्नेछ?',
      '几个月后，做到哪件事会让你觉得真的很有成就感？',
      '몇 달 뒤 어떤 변화가 생기면 진짜 해냈다는 기분이 들까요?',
    ],
    options: [
      {
        id: 'g1',
        score: 1,
        weights: { foundation: 3 },
        text: [
          'Hearing English sounds clearly and feeling relaxed saying short sentences aloud.',
          '英語の音がクリアに聞こえ、短い文をリラックスして声に出せるようになる。',
          'अङ्ग्रेजी ध्वनि स्पष्ट सुनेर छोटा वाक्य आरामसँग बोल्न सक्नु।',
          '能听清英语发音，放松地大声说出简短句子。',
          '영어 소리가 또렷하게 들리고 짧은 문장을 편하게 소리 내어 말할 수 있는 것.',
        ],
      },
      {
        id: 'g2',
        score: 2,
        weights: { socialStart: 3 },
        text: [
          'Handling real everyday conversations smoothly without freezing or switching back.',
          '日常のやりとりで固まらず、その場で自然に会話をやり切れるようになる。',
          'दैनिक कुराकानीमा नअड्की सहजै संवाद पूरा गर्न सक्नु।',
          '面对真实的日常对话不再卡壳，能自然聊下去。',
          '실제 일상 대화에서 얼어붙지 않고 매끄럽게 대화를 이어 가는 것.',
        ],
      },
      {
        id: 'g3',
        score: 3,
        weights: { socialFlow: 3 },
        text: [
          'Sounding warm, natural, and genuinely like myself in friendships, travel, or work.',
          '友人との時間・旅先・職場で、自分らしい温度感と自然な英語で話せるようになる。',
          'साथीभाइ, यात्रा वा काममा आफ्नै शैलीमा न्यानो र स्वाभाविक अङ्ग्रेजी बोल्न सक्नु।',
          '在朋友相处、旅行或工作中，说出温和、自然、像自己本人的英语。',
          '친구, 여행, 직장 속에서 따뜻하고 나다운 자연스러운 영어로 말하는 것.',
        ],
      },
      {
        id: 'g4',
        score: 4,
        weights: { application: 3 },
        text: [
          'Performing with clarity and confidence in an exam, interview, presentation, or written work.',
          '試験・面接・プレゼン・文章作成の場で、確かな構成力と自信を持って力を発揮する。',
          'परीक्षा, अन्तर्वार्ता, प्रस्तुति वा लेखनमा स्पष्टता र आत्मविश्वासका साथ प्रदर्शन गर्नु।',
          '在考试、面试、演讲或写作中清晰自信地发挥实力。',
          '시험, 면접, 발표, 글쓰기에서 명확하고 자신 있게 실력을 발휘하는 것.',
        ],
      },
    ],
  },
]

const TRACKS = {
  foundation: {
    id: 'foundation',
    art: 'foundation',
    tintClass: 'ah-option--foundation',
    name: ['Level Zero', 'レベルゼロ', 'लेभल जिरो', '零基础阶段', '레벨 제로'],
    headline: [
      'Start with sound, rhythm, and speaking aloud without pressure.',
      'まずは音とリズムに慣れ、気楽に声に出すところから。',
      'बिना दबाब ध्वनि, लय र स्वर निकालेर बोल्ने अभ्यासबाट सुरु गर्नुहोस्।',
      '从声音、节奏和毫无压力地大声开口开始。',
      '부담 없이 소리와 리듬, 소리 내어 말하기부터 시작해 보세요.',
    ],
    summary: [
      'Your reflection points to building ear comfort and mouth familiarity first. Level Zero guides you through English letters, sounds, listening rhythm, and tongue twisters before full conversations.',
      'まずは「音を聞き分ける感覚」と「口を動かす慣れ」をつくるのが近道です。レベルゼロでは文字・発音・聞き取り・早口言葉を通して、会話の土台をやさしく整えます。',
      'तपाईंको आत्म-मूल्याङ्कनले पहिले कान र बोलीको सहजता निर्माण गर्न देखाउँछ। लेभल जिरोले अक्षर, ध्वनि, सुनाइ र उच्चारण अभ्यासबाट बलियो आधार तयार गर्छ।',
      '你的自我评估显示，先建立听音熟悉感和开口肌肉记忆会最顺手。零基础阶段会带你循序练习字母、发音、听觉节奏与绕口令。',
      '지금은 영어 소리에 귀를 열고 입을 먼저 푸는 것이 가장 좋은 시작점이에요. 레벨 제로에서 알파벳, 발음, 듣기 리듬, 텅 트위스터로 기초를 다져 보세요.',
    ],
    primaryHref: '#/courses?foundation',
    primaryActionKey: 'exploreLevelZero',
    secondaryHref: '#/lesson/01/study',
    secondaryActionKey: 'tryFreeGreeting',
  },
  socialStart: {
    id: 'socialStart',
    art: 'social',
    tintClass: 'ah-option--social',
    name: ['Social Fluency', '日常のやりとり', 'सोसल फ्लुएन्सी', '日常交流', '일상 회화'],
    headline: [
      'Turn what you already know into natural everyday conversation.',
      '知っている英語を、「とっさに口から出る日常会話」に変えていく段階です。',
      'तपाईंले पहिले नै जानेको अङ्ग्रेजीलाई स्वाभाविक दैनिक संवादमा बदल्नुहोस्।',
      '把你已经认识的英语，练成脱口而出的日常对话。',
      '이미 알고 있는 영어를 자연스러운 일상 대화로 바꿔 갈 시점이에요.',
    ],
    summary: [
      'You catch familiar words and can get started, yet real-time phrasing still stalls. Start with free Chapter 01 (Greetings) to listen, echo studio voices, and rehearse everyday exchanges step by step.',
      '知っている言葉はあるのに会話になると止まってしまう段階です。まずは無料の「第1章 あいさつ」から、スタジオ音声を聞いて声に出し、掛け合いリハーサルまで試してみてください。',
      'तपाईं शब्दहरू चिन्नुहुन्छ तर वास्तविक कुराकानीमा अड्किनुहुन्छ। निःशुल्क अध्याय ०१ (Greetings) बाट सुन्ने, दोहोर्‍याउने र संवाद रिहर्सल गर्ने अभ्यास सुरु गर्नुहोस्।',
      '你已经能听懂不少熟悉词，但真实对话里还容易卡壳。建议先从免费的第 01 章（打招呼）开始，听原声、跟读并一步步场景排练。',
      '아는 단어는 있지만 막상 대화에서 멈칫하는 단계예요. 무료 챕터 01(인사)부터 원어민 음성을 듣고 따라 말하며 장면 리허설로 감각을 익혀 보세요.',
    ],
    primaryHref: '#/lesson/01/study',
    primaryActionKey: 'tryFreeGreeting',
    secondaryHref: '#/courses?social',
    secondaryActionKey: 'exploreSocial',
  },
  socialFlow: {
    id: 'socialFlow',
    art: 'social',
    tintClass: 'ah-option--social',
    name: ['Social Fluency', '日常のやりとり', 'सोसल फ्लुएन्सी', '日常交流', '일상 회화'],
    headline: [
      'Move past textbook answers into warm, natural flow and nuance.',
      '教科書どおりの返答から一歩進み、自然な流れとニュアンスを磨く段階です。',
      'पाठ्यपुस्तक शैलीभन्दा माथि उठेर न्यानो र स्वाभाविक संवाद प्रवाह बनाउनुहोस्।',
      '告别生硬的课本式回答，练出自然流畅的语感与分寸。',
      '교과서식 답변을 넘어 따뜻하고 자연스러운 흐름과 뉘앙스를 다듬을 때예요.',
    ],
    summary: [
      'You already follow everyday English and make yourself understood. Social Fluency helps you sound genuinely like yourself — from keeping conversations alive and softening requests to workplace talk and humor.',
      'すでに日常英語の土台があり、言いたいことは伝えられる状態です。日常のやりとり（全145章）と語彙コースで、会話を広げる返し・クッション表現・仕事や友人との自然な温度感を仕上げていけます。',
      'तपाईं दैनिक अङ्ग्रेजी बुझ्न र बुझाउन सक्नुहुन्छ। सोसल फ्लुएन्सीले संवाद जोडिराख्ने, नम्रता मिलाउने र कार्यस्थल वा मित्रतामा आफ्नै स्वाभाविक शैली बनाउन मद्दत गर्छ।',
      '你已经具备不错的日常交流基础。日常交流全套课程与主题词汇会帮你练就延续对话、委婉表达、职场沟通与轻松幽默的真实语感。',
      '이미 일상 영어의 기본기를 갖추고 있어요. 일상 회화 145개 챕터와 주제별 어휘로 대화 이어가기, 부드러운 표현, 직장과 친구 사이의 자연스러운 톤을 완성해 보세요.',
    ],
    primaryHref: '#/courses?social',
    primaryActionKey: 'exploreSocial',
    secondaryHref: '#/lesson/146/study',
    secondaryActionKey: 'openVocab',
  },
  application: {
    id: 'application',
    art: 'application',
    tintClass: 'ah-option--application',
    name: ['Application', '実践', 'एप्लिकेसन', '实战应用', '실전'],
    headline: [
      'Put your English to work on exams, interviews, reading, and writing.',
      '確かな土台を活かして、試験・面接・プレゼン・読解と執筆へ進む段階です。',
      'आफ्नो बलियो आधारलाई परीक्षा, अन्तर्वार्ता, पठन र लेखनमा प्रयोग गर्नुहोस्।',
      '把稳固的英语基础投入到考试、面试、深度阅读与写作实战中。',
      '탄탄한 기본기를 바탕으로 시험, 면접, 발표, 읽기·쓰기 실전에 도전해 보세요.',
    ],
    summary: [
      'Your reflection shows steady comfort across everyday listening and speaking. Explore Application courses — IELTS, TOEIC, Job Interviews, Presentations, Reading, and Writing — to sharpen precision for your exact goal.',
      '日常の聞き取り・発話ともに落ち着いた手応えがあります。実践コース（IELTS・TOEIC・英語面接・プレゼン・リーディング・ライティング）から、今の目的に合うトラックを選んでみてください。',
      'दैनिक सुनाइ र बोलाइमा तपाईंको सहजता बलियो देखिन्छ। आफ्नो लक्ष्यअनुसार IELTS, TOEIC, अन्तर्वार्ता, प्रस्तुति वा पठन-लेखनका एप्लिकेसन कोर्सहरू हेर्नुहोस्।',
      '你在日常听说上已经比较从容。可以直接浏览实战应用课程——IELTS、TOEIC、求职面试、演讲、阅读与写作——针对具体目标精进。',
      '일상 듣기와 말하기 모두 안정적인 편이에요. IELTS, TOEIC, 면접, 발표, 읽기·쓰기 등 목표에 맞는 실전 코스를 둘러보세요.',
    ],
    primaryHref: '#/courses?application',
    primaryActionKey: 'exploreApplication',
    secondaryHref: '#/lesson/01/study',
    secondaryActionKey: 'tryFreeGreeting',
  },
}

const FOCUS_TIPS = {
  listening: [
    'Play one short real conversation at normal speed first without looking at the text, then replay once with the transcript to notice how words link together.',
    'まずは文字を見ずに短い会話を1回聞き、そのあとスクリプトを見ながら聞き直して「音のつながり」を確かめてみてください。',
    'पहिले पाठ नहेरी छोटो संवाद सामान्य गतिमा सुन्नुहोस्, अनि पाठ हेर्दै फेरि सुनेर शब्दहरू कसरी जोडिन्छन् ध्यान दिनुहोस्।',
    '先不看文字按原速听一遍短对话，再对照文本重听一次，留意词与词之间是怎么连读的。',
    '먼저 대본 없이 짧은 대화를 원속도로 한 번 듣고, 다시 대본과 함께 들으며 소리가 이어지는 부분을 느껴 보세요.',
  ],
  speaking: [
    'Pick just two everyday phrases today and say each out loud three times as if answering a real friend — speed matters less than getting the words out smoothly.',
    '今日は日常フレーズを2つだけ選び、目の前の友人に返すつもりで3回声に出してみてください。速さより「すぐ口から出す」感覚が効きます。',
    'आज केवल दुईवटा दैनिक वाक्यांश छान्नुहोस् र वास्तविक साथीलाई जवाफ दिएझैँ तीन पटक स्वर निकालेर बोल्नुहोस्।',
    '今天只挑两句日常表达，像真的在回复朋友一样大声说三遍——比起语速，顺口说出来更重要。',
    '오늘 딱 두 문장만 골라 실제 친구에게 답하듯 세 번 소리 내어 말해 보세요. 속도보다 입에서 바로 나오는 감각이 중요해요.',
  ],
  rhythm: [
    'Echo one short sentence right after the studio voice, matching the rises, pauses, and stressed words rather than pronouncing every syllable separately.',
    'スタジオ音声のすぐあとを追って、単語ひとつずつではなく「強弱と間のリズム」を丸ごとまねして声に出してみてください。',
    'स्टुडियो आवाजको लगत्तै एउटा छोटो वाक्य दोहोर्‍याउनुहोस् — हरेक अक्षर होइन, जोड र लयलाई जस्ताको तस्तै पछ्याउनुहोस्।',
    '紧跟着录音室原声复读一句短话，模仿整句的重音、停顿和起伏，而不是逐字生硬地读。',
    '스튜디오 음성을 바로 따라 하며 단어 하나하나보다 문장 전체의 강세와 멈춤, 리듬을 그대로 흉내 내 보세요.',
  ],
  nuance: [
    'Next time you study a scene, notice how speakers soften a reply or hand the conversation back with a short follow-up question — try borrowing one pattern aloud.',
    '次に会話シーンを見るとき、相手へのクッション言葉や「聞き返しのひと言」に注目して、ひとつだけ自分の口で試してみてください。',
    'अर्को पटक संवाद हेर्दा वक्ताले कुरा कसरी नरम बनाउँछन् वा सानो प्रश्न फर्काएर संवाद जोड्छन् ध्यान दिनुहोस् र एउटा शैली प्रयोग गर्नुहोस्।',
    '下次看场景对话时，留意说话人怎么用缓和语气或反问把对话接下去，挑一种说法大声借用一次。',
    '다음에 장면을 볼 때 화자가 말을 부드럽게 넘기거나 짧은 되묻기로 대화를 잇는 방식을 눈여겨보고 한 가지만 따라 써 보세요.',
  ],
}

export function selfAssessmentCopy(lang = 'en') {
  const index = Math.max(0, LOCALES.indexOf(lang))
  const out = {}
  for (const [key, value] of Object.entries(UI_STRINGS)) {
    out[key] = value[index] ?? value[0]
  }
  return out
}

export function localizedQuestions(lang = 'en') {
  return QUESTIONS.map((q) => ({
    id: q.id,
    dimension: q.dimension,
    tag: pick(q.tag, lang),
    prompt: pick(q.prompt, lang),
    options: q.options.map((opt) => ({
      id: opt.id,
      score: opt.score,
      text: pick(opt.text, lang),
    })),
  }))
}

export function localizedTrack(trackId, lang = 'en') {
  const track = TRACKS[trackId] ?? TRACKS.socialStart
  const copy = selfAssessmentCopy(lang)
  return {
    id: track.id,
    art: track.art,
    tintClass: track.tintClass,
    name: pick(track.name, lang),
    headline: pick(track.headline, lang),
    summary: pick(track.summary, lang),
    primaryHref: track.primaryHref,
    primaryLabel: copy[track.primaryActionKey],
    secondaryHref: track.secondaryHref,
    secondaryLabel: copy[track.secondaryActionKey],
  }
}

export function evaluateSelfAssessment(answers = {}, lang = 'en') {
  const tally = { foundation: 0, socialStart: 0, socialFlow: 0, application: 0 }
  const dimBuckets = { listening: [], speaking: [], rhythm: [], nuance: [] }

  for (const q of QUESTIONS) {
    const chosenId = answers[q.id]
    const option = q.options.find((o) => o.id === chosenId)
    if (!option) return null
    for (const [track, weight] of Object.entries(option.weights)) {
      tally[track] += weight
    }
    dimBuckets[q.dimension].push(option.score)
  }

  const order = ['socialStart', 'socialFlow', 'foundation', 'application']
  const trackId = [...order].sort((a, b) => tally[b] - tally[a])[0]

  const scores = {}
  for (const dim of DIMENSIONS) {
    const vals = dimBuckets[dim.id]
    const avg = vals.reduce((s, n) => s + n, 0) / Math.max(1, vals.length)
    scores[dim.id] = Math.round(avg * 10) / 10
  }

  // Pick the learner's calmest top focus: lowest self-rated dimension
  const lowestDim = [...DIMENSIONS].sort((a, b) => scores[a.id] - scores[b.id])[0].id
  const copy = selfAssessmentCopy(lang)

  const dimensions = DIMENSIONS.map((dim) => {
    const score = scores[dim.id]
    const bandIndex = Math.min(3, Math.max(0, Math.round(score) - 1))
    return {
      id: dim.id,
      label: pick(dim.label, lang),
      score,
      percent: Math.round(((score - 0.5) / 3.5) * 100),
      bandLabel: copy.bandLabels[bandIndex],
    }
  })

  return {
    trackId,
    track: localizedTrack(trackId, lang),
    scores,
    dimensions,
    focusId: lowestDim,
    focusTip: pick(FOCUS_TIPS[lowestDim], lang),
  }
}

const VALID_DATE = /^\d{4}-\d{2}-\d{2}$/
const VALID_TRACKS = new Set(Object.keys(TRACKS))
const VALID_OPTIONS = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, new Set(q.options.map((o) => o.id))]),
)

function cleanAnswers(raw) {
  if (!raw || typeof raw !== 'object') return null
  const out = {}
  for (const q of QUESTIONS) {
    const val = raw[q.id]
    if (typeof val !== 'string' || !VALID_OPTIONS[q.id].has(val)) return null
    out[q.id] = val
  }
  return out
}

function cleanHistoryEntry(entry) {
  if (!entry || typeof entry !== 'object') return null
  if (typeof entry.date !== 'string' || !VALID_DATE.test(entry.date)) return null
  if (!VALID_TRACKS.has(entry.trackId)) return null
  return { date: entry.date, trackId: entry.trackId }
}

export function parseSelfAssessment(raw) {
  if (typeof raw !== 'string' || raw.length > 4800) return null
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || parsed.v !== 1) return null
    const answers = cleanAnswers(parsed.answers)
    if (!answers) return null
    const date = typeof parsed.date === 'string' && VALID_DATE.test(parsed.date) ? parsed.date : null
    const evaluated = evaluateSelfAssessment(answers, 'en')
    const trackId = VALID_TRACKS.has(parsed.trackId) ? parsed.trackId : evaluated?.trackId
    if (!date || !trackId) return null
    const history = Array.isArray(parsed.history)
      ? parsed.history.map(cleanHistoryEntry).filter(Boolean).slice(-12)
      : [{ date, trackId }]
    return { v: 1, date, answers, trackId, history }
  } catch {
    return null
  }
}

export function saveSelfAssessment(previousRaw, answers, date) {
  const cleaned = cleanAnswers(answers)
  if (!cleaned || typeof date !== 'string' || !VALID_DATE.test(date)) return null
  const result = evaluateSelfAssessment(cleaned, 'en')
  if (!result) return null
  const prev = parseSelfAssessment(previousRaw)
  const prevHistory = prev?.history ?? []
  const deduped = prevHistory.filter((item) => item.date !== date)
  const history = [...deduped, { date, trackId: result.trackId }].slice(-12)
  return JSON.stringify({
    v: 1,
    date,
    answers: cleaned,
    trackId: result.trackId,
    history,
  })
}
