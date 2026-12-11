import { useEffect, useState } from 'react'
import { useLanguage } from './Language'
import { speak, stopSpeech } from './social-fluency/lib/speech'
import './conversation-principles.css'

const UI_COPY = {
  en: {
    back: 'Back to Learn',
    eyebrow: 'OPTIONAL GUIDE · SOCIAL FLUENCY',
    title: 'Conversation Principles',
    intro: 'You cannot script real small talk. Keep these eight habits in mind so everyday exchanges feel natural, mutual, and easy to step out of.',
    quickJump: 'Jump to a principle',
    exampleLabel: 'In real life',
    keepInMind: 'Keep in mind',
    listen: 'Listen',
    vocabNext: 'Chapter 146 · Vocabulary · 78 topics',
  },
  ja: {
    back: '学習コースへ',
    eyebrow: '任意ガイド · 日常のやりとり',
    title: '会話の原則',
    intro: '雑談や日常会話に決まった台本はありません。この8つの考え方を押さえておくと、無理なく話し始め、気持ちよく終えられます。',
    quickJump: '原則へ移動',
    exampleLabel: '会話の例',
    keepInMind: 'ポイント',
    listen: '音声を聞く',
    vocabNext: '第146課 · 語彙 · 78テーマ',
  },
  ne: {
    back: 'सिक्ने बाटोमा फर्कनुहोस्',
    eyebrow: 'ऐच्छिक गाइड · SOCIAL FLUENCY',
    title: 'कुराकानीका सिद्धान्तहरू',
    intro: 'सामान्य कुराकानीको कुनै निश्चित स्क्रिप्ट हुँदैन। यी आठ सरल बानीहरू ध्यानमा राख्नुभयो भने दैनिक कुराकानी स्वाभाविक र सहज हुन्छ।',
    quickJump: 'सिद्धान्तमा जानुहोस्',
    exampleLabel: 'व्यावहारिक उदाहरण',
    keepInMind: 'ध्यान दिनुपर्ने कुरा',
    listen: 'सुन्नुहोस्',
    vocabNext: 'अध्याय 146 · Vocabulary · 78 topics',
  },
  zh: {
    back: '返回学习路径',
    eyebrow: '选读指南 · SOCIAL FLUENCY',
    title: '日常对话原则',
    intro: '真实的闲聊无法靠背脚本完成。记住这八个简单的习惯，让日常交流更自然、有来有往，也更容易体面收尾。',
    quickJump: '跳转到原则',
    exampleLabel: '真实说法',
    keepInMind: '记住一点',
    listen: '朗读',
    vocabNext: '第146章 · Vocabulary · 78 topics',
  },
  ko: {
    back: '학습 경로로 돌아가기',
    eyebrow: '선택 가이드 · SOCIAL FLUENCY',
    title: '대화의 원칙',
    intro: '일상적인 스몰토크는 대본으로 외울 수 없습니다. 이 여덟 가지 원칙만 기억하면 대화가 훨씬 자연스럽고 부담 없어집니다.',
    quickJump: '원칙 바로가기',
    exampleLabel: '실제 표현',
    keepInMind: '기억할 점',
    listen: '듣기',
    vocabNext: '146장 · Vocabulary · 78 topics',
  },
}

