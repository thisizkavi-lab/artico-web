export type IeltsLang = 'en' | 'ja' | 'ne' | 'zh' | 'ko'

export function normalizeIeltsLang(raw: string | null | undefined): IeltsLang {
  const s = String(raw || '').toLowerCase().slice(0, 2)
  if (s === 'ja' || s === 'ne' || s === 'zh' || s === 'ko') return s
  return 'en'
}

export interface IeltsUiCopy {
  academic: string
  generalTraining: string
  everythingAboutIelts: string
  mockTests: string
  guidedAndSimulated: string
  skills: {
    listening: string
    reading: string
    writing: string
    speaking: string
  }
  study: string
  practice: string
  aboutSkill: (skillName: string) => string
  fullSkillTests: (skillName: string) => string
  practiceByType: string
  allPracticeExercises: string
  byQuestionType: string
  byPart: string
  byPassage: string
  fullTestsCount: (n: number) => string
  start: string
  focus: string
  overviewTopics: [string, string, string, string]
  reviewTitle: string
  transcriptForensics: string
  hideTranscript: string
  showTranscript: string
  patternsToWatch: string
  playAndLocate: string
  correctAnswer: string
  paraphraseBridge: string
  trapDistractor: string
  l1CoachTitle: string
  l1CoachNote: string
}

