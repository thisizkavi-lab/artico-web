import { OH_SIDEBAR_NAV } from './ohBookData'

export const topicGroups = [
  { name: 'conversation', numbers: [4, 5, 6, 7, 13] },
  { name: 'slang', numbers: [1, 2, 3, 8] },
  { name: 'culture', numbers: [9, 10, 11, 12] },
]

export const topics = OH_SIDEBAR_NAV.filter(item => item.kind === 'lesson')

// Each group follows a learning need. Chapter numbers stay stable for old links.
export const guideSteps = [
  { id: 'unspoken', title: 'What they say. What they mean.', href: '#/other-half?view=unspoken' },
  { id: 'habits', title: 'How conversations move', href: '#/other-half?view=habits' },
  ...topicGroups.flatMap(group => group.numbers.map(num => topics.find(item => item.num === num))),
]

const labels = {
  optional: ['Optional guide', '補足ガイド', 'वैकल्पिक गाइड', '选学指南', '선택 가이드'],
  startTopic: ['Start with a scene', '会話の場面から始める', 'एउटा अवस्थाबाट सुरु गर्नुहोस्', '从一个场景开始', '대화 장면부터 시작'],
  browse: ['Browse all topics', 'すべてのテーマを見る', 'सबै विषय हेर्नुहोस्', '浏览全部主题', '전체 주제 보기'],
  sameWords: ['Same words, different meaning', '同じ言葉、違う意味', 'शब्द उही, अर्थ फरक', '同一句话，不同意思', '같은 말, 다른 뜻'],
  chooseScene: ['Choose a situation', '状況を選ぶ', 'अवस्था छान्नुहोस्', '选择情境', '상황 고르기'],
  goodNews: ['Good news', 'いい知らせ', 'राम्रो खबर', '好消息', '좋은 소식'],
  badNews: ['A setback', '困った知らせ', 'नराम्रो खबर', '遇到麻烦', '곤란한 소식'],
  warmCue: ['Bright, quick voice', '明るく、短い言い方', 'उज्यालो, छिटो स्वर', '语气轻快', '밝고 짧은 말투'],
  dryCue: ['Flat, drawn-out voice', '平らに、引き伸ばす言い方', 'समथर, तानेको स्वर', '语调平缓，拉长声音', '감정 없이 길게 늘인 말투'],
  warmMeaning: ['They got a table. The speaker is genuinely pleased.', '席が取れました。本当に喜んでいます。', 'उनीहरूले टेबल पाए। बोल्ने व्यक्ति साँच्चै खुसी छन्।', '订到了桌位，说话的人真的很高兴。', '자리가 생겼어요. 말하는 사람은 정말 기뻐해요.'],
  dryMeaning: ['They lost their table. The same word can express frustration, not praise.', '席を失いました。同じ言葉でも、ほめるのではなく不満を表すことがあります。', 'उनीहरूको टेबल गुम्यो। उही शब्दले प्रशंसा होइन, खिन्नता पनि जनाउन सक्छ।', '桌位没有了。同一个词也能表达不满，而不是称赞。', '자리를 빼앗겼어요. 같은 말이 칭찬이 아니라 불만을 나타낼 수 있어요.'],
  startHere: ['Two places to start', 'まずはこの2つから', 'सुरु गर्ने दुई ठाउँ', '两个入门场景', '부담 없이 시작할 두 곳'],
  startOptional: ['Pick either one, or skip to a topic that interests you.', 'どちらからでも、気になるテーマからでも始められます。', 'यीमध्ये एउटा रोज्नुहोस्, वा आफूलाई मन परेको विषयमा जानुहोस्।', '任选一个，也可以直接去感兴趣的主题。', '둘 중 하나를 고르거나, 관심 있는 주제로 바로 가도 돼요.'],
  tryReply: ['Try another scene', '別の場面を試す', 'अर्को अवस्था हेर्नुहोस्', '试试另一个场景', '다른 장면으로 연습하기'],
  inLesson: ['In this lesson', 'このレッスンの内容', 'यस पाठमा', '本课内容', '이 레슨의 내용'],
  sceneJump: ['Conversation', '会話', 'कुराकानी', '对话', '대화'],
  patternJump: ['How it works', '表現のはたらき', 'कसरी काम गर्छ', '理解用法', '표현의 원리'],
  tryJump: ['Try a reply', '返事を考える', 'जवाफ दिएर हेर्नुहोस्', '试着回答', '답해 보기'],
  detailJump: ['More detail', '詳しい解説', 'थप विवरण', '更多讲解', '더 자세히 보기'],
  windowLabel: ['Window', '窓', 'झ्याल', '窗户', '창문'],
  partyLabel: ['Invitation', '誘い', 'निम्तो', '邀请', '초대'],
  meetingLabel: ['Meeting', '会議', 'बैठक', '会议', '회의'],
  dinnerLabel: ['Dinner', '食事', 'खाना', '晚餐', '저녁 식사'],
  ask: ['If you’re unsure what someone means, ask.', '意味がはっきりしないときは、聞いてみましょう。', 'अर्थ स्पष्ट नभए सोध्नुहोस्।', '如果不确定对方的意思，可以问问。', '뜻이 분명하지 않을 땐 물어보세요.'],
  wordsBook: ['Everyday slang dictionary', '日常のスラング辞典', 'दैनिक बोलीचालीको शब्दकोश', '日常俚语词典', '일상 속어 사전'],
  adultBook: ['Adult-language reference', '大人向けの表現集', 'वयस्क भाषाको शब्दकोश', '成人用语参考', '성인 표현 자료'],
  fullNotes: ['Full source notes', '詳しい資料', 'पूरा सन्दर्भ सामग्री', '完整参考资料', '참고 자료 전체'],
  vocabulary: ['Vocabulary', '語彙', 'शब्दावली', '词汇', '어휘'],
  about: ['About this guide', 'このガイドについて', 'यस गाइडबारे', '关于本指南', '이 가이드 소개'],
  title: ['The Other Half of English', '英語のもう半分', 'अंग्रेजीको अर्को पाटो', '英语的另一半', '영어의 또 다른 절반'],
  lead: ['See how tone, timing and context change the meaning of everyday English.', '言い方やタイミング、場面によって変わる英語の意味を読み取ります。', 'बोल्ने शैली, समय र सन्दर्भले अंग्रेजीको अर्थ कसरी बदल्छन्, बुझ्नुहोस्।', '看看语气、时机和场合如何改变日常英语的含义。', '말투와 타이밍, 상황에 따라 일상 영어의 의미가 어떻게 달라지는지 살펴보세요.'],
  window: ['You’re by an open window. A colleague looks over.', '開いた窓のそばに座っていると、同僚がこう言います。', 'तपाईं खुला झ्यालको छेउमा बस्नुभएको छ। एक सहकर्मी भन्छन्', '你坐在开着的窗户旁边，一位同事说', '열린 창문 옆에 앉아 있는데 동료가 이렇게 말해요.'],
  question: ['What would you say back?', 'どう返しますか？', 'तपाईं के जवाफ दिनुहुन्छ?', '你会怎么回答？', '어떻게 대답할까요?'],
  reply: ['That gives them a choice. They may be asking you to close the window without saying so directly.', '相手に選択肢を渡せます。遠回しに窓を閉めてほしいと伝えているのかもしれません。', 'यसरी अर्को व्यक्तिलाई रोज्न दिन सकिन्छ। उनीहरूले अप्रत्यक्ष रूपमा झ्याल बन्द गरिदिन आग्रह गरेका हुन सक्छन्।', '这样能让对方自己选择。同事可能是在委婉地请你关窗。', '상대방에게 선택권을 주는 대답이에요. 창문을 닫아 달라는 간접적인 부탁일 수도 있어요.'],
  literal: ['You agree that it’s cold. The open window is another clue. Try offering to close it.', '寒いという気持ちに共感しています。開いた窓にも注目して、閉めようかと聞いてみましょう。', 'तपाईं पनि चिसो मान्दै हुनुहुन्छ। खुला झ्याल अर्को सङ्केत हो। झ्याल बन्द गरिदिऊँ भनेर सोध्नुहोस्।', '你表示自己也觉得冷。开着的窗户也是线索，可以问问对方需不需要关窗。', '춥다는 말에 동의했어요. 열린 창문도 단서예요. 닫아 줄지 물어보세요.'],
  unspoken: ['Read between the lines', '言葉の裏を読む', 'लुकेको अर्थ बुझ्नुहोस्', '听懂言外之意', '숨은 뜻 읽기'],
  habits: ['Keep a conversation going', '会話を続ける', 'कुराकानी जारी राख्नुहोस्', '让对话继续下去', '대화 이어가기'],
  moments: ['4 everyday situations', '日常の4つの場面', 'दैनिक जीवनका ४ अवस्था', '4 个日常情境', '일상 속 네 가지 상황'],
  moves: ['8 conversation habits', '8つの会話のコツ', 'कुराकानीका ८ बानी', '8 个对话习惯', '여덟 가지 대화 습관'],
  choose: ['Choose what to learn', '学びたいテーマを選ぶ', 'सिक्ने विषय रोज्नुहोस्', '选择学习主题', '배울 주제 고르기'],
  conversation: ['Tone & intent', '口調と意図', 'बोल्ने शैली र आशय', '语气和意图', '말투와 의도'],
  slang: ['Slang & strong language', 'スラングと強い表現', 'बोलचाल र कडा भाषा', '俚语和强烈用语', '속어와 거친 표현'],
  culture: ['Culture & communities', '文化とコミュニティ', 'संस्कृति र समुदाय', '文化与社群', '문화와 공동체'],
  reference: ['Reference', '参考資料', 'सन्दर्भ सामग्री', '参考资料', '참고 자료'],
  all: ['All topics', 'テーマ一覧', 'सबै विषय', '全部主题', '전체 주제'],
  continue: ['Continue', '続きから', 'जारी राख्नुहोस्', '继续', '이어서 학습'],
  listen: ['Listen to conversation', '会話を聞く', 'कुराकानी सुन्नुहोस्', '听对话', '대화 듣기'],
  stop: ['Stop', '停止', 'रोक्नुहोस्', '停止', '멈춤'],
  words: ['Words in this conversation', 'この会話の表現', 'यस कुराकानीका शब्द', '对话中的表达', '대화 속 표현'],
  tryIt: ['Your turn', '考えてみよう', 'अब तपाईंको पालो', '轮到你了', '직접 해 보기'],
  reveal: ['See an explanation', '解説を見る', 'व्याख्या हेर्नुहोस्', '查看解析', '해설 보기'],
  hide: ['Hide explanation', '解説を閉じる', 'व्याख्या लुकाउनुहोस्', '收起解析', '해설 닫기'],
  next: ['Next situation', '次の場面', 'अर्को अवस्था', '下一个情境', '다음 상황'],
  again: ['Try again', 'もう一度', 'फेरि प्रयास गर्नुहोस्', '再试一次', '다시 해보기'],
  fit: ['Why this fits', 'この答えが合う理由', 'यो जवाफ किन मिल्छ', '为什么合适', '이 답이 어울리는 이유'],
  clue: ['A clue to listen for', '聞き取るヒント', 'ध्यान दिनुपर्ने सङ्केत', '注意这个线索', '귀 기울일 단서'],
  review: ['Review the conversation', '会話に戻る', 'कुराकानी दोहोर्‍याउनुहोस्', '回顾对话', '대화 복습하기'],
  situations: ['Read the situation', '場面から考える', 'अवस्था बुझ्नुहोस्', '理解情境', '상황 파악하기'],
  explain: ['What could this mean?', 'どんな意味でしょう？', 'यसको अर्थ के हुन सक्छ?', '这可能是什么意思？', '무슨 뜻일까요?'],
  examples: ['More examples', 'ほかの例', 'थप उदाहरण', '更多例子', '다른 예시'],
}