export const CONVERSATION_PRINCIPLES = [
  {
    id: 'read-the-moment',
    number: '01',
    shortLabel: {
      en: 'Read the moment',
      ja: 'タイミングを見る',
      ne: 'समय बुझ्नुहोस्',
      zh: '看清时机',
      ko: '타이밍 살피기',
    },
    title: {
      en: 'Read the moment first',
      ja: 'まず、話しかけてよい場面かを見る',
      ne: 'पहिले सही समय र अवस्था बुझ्नुहोस्',
      zh: '先看时机，再开口',
      ko: '먼저 말을 걸어도 좋은 순간인지 살피기',
    },
    rule: {
      en: 'Choose a moment that gives the other person an easy choice.',
      ja: '相手が話すかどうかを自然に選べるタイミングを選ぶ。',
      ne: 'अर्को व्यक्तिलाई कुरा गर्ने वा नगर्ने सहज विकल्प मिल्ने समय रोज्नुहोस्।',
      zh: '挑一个对方可以轻松回应、也可以轻松婉拒的时机。',
      ko: '상대가 편하게 응하거나 거절할 수 있는 순간을 고르세요.',
    },
    body: {
      en: 'Standing nearby does not always mean someone is free to chat. Notice whether they are waiting and looking around, or focused on headphones, work, or a rush. Waiting or saying nothing is also a good decision.',
      ja: 'すぐそばにいても、話せる状態とは限りません。開始を待って周りを見ているのか、イヤホンや作業に集中しているのかを見て判断します。話しかけない選択も立派な判断です。',
      ne: 'छेउमा हुनुको अर्थ सधैं कुरा गर्न खाली हुनु होइन। व्यक्ति कुरेर वरिपरि हेर्दै छन् कि हेडफोन लगाएर वा काममा व्यस्त छन्, त्यो याद गर्नुहोस्। नबोल्नु पनि सही निर्णय हुन सक्छ।',
      zh: '离得近不代表对方有空聊天。留意对方是在放松等待、环顾四周，还是戴着耳机、忙着做事或赶时间。选择不打扰同样是好判断。',
      ko: '가까이 있다고 해서 항상 대화할 여유가 있는 것은 아닙니다. 여유롭게 기다리는지, 이어폰을 끼고 집중하거나 바쁜지 먼저 살피세요. 말을 걸지 않는 것도 좋은 선택입니다.',
    },
    examples: [
      {
        speaker: 'You',
        en: 'Is this your first time at this workshop?',
        note: {
          en: 'Waiting in the same room before class begins.',
          ja: 'ワークショップ開始前に同じ部屋で待っているとき。',
          ne: 'कार्यक्रम सुरु हुनुअघि सँगै कुरिरहेको बेला।',
          zh: '活动开始前一起在教室里等待时。',
          ko: '워크숍 시작 전 같은 공간에서 기다릴 때.',
        },
      },
    ],
    tip: {
      en: 'Headphones, a laptop, or a brief answer are clues about timing, not proof that someone dislikes you.',
      ja: 'イヤホンや短い返事は「今は忙しい」という合図であり、嫌われている証拠ではありません。',
      ne: 'हेडफोन वा छोटो उत्तर समयको संकेत हो, तपाईंलाई मन नपराएको प्रमाण होइन।',
      zh: '戴耳机、看电脑或简短回答只是时机信号，不代表对方不喜欢你。',
      ko: '이어폰이나 짧은 대답은 타이밍의 신호일 뿐, 상대를 싫어한다는 뜻이 아닙니다.',
    },
  },
  {
    id: 'shared-context',
    number: '02',
    shortLabel: {
      en: 'Shared context',
      ja: '共通の場から話す',
      ne: 'साझा सन्दर्भ',
      zh: '从共同场景切入',
      ko: '공유된 상황 활용',
    },
    title: {
      en: 'Open from what you already share',
      ja: '今その場で共有していることから始める',
      ne: 'दुवैले देखिरहेको साझा कुराबाट सुरु गर्नुहोस्',
      zh: '从眼前共享的场景自然切入',
      ko: '지금 함께 겪고 있는 상황에서 시작하기',
    },
    rule: {
      en: 'Notice something right in front of both of you, make one short comment, and pause.',
      ja: '目の前の共通点に気づき、一言だけ添えて相手の間を待つ。',
      ne: 'दुवैको अगाडि भएको कुरा याद गर्नुहोस्, छोटो टिप्पणी गर्नुहोस् र रोकिनुहोस्।',
      zh: '聊眼前共同经历的一件小事，说一句简短的话，然后留白。',
      ko: '눈앞의 공통된 상황을 짚어 짧게 한마디 건네고 잠시 기다리세요.',
    },
    body: {
      en: 'A context-based opener is much easier to answer than a memorized line. Comment on the event, the food, the coffee line, or a talk you both just heard, and skip personal questions right away.',
      ja: '決まり文句よりも、その場の出来事に触れる一言のほうがずっと返しやすくなります。イベント、料理、並んでいる店、聞いたばかりの話などから始め、最初からプライベートに踏み込まないのが自然です。',
      ne: 'घोकेको वाक्यभन्दा त्यही ठाउँको सन्दर्भमा बोल्दा जवाफ दिन सजिलो हुन्छ। कार्यक्रम, खाना, कफी वा भर्खरै सुनेको कुराबाट सुरु गर्नुहोस्, व्यक्तिगत प्रश्नबाट होइन।',
      zh: '基于当下场景的开场白比背下来的套话好接得多。聊刚听完的分享、咖啡、活动或天气，不要一上来就问私人问题。',
      ko: '외운 멘트보다 지금 있는 장소나 행사, 음식, 방금 들은 이야기로 운을 떼는 편이 훨씬 답하기 쉽습니다. 처음부터 사적인 질문은 피하세요.',
    },
    examples: [
      {
        speaker: 'You',
        en: 'I really liked that bus-route example in the talk. What did you think?',
        note: {
          en: 'Walking out of the same presentation.',
          ja: '同じプレゼンを聞き終えて外に出るとき。',
          ne: 'एउटै प्रस्तुति सुनेर बाहिर निस्किँदा।',
          zh: '刚一起听完同一场分享走出来时。',
          ko: '같은 발표를 듣고 함께 나올 때.',
        },
      },
      {
        speaker: 'You',
        en: "I haven't tried this cafe before. Is the iced latte good?",
        note: {
          en: 'Standing in the same coffee line.',
          ja: '同じカフェの列に並んでいるとき。',
          ne: 'एउटै क्याफेको लाइनमा उभिँदा।',
          zh: '在同一家咖啡馆排队时。',
          ko: '같은 카페 줄에 서 있을 때.',
        },
      },
    ],
    tip: {
      en: 'Quick test: if the same line would make no sense in a different room, it is usually a good opener.',
      ja: '目安：別の場所に持っていくと意味が通じない一言ほど、その場に合った自然な切り出し方です。',
      ne: 'जाँच: त्यो वाक्य अर्को ठाउँमा मिल्दैन भने, त्यो यही क्षणको लागि राम्रो सुरुवात हो।',
      zh: '小检验：如果这句话换个场合就不成立，说明它很贴合当下。',
      ko: '간단한 기준: 다른 장소에서는 어색할 말일수록 지금 그 자리에 딱 맞는 좋은 첫마디입니다.',
    },
  },
  {
    id: 'give-a-handle',
    number: '03',
    shortLabel: {
      en: 'Give a handle',
      ja: 'きっかけを一つ渡す',
      ne: 'कुराको डोरी दिनुहोस्',
      zh: '递一个话头',
      ko: '대화 실마리 건네기',
    },
    title: {
      en: 'Give the other person a handle',
      ja: '相手が拾える小さな具体を一つ添える',
      ne: 'अर्को व्यक्तिलाई कुरा अगाडि बढाउने सानो आधार दिनुहोस्',
      zh: '回答时多给一个具体的小话头',
      ko: '상대가 이어갈 수 있는 구체적인 실마리 하나 주기',
    },
    rule: {
      en: 'Short answer + one true, concrete detail.',
      ja: '短い答え ＋ 本当の具体例をひとつ。',
      ne: 'छोटो उत्तर + एउटा साँचो र स्पष्ट विवरण।',
      zh: '简短回答 + 一个真实具体的细节。',
      ko: '짧은 대답 + 진짜 구체적인 디테일 하나.',
    },
    body: {
      en: 'Saying only "Fine" or "Not much" closes the door even when you want to keep talking. Adding one honest detail gives the other person something effortless to respond to without turning your answer into a speech.',
      ja: '話したい気持ちがあっても「Fine」や「Not much」だけでは会話が止まってしまいます。長い説明は必要ありません。本当の小さな出来事を一つ添えるだけで、相手は楽に返せます。',
      ne: 'कुरा गर्न मन हुँदा पनि केवल "Fine" मात्र भन्दा कुराकानी रोकिन्छ। लामो भाषण नगरी एउटा साँचो सानो कुरा थपिदिनुहोस्, ताकि अर्को व्यक्तिले सजिलै जवाफ दिन सकोस्।',
      zh: '明明想聊，却只回一句 “Fine.” 往往会把天聊死。不用长篇大论，只要补一个真实的小细节，对方就能轻松接住。',
      ko: '대화하고 싶어도 "Fine."으로만 끝내면 대화가 끊깁니다. 길게 말할 필요 없이 진짜 있었던 작은 디테일 하나만 더하면 상대가 편하게 이어갈 수 있습니다.',
    },
    examples: [
      {
        speaker: 'A',
        en: 'How was your weekend?',
      },
      {
        speaker: 'B',
        en: 'Pretty good! I tried baking sourdough and my first loaf came out like a brick.',
        note: {
          en: 'One honest detail gives A an easy, playful thread.',
          ja: '一つの具体的な失敗談が、相手にとって拾いやすい話題になる。',
          ne: 'एउटा रमाइलो विवरणले अर्को व्यक्तिलाई कुरा जोड्न सजिलो बनाउँछ।',
          zh: '一个有趣的小细节，让对方立刻有话可接。',
          ko: '재미있는 작은 경험 하나가 상대에게 쉬운 대화 주제를 열어줍니다.',
        },
      },
    ],
    tip: {
      en: 'A one-word reply is still completely fine whenever you are tired, busy, or want privacy.',
      ja: '疲れているときや急いでいるときは、一言だけで返してもまったく問題ありません。',
      ne: 'थाकेको वा हतार भएको बेला छोटो उत्तर दिनु बिल्कुलै ठीक हो।',
      zh: '累了、赶时间或不想多聊时，只回一两个词也完全没问题。',
      ko: '피곤하거나 바쁠 때는 짧게만 답해도 전혀 괜찮습니다.',
    },
  },
  {
    id: 'follow-the-thread',
    number: '04',
    shortLabel: {
      en: 'Follow the thread',
      ja: '出た話題をたどる',
      ne: 'सूत्र पछ्याउनुहोस्',
      zh: '顺着话头接',
      ko: '상대의 실마리 잇기',
    },
    title: {
      en: 'Follow the thread they offered',
      ja: '相手が出してくれた言葉から話を広げる',
      ne: 'उनीहरूले दिएको विषयलाई नै पछ्याउनुहोस्',
      zh: '顺着对方递出的细节接话，而不是连环提问',
      ko: '상대가 꺼낸 디테일을 따라가기',
    },
    rule: {
      en: 'Hear one detail, react to it, and ask or share one connected thing.',
      ja: '相手の言葉の細部を拾い、反応して、つながる一言を返す。',
      ne: 'एउटा विवरण सुन्नुहोस्, प्रतिक्रिया दिनुहोस्, अनि जोडिएको एउटा कुरा सोध्नुहोस् वा भन्नुहोस्।',
      zh: '听见一个细节，先有回应，再问或分享一件相关的事。',
      ko: '들린 디테일 하나에 반응하고, 이어지는 질문이나 경험을 하나만 더하세요.',
    },
    body: {
      en: 'Jumping from question to question ("Where are you from? What do you do? How long?") feels like an interview. Instead, stay with the detail they just shared. A warm reaction works just as well as a question.',
      ja: '「出身は？仕事は？何年目？」と質問を並べると面接のように聞こえます。相手が今話してくれた細部にそのまま乗るのがコツです。質問ではなく、ちょっとした共感や自分の体験でも十分つながります。',
      ne: 'लगातार प्रश्न सोध्नु अन्तर्वार्ता जस्तो लाग्छ। बरु उनीहरूले भर्खरै भनेको कुरामा नै प्रतिक्रिया दिनुहोस्। सधैं प्रश्न सोध्नै पर्छ भन्ने छैन।',
      zh: '不停换问题像在面试。不如留在对方刚提到的那件事上：一句自然的反应或相似经历，和提问一样有效。',
      ko: '질문을 계속 바꾸면 면접처럼 느껴집니다. 방금 상대가 꺼낸 이야기에 머물러 보세요. 질문이 아니라 공감이나 짧은 경험 공유만으로도 대화가 이어집니다.',
    },
    examples: [
      {
        speaker: 'A',
        en: 'I spent all Saturday fixing my old bike.',
      },
      {
        speaker: 'B',
        en: 'Oh nice, did you get it working? I had to swap my chain last month.',
        note: {
          en: 'Stays right on the bike instead of jumping to a new topic.',
          ja: '話題を変えず、そのまま自転車の話に反応してつなぐ。',
          ne: 'विषय नबदली साइकलकै कुरामा जोडिएको।',
          zh: '紧贴修车这件事接话，而不是生硬转话题。',
          ko: '주제를 바꾸지 않고 자전거 이야기에 자연스럽게 이어갑니다.',
        },
      },
    ],
    tip: {
      en: 'Questions are not a quota. Listening and reacting to what they actually said is what makes people feel heard.',
      ja: '質問の数にノルマはありません。言ったことをちゃんと受け止めてくれる反応が一番安心感を生みます。',
      ne: 'धेरै प्रश्न सोध्नु जरूरी छैन। उनीहरूको कुरा ध्यान दिएर सुनेको देखाउनु नै पर्याप्त हुन्छ।',
      zh: '提问没有指标，真正接住对方说的话，才让人觉得被认真倾听。',
      ko: '질문 횟수를 채울 필요는 없습니다. 상대의 말을 제대로 들었다는 반응이 가장 큰 연결감을 줍니다.',
    },
  },
  {
    id: 'share-the-floor',
    number: '05',
    shortLabel: {
      en: 'Share the floor',
      ja: '会話の余白を分け合う',
      ne: 'पालो र मौनता बाँड्नुहोस्',
      zh: '轮流表达，留出停顿',
      ko: '대화 공간 나누기',
    },
    title: {
      en: 'Share the floor and let pauses breathe',
      ja: '少しだけ自分のことも話し、間を怖がらない',
      ne: 'आफ्नो छोटो कुरा राख्नुहोस् र सानो मौनतालाई सहज मान्नुहोस्',
      zh: '也分享一点自己，别害怕短暂的停顿',
      ko: '내 이야기도 짧게 나누고, 잠시 멈춤을 두려워하지 않기',
    },
    rule: {
      en: 'Offer a brief piece of yourself, then leave room for them.',
      ja: '自分の話を短く添えたら、そこで一度相手にスペースを渡す。',
      ne: 'आफ्नो छोटो अनुभव राख्नुहोस् र अर्को व्यक्तिलाई बोल्ने ठाउँ दिनुहोस्।',
      zh: '分享一小段自己的相关经历，然后把空间留给对方。',
      ko: '내 이야기를 짧게 보탠 뒤 상대에게 말할 여백을 남겨두세요.',
    },
    body: {
      en: 'Only asking questions puts all the work on them; long monologues take the room away. Share one relatable detail of your own without trying to top their story, and let a quiet two-second pause sit comfortably.',
      ja: '質問ばかりだと相手に負担がかかり、自分の長話ばかりだと相手が入りづらくなります。相手の話を上書きしない程度に自分のことも一言添えて、数秒の静けさもそのまま受け入れて大丈夫です。',
      ne: 'प्रश्न मात्र सोध्दा अर्को व्यक्तिमा भार पर्छ, अनि लामो भाषण गर्दा बोल्ने मौका हराउँछ। सानो मिल्दोजुल्दो कुरा राख्नुहोस् र दुई सेकेन्डको शान्तिलाई सहज मान्नुहोस्।',
      zh: '只提问会让对方累，长篇独白又让人插不上话。简短分享一点自己的共鸣，不抢风头，也允许几秒安静自然存在。',
      ko: '질문만 계속하면 상대가 부담스럽고, 혼자 길게 말하면 대화가 막힙니다. 상대 이야기를 덮지 않을 만큼만 짧게 나누고, 1~2초의 침묵도 편하게 두세요.',
    },
    examples: [
      {
        speaker: 'A',
        en: 'I love coming to this park after work.',
      },
      {
        speaker: 'B',
        en: "Same. It's the quietest reset before heading home.",
        note: {
          en: 'No forced question needed. Leaving space invites A to continue or relax.',
          ja: '無理に質問をつけなくても、余白を残すことで相手が続けやすくなる。',
          ne: 'जबर्जस्ती प्रश्न नथपी खाली समय छोड्दा अर्को व्यक्तिलाई सहज हुन्छ।',
          zh: '不必强行加问句，留一点停顿反而更自然。',
          ko: '억지로 질문을 붙이지 않아도 여백이 자연스러운 다음 말을 끌어냅니다.',
        },
      },
    ],
    tip: {
      en: 'A two-second pause is not an awkward failure; often the other person is just thinking of what to add.',
      ja: '2秒の沈黙は失敗ではありません。相手が次に話すことを考えているだけのことも多いです。',
      ne: 'दुई सेकेन्डको मौनता असफलता होइन; अर्को व्यक्ति के भन्ने भनेर सोच्दै हुन सक्छ।',
      zh: '两秒的停顿不是冷场，对方往往只是在想下一句怎么接。',
      ko: '잠깐의 침묵은 어색한 실패가 아니라 상대가 다음 말을 고르는 시간일 때가 많습니다.',
    },
  },
  {
    id: 'repair-calmly',
    number: '06',
    shortLabel: {
      en: 'Repair calmly',
      ja: '聞き返しはさらっと',
      ne: 'सहज रूपमा सुधार्नुहोस्',
      zh: '听不清就自然确认',
      ko: '편하게 되묻기',
    },
    title: {
      en: 'Repair stumbles without drama',
      ja: '聞き取れなくても、詰まっても大げさにしない',
      ne: 'नबुझ्दा वा अड्किँदा नआत्तिई सहज रूपमा सोध्नुहोस्',
      zh: '听漏或卡壳时，简单点出来就好',
      ko: '못 듣거나 말이 꼬여도 담담하게 넘기기',
    },
    rule: {
      en: 'Name the exact thing you missed in one short line and keep going.',
      ja: '分からなかった部分だけを短く伝えて、そのまま続ける。',
      ne: 'नबुझेको कुरा एक छोटो वाक्यमा सोध्नुहोस् र कुराकानी अगाडि बढाउनुहोस्।',
      zh: '用一句简短的话说明没听清哪部分，然后继续。',
      ko: '놓친 부분만 짧게 짚어 묻고 그대로 이어가세요.',
    },
    body: {
      en: 'Native speakers miss words in noisy rooms and lose their train of thought every day. Do not pretend you understood or apologize for a full minute. One calm, specific repair keeps the exchange moving smoothly.',
      ja: '騒がしい場所で聞き逃したり言葉に詰まったりするのは、ネイティブでも毎日あることです。分かったふりをしたり長く謝り続けたりせず、必要な箇所だけ短く聞き返すほうが会話はスムーズに進みます。',
      ne: 'हल्ला भएको ठाउँमा शब्द छुट्नु वा सोच बिर्सनु सामान्य कुरा हो। बुझेजस्तो नाटक नगर्नुहोस् र धेरै माफी नमाग्नुहोस्। सीधा र शान्त भएर सोध्नुहोस्।',
      zh: '嘈杂环境里听漏词、突然忘词，母语者每天都会遇到。别假装听懂，也不用反复道歉，直接简短确认最自然。',
      ko: '시끄러운 곳에서 단어를 놓치거나 생각이 끊기는 건 원어민도 매일 겪습니다. 알아들은 척하거나 길게 사과하지 말고 필요한 부분만 담담하게 확인하세요.',
    },
    examples: [
      {
        speaker: 'You',
        en: "Sorry, I didn't catch the name of the cafe. What was it again?",
      },
      {
        speaker: 'You',
        en: 'Hold on, I lost my train of thought for a second.',
      },
    ],
    tip: {
      en: 'Specific repairs ("What was the name?") are much easier to answer than a vague "Sorry?"',
      ja: '漠然と「Sorry?」と繰り返すより「店名は何でしたか？」と絞るほうが相手も言い直しやすくなります。',
      ne: 'साधारण "Sorry?" भन्दा "क्याफेको नाम के भन्नुभयो?" जस्तो स्पष्ट प्रश्न सजिलो हुन्छ।',
      zh: '问具体一点（“那家店叫什么来着？”）比笼统说 “Sorry?” 更好回答。',
      ko: '막연히 "Sorry?"라고 하기보다 "카페 이름이 뭐였죠?"처럼 구체적으로 묻는 편이 답하기 쉽습니다.',
    },
  },
  {
    id: 'respect-boundaries',
    number: '07',
    shortLabel: {
      en: 'Boundaries',
      ja: '距離感と合図を守る',
      ne: 'सीमाको सम्मान',
      zh: '尊重边界与信号',
      ko: '경계와 신호 존중',
    },
    title: {
      en: 'Read engagement and respect boundaries',
      ja: '相手の反応と境界線をそのまま受け止める',
      ne: 'चासोको संकेत बुझ्नुहोस् र व्यक्तिगत सीमाको सम्मान गर्नुहोस्',
      zh: '留意投入度，尊重彼此的边界',
      ko: '상대의 반응과 경계를 존중하기',
    },
    rule: {
      en: 'Two brief answers or a topic shift is a gentle cue. Follow their lead.',
      ja: '短い返事が続いたり話題を変えられたら、無理に追わず相手に合わせて引く。',
      ne: 'लगातार छोटो उत्तर आए वा विषय बदलिए, सम्मानपूर्वक पछि हट्नुहोस्।',
      zh: '如果对方连续简短回复或转移话题，轻松顺应就好。',
      ko: '짧은 답이 이어지거나 화제를 돌리면 부드럽게 신호를 받아들이세요.',
    },
    body: {
      en: 'Look at simple patterns, not mind-reading. If someone gives two short answers and glances back at their laptop, step back warmly. And if someone declines a personal topic (or asks you one you prefer not to share), redirect cleanly with zero guilt.',
      ja: '相手の気持ちを深読みするのではなく、目に見える行動で判断します。短い返事が続いてパソコンに視線が戻ったら、気持ちよく切り上げましょう。プライベートな話題を避けられたときも、自分が答えたくないときも、気まずくならずに話題を変えて大丈夫です。',
      ne: 'मन पढ्ने प्रयास नगर्नुहोस्, व्यवहार हेर्नुहोस्। कसैले छोटो जवाफ दिएर ल्यापटपतिर फर्कियो भने सहजै बिदा लिनुहोस्। व्यक्तिगत कुरामा सहज नभए विषय बदल्नु बिल्कुलै ठीक हो।',
      zh: '看清晰的行为信号，不要过度猜测。对方连着简短回答并看回电脑时，礼貌退一步就好；遇到不想聊的私人话题，也大方转开。',
      ko: '속마음을 추측하기보다 드러난 행동 패턴을 보세요. 짧은 답이 이어지고 다시 할 일로 시선이 가면 가볍게 마무리해 주세요. 사적인 주제를 피하고 싶을 때도 부담 없이 화제를 돌리면 됩니다.',
    },
    examples: [
      {
        speaker: 'A',
        en: 'Yeah. (glances back at their laptop)',
      },
      {
        speaker: 'B',
        en: "No worries, I'll let you get back to it!",
      },
      {
        speaker: 'You',
        en: "Totally fair. Anyway, how did you hear about this event?",
        note: {
          en: 'Accepting a boundary smoothly without prying.',
          ja: '相手が話したくない話題を深掘りせず、自然に別の話へ移る。',
          ne: 'कुनै दबाब नदिई सहजै अर्को विषयमा जाने।',
          zh: '不追问隐私，自然把话题带回轻松的共同点。',
          ko: '더 캐묻지 않고 자연스럽게 다른 이야기로 옮겨갑니다.',
        },
      },
    ],
    tip: {
      en: 'Backing off gracefully leaves a much warmer impression than trying to rescue a conversation that is not flowing.',
      ja: '弾まない会話を無理に続けようとするより、さらっと引くほうがずっと好印象が残ります。',
      ne: 'नजमेको कुराकानी जबर्जस्ती तान्नुभन्दा सहजै बिदा लिनुले राम्रो छाप छोड्छ।',
      zh: '顺势收住，比硬撑一场不顺畅的聊天更让人舒服。',
      ko: '흐름이 끊긴 대화를 억지로 이어가기보다 깔끔하게 물러나는 편이 훨씬 좋은 인상을 남깁니다.',
    },
  },
  {
    id: 'close-cleanly',
    number: '08',
    shortLabel: {
      en: 'Close cleanly',
      ja: '気持ちよく終える',
      ne: 'सहज रूपमा टुङ्ग्याउनुहोस्',
      zh: '体面自然地收尾',
      ko: '깔끔하게 마무리하기',
    },
    title: {
      en: 'Close clearly and kindly',
      ja: 'はっきり、気持ちよく会話を終える',
      ne: 'स्पष्ट र मिठो ढंगले कुराकानी टुङ्ग्याउनुहोस्',
      zh: '清晰而友善地结束对话',
      ko: '분명하고 따뜻하게 대화 마무리하기',
    },
    rule: {
      en: 'Signal the end + optional honest reason + warm goodbye.',
      ja: '終わりの合図 ＋ 簡単な理由（任意） ＋ 温かいあいさつ。',
      ne: 'बिदाको संकेत + सानो साँचो कारण (इच्छाअनुसार) + मिठो बिदाइ।',
      zh: '给出结束信号 + 一句真实的小理由（可选） + 友善告别。',
      ko: '마무리 신호 + 간단한 이유(선택) + 따뜻한 인사.',
    },
    body: {
      en: 'A good conversation does not need to be long. Ending clearly while the energy is still warm feels far kinder than waiting until someone has to rush away or invent an excuse.',
      ja: '良い会話は長ければいいわけではありません。雰囲気がいいうちに自分から気持ちよく切り上げるほうが、言い訳を探したり気まずくなったりするよりずっと親切です。',
      ne: 'राम्रो कुराकानी लामो हुनै पर्छ भन्ने छैन। वातावरण रमाइलो छँदै सहज रूपमा बिदा लिनु बहाना बनाउनुभन्दा धेरै राम्रो हुन्छ।',
      zh: '好的交流不在于时间长短。在气氛还愉快时真诚收尾，比拖到尴尬或编借口更体面。',
      ko: '좋은 대화가 꼭 길어야 하는 건 아닙니다. 분위기가 좋을 때 솔직하고 따뜻하게 마무리하는 편이 핑계를 대는 것보다 훨씬 자연스럽습니다.',
    },
    examples: [
      {
        speaker: 'You',
        en: 'I should go catch my train, but it was really nice talking with you.',
      },
      {
        speaker: 'You',
        en: "I'll let you get back to your friends. Enjoy the rest of the evening!",
      },
    ],
    tip: {
      en: 'You never need to promise "Let\'s hang out soon!" unless you actually mean it. A warm goodbye is already complete.',
      ja: '本心でない「また今度ごはんでも」は不要です。気持ちのよいあいさつだけで十分完結します。',
      ne: 'मन नभएको वाचा ("फेरि भेटौंला") गर्नु पर्दैन। मिठो बिदाइ नै पूर्ण हुन्छ।',
      zh: '不必客套许诺“改天一起吃饭”，一句真诚的告别就已经完整。',
      ko: '진심이 아닌 "조만간 밥 먹어요"는 필요 없습니다. 따뜻한 인사만으로 충분합니다.',
    },
  },
]