export const IELTS_UI: Record<IeltsLang, IeltsUiCopy> = {
  en: {
    academic: 'Academic',
    generalTraining: 'General Training',
    everythingAboutIelts: 'Everything about IELTS',
    mockTests: 'Mock tests',
    guidedAndSimulated: 'Guided & simulated',
    skills: {
      listening: 'Listening',
      reading: 'Reading',
      writing: 'Writing',
      speaking: 'Speaking',
    },
    study: 'Study',
    practice: 'Practice',
    aboutSkill: (name) => `About ${name}`,
    fullSkillTests: (name) => `Full ${name.toLowerCase()} tests`,
    practiceByType: 'Practice by question type',
    allPracticeExercises: 'All practice exercises',
    byQuestionType: 'By question type',
    byPart: 'By part (1-4)',
    byPassage: 'By passage (1-3)',
    fullTestsCount: (n) => `Full tests (${n})`,
    start: 'Start',
    focus: 'Focus',
    overviewTopics: [
      'What is IELTS?',
      'Choosing your test',
      'Test day, step by step',
      'Understanding band scores',
    ],
    reviewTitle: 'Results & Feedback',
    transcriptForensics: 'Transcript Forensics',
    hideTranscript: 'Hide Transcript Forensics',
    showTranscript: 'Show Transcript Forensics',
    patternsToWatch: 'Patterns to watch:',
    playAndLocate: 'Play & locate in transcript',
    correctAnswer: 'Correct answer:',
    paraphraseBridge: 'Paraphrase bridge:',
    trapDistractor: 'Trap / distractor:',
    l1CoachTitle: 'Band 7.5+ Focus',
    l1CoachNote: 'Train paraphrase recognition across Reading & Listening, protect your Task 1 overview, and keep Speaking Part 2 flowing past 1:30.',
  },
  ja: {
    academic: 'アカデミック',
    generalTraining: 'ジェネラル',
    everythingAboutIelts: 'IELTS のすべて',
    mockTests: '模擬試験',
    guidedAndSimulated: 'ガイド付き・本番形式',
    skills: {
      listening: 'リスニング',
      reading: 'リーディング',
      writing: 'ライティング',
      speaking: 'スピーキング',
    },
    study: '学習',
    practice: '演習',
    aboutSkill: (name) => `${name}の概要`,
    fullSkillTests: (name) => `${name}本番テスト`,
    practiceByType: '設問タイプ別に演習',
    allPracticeExercises: 'すべての演習',
    byQuestionType: '設問タイプ別',
    byPart: 'パート別 (1-4)',
    byPassage: 'パッセージ別 (1-3)',
    fullTestsCount: (n) => `本番テスト (${n})`,
    start: '開始',
    focus: 'フォーカス',
    overviewTopics: [
      'IELTS とは？',
      'テスト種類の選び方',
      '試験当日の流れ',
      'バンドスコアの仕組み',
    ],
    reviewTitle: '結果とフィードバック',
    transcriptForensics: 'スクリプト徹底分析',
    hideTranscript: 'スクリプト分析を隠す',
    showTranscript: 'スクリプト分析を表示',
    patternsToWatch: '要注意のひっかけ傾向:',
    playAndLocate: '該当音声を再生して表示',
    correctAnswer: '正解:',
    paraphraseBridge: '言い換え対応:',
    trapDistractor: 'ひっかけ・誤答誘導:',
    l1CoachTitle: '日本語話者の Band 7+ 突破ポイント',
    l1CoachNote: 'リスニング穴埋めの複数形 -s と冠詞 (a/the)、イギリス・豪州英語の語末 r 脱落、そして Task 2 で立場をぼかさず明確に示す構成を重点的に意識しましょう。',
  },
  ne: {
    academic: 'एकेडेमिक',
    generalTraining: 'जनरल ट्रेनिङ',
    everythingAboutIelts: 'IELTS बारे सम्पूर्ण जानकारी',
    mockTests: 'मोक टेस्टहरू',
    guidedAndSimulated: 'गाइडेड र वास्तविक शैली',
    skills: {
      listening: 'लिसनिङ',
      reading: 'रिडिङ',
      writing: 'राइटिङ',
      speaking: 'स्पिकिङ',
    },
    study: 'अध्ययन',
    practice: 'अभ्यास',
    aboutSkill: (name) => `${name} बारे`,
    fullSkillTests: (name) => `पूर्ण ${name} टेस्ट`,
    practiceByType: 'प्रश्न प्रकार अनुसार अभ्यास',
    allPracticeExercises: 'सबै अभ्यासहरू',
    byQuestionType: 'प्रश्न प्रकार अनुसार',
    byPart: 'भाग अनुसार (१-४)',
    byPassage: 'अनुच्छेद अनुसार (१-३)',
    fullTestsCount: (n) => `पूर्ण टेस्ट (${n})`,
    start: 'सुरु गर्नुहोस्',
    focus: 'फोकस',
    overviewTopics: [
      'IELTS के हो?',
      'सही टेस्ट छनोट',
      'परीक्षा दिनको चरण',
      'ब्यान्ड स्कोर बुझ्नुहोस्',
    ],
    reviewTitle: 'नतिजा र प्रतिक्रिया',
    transcriptForensics: 'ट्रान्सक्रिप्ट विश्लेषण',
    hideTranscript: 'ट्रान्सक्रिप्ट लुकाउनुहोस्',
    showTranscript: 'ट्रान्सक्रिप्ट देखाउनुहोस्',
    patternsToWatch: 'ध्यान दिनुपर्ने गल्ती ढाँचा:',
    playAndLocate: 'सही अडियो सुन्नुहोस् र हेर्नुहोस्',
    correctAnswer: 'सही उत्तर:',
    paraphraseBridge: 'प्याराफ्रेज सम्बन्ध:',
    trapDistractor: 'जाल / भ्रम:',
    l1CoachTitle: 'नेपाली विद्यार्थीका लागि Band 7+ टिप',
    l1CoachNote: 'काल परिवर्तन (present perfect continuous), अगणनीय संज्ञा (equipment, information), र रटिएका निबन्ध ढाँचाको सट्टा स्पष्ट प्राकृतिक तर्कमा ध्यान दिनुहोस्।',
  },
  zh: {
    academic: '学术类 (Academic)',
    generalTraining: '培训类 (GT)',
    everythingAboutIelts: '全面了解 IELTS',
    mockTests: '全真模考',
    guidedAndSimulated: '精讲引导与全真模拟',
    skills: {
      listening: '听力',
      reading: '阅读',
      writing: '写作',
      speaking: '口语',
    },
    study: '精学',
    practice: '实战',
    aboutSkill: (name) => `关于${name}`,
    fullSkillTests: (name) => `${name}全真套题`,
    practiceByType: '按题型专项练习',
    allPracticeExercises: '全部练习',
    byQuestionType: '按题型练习',
    byPart: '按 Part 练习 (1-4)',
    byPassage: '按文章练习 (1-3)',
    fullTestsCount: (n) => `全真套题 (${n})`,
    start: '开始',
    focus: '专注模式',
    overviewTopics: [
      '什么是 IELTS？',
      '如何选择考试类别',
      '考试当天全流程',
      '读懂雅思分数段',
    ],
    reviewTitle: '成绩与精析反馈',
    transcriptForensics: '听力原文逐句精析',
    hideTranscript: '隐藏原文精析',
    showTranscript: '显示原文精析',
    patternsToWatch: '高频失分陷阱:',
    playAndLocate: '定位并播放考点原声',
    correctAnswer: '正确答案:',
    paraphraseBridge: '同义替换桥梁:',
    trapDistractor: '干扰项 / 陷阱:',
    l1CoachTitle: '中文母语考生 Band 7+ 提分关键',
    l1CoachNote: '重点避免逗号粘连句 (用 ", which" 替代 ", this")、注意图表过去时态一致性与口语 he/she 切换，并在 Task 2 首段直奔清晰立场。',
  },
  ko: {
    academic: '아카데믹',
    generalTraining: '제너럴 트레이닝',
    everythingAboutIelts: 'IELTS 완벽 가이드',
    mockTests: '모의고사',
    guidedAndSimulated: '가이드 · 실전 시뮬레이션',
    skills: {
      listening: '리스닝',
      reading: '리딩',
      writing: '라이팅',
      speaking: '스피킹',
    },
    study: '학습',
    practice: '실전',
    aboutSkill: (name) => `${name} 안내`,
    fullSkillTests: (name) => `${name} 실전 테스트`,
    practiceByType: '유형별 집중 연습',
    allPracticeExercises: '전체 연습',
    byQuestionType: '문제 유형별',
    byPart: '파트별 (1-4)',
    byPassage: '지문별 (1-3)',
    fullTestsCount: (n) => `실전 테스트 (${n})`,
    start: '시작',
    focus: '포커스',
    overviewTopics: [
      'IELTS란 무엇인가요?',
      '시험 유형 선택하기',
      '시험 당일 진행 순서',
      '밴드 점수 계산 이해하기',
    ],
    reviewTitle: '결과 및 피드백',
    transcriptForensics: '스크립트 정밀 분석',
    hideTranscript: '스크립트 분석 숨기기',
    showTranscript: '스크립트 분석 보기',
    patternsToWatch: '주의해야 할 함정 패턴:',
    playAndLocate: '정답 구간 재생 및 위치 이동',
    correctAnswer: '정답:',
    paraphraseBridge: '패러프레이징 연결:',
    trapDistractor: '함정 / 오답 유도:',
    l1CoachTitle: '한국어 화자 Band 7+ 돌파 포인트',
    l1CoachNote: 'Task 1 전치사 (from/to/by)와 자동사 수동태 오류 (was happened 금지), 관사 정확도를 다듬고 스피킹에서 강세 리듬을 살려 자연스럽게 이어 말하세요.',
  },
}