export function guideLabel(language, key) {
  const index = ['en', 'ja', 'ne', 'zh', 'ko'].indexOf(language)
  return labels[key][index] || labels[key][0]
}

// Keep the spoken English title and give the purpose in the learner's language.
const topicHints = {
  ja: [
    'スラングが伝える、言葉の意味以上のこと。', 'この場面ではどういう意味？', '一つの言葉がもつ複数の意味。', '相手に合わせて伝え方を変える。', '言葉にしていない意図をくみ取る。', '書き言葉にはない話し言葉のリズム。', '冗談？ それとも本気？', '強い言葉でも相手を責めているとは限らない。', '短い表現に込められた背景を知る。', '同じ国でも地域によって変わる話し方。', '仲間だけに通じる言葉を読み解く。', '暮らしの変化と言葉の移り変わり。', '言い方で変わる言葉の意味。',
  ],
  ne: [
    'बोलचालका शब्दले अर्थबाहेक अरू के बताउँछन्?', 'यहाँ यो शब्दको अर्थ के हो?', 'एउटै शब्दका फरक अर्थ।', 'व्यक्तिअनुसार भन्ने तरिका बदल्नुहोस्।', 'नभनिएको आशय बुझ्नुहोस्।', 'बोल्ने र लेख्ने शैली कसरी फरक हुन्छन्?', 'ठट्टा हो कि गम्भीर कुरा?', 'कडा शब्द सधैँ आक्रमण हुँदैन।', 'थोरै शब्दपछिको कथा बुझ्नुहोस्।', 'एकै देशभित्र बोल्ने फरक शैलीहरू।', 'समूहभित्र मात्र बुझिने शब्दहरू।', 'जीवनसँगै बदलिने भाषा।', 'स्वरअनुसार बदलिने अर्थ।',
  ],
  zh: [
    '俚语还能传达哪些信息？', '这个词在这里是什么意思？', '一个词可以有好几种意思。', '同样的话，对不同的人怎么说？', '听懂没有说出口的意思。', '口语和书面语有何不同？', '是在开玩笑还是认真的？', '说粗话不一定是在骂人。', '短短几个字背后的故事。', '同一个国家也有不同的说法。', '听懂圈内人的行话。', '语言随生活而变化。', '语气如何改变话里的意思？',
  ],
  ko: [
    '속어가 뜻 외에 전하는 것들', '여기서 이 단어는 무슨 뜻일까요?', '단어 하나에 담긴 여러 뜻', '상대에 맞춰 말투 바꾸기', '말하지 않은 속뜻 듣기', '말과 글은 어떻게 다를까요?', '농담일까요, 진심일까요?', '거친 말이 늘 공격은 아니에요.', '짧은 말에 담긴 이야기', '같은 나라 안의 다양한 말투', '특정 집단에서만 쓰는 말', '생활에 따라 달라지는 말', '목소리에 따라 달라지는 뜻',
  ],
}
export function topicHint(lang, item) {
  return topicHints[lang]?.[item.num - 1] ?? item.subtitle
}