export function PrincipleIllustration({ id }) {
  switch (id) {
    case 'read-the-moment':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <rect x="6" y="8" width="78" height="104" rx="14" fill="#EEF5FF" stroke="#C9DCFA" strokeWidth="1.5" />
          <circle cx="45" cy="46" r="14" fill="#F6C39A" stroke="#2D3648" strokeWidth="2" />
          <path d="M31 44c2-11 26-11 28 0-4-4-24-4-28 0Z" fill="#3C445C" />
          <circle cx="41" cy="47" r="1.4" fill="#2D3648" />
          <circle cx="49" cy="47" r="1.4" fill="#2D3648" />
          <path d="M41 53q4 3 8 0" stroke="#2D3648" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 86c2-15 11-21 20-21s18 6 20 21" fill="#4A8FE7" stroke="#2D3648" strokeWidth="2" strokeLinecap="round" />
          <path d="M62 24h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8l-5 4v-4h-1a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z" fill="#fff" stroke="#285BCC" strokeWidth="1.8" />
          <circle cx="66" cy="32" r="1.3" fill="#285BCC" />
          <circle cx="71" cy="32" r="1.3" fill="#285BCC" />
          <rect x="96" y="8" width="78" height="104" rx="14" fill="#F6F5F1" stroke="#DFDDD6" strokeWidth="1.5" />
          <circle cx="135" cy="48" r="14" fill="#E8B892" stroke="#2D3648" strokeWidth="2" />
          <path d="M119 48a16 16 0 0 1 32 0" stroke="#2D3648" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="116" y="44" width="5" height="11" rx="2.5" fill="#526074" />
          <rect x="149" y="44" width="5" height="11" rx="2.5" fill="#526074" />
          <path d="M115 86c2-14 11-20 20-20s18 6 20 20" fill="#9AA5B4" stroke="#2D3648" strokeWidth="2" strokeLinecap="round" />
          <rect x="116" y="78" width="38" height="18" rx="3" fill="#fff" stroke="#526074" strokeWidth="1.8" />
        </svg>
      )
    case 'shared-context':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <rect x="54" y="14" width="72" height="46" rx="10" fill="#FFF7E6" stroke="#E8C67D" strokeWidth="1.8" />
          <path d="M68 31h44M68 41h30" stroke="#B6852A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="110" cy="41" r="4" fill="#E89A3C" />
          <path d="M48 64l18-10M132 64l-18-10" stroke="#285BCC" strokeWidth="1.8" strokeDasharray="3 3" strokeLinecap="round" />
          <circle cx="40" cy="74" r="12" fill="#F5C097" stroke="#2D3648" strokeWidth="2" />
          <path d="M22 108c2-13 9-19 18-19s16 6 18 19" fill="#3B82D6" stroke="#2D3648" strokeWidth="2" strokeLinecap="round" />
          <circle cx="140" cy="74" r="12" fill="#DC9E74" stroke="#2D3648" strokeWidth="2" />
          <path d="M122 108c2-13 9-19 18-19s16 6 18 19" fill="#58A68C" stroke="#2D3648" strokeWidth="2" strokeLinecap="round" />
          <path d="M66 90h48" stroke="#285BCC" strokeWidth="2" strokeLinecap="round" />
          <circle cx="90" cy="90" r="4" fill="#285BCC" />
        </svg>
      )
    case 'give-a-handle':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <rect x="14" y="16" width="60" height="32" rx="10" fill="#F3F4F6" stroke="#CBD2DC" strokeWidth="1.6" />
          <path d="M28 32h22" stroke="#8C96A5" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M74 32h14m0-8v16" stroke="#C4746E" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="14" y="64" width="94" height="38" rx="12" fill="#EEF4FF" stroke="#285BCC" strokeWidth="1.8" />
          <path d="M28 79h44M28 89h64" stroke="#285BCC" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M108 83h18c8 0 14-6 14-14V54" stroke="#285BCC" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="140" cy="46" r="10" fill="#DCF3EC" stroke="#2C8C73" strokeWidth="2" />
          <path d="M136 46l3 3 6-6" stroke="#2C8C73" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'follow-the-thread':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="68" height="28" rx="11" fill="#EEF4FF" stroke="#A7C4F7" strokeWidth="1.8" />
          <circle cx="64" cy="32" r="5" fill="#285BCC" />
          <path d="M28 32h26" stroke="#4D78CC" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M69 36c22 8 24 18 42 22" stroke="#285BCC" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="96" y="46" width="68" height="28" rx="11" fill="#E9F6F1" stroke="#9AD5C2" strokeWidth="1.8" />
          <circle cx="114" cy="60" r="5" fill="#2C8C73" />
          <path d="M126 60h26" stroke="#2C8C73" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M109 64c-18 8-22 16-40 22" stroke="#2C8C73" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="16" y="76" width="68" height="28" rx="11" fill="#EEF4FF" stroke="#A7C4F7" strokeWidth="1.8" />
          <circle cx="64" cy="90" r="5" fill="#285BCC" />
          <path d="M28 90h26" stroke="#4D78CC" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    case 'share-the-floor':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <path d="M26 78h128" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M90 78l-10 18h20l-10-18Z" fill="#CBD5E1" />
          <rect x="28" y="42" width="44" height="26" rx="10" fill="#EEF4FF" stroke="#285BCC" strokeWidth="1.8" />
          <path d="M40 55h20" stroke="#285BCC" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="108" y="42" width="44" height="26" rx="10" fill="#E9F6F1" stroke="#2C8C73" strokeWidth="1.8" />
          <path d="M120 55h20" stroke="#2C8C73" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="83" cy="55" r="2.2" fill="#94A3B8" />
          <circle cx="90" cy="55" r="2.2" fill="#94A3B8" />
          <circle cx="97" cy="55" r="2.2" fill="#94A3B8" />
        </svg>
      )
    case 'repair-calmly':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <path d="M18 76H62c10 0 10-30 28-30s18 30 28 30h40" stroke="#285BCC" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M150 68l10 8-10 8" stroke="#285BCC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="90" cy="76" r="9" fill="#FEF3C7" stroke="#D99B26" strokeWidth="1.8" />
          <path d="M87 76h6" stroke="#B7791F" strokeWidth="2" strokeLinecap="round" />
          <rect x="64" y="18" width="52" height="20" rx="10" fill="#EEF4FF" stroke="#B8CCF7" strokeWidth="1.5" />
          <path d="M76 28h28" stroke="#285BCC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'respect-boundaries':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <circle cx="52" cy="60" r="32" fill="#EEF4FF" stroke="#B8CCF7" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="52" cy="50" r="11" fill="#F5C097" stroke="#2D3648" strokeWidth="2" />
          <path d="M36 78c2-11 8-16 16-16s14 5 16 16" fill="#4A8FE7" stroke="#2D3648" strokeWidth="2" strokeLinecap="round" />
          <circle cx="128" cy="60" r="32" fill="#F3F7F4" stroke="#B7DEC9" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="128" cy="50" r="11" fill="#DC9E74" stroke="#2D3648" strokeWidth="2" />
          <path d="M112 78c2-11 8-16 16-16s14 5 16 16" fill="#58A68C" stroke="#2D3648" strokeWidth="2" strokeLinecap="round" />
          <path d="M90 24v72" stroke="#D1D5DB" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <rect x="116" y="18" width="44" height="82" rx="8" fill="#FAF5EB" stroke="#D9C6A3" strokeWidth="1.8" />
          <circle cx="126" cy="60" r="2.5" fill="#B5935A" />
          <circle cx="62" cy="44" r="13" fill="#F5C097" stroke="#2D3648" strokeWidth="2" />
          <path d="M44 88c2-15 10-22 18-22s16 7 18 22" fill="#4A8FE7" stroke="#2D3648" strokeWidth="2" strokeLinecap="round" />
          <path d="M80 62l14-14" stroke="#2D3648" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M94 40c5-3 9 1 8 6M98 46c4-2 7 1 6 5" stroke="#E08B4B" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 98h136" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
  }
}

