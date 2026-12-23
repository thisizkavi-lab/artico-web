import { useId, useMemo, useState } from 'react'
import Glyph from './Glyph'
import { triggerIOSHaptic } from './iosCourseHost'
import {
  COURSE_VOLUME,
  PACE_LIMITS,
  PACE_PRESETS,
  calculateFluencyPace,
  formatDailyDuration,
  formatDurationRange,
  formatShortDuration,
} from './orientationPaceModel'

const PACE_COPY = {
  en: {
    sliderLabel: 'Daily study time',
    levelLabel: 'Starting point',
    levels: {
      basics: 'Some school English',
      scratch: 'From scratch',
    },
    splitLabel: 'Recommended daily time split at steady state',
    segments: {
      newStudy: 'New phrases & words',
      review: 'Spaced spoken review',
      immersion: 'Real listening & speaking',
    },
    insights: {
      low: 'At this pace, forgetting outruns new lessons. Short daily sessions still build a steady habit, but expect several years unless you add more time later.',
      steady:
        'A sustainable daily rhythm. More than half of your time goes to spoken review so new phrases actually stick instead of fading by next week.',
      sweetspot:
        'Right near the brain’s sweet spot: steady new encoding backed by heavy spoken recall and your first daily slice of real listening and conversation.',
      immersion:
        'Sleep caps how many brand-new phrases your brain can lock in each day at around 2.5 to 3 hours of structured study. Put the extra hours into real listening and live speaking rather than cramming more chapters.',
    },
    courseTitle: 'Social Fluency & Vocabulary',
    courseNote: 'Active spoken recall across 145 chapters and 78 vocabulary topics',
    fluencyTitle: 'Comfortable everyday fluency',
    fluencyNote: 'Natural real-time conversation, including unscripted listening and speaking',
    footnote:
      'Rough ranges based on memory and language-learning research, not guarantees. Speaking aloud and showing up daily matter more than raw hours.',
    scienceToggle: 'How this is calculated (the brain science)',
    scienceCards: [
      {
        title: 'Sleep sets the daily ceiling',
        body: 'Your hippocampus holds new words and phrases temporarily during the day, then locks them into long-term memory during deep sleep. Pushing past roughly 30 to 40 genuinely new spoken items a day creates interference where later material pushes earlier material out, so cramming 5 hours of brand-new chapters backfires.',
      },
      {
        title: 'Revision is most of the work',
        body: 'Memory fades steeply within 24 hours unless you pull a phrase back before it disappears. Once you are a few weeks into the course, roughly 55% to 65% of structured study time goes to spaced spoken review across expanding intervals. That is normal, not slow progress.',
      },
      {
        title: 'Speaking aloud uses a different circuit than tapping',
        body: 'Recognizing an English line on a screen is fast and passive. Saying it aloud from memory wires auditory, motor, and speech-planning pathways together, which typically takes two to three times more spaced retrievals than passive recognition.',
      },
      {
        title: 'A course builds the system; live use builds speed',
        body: 'Structured study wires accurate phrasing, pronunciation, and core vocabulary cleanly. Real-time conversational speed finishes developing when you transfer those chunks into unscripted listening and live conversation under real timing.',
      },
      {
        title: 'Language distance and the adult brain',
        body: 'If your first language is structurally far from English (such as Japanese, Korean, Chinese, or Nepali), comfortable everyday fluency typically takes around 1,200 to 1,600 active hours. Adult brains actually learn structure and vocabulary faster than children. A completely native-indistinguishable accent is rare after puberty, but clear, natural rhythm and effortless communication are completely realistic.',
      },
    ],
    basis: `Curriculum modeled: ${COURSE_VOLUME.socialChapters} Social Fluency chapters (${COURSE_VOLUME.socialPhrases.toLocaleString('en-US')} phrases) and ${COURSE_VOLUME.vocabTopics} Vocabulary topics (${COURSE_VOLUME.vocabTerms.toLocaleString('en-US')} terms).`,
  },
  ja: {
    sliderLabel: '1日の学習時間',
    levelLabel: '現在のスタート地点',
    levels: {
      basics: '学校英語の基礎あり',
      scratch: 'まったくのゼロから',
    },
    splitLabel: '定着期における1日の時間配分の目安',
    segments: {
      newStudy: '新しい表現と語彙',
      review: '声に出す間隔復習',
      immersion: '生のリスニングと会話',
    },
    insights: {
      low: 'このペースでは、新しい課を進める速度より忘却のほうが上回りやすくなります。習慣づくりには有効ですが、本格的に伸ばすには途中で時間を増やす必要があります。',
      steady:
        '無理なく続けやすい現実的なペースです。時間の半分以上を声に出す復習に充てることで、翌週には消えてしまう状態を防ぎます。',
      sweetspot:
        '脳の定着効率がもっとも高い帯域に近いペースです。毎日の新出インプット、十分な口頭復習、そして生のリスニングと会話の土台がバランスよく噛み合います。',
      immersion:
        '睡眠による記憶の定着には上限があり、新しい表現の詰め込みは1日2.5〜3時間ほどで頭打ちになります。それ以上の時間は新しい課を増やすより、生の英語を聴いて実際に話す時間に回すほうが効果的です。',
    },
    courseTitle: '日常会話＋語彙の定着',
    courseNote: '全145チャプターと78の語彙トピックを声に出して使える状態へ',
    fluencyTitle: '日常を自然に話せる流暢さ',
    fluencyNote: '台本のない生の会話やリスニングを含めた実用的な到達目安',
    footnote:
      '記憶研究と言語習得研究にもとづく大まかな目安であり、保証ではありません。総時間そのものより、毎日声に出して続けることのほうが大きく影響します。',
    scienceToggle: 'この試算の根拠（脳科学と記憶の仕組み）',
    scienceCards: [
      {
        title: '1日に新しく覚えられる量には睡眠の上限がある',
        body: '日中に学んだ表現や単語は海馬に一時保管され、深い睡眠のあいだに長期記憶へ定着します。1日に30〜40個を大きく超える新出表現を詰め込むと、後から入れた記憶が前の記憶を押し出す干渉が起きやすく、5時間まるごと新しい課を進めても定着は追いつきません。',
      },
      {
        title: '学習の大半は「復習」が占める',
        body: '記憶は24時間以内に急激に薄れるため、忘れかける直前に記憶から引き出す作業が欠かせません。学び始めて数週間もすると、体系学習の約55〜65%は間隔を広げながら行う口頭復習になります。それは停滞ではなく、正しい進み方です。',
      },
      {
        title: '画面をタップする回路と、声に出す回路は別物',
        body: '文字を見て「わかる」と感じる受動的な認識は速く進みます。一方、記憶から引き出して声に出す練習は聴覚と発声の運動回路を結びつける必要があり、見てわかるだけの学習より2〜3倍の復習回数がかかります。',
      },
      {
        title: 'コースで土台を作り、実践で反射速度を仕上げる',
        body: '体系的な教材は自然な言い回し・発音・基礎語彙を正確に整えるのに最適です。そこから会話のリアルタイムな反応速度へ仕上げるには、台本のないリスニングと実際の対話で使う時間が必要になります。',
      },
      {
        title: '母語との距離と大人の脳の特徴',
        body: '日本語・韓国語・中国語・ネパール語など英語と構造が大きく異なる母語の場合、自然な日常会話の流暢さには概ね1,200〜1,600時間の実践的な学習が目安になります。大人は子どもより構造や語彙の理解が速く、思春期以降に完全にネイティブと区別のつかない発音になる例は稀でも、聞き取りやすく自然なリズムで自由に意思疎通する力は十分に身につきます。',
      },
    ],
    basis: `試算の基準：日常会話 ${COURSE_VOLUME.socialChapters}チャプター（${COURSE_VOLUME.socialPhrases.toLocaleString('en-US')}表現）＋ 語彙 ${COURSE_VOLUME.vocabTopics}トピック（${COURSE_VOLUME.vocabTerms.toLocaleString('en-US')}語）。`,
  },
  zh: {
    sliderLabel: '每日学习时长',
    levelLabel: '当前起点',
    levels: {
      basics: '有一点学校英语基础',
      scratch: '从零开始',
    },
    splitLabel: '稳定学习阶段的每日时间分配建议',
    segments: {
      newStudy: '新表达与词汇',
      review: '开口间隔复习',
      immersion: '真实听力与口语交流',
    },
    insights: {
      low: '在这个节奏下，遗忘速度很容易超过新课进度。每天短时间接触仍能养成习惯，但如果之后不增加时长，往往需要好几年才能看到质变。',
      steady:
        '这是一个容易长期坚持的稳健节奏。超过一半的时间会花在开口复习上，这样新学到的表达才能真正留下来，而不是下周就忘光。',
      sweetspot:
        '接近大脑效率最高的黄金区间：每天稳定输入新内容，配合扎实的开口回忆复习，并开始加入第一段真实的听力与对话练习。',
      immersion:
        '睡眠决定了大脑每天能巩固的新内容上限，结构化学习大约在 2.5 至 3 小时就会触顶。多出来的时间不要硬塞更多新章节，投入真实听力和真人对话会有效得多。',
    },
    courseTitle: '日常会话与词汇掌握',
    courseNote: '145 个日常章节与 78 个词汇主题达到主动开口回忆水平',
    fluencyTitle: '自如的日常流利交流',
    fluencyNote: '包含无脚本真实听力与实时对话在内的自然交流水平',
    footnote:
      '基于记忆与二语习得研究的大致区间，并非保证。比起单纯堆砌小时数，每天大声开口并持续出现更重要。',
    scienceToggle: '这是如何估算的（背后的脑科学）',
    scienceCards: [
      {
        title: '睡眠决定了每天的新吸收上限',
        body: '海马体在白天暂时存放新学的词句，并在深度睡眠中把它们巩固进长期记忆。每天硬塞超过约 30 至 40 个真正的新口语表达，后学的内容会干扰并挤掉前面的记忆，连续 5 小时狂刷全新章节反而事倍功半。',
      },
      {
        title: '复习才是学习的主体',
        body: '如果不趁着快遗忘前主动回忆，记忆在 24 小时内就会大幅衰减。进入课程几周后，结构化学习中大约 55% 到 65% 的时间都会用于拉长间隔的开口复习。这很正常，并不代表学得慢。',
      },
      {
        title: '大声开口和点选屏幕用的是不同的神经回路',
        body: '在屏幕上认出句子很快，但它属于被动识别。脱离文字、从记忆里组织并大声说出来，需要把听觉、口腔运动与语言规划通路连接在一起，通常需要比被动识别多两到三倍的间隔提取。',
      },
      {
        title: '课程搭好系统，真实使用练出反应速度',
        body: '系统课程能帮你干净地建立地道表达、发音节奏和核心词汇。而实时对话的反应速度，最终需要把这些表达带进无脚本的真实听力和对话中才能彻底打通。',
      },
      {
        title: '母语距离与成年人的大脑',
        body: '如果母语与英语在结构上相差较远（如中文、日语、韩语、尼泊尔语），达到自然流畅的日常交流通常需要约 1,200 至 1,600 小时的有效投入。成年人理解结构与词汇其实比儿童更快；青春期后做到与母语者完全无法区分的口音虽少见，但清晰自然的节奏与轻松自如的沟通完全可以实现。',
      },
    ],
    basis: `测算依据：日常会话 ${COURSE_VOLUME.socialChapters} 章（${COURSE_VOLUME.socialPhrases.toLocaleString('en-US')} 条表达）与词汇 ${COURSE_VOLUME.vocabTopics} 个主题（${COURSE_VOLUME.vocabTerms.toLocaleString('en-US')} 个词条）。`,
  },
  ko: {
    sliderLabel: '하루 학습 시간',
    levelLabel: '시작 단계',
    levels: {
      basics: '학교 영어 기초 있음',
      scratch: '완전 처음부터',
    },
    splitLabel: '안정기 기준 하루 시간 배분 권장안',
    segments: {
      newStudy: '새 표현과 어휘',
      review: '소리 내는 간격 복습',
      immersion: '실제 듣기와 대화',
    },
    insights: {
      low: '이 속도에서는 새 내용을 익히는 속도보다 잊어버리는 속도가 앞서기 쉽습니다. 짧은 습관을 들이기에는 좋지만, 나중에 시간을 늘리지 않으면 여러 해가 걸립니다.',
      steady:
        '꾸준히 이어 가기 좋은 현실적인 속도입니다. 절반 이상의 시간을 소리 내는 복습에 쓰기 때문에 새로 배운 표현이 다음 주에 사라지지 않고 남습니다.',
      sweetspot:
        '뇌의 기억 효율이 가장 좋은 구간에 가깝습니다. 매일 꾸준한 새 표현 입력과 탄탄한 구두 복습, 그리고 첫 실제 듣기·대화 시간이 균형을 이룹니다.',
      immersion:
        '수면이 하루에 새로 장기 기억으로 굳힐 수 있는 양을 제한하기 때문에, 체계적인 새 학습은 하루 2.5~3시간 부근에서 한계에 닿습니다. 남는 시간은 새 챕터를 몰아보기보다 실제 듣기와 실시간 대화에 쓰는 편이 훨씬 효과적입니다.',
    },
    courseTitle: '일상 회화 및 어휘 숙달',
    courseNote: '145개 회화 챕터와 78개 어휘 주제를 소리 내어 떠올리는 수준',
    fluencyTitle: '자연스러운 일상 유창성',
    fluencyNote: '대본 없는 실제 듣기와 대화를 포함한 실전 소통 수준',
    footnote:
      '기억 및 언어 습득 연구를 바탕으로 한 대략적인 범위이며 보장은 아닙니다. 단순한 총시간보다 매일 소리 내어 말하며 꾸준히 나오는 일이 훨씬 크게 작용합니다.',
    scienceToggle: '계산 근거 보기 (뇌과학과 기억의 한계)',
    scienceCards: [
      {
        title: '하루 새 기억의 상한선은 수면이 정합니다',
        body: '낮에 익힌 새 단어와 문장은 해마에 임시 저장되었다가 깊은 수면 중에 장기 기억으로 굳어집니다. 하루에 약 30~40개를 훌쩍 넘는 완전히 새로운 말하기 항목을 밀어 넣으면 나중 기억이 앞선 기억을 밀어내는 간섭이 생겨, 5시간 내내 새 진도만 나가는 방식은 역효과가 납니다.',
      },
      {
        title: '학습의 대부분은 복습입니다',
        body: '기억은 24시간 안에 가파르게 흐려지므로 잊히기 직전에 꺼내 쓰는 과정이 필수입니다. 코스를 시작한 지 몇 주만 지나도 체계적 학습 시간의 약 55~65%는 간격을 넓혀 가는 구두 복습이 차지합니다. 이는 느린 것이 아니라 정상적인 과정입니다.',
      },
      {
        title: '화면 탭과 소리 내어 말하기는 다른 뇌 회로를 씁니다',
        body: '화면의 문장을 보고 알아보는 수동적 인식은 빠릅니다. 반면 기억에서 꺼내 소리 내어 말하는 과정은 청각·조음 운동·발화 계획 회로를 함께 연결해야 하므로, 수동적 인식보다 보통 2~3배 더 많은 간격 회상이 필요합니다.',
      },
      {
        title: '코스가 체계를 만들고, 실전 사용이 속도를 완성합니다',
        body: '체계적인 코스는 정확한 표현, 발음, 핵심 어휘를 깔끔하게 심어 줍니다. 실시간 대화의 반응 속도는 이 표현들을 대본 없는 실제 듣기와 대화 속에서 써 보며 비로소 완성됩니다.',
      },
      {
        title: '언어 거리와 성인의 뇌',
        body: '한국어·일본어·중국어·네팔어처럼 영어와 구조가 먼 모국어 화자가 편하게 일상 대화를 나누려면 대략 1,200~1,600시간의 능동적 학습이 필요합니다. 성인은 구조와 어휘를 오히려 아이보다 빨리 이해합니다. 사춘기 이후 원어민과 100% 구분되지 않는 억양을 얻기는 드물지만, 또렷하고 자연스러운 리듬으로 자유롭게 소통하는 일은 충분히 가능합니다.',
      },
    ],
    basis: `산출 기준: 일상 회화 ${COURSE_VOLUME.socialChapters}챕터(${COURSE_VOLUME.socialPhrases.toLocaleString('en-US')}표현) + 어휘 ${COURSE_VOLUME.vocabTopics}주제(${COURSE_VOLUME.vocabTerms.toLocaleString('en-US')}어휘).`,
  },
  ne: {
    sliderLabel: 'दैनिक अध्ययन समय',
    levelLabel: 'तपाईंको सुरुवात',
    levels: {
      basics: 'विद्यालयको सामान्य आधार छ',
      scratch: 'शून्यबाट सुरु',
    },
    splitLabel: 'नियमित अभ्यासका बेला दैनिक समयको सन्तुलित बाँडफाँड',
    segments: {
      newStudy: 'नयाँ वाक्यांश र शब्द',
      review: 'स्वर निकालेर दोहोर्‍याउने अभ्यास',
      immersion: 'वास्तविक सुनुवाइ र कुराकानी',
    },
    insights: {
      low: 'यति थोरै समयमा नयाँ पाठ सिक्नुभन्दा बिर्सिने गति छिटो हुन्छ। छोटो दैनिक बानी बसाल्न त यो राम्रो हो, तर पछि समय नबढाएसम्म प्रस्ट नतिजा आउन धेरै वर्ष लाग्छ।',
      steady:
        'यो निरन्तर धान्न सकिने भरपर्दो गति हो। आधाभन्दा बढी समय स्वर निकालेर दोहोर्‍याउनमा जान्छ, जसले गर्दा नयाँ वाक्यांश अर्को हप्तासम्म उडेर जाँदैन।',
      sweetspot:
        'दिमागको सिकाइ क्षमतासँग सबैभन्दा मिल्दो दायरा हो। हरेक दिन नयाँ शब्द र वाक्यांश, पर्याप्त मौखिक पुनरावृत्ति र वास्तविक सुनुवाइ तथा संवादको पहिलो हिस्सा सँगै अघि बढ्छन्।',
      immersion:
        'निद्राले दिमागले एक दिनमा स्थायी रूपमा बसाउन सक्ने नयाँ सामग्रीको सीमा करिब 2.5 देखि 3 घण्टाको व्यवस्थित अध्ययनमा सीमित गर्छ। थप समय नयाँ पाठ थुपार्नुभन्दा वास्तविक अंग्रेजी सुन्न र प्रत्यक्ष कुराकानी गर्न लगाउँदा धेरै छिटो सुधार हुन्छ।',
    },
    courseTitle: 'दैनिक कुराकानी र शब्दावली दक्षता',
    courseNote: '145 पाठ र 78 शब्दावली विषयहरू सम्झेर स्वरमा प्रयोग गर्न सक्ने तह',
    fluencyTitle: 'सहज दैनिक अंग्रेजी प्रवाह',
    fluencyNote: 'बिना स्क्रिप्ट वास्तविक सुनुवाइ र प्रत्यक्ष संवादसहितको स्वाभाविक बोलाइ',
    footnote:
      'यो स्मरणशक्ति र भाषा सिकाइ अनुसन्धानमा आधारित अनुमानित दायरा हो, ग्यारेन्टी होइन। कुल घण्टाभन्दा हरेक दिन स्वर निकालेर अभ्यास गर्नु धेरै महत्त्वपूर्ण हुन्छ।',
    scienceToggle: 'यो हिसाब कसरी बन्यो (मस्तिष्क विज्ञान)',
    scienceCards: [
      {
        title: 'निद्राले दैनिक सिकाइको सीमा तोक्छ',
        body: 'दिउँसो सिकेका नयाँ शब्द र वाक्यांश हिप्पोक्याम्पसमा अस्थायी रूपमा बस्छन् र गहिरो निद्रामा दीर्घकालीन स्मृतिमा स्थिर हुन्छन्। एकै दिन 30 देखि 40 भन्दा धेरै नयाँ मौखिक अभिव्यक्ति थुपार्दा पछिल्लो सामग्रीले अघिल्लोलाई धकेल्ने हस्तक्षेप हुन्छ, त्यसैले 5 घण्टा लगातार नयाँ पाठ मात्र रट्नु उल्टो पर्छ।',
      },
      {
        title: 'दोहोर्‍याउनु नै मुख्य काम हो',
        body: 'बिर्सिनुअघि स्मृतिबाट नतानेसम्म 24 घण्टाभित्रै धेरै कुरा धुमिल हुन्छ। केही हप्तापछि व्यवस्थित अध्ययनको करिब 55% देखि 65% समय अन्तराल बढाउँदै स्वरमा दोहोर्‍याउनमा खर्च हुन्छ। यो ढिलो प्रगति होइन, भाषा बस्ने सही प्रक्रिया हो।',
      },
      {
        title: 'स्क्रिन ट्याप गर्नु र स्वर निकालेर बोल्नु फरक सञ्जाल हुन्',
        body: 'स्क्रिनमा देखेर वाक्य चिन्नु छिटो र निष्क्रिय हुन्छ। सम्झेर स्वरमा बोल्दा श्रवण, उच्चारण र वाक् योजनाका स्नायु मार्ग एकसाथ जोडिनुपर्छ, जसमा केवल हेरेर चिन्नेभन्दा दुईदेखि तीन गुणा बढी अभ्यास चाहिन्छ।',
      },
      {
        title: 'कोर्सले आधार बनाउँछ; वास्तविक प्रयोगले गति दिन्छ',
        body: 'व्यवस्थित पाठ्यक्रमले सही अभिव्यक्ति, उच्चारण र मुख्य शब्दावली स्पष्ट रूपमा बसाउँछ। तर कुराकानीको वास्तविक गति तब मात्र पूर्ण हुन्छ जब तपाईं ती वाक्यांशलाई बिना स्क्रिप्टको सुनुवाइ र प्रत्यक्ष संवादमा प्रयोग गर्नुहुन्छ।',
      },
      {
        title: 'भाषाको दूरी र वयस्क मस्तिष्क',
        body: 'नेपाली, जापानी, कोरियन वा चिनियाँ जस्ता अंग्रेजीभन्दा संरचना टाढा भएका मातृभाषाबाट सहज दैनिक प्रवाहमा पुग्न सामान्यतया 1,200 देखि 1,600 सक्रिय घण्टा लाग्छ। वयस्क मस्तिष्कले संरचना र शब्द भण्डार बालबालिकाभन्दा छिटो सिक्छ। किशोरावस्थापछि स्थानीय वक्तासँग शतप्रतिशत नछुट्टिने लवज विरलै बन्छ, तर स्पष्ट, स्वाभाविक लय र सहज संवाद पूर्ण रूपमा सम्भव छ।',
      },
    ],
    basis: `आधार पाठ्यक्रम: दैनिक कुराकानीका ${COURSE_VOLUME.socialChapters} पाठ (${COURSE_VOLUME.socialPhrases.toLocaleString('en-US')} वाक्यांश) र शब्दावलीका ${COURSE_VOLUME.vocabTopics} विषय (${COURSE_VOLUME.vocabTerms.toLocaleString('en-US')} शब्द)।`,
  },
}

