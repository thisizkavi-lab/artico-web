import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useFoundationLanguage } from './useFoundationLanguage'
import PathArtwork from './PathArtwork'
import Glyph from './Glyph'
import OrientationAccentMap, { WORLD_ACCENTS } from './OrientationAccentMap'
import OrientationPaceCalculator from './OrientationPaceCalculator'
import { FrictionVisual, LoopMiniArt } from './OrientationArtwork'
import { triggerIOSHaptic } from './iosCourseHost'
import { prefersReducedMotion } from './completionFeedback'
import './orientation-guide.css'

const GuideWalkthrough = lazy(() => import('./guide/GuideWalkthrough'))

export { WORLD_ACCENTS }

const SHARED_ACCENT_LINE =
  'Could you pass me a glass of water before we head out? The morning bus stops right around the corner from the park.'

const SPARK_OFFSETS = [
  ['-22px', '-24px', '#22a56b', '0ms'],
  ['22px', '-24px', '#3b6de0', '35ms'],
  ['-32px', '-4px', '#eab308', '55ms'],
  ['32px', '-4px', '#f27252', '70ms'],
  ['-18px', '22px', '#3b6de0', '85ms'],
  ['18px', '22px', '#22a56b', '100ms'],
]

const ORIENTATION_COPY = {
  en: {
    title: 'Before you begin',
    subtitle: 'A clear look at English, how fluency forms, and how artico is built.',
    b1Title: 'English, in perspective',
    b1P1: 'If you’re here, you already know why English matters to you. It isn’t better or worse than any other language. It simply happens to carry wider reach across work, science, travel, and conversations beyond your own circle.',
    b1Callout: 'English is rarely the final dream. It’s the language that opens more rooms for the goals you actually care about.',
    b2Title: 'What actually works',
    b2P1: 'To be completely honest, the fastest, best way to learn a language isn’t a classroom or an app. It’s living inside it: being surrounded by real people every day, handling real situations on the spot, getting it messy, and trying again because you genuinely want to be understood.',
    b2P2: 'Most people don’t have the money, time, or freedom to move abroad. artico exists to close that gap as honestly as possible, bringing real everyday situations, natural spoken rhythm, and clear structure within reach from wherever you are.',
    b3Title: 'Why friction matters',
    b3P1: 'There are thousands of ways to study English today, and most apps try to erase every bit of difficulty. They turn practice into streaks, points, and easy screen taps. It feels productive, yet creates an illusion of learning that vanishes the moment someone actually speaks to you. Jumping straight into textbook grammar hits the same wall: knowing a rule on paper doesn’t make natural speech come out in real time.',
    b3P2: 'Real learning requires friction. Pausing to recall a phrase, saying it aloud imperfectly, hearing yourself, and trying again isn’t a flaw in the process. It is the process. We strip away unnecessary confusion, never the effort that actually builds fluency.',
    compareLeftTitle: 'Effortless taps',
    compareLeftBody: 'Streaks, points, and picking answers off a screen. Feels smooth, fades fast in real conversation.',
    compareRightTitle: 'Productive friction',
    compareRightBody: 'Searching your memory, speaking aloud, hearing yourself, and trying again until the line feels natural.',
    paceTitle: 'How long fluency actually takes',
    paceLead: 'Most apps promise fluency in ten minutes a day. Memory research tells a quieter, more honest story: your brain needs daily recall, sleep to lock new phrases in, and time in real conversation. Move the slider to see what your daily time realistically looks like across Social Fluency and Vocabulary.',
    b4Title: 'There is no single English',
    b4P1: 'English belongs to no single country, and there is no single "standard" accent. People speak it naturally in dozens of distinct voices across the world, and none is better or worse than another.',
    accentHint: 'Tap anywhere on the map to hear how the same everyday line shifts across the world.',
    accentMapLabel: 'World map of English accents',
    accentPrev: 'Previous accent',
    accentNext: 'Next accent',
    accentModelTag: 'artico model',
    accentError: 'Audio could not play on this device.',
    b4P2: 'We still need one steady voice to teach pronunciation and rhythm clearly. artico anchors on General American English purely for practical adoption and wide intelligibility, not because it’s superior to British, Indian, Singaporean, or any other English. Learning one consistent model first gives you solid footing while your ear stays open to voices from everywhere.',
    b5Title: 'How artico works',
    b5Lead: 'Every lesson follows one calm loop, with zero streaks or guilt.',
    loop: [
      { kind: 'understand', title: 'Understand', body: 'Hear a natural everyday moment and see why native speakers phrase it that way.' },
      { kind: 'speak', title: 'Speak aloud', body: 'Shadow the rhythm, recall the line from memory, and rehearse both sides.' },
      { kind: 'return', title: 'Return', body: 'Spaced review brings phrases back quietly right before they fade.' },
    ],
    pathsHeading: 'Choose where to begin',
    paths: [
      { key: 'foundation', href: '#/courses?foundation', title: 'Level Zero', body: 'Letters, sounds, pronunciation, and natural rhythm.' },
      { key: 'social', href: '#/courses?social', title: 'Social Fluency', body: 'Everyday conversations, natural phrasing, and spoken vocabulary.' },
      { key: 'application', href: '#/courses?application', title: 'Application', body: 'Exams, interviews, presentations, reading, and writing.' },
    ],
  },
  ja: {
    title: '学び始める前に',
    subtitle: '英語との向き合い方、力がつく仕組み、そして artico の考え方。',
    b1Title: '英語を、等身大で見る',
    b1P1: 'このアプリを開いた時点で、英語の必要性はすでに十分ご存じのはずです。英語は他の言語より優れているわけでも劣っているわけでもありません。ただ、仕事や研究、旅、そして自分の身近な世界の外へつながるための共通の手段として広く使われているだけです。',
    b1Callout: '英語そのものが最終的な夢になることは多くありません。あなたが本当にやりたいことや行きたい場所への扉を開くための言語です。',
    b2Title: '本当の上達のかたち',
    b2P1: '正直にお伝えすると、言語を身につける一番確かな方法は教室でもアプリでもありません。英語が当たり前に飛び交う環境の中で暮らし、その場でやり取りし、つまずきながらも「伝えたい」という気持ちで何度も口に出すことです。',
    b2P2: 'けれど、誰もが今すぐ海外へ移住できる時間や資金、環境を持っているわけではありません。artico はその現実のギャップをできるだけ誠実に埋めるために作りました。日常のリアルな場面、自然な話し言葉のリズム、そして迷わず進める道筋を、今いる場所から手に取れるようにしています。',
    b3Title: 'なぜ「負荷」が必要なのか',
    b3P1: '今の時代、英語を学ぶアプリは無数にあります。その多くは難しさを徹底的に取り除き、ポイントや連続記録、画面をタップするだけの練習に変えてしまいます。進んでいる感覚は気持ちいいものの、実際に誰かを前にした瞬間に言葉が出てこない「学んだ錯覚」を生みやすいのです。文法書だけから入る勉強も同じ壁にぶつかります。紙の上でルールを知ることと、会話の中で自然に声に出すことは別の力だからです。',
    b3P2: '本当の上達には適度な負荷が欠かせません。記憶から言い回しを引き出し、うまく言えなくても声に出し、自分の声を聞いてもう一度試す。その手応えこそが定着の仕組みそのものです。artico は無駄な迷いだけを取り除き、力を伸ばすために必要な負荷は大切にします。',
    compareLeftTitle: '負荷のないタップ',
    compareLeftBody: '連続記録やポイント、選択肢を選ぶだけの練習。手応えは軽くても、実際の会話では残りにくい。',
    compareRightTitle: '意味のある負荷',
    compareRightBody: '記憶から思い出し、声に出し、自分の音を確かめながら何度も言い直す。ここで初めて自分の言葉になる。',
    paceTitle: '流暢になるまで、実際どれくらいかかるか',
    paceLead: '1日10分で話せるようになる、という約束は記憶の仕組みと合いません。脳が言葉を定着させるには、毎日の思い出す練習、定着のための睡眠、そして実際の会話時間が必要です。スライダーを動かして、あなたの1日の学習時間で日常会話と語彙がどう進むか確かめてみてください。',
    b4Title: '英語に「唯一の正解の訛り」はない',
    b4P1: '英語は特定のひとつの国だけのものではなく、たった一つの「標準アクセント」も存在しません。世界中でさまざまな響きの英語が自然に話されており、どれが上でどれが下ということもありません。',
    accentHint: '地図上のピンをタップすると、同じ日常の一文が地域によってどう響くか聴き比べられます。',
    accentMapLabel: '世界の英語アクセント地図',
    accentPrev: '前のアクセント',
    accentNext: '次のアクセント',
    accentModelTag: 'articoの基準',
    accentError: 'この端末では音声を再生できませんでした。',
    b4P2: 'それでも、発音やリズムを学ぶ土台としてひとつの一貫した声が必要です。artico が一般アメリカ英語（General American）を基準にしているのは、イギリス英語やインド英語、シンガポール英語などより優れているからではありません。世界的な普及度と聞き取りやすさという実用面から選んでいます。まずひとつの基準で土台を固めながら、世界中の英語に耳を開いていきましょう。',
    b5Title: 'artico の進め方',
    b5Lead: 'どのレッスンも、焦らず続けられるひとつの流れでできています。',
    loop: [
      { kind: 'understand', title: '理解する', body: '日常の自然な場面を聞き、なぜその言い回しを選ぶのかニュアンスごと掴みます。' },
      { kind: 'speak', title: '声に出す', body: 'リズムに合わせて真似し、記憶から思い出し、会話の両側を練習します。' },
      { kind: 'return', title: '忘れる前に戻る', body: '記録やプレッシャーではなく、忘れかけるタイミングで静かに復習が戻ってきます。' },
    ],
    pathsHeading: '今の自分に合うところから',
    paths: [
      { key: 'foundation', href: '#/courses?foundation', title: 'レベルゼロ', body: '文字と音の関係、発音、英語のリズムを基礎から。' },
      { key: 'social', href: '#/courses?social', title: '日常会話', body: '身近な日常会話と、自然な言い回し・語彙。' },
      { key: 'application', href: '#/courses?application', title: '実践', body: '試験対策、面接、プレゼン、読解、ライティング。' },
    ],
  },
  zh: {
    title: '开始之前',
    subtitle: '坦诚认识英语、流利度如何形成，以及 artico 的设计方式。',
    b1Title: '平视英语',
    b1P1: '你来到这里，就已经清楚英语对自己的意义。它并不比其他语言更高级或更低级，只是恰好在工作、科研、旅行和跨文化交流中拥有最广的使用范围。',
    b1Callout: '英语本身很少是最终的梦想。它是一扇门，帮你走近你真正想做的工作、想聊的人和想去的世界。',
    b2Title: '真正有效的学习方式',
    b2P1: '说实话，学一门语言最快、最好的方式既不是教室，也不是任何应用，而是真正生活在那样的环境里：每天面对真实的人与场景，磕磕绊绊地回应，因为真的想被理解而一遍遍重来。',
    b2P2: '但大多数人并没有随时移居海外的时间、资金或条件。artico 存在的意义，就是尽可能诚实地填补这一空缺，把真实的日常语境、自然口语节奏和清晰结构带到你触手可及的地方。',
    b3Title: '为什么需要一点“阻力”',
    b3P1: '今天学英语的方式多得数不清，很多应用试图消除一切难度，把练习变成打卡、积分和轻松点选。感觉很顺畅，却往往制造出“学了很多”的错觉，一到真实开口依然说不出来。直接埋头啃语法书也会撞上同一堵墙：纸上懂规则，不等于对话时能脱口而出。',
    b3P2: '真正的学习离不开适度的阻力。停顿下来从记忆里调取句子、不太完美地说出口、听见自己的声音再试一次，这不是流程的缺陷，这本身就是流利度形成的过程。我们去掉的是多余的混乱，而不是真正让你进步的努力。',
    compareLeftTitle: '轻松点选',
    compareLeftBody: '打卡、积分、只靠屏幕选择。当下顺手，到了真实对话很快消失。',
    compareRightTitle: '有效的阻力',
    compareRightBody: '主动回忆、开口朗读、听见自己、反复修正，直到句子自然脱口而出。',
    paceTitle: '流利交流实际需要多久',
    paceLead: '很多应用承诺每天十分钟就能流利说英语，但记忆研究给出的答案更安静也更诚实：大脑需要每天主动回忆、靠睡眠把新表达巩固下来，并投入真实对话。拖动滑块，看看你的每日时间在日常会话与词汇课程中会如何展开。',
    b4Title: '英语没有唯一标准的口音',
    b4P1: '英语不属于某一个国家，也不存在唯一“标准”的口音。世界各地的人们用各自自然的声音说英语，彼此没有高低之分。',
    accentHint: '点击地图上的任意位置，听听同一句日常英语在世界各地的声音变化。',
    accentMapLabel: '世界英语口音地图',
    accentPrev: '上一个口音',
    accentNext: '下一个口音',
    accentModelTag: 'artico 基准口音',
    accentError: '当前设备无法播放音频。',
    b4P2: '但在练习发音和节奏时，我们仍然需要一个稳定清晰的参照。artico 以通用美式英语（General American）作为核心发音范本，纯粹出于它的广泛普及与通行度，而不是认为它优于英式、印度、新加坡或其他任何英语。先在一个稳定的模型上站稳脚跟，同时让耳朵向全世界的声音敞开。',
    b5Title: 'artico 如何陪你练习',
    b5Lead: '每一课都沿着同一个安静的循环前进，没有打卡焦虑。',
    loop: [
      { kind: 'understand', title: '理解语境', body: '在真实日常场景中听懂表达，明白母语者为什么这样说。' },
      { kind: 'speak', title: '大声说出来', body: '跟读节奏、脱离文字回忆、分角色排练真实对话。' },
      { kind: 'return', title: '恰时回顾', body: '间隔复习会在记忆快淡忘前安静提醒，不靠积分催促。' },
    ],
    pathsHeading: '选择你的起点',
    paths: [
      { key: 'foundation', href: '#/courses?foundation', title: '零基础', body: '字母、发音规律与自然口语节奏。' },
      { key: 'social', href: '#/courses?social', title: '日常会话', body: '贴近日常的真实对话、地道表达与实用口语词汇。' },
      { key: 'application', href: '#/courses?application', title: '实际应用', body: '考试、面试、演讲、阅读与写作。' },
    ],
  },
  ko: {
    title: '시작하기 전에',
    subtitle: '영어에 대한 솔직한 시선, 실력이 쌓이는 원리, 그리고 artico의 방식.',
    b1Title: '영어를 있는 그대로 보기',
    b1P1: '여기까지 오셨다면 영어가 왜 필요한지는 이미 잘 알고 계실 겁니다. 영어는 다른 언어보다 우월하거나 열등하지 않습니다. 다만 일, 연구, 여행, 그리고 내 일상의 바깥과 연결되는 데 가장 널리 쓰이는 다리일 뿐입니다.',
    b1Callout: '영어 자체가 최종 꿈인 경우는 드뭅니다. 내가 진짜 원하는 일과 대화, 공간으로 나아가게 해 주는 언어입니다.',
    b2Title: '실제로 효과가 있는 방법',
    b2P1: '솔직히 말해 언어를 가장 빠르고 확실하게 익히는 방법은 교실도 앱도 아닙니다. 영어가 쓰이는 환경 속에서 매일 사람들과 부딪히고, 그 자리에서 대응하고, 실수하면서도 전하고 싶은 마음으로 다시 말해 보는 것입니다.',
    b2P2: '하지만 누구나 해외에 나가 살 시간과 비용, 여유를 가질 수는 없습니다. artico는 그 현실의 간극을 최대한 정직하게 메우기 위해 만들었습니다. 실제 일상 장면과 자연스러운 말의 리듬, 명확한 구조를 지금 있는 곳에서 바로 연습할 수 있게 합니다.',
    b3Title: '적당한 마찰이 필요한 이유',
    b3P1: '요즘 영어 앱은 수없이 많고, 대부분은 모든 어려움을 없애려 합니다. 학습을 연속 기록과 점수, 가벼운 화면 탭으로 바꾸어 놓습니다. 진도가 나가는 기분은 좋지만, 실제 대화 앞에 서면 사라지는 학습의 착각을 만들기 쉽습니다. 문법부터 파고드는 공부도 같은 벽에 부딪힙니다. 규칙을 머리로 아는 것과 실시간으로 입에서 자연스럽게 나오는 것은 다른 능력입니다.',
    b3P2: '진짜 학습에는 마찰이 필요합니다. 기억에서 표현을 꺼내고, 완벽하지 않아도 소리 내어 말하고, 내 목소리를 들으며 다시 시도하는 과정은 결함이 아니라 실력이 만들어지는 바로 그 지점입니다. artico는 불필요한 혼란만 덜어내고, 유창함을 만드는 진짜 노력은 남겨 둡니다.',
    compareLeftTitle: '부담 없는 탭',
    compareLeftBody: '연속 기록, 점수, 보기 고르기. 당장은 편하지만 실제 대화에서는 금세 사라집니다.',
    compareRightTitle: '의미 있는 마찰',
    compareRightBody: '기억에서 꺼내고, 소리 내어 말하고, 내 발음을 확인하며 자연스러워질 때까지 반복합니다.',
    paceTitle: '유창해지는 데 실제로 걸리는 시간',
    paceLead: '하루 10분이면 유창해진다는 약속은 기억의 원리와 맞지 않습니다. 뇌가 표현을 굳히려면 매일 기억에서 꺼내는 연습, 장기 기억으로 옮기는 수면, 그리고 실제 대화 시간이 필요합니다. 슬라이더를 움직여 하루 투자 시간에 따라 일상 회화와 어휘 과정이 어떻게 흘러가는지 확인해 보세요.',
    b4Title: '영어에는 단 하나의 표준 억양이 없습니다',
    b4P1: '영어는 어느 한 나라만의 언어가 아니며, 단 하나의 "표준" 억양도 없습니다. 세계 곳곳에서 각자의 자연스러운 목소리로 영어를 말하고, 어느 쪽이 더 낫거나 못하지 않습니다.',
    accentHint: '지도 위의 핀을 눌러 같은 일상 문장이 지역마다 어떻게 달라지는지 들어 보세요.',
    accentMapLabel: '세계 영어 억양 지도',
    accentPrev: '이전 억양',
    accentNext: '다음 억양',
    accentModelTag: 'artico 기준 모델',
    accentError: '이 기기에서 오디오를 재생할 수 없습니다.',
    b4P2: '그래도 발음과 리듬을 익히려면 일관된 기준 목소리 하나는 필요합니다. artico가 일반 미국 영어(General American)를 기준 모델로 삼은 이유는 영국, 인도, 싱가포르 등 다른 영어보다 우월해서가 아니라, 전 세계적인 통용성과 친숙함이라는 실용적인 이유 때문입니다. 한 가지 기준을 탄탄히 익히면서도 귀는 언제나 세계의 다양한 목소리에 열어 두세요.',
    b5Title: 'artico 학습 흐름',
    b5Lead: '모든 레슨은 스트릭 압박 없이 하나의 차분한 순환으로 이어집니다.',
    loop: [
      { kind: 'understand', title: '이해하기', body: '실제 일상 장면을 듣고 원어민이 왜 그렇게 말하는지 뉘앙스를 잡습니다.' },
      { kind: 'speak', title: '소리 내어 말하기', body: '리듬을 따라 말하고, 기억에서 꺼내고, 대화 양쪽을 연습합니다.' },
      { kind: 'return', title: '잊기 전에 다시 만나기', body: '간격 복습이 기억이 흐려질 즈음 조용히 표현을 다시 불러옵니다.' },
    ],
    pathsHeading: '지금 나에게 맞는 시작점',
    paths: [
      { key: 'foundation', href: '#/courses?foundation', title: '기초 단계', body: '알파벳, 소리, 발음과 자연스러운 리듬.' },
      { key: 'social', href: '#/courses?social', title: '일상 회화', body: '일상 대화, 자연스러운 표현, 그리고 실생활 회화 어휘.' },
      { key: 'application', href: '#/courses?application', title: '실전 활용', body: '시험, 면접, 발표, 읽기, 쓰기.' },
    ],
  },
  ne: {
    title: 'सुरु गर्नुअघि',
    subtitle: 'अंग्रेजी, भाषा सिक्ने वास्तविक तरिका र artico को सोचबारे स्पष्ट परिचय।',
    b1Title: 'अंग्रेजीलाई सही दृष्टिकोणले हेर्दा',
    b1P1: 'तपाईं यहाँ आइसक्नुभएको छ भने अंग्रेजी किन उपयोगी छ भन्ने पहिले नै थाहा छ। अंग्रेजी कुनै अरू भाषाभन्दा राम्रो वा नराम्रो होइन। यो केवल काम, अध्ययन, यात्रा र आफ्नो दायराभन्दा बाहिरका मानिसहरूसँग जोडिन सबैभन्दा धेरै प्रयोग हुने माध्यम बनेको छ।',
    b1Callout: 'अंग्रेजी आफैंमा अन्तिम सपना होइन। यो त तपाईंले वास्तवमै गर्न चाहनुभएको काम, संवाद र अवसरका ढोका खोल्ने भाषा हो।',
    b2Title: 'वास्तवमा के कुराले काम गर्छ',
    b2P1: 'इमान्दारीपूर्वक भन्नुपर्दा, भाषा सिक्ने सबैभन्दा छिटो र भरपर्दो तरिका कक्षाकोठा वा एप होइन। त्यो भाषा बोलिने वातावरणमै बसेर हरेक दिन वास्तविक मानिसहरूसँग व्यवहार गर्नु, गल्ती गर्दै सिक्नु र बुझाउन चाहने रुचिका साथ फेरि प्रयास गर्नु हो।',
    b2P2: 'तर सबैसँग विदेश गएर बस्ने पैसा, समय वा अवस्था हुँदैन। त्यही खाडललाई सकेसम्म इमान्दारीपूर्वक पुर्न artico बनेको हो: वास्तविक दैनिक परिस्थिति, स्वाभाविक बोलचालको लय र स्पष्ट संरचनालाई तपाईं जहाँ हुनुहुन्छ त्यहीं उपलब्ध गराउन।',
    b3Title: 'अभ्यासमा हल्का कठिनाइ किन चाहिन्छ',
    b3P1: 'आज भाषा सिकाउने हजारौं एप छन्, र धेरैले सबै कठिनाइ हटाएर अंक, स्ट्रिक र स्क्रिनमा सजिलो ट्याप मात्र बनाउँछन्। त्यसले सिकेको जस्तो भ्रम दिन्छ, तर साँच्चै कोही अगाडि बोल्दा शब्द आउँदैन। सिधै व्याकरणका नियम रट्न थाल्दा पनि यही अवरोध आउँछ: कागजमा नियम जान्नु र कुराकानीमा स्वाभाविक रूपमा बोल्नु फरक सीप हुन्।',
    b3P2: 'साँचो सिकाइका लागि अलिअलि प्रयास र घर्षण आवश्यक हुन्छ। सम्झन खोज्नु, अलि अप्ठ्यारो मान्दै स्वर निकालेर बोल्नु, आफ्नै आवाज सुन्नु र फेरि प्रयास गर्नु कमजोरी होइन, यही नै भाषा बस्ने प्रक्रिया हो। हामी अनावश्यक अल्झन हटाउँछौं, सिक्ने वास्तविक मेहनत होइन।',
    compareLeftTitle: 'सजिलो ट्याप',
    compareLeftBody: 'स्ट्रिक, अंक र विकल्प छान्ने अभ्यास। गर्न सजिलो लाग्छ, वास्तविक संवादमा टिक्दैन।',
    compareRightTitle: 'सार्थक प्रयास',
    compareRightBody: 'सम्झेर निकाल्नु, स्वरमा बोल्नु, आफ्नै आवाज सुन्नु र स्वाभाविक नभएसम्म दोहोर्‍याउनु।',
    paceTitle: 'सहज अंग्रेजी बोल्न वास्तवमा कति समय लाग्छ',
    paceLead: 'धेरै एपले दिनको दस मिनेटमै धाराप्रवाह बोल्ने वाचा गर्छन्, तर स्मृति अनुसन्धानले अलि शान्त र इमानदार यथार्थ देखाउँछ: दिमागलाई दैनिक सम्झिने अभ्यास, नयाँ वाक्यांश स्थिर पार्ने निद्रा र वास्तविक कुराकानीको समय चाहिन्छ। स्लाइडर चलाएर तपाईंको दैनिक समयले दैनिक कुराकानी र शब्दावलीमा कस्तो गति दिन्छ हेर्नुहोस्।',
    b4Title: 'अंग्रेजीको एउटै मात्र लवज हुँदैन',
    b4P1: 'अंग्रेजी कुनै एउटै देशको भाषा होइन, न त यसको एउटै मात्र "मानक" लवज छ। संसारभर मानिसहरू आफ्नै स्वाभाविक स्वरमा अंग्रेजी बोल्छन्, र कोही अरूभन्दा श्रेष्ठ वा कमजोर हुँदैन।',
    accentHint: 'नक्साको कुनै पनि स्थानमा ट्याप गरेर एउटै दैनिक वाक्य संसारभर कसरी फरक सुनिन्छ सुन्नुहोस्।',
    accentMapLabel: 'विश्वका अंग्रेजी लवजको नक्सा',
    accentPrev: 'अघिल्लो लवज',
    accentNext: 'अर्को लवज',
    accentModelTag: 'artico आधार स्वर',
    accentError: 'यो उपकरणमा अडियो बजाउन सकिएन।',
    b4P2: 'तैपनि उच्चारण र लय स्पष्ट रूपमा सिक्न एउटा स्थिर आधार चाहिन्छ। artico ले General American English लाई मुख्य आधारका रूपमा छान्नुको कारण यो बेलायती, भारतीय, सिंगापुरे वा अन्य अंग्रेजीभन्दा राम्रो भएर होइन, विश्वव्यापी प्रयोग र सहज बुझाइका कारण हो। पहिले एउटा स्थिर ढाँचामा बलियो आधार बनाउँदै, संसारभरका आवाज सुन्ने बानी बसालौं।',
    b5Title: 'artico कसरी काम गर्छ',
    b5Lead: 'हरेक पाठ बिना दबाब एउटा शान्त चक्रमा अघि बढ्छ।',
    loop: [
      { kind: 'understand', title: 'बुझ्नुहोस्', body: 'वास्तविक दैनिक दृश्य सुन्नुहोस् र वक्ताले किन त्यसरी भने बुझ्नुहोस्।' },
      { kind: 'speak', title: 'स्वरमा बोल्नुहोस्', body: 'लयसँगै दोहोर्‍याउनुहोस्, सम्झेर भन्नुहोस् र संवादका दुवै पाटो अभ्यास गर्नुहोस्।' },
      { kind: 'return', title: 'बिर्सनुअघि फर्कनुहोस्', body: 'बिर्सन लाग्दा ठ्याक्कै समयमा अभ्यास फर्कन्छ, बिना स्ट्रिक वा तनाव।' },
    ],
    pathsHeading: 'आफ्नो सुरुवात छान्नुहोस्',
    paths: [
      { key: 'foundation', href: '#/courses?foundation', title: 'आधारभूत तह', body: 'अक्षर, ध्वनि, उच्चारण र स्वाभाविक लय।' },
      { key: 'social', href: '#/courses?social', title: 'दैनिक कुराकानी', body: 'दैनिक संवाद, स्वाभाविक अभिव्यक्ति र बोलचालको शब्दावली।' },
      { key: 'application', href: '#/courses?application', title: 'व्यावहारिक प्रयोग', body: 'परीक्षा, अन्तर्वार्ता, प्रस्तुति, पठन र लेखन।' },
    ],
  },
}