export default function ConversationPrinciples() {
  const { activeLanguage, language } = useLanguage()
  const lang = UI_COPY[activeLanguage] ? activeLanguage : (language === 'ja' ? 'ja' : 'en')
  const ui = UI_COPY[lang]
  const [speakingKey, setSpeakingKey] = useState(null)

  useEffect(() => {
    return () => {
      stopSpeech()
    }
  }, [])

  const handleSpeak = (key, text) => {
    if (speakingKey === key) {
      stopSpeech()
      setSpeakingKey(null)
      return
    }
    setSpeakingKey(key)
    speak(text, {
      rate: 0.96,
      onEnd: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
    })
  }

  const jumpTo = (id) => {
    document.getElementById(`cp-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="aw-page cp-page" lang={lang}>
      <a className="cp-back" href="#/courses?social">
        <span aria-hidden="true">←</span> {ui.back}
      </a>

      <header className="cp-header">
        <p className="cp-eyebrow">{ui.eyebrow}</p>
        <h1>{ui.title}</h1>
        <p className="cp-intro">{ui.intro}</p>
      </header>

      <nav className="cp-jump" aria-label={ui.quickJump}>
        {CONVERSATION_PRINCIPLES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="cp-jump-pill"
            onClick={() => jumpTo(item.id)}
          >
            <span className="cp-jump-num">{item.number}</span>
            <span>{item.shortLabel[lang] || item.shortLabel.en}</span>
          </button>
        ))}
      </nav>

      <ol className="cp-list">
        {CONVERSATION_PRINCIPLES.map((item) => (
          <li key={item.id} id={`cp-${item.id}`} className="cp-card">
            <div className="cp-card-top">
              <div className="cp-card-copy">
                <span className="cp-number">{item.number}</span>
                <h2>{item.title[lang] || item.title.en}</h2>
                <p className="cp-rule">{item.rule[lang] || item.rule.en}</p>
                <p className="cp-body">{item.body[lang] || item.body.en}</p>
              </div>
              <div className="cp-art">
                <PrincipleIllustration id={item.id} />
              </div>
            </div>

            <div className="cp-examples" aria-label={ui.exampleLabel}>
              <span className="cp-examples-label">{ui.exampleLabel}</span>
              <div className="cp-example-rows">
                {item.examples.map((ex, idx) => {
                  const key = `${item.id}-${idx}`
                  const isPlaying = speakingKey === key
                  const noteText = ex.note ? (ex.note[lang] || ex.note.en) : ''
                  return (
                    <div key={key} className="cp-example-row">
                      <button
                        type="button"
                        className={`cp-speak-btn${isPlaying ? ' is-playing' : ''}`}
                        aria-label={`${ui.listen}: ${ex.en}`}
                        onClick={() => handleSpeak(key, ex.en)}
                      >
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                        </svg>
                      </button>
                      <div className="cp-example-text">
                        <div className="cp-example-line">
                          {ex.speaker && <span className="cp-speaker">{ex.speaker}</span>}
                          <p lang="en">“{ex.en}”</p>
                        </div>
                        {noteText && <small className="cp-example-note">{noteText}</small>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="cp-tip">
              <strong>{ui.keepInMind}:</strong> {item.tip[lang] || item.tip.en}
            </p>
          </li>
        ))}
      </ol>

      <nav className="cp-footer-nav" aria-label="Guide navigation">
        <a href="#/courses?social">← {ui.back}</a>
        <a href="#/lesson/146/study">{ui.vocabNext} →</a>
      </nav>
    </div>
  )
}