export default function OrientationPaceCalculator({ language = 'en' }) {
  const copy = PACE_COPY[language] ?? PACE_COPY.en
  const sliderId = useId()
  const [dailyMinutes, setDailyMinutes] = useState(PACE_LIMITS.defaultMinutes)
  const [startingLevel, setStartingLevel] = useState('basics')

  const result = useMemo(
    () => calculateFluencyPace(dailyMinutes, startingLevel),
    [dailyMinutes, startingLevel],
  )

  const fillPercent =
    ((result.dailyMinutes - PACE_LIMITS.minMinutes) /
      (PACE_LIMITS.maxMinutes - PACE_LIMITS.minMinutes)) *
    100

  const dailyLabel = formatDailyDuration(result.dailyMinutes, language)
  const courseRangeText = formatDurationRange(result.courseMonthsRange, language)
  const fluencyRangeText = formatDurationRange(result.fluencyMonthsRange, language)

  function handlePreset(minutes) {
    triggerIOSHaptic('selection')
    setDailyMinutes(minutes)
  }

  function handleLevel(level) {
    if (level === startingLevel) return
    triggerIOSHaptic('selection')
    setStartingLevel(level)
  }

  return (
    <div className="og-pace-card">
      <div className="og-pace-top">
        <div className="og-pace-readout">
          <label htmlFor={sliderId} className="og-pace-label">
            {copy.sliderLabel}
          </label>
          <output htmlFor={sliderId} className="og-pace-hours">
            {dailyLabel}
          </output>
        </div>

        <div
          className="og-pace-level-switch"
          role="group"
          aria-label={copy.levelLabel}
        >
          {(['basics', 'scratch']).map((level) => (
            <button
              key={level}
              type="button"
              className={startingLevel === level ? 'is-selected' : ''}
              aria-pressed={startingLevel === level}
              onClick={() => handleLevel(level)}
            >
              {copy.levels[level]}
            </button>
          ))}
        </div>
      </div>

      <div className="og-pace-slider-wrap">
        <input
          id={sliderId}
          type="range"
          className="og-pace-slider"
          min={PACE_LIMITS.minMinutes}
          max={PACE_LIMITS.maxMinutes}
          step={PACE_LIMITS.stepMinutes}
          value={result.dailyMinutes}
          aria-valuetext={dailyLabel}
          style={{ '--og-pace-fill': `${fillPercent}%` }}
          onChange={(e) => setDailyMinutes(Number(e.target.value))}
        />
        <div className="og-pace-presets" role="group" aria-label={copy.sliderLabel}>
          {PACE_PRESETS.map((minutes) => {
            const active = result.dailyMinutes === minutes
            return (
              <button
                key={minutes}
                type="button"
                className={`og-pace-preset${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => handlePreset(minutes)}
              >
                {formatShortDuration(minutes, language)}
              </button>
            )
          })}
        </div>
      </div>

      <div className="og-pace-split" aria-label={copy.splitLabel}>
        <div className="og-pace-bar" aria-hidden="true">
          <span
            className="og-pace-seg is-new"
            style={{ width: `${result.newPct}%` }}
          />
          <span
            className="og-pace-seg is-review"
            style={{ width: `${result.reviewPct}%` }}
          />
          <span
            className={`og-pace-seg is-immersion${result.immersionMinutes === 0 ? ' is-empty' : ''}`}
            style={{ width: `${result.immersionPct}%` }}
          />
        </div>

        <div className="og-pace-legend">
          <span className="og-pace-legend-item">
            <i className="og-pace-dot is-new" aria-hidden="true" />
            <span className="og-pace-legend-name">{copy.segments.newStudy}</span>
            <strong>{formatShortDuration(result.newMinutes, language)}</strong>
          </span>
          <span className="og-pace-legend-item">
            <i className="og-pace-dot is-review" aria-hidden="true" />
            <span className="og-pace-legend-name">{copy.segments.review}</span>
            <strong>{formatShortDuration(result.reviewMinutes, language)}</strong>
          </span>
          <span
            className={`og-pace-legend-item${result.immersionMinutes === 0 ? ' is-muted' : ''}`}
          >
            <i className="og-pace-dot is-immersion" aria-hidden="true" />
            <span className="og-pace-legend-name">{copy.segments.immersion}</span>
            <strong>{formatShortDuration(result.immersionMinutes, language)}</strong>
          </span>
        </div>
      </div>

      <p className="og-pace-insight" aria-live="polite">
        {copy.insights[result.tier]}
      </p>

      <div className="og-pace-results">
        <div className="og-pace-tile">
          <span className="og-pace-tile-title">{copy.courseTitle}</span>
          <strong className="og-pace-tile-value">{courseRangeText}</strong>
          <span className="og-pace-tile-note">{copy.courseNote}</span>
        </div>

        <div className="og-pace-tile">
          <span className="og-pace-tile-title">{copy.fluencyTitle}</span>
          <strong className="og-pace-tile-value">{fluencyRangeText}</strong>
          <span className="og-pace-tile-note">{copy.fluencyNote}</span>
        </div>
      </div>

      <p className="og-pace-footnote">{copy.footnote}</p>

      <details className="og-science-fold">
        <summary className="og-science-summary">
          <span>{copy.scienceToggle}</span>
          <span className="og-science-chevron" aria-hidden="true">
            <Glyph name="chevron" size={16} />
          </span>
        </summary>
        <div className="og-science-body">
          <div className="og-science-list">
            {copy.scienceCards.map((item) => (
              <div key={item.title} className="og-science-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <p className="og-science-basis">{copy.basis}</p>
        </div>
      </details>
    </div>
  )
}
