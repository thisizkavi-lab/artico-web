#!/usr/bin/env node
/**
 * Prototype upgrade for Chapter 01 (Greetings) "Check real situations" quiz:
 * - Expands Chapter 01 from 5 -> 10 authentic everyday greeting situations (l1-q1..l1-q10)
 * - Adds tailored per-option explanations (optionExplanations[0..3]) in all 5 languages
 *   (en, ja, ne, zh, ko) so learners immediately see WHY their chosen answer is wrong or right,
 *   and can inspect any of the other choices too.
 */
import fs from 'node:fs'
import path from 'node:path'

const LESSON_PATH = path.resolve(import.meta.dirname, '../public/social-fluency/lessons/lesson-1.json')
const lesson = JSON.parse(fs.readFileSync(LESSON_PATH, 'utf8'))

const ch01Situations = [
  {
    id: 'l1-q1',
    prompt: {
      en: 'The barista smiles and says, "Morning! How are you doing today?" What is the most natural reply?',
      ja: 'カフェのバリスタが笑顔で "Morning! How are you doing today?" と声をかけてきました。いちばん自然な返し方はどれですか？',
      ne: 'क्याफेको काउन्टरमा बारिस्टाले हाँस्दै "Morning! How are you doing today?" भन्छन्। त्यस्तो बेला कुन जवाफ सबैभन्दा राम्रो सुनिन्छ?',
      zh: '咖啡师笑着对你说了句“Morning! How are you doing today?”，下面哪句回复最自然？',
      ko: '바리스타가 환하게 웃으며 “Morning! How are you doing today?” 하고 인사를 건넸어요. 어떻게 답하는 게 가장 잘 어울릴까요?',
    },
    options: [
      'Not much, just grabbing coffee.',
      'I am fine, thank you, and please give me coffee.',
      'Good, thanks! How are you?',
      'Long time no see!',
    ],
    correctIndex: 2,
    explanation: {
      en: '"Good, thanks! How are you?" warmly answers a "How are you" check-in and bounces it right back.',
      ja: 'How are you 系の挨拶には、"Good, thanks! How are you?" のように明るく答えて相手にも返すのが自然です。',
      ne: '"How are you" खालको हालखबरमा "Good, thanks! How are you?" ले न्यानो जवाफ दिन्छ र उताको खबर पनि फर्काएर सोध्छ।',
      zh: '“Good, thanks! How are you?”刚好接住了对方的“How are you”问候，礼貌道谢后再反问一句，自然又亲切。',
      ko: '“How are you”로 시작하는 안부에는 “Good, thanks! How are you?”처럼 밝게 답하고 바로 되물어 주는 게 가장 자연스러워요.',
    },
    optionExplanations: [
      {
        en: '"Not much" answers "What\'s up?" (what you\'re doing), not "How are you doing?" (how you feel).',
        ja: '「Not much」は "What\'s up?"（何してるの？）への返事なので、"How are you doing?" とはかみ合いません。',
        ne: '"Not much" चाहिँ "What\'s up?" को जवाफ हो, "How are you doing?" को होइन।',
        zh: '“Not much”是用来回“What\'s up?”（在忙什么）的，接在“How are you doing?”后面有点答非所问。',
        ko: '“Not much”는 “What\'s up?”에 쓰는 답이라서 “How are you doing?”에는 잘 맞지 않아요.',
      },
      {
        en: '"I am fine, thank you, and please give me coffee." sounds stiff and textbook-like—and jumps abruptly into ordering.',
        ja: '教科書の暗記のように硬く、挨拶を返さずにいきなり注文していて少しぶっきらぼうに聞こえます。',
        ne: 'किताबी र अलि कडा सुनिन्छ, अनि अभिवादन नफर्काई सिधै अर्डर गरेजस्तो लाग्छ।',
        zh: '听起来像背课文一样生硬，而且没回问对方就直接点单，略显突兀。',
        ko: '교과서 문장처럼 딱딱하고, 안부를 되묻지 않은 채 바로 주문해서 조금 어색하게 들려요.',
      },
      {
        en: 'Warm, quick, and natural—it directly answers "How are you doing?" and returns the greeting.',
        ja: '明るくて自然です。"How are you doing?" にぴったり答えつつ、相手にも気持ちよく返せています。',
        ne: 'न्यानो र स्वाभाविक छ—यसले "How are you doing?" को सही जवाफ दिएर उता पनि सोध्छ।',
        zh: '自然又热情——既准确回应了“How are you doing?”，又顺手把问候抛回给对方。',
        ko: '따뜻하고 자연스러워요. “How are you doing?”에 딱 맞게 답하고 상대 안부도 챙겼어요.',
      },
      {
        en: '"Long time no see!" is for reconnecting with someone you know well after weeks or months apart, not a café greeting.',
        ja: '「Long time no see!」はしばらく会っていなかった知り合いと再会したときの言葉で、カフェの店員さんには不自然です。',
        ne: '"Long time no see!" लामो समयपछि चिनजानको मान्छे भेटिँदा भनिन्छ, क्याफेको सामान्य भेटमा होइन।',
        zh: '“Long time no see!”是跟很久没见的熟人重逢时用的，用在咖啡店日常打招呼里不太合适。',
        ko: '“Long time no see!”는 오래 못 본 지인을 다시 만났을 때 쓰는 말이라 카페 인사로는 어색해요.',
      },
    ],
  },
  {
    id: 'l1-q2',
    prompt: {
      en: 'Your friend walks into the break room and says, "Hey, what\'s up?" Which reply fits best?',
      ja: '友達が休憩室に入ってきて "Hey, what\'s up?" と言いました。いちばんしっくりくる返事はどれですか？',
      ne: 'साथी ब्रेक रुममा पस्दै "Hey, what\'s up?" भन्छ। कुन जवाफ सबैभन्दा मिल्छ?',
      zh: '朋友走进休息室对你说了句“Hey, what\'s up?”，哪句回复最合拍？',
      ko: '친구가 휴게실에 들어오면서 “Hey, what\'s up?”이라고 했어요. 가장 잘 어울리는 답은 무엇일까요?',
    },
    options: [
      'Not much, just grabbing coffee. You?',
      'I am very good today, thank you.',
      'Yes, everything is up.',
      'Good afternoon to you too.',
    ],
    correctIndex: 0,
    explanation: {
      en: '"What\'s up?" asks "What\'s happening?", so "Not much, just..." fits naturally while "I am fine" mismatches the question.',
      ja: '"What\'s up?" は「何かあった？何してるの？」という意味なので、"Not much, just..." と軽く返すのが定番です。',
      ne: '"What\'s up?" ले "के भइरहेको छ / के गर्दैछौ?" सोध्छ, त्यसैले "Not much, just..." सबैभन्दा स्वाभाविक हुन्छ।',
      zh: '“What\'s up?”问的是“近况如何 / 在干嘛”，用“Not much, just...”回应最地道。',
      ko: '“What\'s up?”은 “무슨 일 있어? 뭐 해?”라는 뜻이라 “Not much, just...”로 가볍게 답하는 게 자연스러워요.',
    },
    optionExplanations: [
      {
        en: 'Spot on! "Not much" matches "What\'s up?", mentions what you\'re doing, and tosses "You?" right back.',
        ja: 'ぴったりです！"What\'s up?" に "Not much" で自然に答え、今していることと「You?」を添えられています。',
        ne: 'एकदम सही! "What\'s up?" को लागि "Not much" मिल्छ, अनि के गर्दैछु भनेर "You?" पनि फर्काएको छ।',
        zh: '完全地道！用“Not much”接“What\'s up?”，顺带提一下手头的事再反问一句“You?”。',
        ko: '딱 맞아요! “What\'s up?”에 “Not much”로 자연스럽게 답하고 “You?”로 대화를 이어갔어요.',
      },
      {
        en: 'Too formal for a friend, and it answers "How are you?" rather than "What\'s up?" ("What\'s happening?").',
        ja: '友達相手には硬すぎますし、"What\'s up?"（何してるの？）ではなく "How are you?" への返事になってしまっています。',
        ne: 'साथीसँग अलि धेरै औपचारिक भयो, अनि यो "What\'s up?" भन्दा पनि "How are you?" को जवाफ हो।',
        zh: '对朋友来说太正式了，而且这句是在回答“How are you?”，没接上“What\'s up?”的意思。',
        ko: '친구에게 쓰기엔 너무 격식적이고, “What\'s up?”이 아니라 “How are you?”에 대한 답이에요.',
      },
      {
        en: '"What\'s up?" is an idiom meaning "What\'s happening?"—taking "up" literally sounds like a joke or misunderstanding.',
        ja: '"What\'s up?" の "up" は文字通りの「上」ではなく「何か起きている？」という意味なので、直訳すると不自然です。',
        ne: '"What\'s up?" एउटा बोलचालको शैली हो—"up" लाई शाब्दिक रूपमा लिँदा अनौठो सुनिन्छ।',
        zh: '“What\'s up?”是固定口语，意思是“怎么了/在忙啥”，按字面回“everything is up”会让人听不懂。',
        ko: '“What\'s up?”은 관용 표현이라 “up”을 문자 그대로 받아치면 농담이나 오해처럼 들려요.',
      },
      {
        en: 'They didn\'t say "Good afternoon", so saying "to you too" doesn\'t match what they actually said.',
        ja: '相手は "Good afternoon" と言っていないので、"to you too"（あなたもね）とかみ合いません。',
        ne: 'साथीले "Good afternoon" भनेकै छैन, त्यसैले "to you too" भन्दा कुरा मिल्दैन।',
        zh: '对方根本没说“Good afternoon”，回一句“to you too”会显得没在听对方说话。',
        ko: '상대가 “Good afternoon”이라고 한 적이 없는데 “to you too”라고 하면 말이 어긋나요.',
      },
    ],
  },
  {
    id: 'l1-q3',
    prompt: {
      en: 'You bump into an old classmate at the grocery store after a couple of months. How do you greet them warmly?',
      ja: '数か月ぶりにスーパーで昔の同級生にばったり会いました。温かく挨拶するならどれですか？',
      ne: 'केही महिनापछि पसलमा पुरानो सहपाठीसँग अचानक भेट भयो। न्यानो अभिवादन कसरी गर्ने?',
      zh: '几个月没见的老同学在超市偶遇了，怎么热情打招呼最自然？',
      ko: '몇 달 만에 마트에서 옛 동창을 우연히 마주쳤어요. 반갑게 인사하려면 뭐라고 할까요?',
    },
    options: [
      'Keeping busy!',
      'Good, can\'t complain.',
      'Why have I not seen you?',
      'Oh hey! Long time no see!',
    ],
    correctIndex: 3,
    explanation: {
      en: '"Oh hey! Long time no see!" shows instant warmth and happy surprise when reconnecting.',
      ja: '"Oh hey! Long time no see!" は、偶然の再会に対する嬉しい驚きと親しみが一瞬で伝わります。',
      ne: '"Oh hey! Long time no see!" ले अचानक भेट हुँदाको खुशी र आत्मीयता तुरुन्तै देखाउँछ।',
      zh: '“Oh hey! Long time no see!”一下子就传达出久别重逢的惊喜和热情。',
      ko: '“Oh hey! Long time no see!”는 뜻밖의 재회에 대한 반가움과 친근함이 바로 전해져요.',
    },
    optionExplanations: [
      {
        en: '"Keeping busy!" is an answer to "How have you been?"—not an opening greeting when you first spot someone.',
        ja: '「Keeping busy!」は近況を聞かれたときの返事なので、見かけて最初にかける挨拶にはなりません。',
        ne: '"Keeping busy!" हालखबर सोधेपछिको जवाफ हो, भेट्नेबित्तिकैको पहिलो अभिवादन होइन।',
        zh: '“Keeping busy!”是回答“最近怎么样”用的，不适合作为刚碰面时的第一句招呼。',
        ko: '“Keeping busy!”는 근황을 물었을 때 하는 답이라서 첫인사로 꺼내면 어색해요.',
      },
      {
        en: '"Good, can\'t complain." answers a check-in question that nobody has asked yet.',
        ja: 'まだ相手から調子を聞かれていないのに答えを返してしまっています。',
        ne: 'कसैले हालखबर सोध्नुअघि नै जवाफ दिएजस्तो सुनिन्छ।',
        zh: '对方还没问你近况呢，直接说“挺好的”有点抢答。',
        ko: '아직 상대가 안부를 묻지도 않았는데 대답부터 하는 셈이 돼요.',
      },
      {
        en: '"Why have I not seen you?" sounds accusatory, as if you\'re blaming them for disappearing.',
        ja: '「なんで会わなかったの？」と相手を責めているように聞こえてしまいます。',
        ne: 'यो अलि दोष लगाएजस्तो वा गाली गरेजस्तो सुनिन्छ।',
        zh: '听起来像是在质问对方“你怎么躲着我”，少了重逢的温暖。',
        ko: '상대를 탓하거나 따지는 것처럼 들려서 반가운 느낌이 사라져요.',
      },
      {
        en: 'Warm and natural! "Oh hey!" catches the happy surprise, and "Long time no see!" acknowledges the time apart.',
        ja: '温かくて自然です！"Oh hey!" で嬉しい驚きを出し、"Long time no see!" で久しぶり感を伝えられます。',
        ne: 'न्यानो र स्वाभाविक! "Oh hey!" ले खुशीको आश्चर्य र "Long time no see!" ले लामो समयपछिको भेट जनाउँछ।',
        zh: '热情又自然！“Oh hey!”带出偶遇的惊喜，“Long time no see!”点出好久不见。',
        ko: '반갑고 자연스러워요! “Oh hey!”로 깜짝 반가움을, “Long time no see!”로 오랜만임을 잘 표현했어요.',
      },
    ],
  },
  {
    id: 'l1-q4',
    prompt: {
      en: 'It is a hectic Tuesday and you are tired, so when a coworker asks "How\'s it going?", you want to sound honest without complaining. What do you say?',
      ja: 'バタバタした火曜日でちょっとお疲れ気味。同僚に "How\'s it going?" と聞かれ、愚痴っぽくならずに正直に答えるなら？',
      ne: 'मङ्गलबार कामको चापले थाकेको बेला सहकर्मीले "How\'s it going?" सोध्दा गुनासो नगरी इमानदार जवाफ के दिने?',
      zh: '周二忙得精疲力竭，同事问你“How\'s it going?”，你想诚实又不想显得在抱怨，该怎么回？',
      ko: '바쁜 화요일이라 조금 지친 상태예요. 동료가 “How\'s it going?”이라고 물을 때, 불평처럼 들리지 않게 솔직히 답하려면?',
    },
    options: [
      'My day is terrible and I want to leave.',
      'Hanging in there! How about you?',
      'Not much, nice to meet you.',
      'Good morning!',
    ],
    correctIndex: 1,
    explanation: {
      en: '"Hanging in there!" lets people know your day is busy in a light, relatable way while keeping the chat friendly.',
      ja: '"Hanging in there!" は「なんとかやってるよ！」という軽やかなニュアンスで、忙しさを正直に伝えつつ場が重くなりません。',
      ne: '"Hanging in there!" ले व्यस्त र थकित भए पनि हल्का र मिलनसार तरिकाले "चल्दैछ, धान्दैछु" भन्ने भाव दिन्छ।',
      zh: '“Hanging in there!”轻松又真实，表达“还在硬撑着/忙着呢”，既诚实又不会让气氛变沉重。',
      ko: '“Hanging in there!”는 바쁘고 힘들지만 가볍고 친근하게 “그럭저럭 버티고 있어요!”라고 전하는 최고의 표현이에요.',
    },
    optionExplanations: [
      {
        en: 'Too heavy for a quick hallway check-in—it sounds like venting rather than keeping it light.',
        ja: 'ちょっとした挨拶には重すぎます。愚痴っぽくなって相手が返事に困ってしまいます。',
        ne: 'छोटो हालखबरको लागि धेरै भारी र गुनासो गरेजस्तो सुनिन्छ।',
        zh: '作为日常寒暄太沉重了，听起来像在发牢骚，会让同事不知怎么接话。',
        ko: '가벼운 안부 인사 치고는 너무 무겁고 불평처럼 들려요.',
      },
      {
        en: 'Perfect! Warm, relatable, and honest—you share that it\'s a busy day and invite them to share too.',
        ja: '完璧です！忙しい本音をユーモア混じりに軽く伝えつつ、"How about you?" で会話も広げられています。',
        ne: 'एकदम गजब! व्यस्त दिनको इमानदार जवाफ हल्का रूपमा दिएर "How about you?" पनि सोधेको छ।',
        zh: '完美！既诚实又轻松，还能顺手问一句“How about you?”保持友好互动。',
        ko: '완벽해요! 바쁜 하루를 가볍고 공감 가게 전하면서 “How about you?”로 자연스럽게 이어갔어요.',
      },
      {
        en: '"Nice to meet you" is only for meeting someone for the very first time, not an existing coworker.',
        ja: '「Nice to meet you」は初対面の相手に使う言葉なので、いつもの同僚には不自然です。',
        ne: '"Nice to meet you" पहिलोपटक भेटेको मान्छेलाई मात्र भनिन्छ, चिनिसकेको सहकर्मीलाई होइन।',
        zh: '“Nice to meet you”只用于初次见面，对已经认识的同事说会非常奇怪。',
        ko: '“Nice to meet you”는 처음 만난 사람에게만 쓰는 말이라 이미 아는 동료에게는 어색해요.',
      },
      {
        en: 'Saying only "Good morning!" ignores their check-in question ("How\'s it going?") completely.',
        ja: '"How\'s it going?" と聞かれているのに "Good morning!" だけ返すと、質問をスルーした印象になります。',
        ne: 'उनीहरूले सोधेको "How\'s it going?" प्रश्नको जवाफ नै नदिएजस्तो हुन्छ।',
        zh: '对方问了“How\'s it going?”，只回一句“Good morning!”像没听见人家的问题。',
        ko: '상대가 “How\'s it going?”이라고 물었는데 질문에 전혀 답하지 않고 넘긴 셈이 돼요.',
      },
    ],
  },
  {
    id: 'l1-q5',
    prompt: {
      en: 'You walk up to the office coffee machine next to a teammate you see often. How do you casually start the interaction?',
      ja: '職場のコーヒーマシンのそばで、よく顔を合わせるチームメイトと並びました。気軽に話しかけるなら？',
      ne: 'अफिसको कफी मेसिननेर सधैँ भेटिरहने सहकर्मीसँग उभिँदा सहज रूपमा कसरी कुरा सुरु गर्ने?',
      zh: '你在公司咖啡机旁碰到常一起工作的同事，怎么轻松自然地开场？',
      ko: '회사 커피 머신 앞에서 자주 보는 팀원과 나란히 섰어요. 가볍게 말을 건네려면?',
    },
    options: [
      'Long time no see!',
      'How do you do, colleague?',
      'Hey, how\'s it going?',
      'I know, right?',
    ],
    correctIndex: 2,
    explanation: {
      en: '"Hey, how\'s it going?" is the relaxed everyday opener for coworkers and peers you see regularly.',
      ja: 'よく会う同僚には、"Hey, how\'s it going?" のような肩の力が抜けた挨拶がいちばん自然です。',
      ne: 'नियमित भेटिने सहकर्मीसँग "Hey, how\'s it going?" सबैभन्दा सहज र स्वाभाविक सुरुवात हो।',
      zh: '对经常见面的同事，“Hey, how\'s it going?”是最自然轻松的日常开场白。',
      ko: '자주 보는 동료에게는 “Hey, how\'s it going?”처럼 힘 뺀 일상 인사가 가장 자연스러워요.',
    },
    optionExplanations: [
      {
        en: 'You see this teammate often, so "Long time no see!" wouldn\'t make sense unless you\'re joking.',
        ja: 'よく会っている相手なので、冗談でない限り "Long time no see!" は状況に合いません。',
        ne: 'नियमित भेटिरहने सहकर्मीलाई "Long time no see!" भन्दा सन्दर्भ मिल्दैन।',
        zh: '你们经常见面，说“好久不见”除非是在开玩笑，否则不合情境。',
        ko: '자주 보는 동료에게 “오랜만이에요!”라고 하면 농담이 아닌 이상 어색해요.',
      },
      {
        en: '"How do you do, colleague?" sounds overly Victorian and robotic—nobody calls a teammate "colleague" out loud.',
        ja: '「How do you do」は時代劇のように古風で、相手に「colleague」と呼びかけることもまずありません。',
        ne: '"How do you do, colleague?" एकदम पुरानो र रोबोटजस्तो सुनिन्छ—बोलचालमा कसैले "colleague" भनेर बोलाउँदैन।',
        zh: '“How do you do”过于古板，而且英语里日常几乎不会直接叫别人“colleague”。',
        ko: '“How do you do”는 지나치게 고풍스럽고, 실제로 동료를 “colleague”라고 부르지 않아요.',
      },
      {
        en: 'Natural and easy! Friendly for a regular teammate without being stiff or over-the-top.',
        ja: '自然でちょうどいい距離感！堅苦しくもなく馴れ馴れしすぎない定番のひと言です。',
        ne: 'एकदम स्वाभाविक! नियमित भेटिने सहकर्मीका लागि न धेरै कडा, न धेरै अनौपचारिक।',
        zh: '自然又顺口！对常见面的同事来说既亲切又不显得生分。',
        ko: '자연스럽고 편해요! 자주 보는 동료에게 딱 좋은 부드러운 첫마디예요.',
      },
      {
        en: '"I know, right?" is a way to agree with something someone just said—it can\'t open a silent conversation.',
        ja: '「I know, right?」は相手の発言に同意するフレーズなので、会話の最初には使えません。',
        ne: '"I know, right?" कसैको कुरामा सहमति जनाउन भनिन्छ—कुरा सुरु गर्न होइन।',
        zh: '“I know, right?”是附和别人刚说的话用的，不能用来凭空开场。',
        ko: '“I know, right?”는 상대 말에 맞장구칠 때 쓰는 표현이라 대화를 여는 말로는 맞지 않아요.',
      },
    ],
  },
  {
    id: 'l1-q6',
    prompt: {
      en: 'You step into your apartment elevator at 8:00 AM with a neighbor you see a few times a week. What feels most natural?',
      ja: '朝8時、週に何度か顔を合わせるご近所さんとマンションのエレベーターで一緒になりました。いちばん自然な挨拶は？',
      ne: 'बिहान ८ बजे हप्तामा केहीपटक भेटिने छिमेकीसँग अपार्टमेन्टको लिफ्टमा सँगै पर्नुभयो। कुन अभिवादन सबैभन्दा स्वाभाविक सुनिन्छ?',
      zh: '早上8点在公寓电梯里遇到一周见几次的邻居，怎么打招呼最自然？',
      ko: '아침 8시, 일주일에 몇 번 마주치는 이웃과 아파트 엘리베이터에 같이 탔어요. 가장 자연스러운 인사는?',
    },
    options: [
      'Good evening! How was your day?',
      'Morning! Busy day ahead?',
      'Good morning, neighbor, how is your health?',
      'Hey! What are you up to tonight?',
    ],
    correctIndex: 1,
    explanation: {
      en: 'A light "Morning!" plus a brief friendly check-in like "Busy day ahead?" fits a quick neighbor moment without feeling intrusive.',
      ja: '朝のエレベーターでは、"Morning!" に "Busy day ahead?" のような軽いひと言を添えると、距離感を保ちつつ感じよく挨拶できます。',
      ne: 'बिहानको लिफ्टमा छोटो "Morning!" सँगै "Busy day ahead?" जस्तो हल्का प्रश्न राख्दा सहज र मैत्रीपूर्ण सुनिन्छ।',
      zh: '简短的一句“Morning!”加上轻松的“Busy day ahead?”，礼貌又不会让邻居觉得有压力。',
      ko: '짧은 “Morning!” 뒤에 “Busy day ahead?” 같은 가벼운 안부를 붙이면 부담 없고 정감 있어요.',
    },
    optionExplanations: [
      {
        en: 'Wrong time of day! At 8:00 AM, "Good evening" and "How was your day?" don\'t match the morning.',
        ja: '時間帯が違います！朝8時に「Good evening」や「今日どうだった？」は不自然です。',
        ne: 'समय मिलेन! बिहान ८ बजे "Good evening" र दिन कस्तो रह्यो भनेर सोध्न मिल्दैन।',
        zh: '时间不对！早上8点说“Good evening”和“今天过得怎么样”会让人一头雾水。',
        ko: '시간대가 맞지 않아요! 아침 8시에 “Good evening”이나 하루가 어땠냐고 물으면 어색해요.',
      },
      {
        en: 'Spot on! Short "Morning!" is warm and natural, and "Busy day ahead?" keeps small talk effortless.',
        ja: 'ぴったり！短めの "Morning!" は親しみやすく、"Busy day ahead?" で自然なひと言になっています。',
        ne: 'एकदम सही! छोटो "Morning!" न्यानो सुनिन्छ र "Busy day ahead?" ले हल्का कुराकानी जोड्छ।',
        zh: '刚刚好！“Morning!”亲切简短，“Busy day ahead?”让电梯里的寒暄轻松自然。',
        ko: '딱 좋아요! 짧은 “Morning!”은 친근하고, “Busy day ahead?”가 엘리베이터 스몰톡에 꼭 맞아요.',
      },
      {
        en: 'Calling someone "neighbor" and asking "how is your health?" sounds stiff and unnatural in modern English.',
        ja: '相手を "neighbor" と呼んだり「健康状態はどうですか」と聞くのは、現代の会話ではとても硬く聞こえます。',
        ne: 'कसैलाई "neighbor" भनेर बोलाउनु र "how is your health?" सोध्नु अस्वाभाविक र कडा सुनिन्छ।',
        zh: '直接称呼对方“neighbor”并问“身体可好”听起来非常生硬，像翻译腔。',
        ko: '상대를 “neighbor”라고 부르며 건강 상태를 묻는 말은 현대 영어에서 지나치게 딱딱해요.',
      },
      {
        en: 'Asking a casual neighbor about their evening plans at 8:00 AM feels a bit too personal and premature.',
        ja: '朝8時にご近所さんへ「今夜何するの？」と聞くのは少し踏み込みすぎで不自然です。',
        ne: 'बिहानै छिमेकीलाई बेलुकाको योजना सोध्नु अलि धेरै व्यक्तिगत सुनिन्छ।',
        zh: '大清早问普通邻居“今晚打算干嘛”显得有点太私人，时机也不对。',
        ko: '아침 8시에 이웃에게 오늘 밤 계획을 묻는 건 조금 사적이고 이른 느낌이에요.',
      },
    ],
  },
  {
    id: 'l1-q7',
    prompt: {
      en: 'You walk into a neighborhood bakery at 2:00 PM and the owner waves from behind the counter. How do you greet them?',
      ja: '午後2時に近所のパン屋さんへ入ると、店主がカウンター越しに手を振ってくれました。どう挨拶しますか？',
      ne: 'दिउँसो २ बजे टोलको बेकरीमा पस्दा पसलेले काउन्टरबाट हात हल्लाउनुभयो। कसरी अभिवादन गर्ने?',
      zh: '下午2点走进社区面包店，老板在柜台后向你挥手，怎么打招呼最合适？',
      ko: '오후 2시에 동네 빵집에 들어갔더니 사장님이 카운터 너머로 반갑게 손을 흔들어요. 어떻게 인사할까요?',
    },
    options: [
      'Good morning! How are you?',
      'Good night! Nice to see you.',
      'Not much! You?',
      'Hey, good afternoon! How\'s your day going?',
    ],
    correctIndex: 3,
    explanation: {
      en: 'At 2:00 PM, "Hey, good afternoon! How\'s your day going?" fits both the time of day and the warm neighborhood vibe.',
      ja: '午後2時なら "Hey, good afternoon! How\'s your day going?" が時間帯にもお店の温かい雰囲気にもぴったりです。',
      ne: 'दिउँसो २ बजे "Hey, good afternoon! How\'s your day going?" समय र न्यानो माहौल दुवैसँग मिल्छ।',
      zh: '下午2点说“Hey, good afternoon! How\'s your day going?”既符合时间，又很有邻里间的亲切感。',
      ko: '오후 2시에는 “Hey, good afternoon! How\'s your day going?”이 시간대와 따뜻한 동네 분위기에 딱 맞아요.',
    },
    optionExplanations: [
      {
        en: '"Good morning" only works before noon—at 2:00 PM it sounds like you lost track of the time.',
        ja: '「Good morning」はお昼前まで。午後2時に言うと時間を勘違いしているように聞こえます。',
        ne: '"Good morning" मध्याह्नअघि मात्र भनिन्छ—दिउँसो २ बजे समय बिर्सेजस्तो सुनिन्छ।',
        zh: '“Good morning”只在中午前用，下午2点说会让人觉得你记错时间了。',
        ko: '“Good morning”은 정오 전에만 써요. 오후 2시에 쓰면 시간을 착각한 것처럼 들려요.',
      },
      {
        en: '"Good night" is a goodbye before leaving or sleeping—never an opening greeting when you arrive.',
        ja: '「Good night」は別れ際や寝る前の挨拶で、お店に入ったときの「こんにちは」には使えません。',
        ne: '"Good night" छुट्टिँदा वा सुत्ने बेला मात्र भनिन्छ, भेट्दाको सुरुवाती अभिवादनमा कहिल्यै प्रयोग हुँदैन।',
        zh: '“Good night”是道别或睡前说的，不能用来作为进门打招呼。',
        ko: '“Good night”은 헤어질 때나 잠들기 전에 쓰는 말이라 도착했을 때 인사로는 쓰지 않아요.',
      },
      {
        en: '"Not much! You?" is an answer to "What\'s up?"—nobody asked you a question yet.',
        ja: '「Not much! You?」は "What\'s up?" への返事なので、何も聞かれていない場面では唐突です。',
        ne: '"Not much! You?" कसैले "What\'s up?" सोधेपछि मात्र भनिन्छ।',
        zh: '“Not much! You?”是回答“What\'s up?”用的，老板还没问你呢。',
        ko: '“Not much! You?”는 “What\'s up?”에 대한 답이라 먼저 건네는 인사가 아니에요.',
      },
      {
        en: 'Warm and right on time! Pairing "good afternoon" with "How\'s your day going?" sounds friendly and natural.',
        ja: '時間帯も雰囲気もバッチリ！親しみやすい "Hey, good afternoon!" に自然なひと言が添えられています。',
        ne: 'समयअनुसार र न्यानो! "good afternoon" सँग "How\'s your day going?" जोड्दा एकदमै स्वाभाविक सुनिन्छ।',
        zh: '贴切又亲切！下午问好配上“How\'s your day going?”自然又暖心。',
        ko: '시간대도 분위기도 완벽해요! “good afternoon”에 “How\'s your day going?”을 더해 아주 자연스러워요.',
      },
    ],
  },
  {
    id: 'l1-q8',
    prompt: {
      en: 'You join a weekly team video call where four coworkers are already on screen. How do you greet the whole group?',
      ja: '週次のチームビデオ会議に入ると、同僚4人がすでに画面に映っています。全員にまとめて挨拶するなら？',
      ne: 'साप्ताहिक टिम भिडियो कलमा पस्दा ४ जना सहकर्मी स्क्रिनमा पहिल्यै हुनुहुन्छ। सबैलाई एकैपटक कसरी अभिवादन गर्ने?',
      zh: '你加入每周团队视频会议，屏幕上已经有四位同事了，怎么跟大家打招呼最自然？',
      ko: '주간 팀 화상 회의에 들어갔더니 동료 4명이 이미 화면에 나와 있어요. 모두에게 자연스럽게 인사하려면?',
    },
    options: [
      'Hi, everyone! How\'s your week going?',
      'Good night, everyone!',
      'Yo, what\'s up, boss?',
      'I\'ve been good, thanks.',
    ],
    correctIndex: 0,
    explanation: {
      en: '"Hi, everyone!" cleanly addresses the whole room at once, and "How\'s your week going?" warms up a weekly check-in.',
      ja: '複数人に向けては "Hi, everyone!" がいちばんすっきり届きます。"How\'s your week going?" を添えると会議の空気も和みます。',
      ne: 'समूहलाई एकैपटक सम्बोधन गर्न "Hi, everyone!" सजिलो हुन्छ र "How\'s your week going?" ले साप्ताहिक भेटलाई सहज बनाउँछ।',
      zh: '面向多人时“Hi, everyone!”最清爽大方，加上“How\'s your week going?”刚好适合周会暖场。',
      ko: '여러 사람에게 한 번에 인사할 땐 “Hi, everyone!”이 가장 깔끔하고, “How\'s your week going?”이 주간 회의에 딱 맞아요.',
    },
    optionExplanations: [
      {
        en: 'Natural and inclusive! It greets the whole group warmly and kicks off a weekly meeting smoothly.',
        ja: '自然でみんなに行き届く挨拶です！週次ミーティングの始め方としてとても感じがいいです。',
        ne: 'स्वाभाविक र सबैलाई समेट्ने! साप्ताहिक मिटिङ सुरु गर्न यो एकदमै मिल्छ।',
        zh: '自然又周到！一口气问候了所有人，也很顺滑地打开了周会话匣子。',
        ko: '자연스럽고 모두를 챙기는 인사예요! 주간 회의를 부드럽게 시작하기에 딱 좋아요.',
      },
      {
        en: '"Good night" closes a conversation or says goodbye at night—use "Good evening" if it\'s late, or "Hi, everyone!" anytime.',
        ja: '「Good night」は別れ際やおやすみの挨拶です。始めるなら「Hi, everyone!」や夜なら「Good evening」を使います。',
        ne: '"Good night" बिदा हुँदा वा सुत्ने बेला भनिन्छ—मिटिङ सुरु गर्दा होइन।',
        zh: '“Good night”是结束道别或晚安，开场不能用；晚上开场要用“Good evening”，平时用“Hi, everyone!”。',
        ko: '“Good night”은 끝인사나 잠들기 전 인사예요. 회의를 시작할 때는 쓰지 않아요.',
      },
      {
        en: '"Yo, what\'s up, boss?" is overly slangy for a full team call and only addresses one person.',
        ja: 'チーム会議には砕けすぎていますし、1人だけに向けて言っているように聞こえてしまいます。',
        ne: 'टिम कलको लागि अलि धेरै अनौपचारिक भयो र एकजनालाई मात्र सम्बोधन गरेजस्तो सुनियो।',
        zh: '在团队会议里太随意带俚语感，而且只顾着跟一个人打招呼。',
        ko: '팀 전체 회의에는 지나치게 가볍고, 한 사람에게만 말하는 것처럼 들려요.',
      },
      {
        en: 'This sounds like you\'re answering "How have you been?" before anyone has greeted you.',
        ja: 'まだ誰も挨拶していないのに「元気でしたよ」と答えていることになってしまいます。',
        ne: 'कसैले सोध्नुअघि नै आफ्नो हालखबरको जवाफ दिएजस्तो भयो।',
        zh: '还没人问你近况呢，一上来就说“我挺好的”会让人摸不着头脑。',
        ko: '아직 아무도 안부를 묻지 않았는데 대답부터 하는 것처럼 들려요.',
      },
    ],
  },
  {
    id: 'l1-q9',
    prompt: {
      en: 'You run into an old college friend at a café and they beam: "It\'s been a while! How\'ve you been?" How do you respond?',
      ja: 'カフェで大学時代の友達と再会し、相手が笑顔で "It\'s been a while! How\'ve you been?" と聞いてきました。どう返しますか？',
      ne: 'क्याफेमा कलेजको पुरानो साथीसँग भेट हुँदा उसले मुस्कुराउँदै "It\'s been a while! How\'ve you been?" भन्यो। कसरी जवाफ दिने?',
      zh: '在咖啡馆偶遇大学老友，对方笑着说“It\'s been a while! How\'ve you been?”，你怎么接话？',
      ko: '카페에서 대학 시절 친구를 만나 상대가 환하게 “It\'s been a while! How\'ve you been?”이라고 물었어요. 어떻게 답할까요?',
    },
    options: [
      'Nice to meet you!',
      'Not much, just grabbing coffee.',
      'I\'ve been good, just super busy! How about you?',
      'Good afternoon, thank you.',
    ],
    correctIndex: 2,
    explanation: {
      en: '"How\'ve you been?" asks about the whole stretch of time since you last met, so "I\'ve been good, just...!" matches both the tense and the warmth.',
      ja: '"How\'ve you been?" は「これまでどうしてた？」という期間の質問なので、"I\'ve been good, just...!" と同じ時制で温かく返すのが自然です。',
      ne: '"How\'ve you been?" ले अघिल्लो भेटदेखि अहिलेसम्मको हालखबर सोध्छ, त्यसैले "I\'ve been good, just...!" समय र भावना दुवैमा मिल्छ।',
      zh: '“How\'ve you been?”问的是这段时间以来过得怎么样，用“I\'ve been good, just...!”回应，时态和温度都刚刚好。',
      ko: '“How\'ve you been?”은 그동안 어떻게 지냈는지 묻는 말이라 “I\'ve been good, just...!”처럼 같은 시제로 따뜻하게 답하는 게 자연스러워요.',
    },
    optionExplanations: [
      {
        en: '"Nice to meet you" is for strangers meeting for the first time—saying it to a college friend sounds like you forgot them!',
        ja: '「Nice to meet you」は初対面用の表現。大学時代の友達に言うと「忘れられた？」と思われてしまいます。',
        ne: '"Nice to meet you" अपरिचितसँग पहिलोपटक भेट्दा मात्र भनिन्छ—पुरानो साथीलाई भन्दा नचिनेजस्तो हुन्छ।',
        zh: '“Nice to meet you”用于初次见面，对大学老友说会像把人家忘了一样。',
        ko: '“Nice to meet you”는 초면에 쓰는 말이라 대학 친구에게 쓰면 못 알아본 것처럼 들려요.',
      },
      {
        en: '"Not much, just grabbing coffee." answers "What are you up to right now?", skipping their question about how life has been.',
        ja: 'これは「今なにしてるの？」への返事なので、「最近どうしてた？」という相手の質問に答えきれていません。',
        ne: 'यसले अहिले के गर्दैछु मात्र भन्छ, तर साथीले त पछिल्लो समय कस्तो बित्यो भनेर सोधेको छ।',
        zh: '这句回答的是“现在在干嘛”，没接住对方问你“这段时间过得怎么样”的问题。',
        ko: '지금 뭘 하는지만 답한 셈이라 그동안 어떻게 지냈는지 묻는 질문과 어긋나요.',
      },
      {
        en: 'Natural and warm! "I\'ve been good..." mirrors "How\'ve you been?", adds a real detail, and asks about them too.',
        ja: '自然で温かい返事です！"How\'ve you been?" に "I\'ve been good..." で呼応し、近況も添えて聞き返せています。',
        ne: 'न्यानो र स्वाभाविक! "How\'ve you been?" को जवाफ "I\'ve been good..." बाट दिएर साथीको पनि खबर सोधेको छ।',
        zh: '地道又热情！用“I\'ve been good...”呼应“How\'ve you been?”，带点近况再反问对方。',
        ko: '자연스럽고 따뜻해요! “How\'ve you been?”에 “I\'ve been good...”로 호응하고 근황을 덧붙여 되물었어요.',
      },
      {
        en: 'Way too stiff and formal for an old friend—and it doesn\'t answer how you\'ve been.',
        ja: '昔の友達相手には硬すぎますし、「どうしてた？」という質問にも答えていません。',
        ne: 'पुरानो साथीसँग एकदमै कडा र औपचारिक सुनियो, अनि हालखबरको जवाफ पनि दिएन।',
        zh: '对老朋友来说太生硬客套，而且完全没回答近况。',
        ko: '오랜 친구에게 너무 딱딱하고, 어떻게 지냈는지 묻는 말에도 답하지 않았어요.',
      },
    ],
  },
  {
    id: 'l1-q10',
    prompt: {
      en: 'On a relaxed Saturday afternoon, a close friend texts you: "Hey, what are you up to?" What is the most natural reply?',
      ja: 'のんびりした土曜日の午後、仲のいい友達から "Hey, what are you up to?" とメッセージが来ました。いちばん自然な返信は？',
      ne: 'फुर्सदिलो शनिबार दिउँसो मिल्ने साथीले मेसेज पठायो: "Hey, what are you up to?"। सबैभन्दा स्वाभाविक जवाफ कुन हो?',
      zh: '轻松的周六下午，好朋友发消息问你：“Hey, what are you up to?”，哪句回复最自然？',
      ko: '여유로운 토요일 오후, 친한 친구가 “Hey, what are you up to?”라고 문자를 보냈어요. 가장 자연스러운 답장은?',
    },
    options: [
      'I am fine, thank you. And you?',
      'Nothing much, just hanging out. You?',
      'Hanging in there! Busy day!',
      'Good morning! Long time no see!',
    ],
    correctIndex: 1,
    explanation: {
      en: '"What are you up to?" means "What are you doing right now / today?", so "Nothing much, just hanging out. You?" is relaxed and spot-on.',
      ja: '"What are you up to?" は「今なにしてるの？」という気軽な聞き方なので、"Nothing much, just hanging out. You?" がいちばん自然です。',
      ne: '"What are you up to?" ले "अहिले के गर्दैछौ?" सोध्छ, त्यसैले "Nothing much, just hanging out. You?" एकदम सहज र मिल्दो जवाफ हो।',
      zh: '“What are you up to?”就是“你在干嘛呢？”，回“Nothing much, just hanging out. You?”轻松又地道。',
      ko: '“What are you up to?”는 “지금 뭐 해?”라는 뜻이라 “Nothing much, just hanging out. You?”가 가장 편하고 자연스러워요.',
    },
    optionExplanations: [
      {
        en: 'Classic textbook trap! "What are you up to?" asks what you\'re doing—not how you\'re feeling—and "I am fine, thank you" sounds stiff with a friend.',
        ja: 'よくある勘違いです！"What are you up to?" は「何してる？」なので体調の返事とかみ合わず、友達には硬すぎます。',
        ne: 'यो सामान्य गल्ती हो! "What are you up to?" ले "के गर्दैछौ?" सोध्छ, "कस्तो छ?" होइन—अनि साथीसँग अलि कडा सुनिन्छ।',
        zh: '经典误区！“What are you up to?”问的是在干什么，不是身体好不好，而且对好朋友这么说太生硬了。',
        ko: '자주 하는 실수예요! “What are you up to?”는 뭐 하냐고 묻는 말이라 “I am fine”은 어긋나고 친구에게 너무 딱딱해요.',
      },
      {
        en: 'Relaxed and idiomatic! "Nothing much, just hanging out" fits a chill Saturday and "You?" invites them to share their plans.',
        ja: 'リラックスしていて自然！のんびりした土曜日にぴったりで、"You?" で相手の予定もさりげなく聞けています。',
        ne: 'एकदम सहज र स्वाभाविक! फुर्सदिलो शनिबारलाई ठ्याक्कै मिल्छ र "You?" ले साथीको योजना पनि सोध्छ।',
        zh: '轻松又地道！“Nothing much, just hanging out”很符合悠闲的周六，顺手问一句“You?”也很自然。',
        ko: '편안하고 자연스러워요! 여유로운 토요일에 딱 맞고 “You?”로 친구 계획도 자연스럽게 물었어요.',
      },
      {
        en: '"Hanging in there! Busy day!" fits a stressful workday, not a relaxed Saturday afternoon.',
        ja: '「Hanging in there!」は忙しい平日向けの表現で、のんびりした土曜日の午後には合いません。',
        ne: '"Hanging in there! Busy day!" व्यस्त कामको दिनमा भनिन्छ, फुर्सदिलो शनिबार होइन।',
        zh: '“Hanging in there! Busy day!”适合忙碌的工作日，跟悠闲的周六下午不符。',
        ko: '“Hanging in there! Busy day!”는 바쁜 평일에 쓰는 말이라 여유로운 토요일 오후와는 안 맞아요.',
      },
      {
        en: 'It\'s Saturday afternoon with a close friend—so both "Good morning" and "Long time no see" clash with the moment.',
        ja: '土曜日の午後でしかも仲のいい友達なので、「Good morning」も「Long time no see」も状況とずれています。',
        ne: 'शनिबार दिउँसो र मिल्ने साथी भएकोले "Good morning" र "Long time no see" दुवै मिल्दैनन्।',
        zh: '现在是周六下午，对方又是好朋友，“Good morning”和“Long time no see”都不合场景。',
        ko: '토요일 오후에 친한 친구인데 “Good morning”도, “Long time no see”도 상황과 맞지 않아요.',
      },
    ],
  },
]

// Sanity assertions
if (ch01Situations.length !== 10) throw new Error('Expected 10 questions')
const langs = ['en', 'ja', 'ne', 'zh', 'ko']
for (const q of ch01Situations) {
  if (q.options.length !== 4) throw new Error(`${q.id}: expected 4 options`)
  if (q.optionExplanations.length !== 4) throw new Error(`${q.id}: expected 4 optionExplanations`)
  for (const l of langs) {
    if (!q.prompt[l]?.trim()) throw new Error(`${q.id}: missing prompt.${l}`)
    if (!q.explanation[l]?.trim()) throw new Error(`${q.id}: missing explanation.${l}`)
    for (let i = 0; i < 4; i++) {
      if (!q.optionExplanations[i][l]?.trim()) throw new Error(`${q.id}: missing optionExplanations[${i}].${l}`)
    }
  }
}

lesson.situationalQuestions = ch01Situations
fs.writeFileSync(LESSON_PATH, JSON.stringify(lesson, null, 2) + '\n', 'utf8')
console.log(`Updated ${LESSON_PATH}: ${lesson.situationalQuestions.length} situationalQuestions with 5-language per-option explanations (40 options total).`)