export default function OrientationGuide({ completion }) {
  const { language } = useFoundationLanguage()
  const copy = ORIENTATION_COPY[language] ?? ORIENTATION_COPY.en
  const isJa = language === 'ja'

  const endSentinelRef = useRef(null)
  const [reachedEnd, setReachedEnd] = useState(false)
  const [celebrating, setCelebrating] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  useEffect(() => {
    const sentinel = endSentinelRef.current
    if (!sentinel) return

    const scrollContainer = document.getElementById('aw-content')
    const usesContainer =
      scrollContainer && scrollContainer.scrollHeight > scrollContainer.clientHeight + 24

    function checkReached() {
      if (usesContainer) {
        const remaining =
          scrollContainer.scrollHeight - (scrollContainer.scrollTop + scrollContainer.clientHeight)
        if (remaining <= 120) setReachedEnd(true)
      } else {
        const rect = sentinel.getBoundingClientRect()
        if (rect.top <= window.innerHeight + 60) setReachedEnd(true)
      }
    }

    let observer
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setReachedEnd(true)
          }
        },
        {
          root: usesContainer ? scrollContainer : null,
          rootMargin: '0px 0px 48px 0px',
          threshold: 0.01,
        },
      )
      observer.observe(sentinel)
    }

    const scrollTarget = usesContainer ? scrollContainer : window
    scrollTarget.addEventListener('scroll', checkReached, { passive: true })
    checkReached()

    return () => {
      observer?.disconnect()
      scrollTarget.removeEventListener('scroll', checkReached)
    }
  }, [completion?.done])

  function handleMarkComplete() {
    if (!completion || celebrating) return
    triggerIOSHaptic('medium')
    if (prefersReducedMotion()) {
      completion.onComplete?.()
      return
    }
    setCelebrating(true)
    timerRef.current = window.setTimeout(() => {
      setCelebrating(false)
      completion.onComplete?.()
    }, 420)
  }

  return (
    <article className="og-page" lang={language}>
      <header className="og-hero">
        <h1>{copy.title}</h1>
        <p className="og-subtitle">{copy.subtitle}</p>
      </header>

      {/* 01 · English, in perspective */}
      <section className="og-beat" id="orientation-perspective">
        <div className="og-beat-head">
          <span className="og-num" aria-hidden="true">01</span>
          <h2>{copy.b1Title}</h2>
        </div>
        <div className="og-body">
          <p>{copy.b1P1}</p>
          <blockquote className="og-callout">
            <p>{copy.b1Callout}</p>
          </blockquote>
        </div>
      </section>

      {/* 02 · What actually works */}
      <section className="og-beat" id="orientation-truth">
        <div className="og-beat-head">
          <span className="og-num" aria-hidden="true">02</span>
          <h2>{copy.b2Title}</h2>
        </div>
        <div className="og-body">
          <p>{copy.b2P1}</p>
          <p>{copy.b2P2}</p>
        </div>
      </section>

      {/* 03 · Why friction matters */}
      <section className="og-beat" id="orientation-friction">
        <div className="og-beat-head">
          <span className="og-num" aria-hidden="true">03</span>
          <h2>{copy.b3Title}</h2>
        </div>
        <div className="og-body">
          <p>{copy.b3P1}</p>
          <FrictionVisual
            leftTitle={copy.compareLeftTitle}
            leftBody={copy.compareLeftBody}
            rightTitle={copy.compareRightTitle}
            rightBody={copy.compareRightBody}
            ariaLabel={copy.b3Title}
          />
          <p>{copy.b3P2}</p>
        </div>
      </section>

      {/* 04 · How long fluency actually takes + Interactive Pace Calculator */}
      <section className="og-beat" id="orientation-pace">
        <div className="og-beat-head">
          <span className="og-num" aria-hidden="true">04</span>
          <h2>{copy.paceTitle}</h2>
        </div>
        <div className="og-body">
          <p>{copy.paceLead}</p>
          <OrientationPaceCalculator language={language} />
        </div>
      </section>

      {/* 05 · There is no single English + Interactive World Accent Map */}
      <section className="og-beat" id="orientation-accents">
        <div className="og-beat-head">
          <span className="og-num" aria-hidden="true">05</span>
          <h2>{copy.b4Title}</h2>
        </div>
        <div className="og-body">
          <p>{copy.b4P1}</p>

          <OrientationAccentMap
            sentence={SHARED_ACCENT_LINE}
            hint={copy.accentHint}
            modelTag={copy.accentModelTag}
            errorText={copy.accentError}
            mapAriaLabel={copy.accentMapLabel}
            prevLabel={copy.accentPrev}
            nextLabel={copy.accentNext}
            isJa={isJa}
          />

          <p>{copy.b4P2}</p>
        </div>
      </section>

      {/* 06 · How artico works + Choose where to begin */}
      <section className="og-beat og-beat--how" id="orientation-how">
        <div className="og-beat-head">
          <span className="og-num" aria-hidden="true">06</span>
          <h2>{copy.b5Title}</h2>
        </div>
        <div className="og-body">
          <p>{copy.b5Lead}</p>

          <Suspense
            fallback={
              <div className="og-loop-grid">
                {copy.loop.map((step) => (
                  <div key={step.kind} className="og-loop-item">
                    <div className="og-loop-art">
                      <LoopMiniArt kind={step.kind} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                ))}
              </div>
            }
          >
            <GuideWalkthrough />
          </Suspense>

          <div className="og-paths-block">
            <h3 className="og-paths-heading">{copy.pathsHeading}</h3>
            <div className="og-paths-grid">
              {copy.paths.map((path) => (
                <a key={path.key} href={path.href} className={`og-path-card is-${path.key}`}>
                  <span className="og-path-art" aria-hidden="true">
                    <PathArtwork name={path.key} />
                  </span>
                  <span className="og-path-copy">
                    <strong>{path.title}</strong>
                    <span>{path.body}</span>
                  </span>
                  <Glyph name="chevronRight" size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Conditional scroll-end completion dock */}
      <div className="og-end-sentinel" ref={endSentinelRef} aria-hidden="true" />
      {completion && (
        <footer
          className={`og-complete-dock${reachedEnd ? ' is-visible' : ''}`}
          aria-hidden={!reachedEnd}
        >
          <button
            type="button"
            className={`ln-done-btn og-complete-btn${celebrating ? ' is-celebrating' : ''}${completion.done ? ' is-completed' : ''}`}
            onClick={handleMarkComplete}
            disabled={celebrating}
            tabIndex={reachedEnd ? 0 : -1}
            aria-live="polite"
          >
            <span className="ln-done-badge" aria-hidden="true">
              {celebrating && <span className="ln-done-ring" />}
              {celebrating && (
                <span className="ln-done-sparks">
                  {SPARK_OFFSETS.map(([tx, ty, color, delay], idx) => (
                    <span
                      key={idx}
                      className="ln-done-spark"
                      style={{ '--tx': tx, '--ty': ty, '--spark-color': color, '--spark-delay': delay }}
                    />
                  ))}
                </span>
              )}
              <svg className="ln-done-check" viewBox="0 0 24 24" width="20" height="20" fill="none">
                <circle
                  className="ln-done-seal-ring"
                  cx="12"
                  cy="12"
                  r="8.8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  className="ln-done-check-path"
                  d="M8.4 12.4 L10.9 14.8 L15.8 9.6"
                  stroke="currentColor"
                  strokeWidth="2.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="ln-done-text">
              {completion.done ? completion.completedLabel : completion.label}
            </span>
          </button>
        </footer>
      )}
    </article>
  )
}
