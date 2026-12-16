import type { LText, LocalizedText, SupportLang } from '../types/course';

export interface SupportLangOption {
  code: SupportLang;
  label: string;
  nativeLabel: string;
  shortLabel: string;
}

export const SUPPORT_LANGS: SupportLangOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', shortLabel: 'EN' },
  { code: 'ja', label: 'Japanese', nativeLabel: '日本語', shortLabel: '日本語' },
  { code: 'ne', label: 'Nepali', nativeLabel: 'नेपाली', shortLabel: 'नेपाली' },
  { code: 'zh', label: 'Chinese', nativeLabel: '中文', shortLabel: '中文' },
  { code: 'ko', label: 'Korean', nativeLabel: '한국어', shortLabel: '한국어' },
];

export function isSupportLang(val: unknown): val is SupportLang {
  return val === 'en' || val === 'ja' || val === 'ne' || val === 'zh' || val === 'ko';
}

export function resolveText(val: LText | undefined | null, lang: SupportLang = 'en'): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.en || '';
}

export const START_SECTION_TITLE: LocalizedText = {
  en: 'Start',
  ja: 'はじめに',
  ne: 'सुरुवात',
  zh: '开始',
  ko: '시작하기',
};

export interface UIStrings {
  // Modes & navigation
  study: string;
  practice: string;
  inThisLesson: string;
  startSectionTitle: string;
  explanationLangLabel: string;
  allLessons: string;
  vocabularyNav: string;
  howItWorks: string;
  unitLabel: string;
  lessonLabel: string;
  lessonsLabel: string;
  expressionsLabel: string;
  goldStandardBadge: string;
  lessonGoalLabel: string;
  prevLesson: string;
  nextLesson: string;
  backToStudy: string;
  close: string;

  // Search
  searchButton: string;
  searchPlaceholder: string;
  searchEmpty: string;

  // Study blocks
  whenToUseLabel: string;
  meaningLabel: string;
  playPair: string;
  playAll: string;
  stopAudio: string;
  replyLabel: string;
  altReplyLabel: string;
  clusterPromptDefault: string;
  clusterReplyDefault: string;
  clusterPlayExchange: string;
  clusterSpeakerYou: string;
  clusterSpeakerThem: string;
  clusterTapWordHint: string;
  clusterOrConnector: string;
  vocabPrepTapHint: string;
  tipLabel: string;
  noteLabel: string;
  tapPhraseHint: string;
  flowPlayExchange: string;
  conversationFocusHint: string;
  emailSubjectLabel: string;
  emailFromLabel: string;
  emailToLabel: string;
  vocabMoreDefault: string;
  vocabBackToLesson: string;
  vocabShowMore: string;
  vocabShowLess: string;
  hearWordLabel: string;
  hearSentenceLabel: string;
  exampleTagPrefix: string;
  inActionBadge: string;
  phrasesStageTitle: string;
  retryLoad: string;

  // Bottom study -> practice CTA
  tryOutLoudHeading: string;
  tryOutLoudSub: string;
  goToPractice: string;

  // Practice: picker
  chooseExpressionsHeading: string;
  chooseExpressionsSub: string;
  practiceFilterAll: string;
  practiceFilterPhrases: string;
  practiceFilterWords: string;
  selectCoreStarters: string;
  selectAllWords: string;
  wordBadge: string;
  selectAll: string;
  clearSelection: string;
  selectedCountSuffix: string;
  practiceSelected: string;
  changeSelection: string;

  // Practice: focus session
  hideExpression: string;
  showExpression: string;
  sayFromMemory: string;
  sayWordFromMemory: string;
  listen: string;
  slow: string;
  shadowLoop: string;
  stopLoop: string;
  speedLabel: string;
  resetSpeed: string;
  shadowYourTurn: string;
  pauseForMe: string;
  recordVoice: string;
  stopRecording: string;
  playMyVoice: string;
  recordingVoice: string;
  playingVoice: string;
  listeningNative: string;
  listeningLoop: string;
  repeatNow: string;
  micRequest: string;
  micDenied: string;
  micUnavailable: string;
  voiceFailed: string;
  recordingFailed: string;
  cancelRecording: string;
  audioUnavailable: string;
  playReply: string;
  rateHowItFelt: string;
  needsWork: string;
  practicing: string;
  comfortable: string;
  prevCard: string;
  nextCard: string;
  viewInStudy: string;

  // Practice: situational check quiz
  testYourselfHeading: string;
  testYourselfSub: string;
  correctFeedback: string;
  incorrectFeedback: string;
  resetQuiz: string;
}

export const UI_STRINGS: Record<SupportLang, UIStrings> = {
  en: {
    study: 'Study',
    practice: 'Practice',
    inThisLesson: 'In this lesson',
    startSectionTitle: 'Start',
    explanationLangLabel: 'Language',
    allLessons: 'All lessons',
    vocabularyNav: 'Vocabulary',
    howItWorks: 'How to use',
    unitLabel: 'Unit',
    lessonLabel: 'Lesson',
    lessonsLabel: 'lessons',
    expressionsLabel: 'expressions',
    goldStandardBadge: 'Featured lesson',
    lessonGoalLabel: 'Goal',
    prevLesson: 'Previous lesson',
    nextLesson: 'Next lesson',
    backToStudy: 'Back to Study',
    close: 'Close',

    searchButton: 'Search',
    searchPlaceholder: 'Search lessons or English expressions...',
    searchEmpty: 'No lessons or expressions match your search.',

    whenToUseLabel: 'When to say this',
    meaningLabel: 'Meaning',
    playPair: 'Play both lines',
    playAll: 'Play all',
    stopAudio: 'Stop',
    replyLabel: 'Common reply',
    altReplyLabel: 'Another reply',
    clusterPromptDefault: 'Ask / Hear',
    clusterReplyDefault: 'Reply',
    clusterPlayExchange: 'Play exchange',
    clusterSpeakerYou: 'You',
    clusterSpeakerThem: 'Other person',
    clusterTapWordHint: 'Tap underlined words',
    clusterOrConnector: 'or',
    vocabPrepTapHint: 'Tap any word to hear it and see an example',
    tipLabel: 'Tip',
    noteLabel: 'Note',
    tapPhraseHint: 'Everyday spoken English for real moments.',
    flowPlayExchange: 'Play chosen lines',
    conversationFocusHint: '',
    emailSubjectLabel: 'Subject',
    emailFromLabel: 'From',
    emailToLabel: 'To',
    vocabMoreDefault: 'See more related words in Vocabulary',
    vocabBackToLesson: 'Back to lesson',
    vocabShowMore: 'Show {count} more words',
    vocabShowLess: 'Show fewer words',
    hearWordLabel: 'Hear word',
    hearSentenceLabel: 'Hear sentence',
    exampleTagPrefix: 'Example',
    inActionBadge: 'In Action',
    phrasesStageTitle: 'Key Phrases',
    retryLoad: 'Retry',

    tryOutLoudHeading: 'Try these out loud',
    tryOutLoudSub: 'Say a few expressions out loud now. Short practice helps you remember them.',
    goToPractice: 'Go to Practice',

    chooseExpressionsHeading: 'Choose expressions to practice',
    chooseExpressionsSub: 'Pick the English lines or key words you want to say out loud today.',
    practiceFilterAll: 'All',
    practiceFilterPhrases: 'Phrases',
    practiceFilterWords: 'Key Words',
    selectCoreStarters: 'Pick starter set',
    selectAllWords: 'Pick all words',
    wordBadge: 'Word',
    selectAll: 'Select all',
    clearSelection: 'Clear all',
    selectedCountSuffix: 'selected',
    practiceSelected: 'Practice selected',
    changeSelection: 'Change expressions',

    hideExpression: 'Hide English',
    showExpression: 'Show English',
    sayFromMemory: 'Read the clue above and say the English line out loud.',
    sayWordFromMemory: 'Say the word out loud.',
    listen: 'Listen',
    slow: 'Slow',
    shadowLoop: 'Loop',
    stopLoop: 'Stop loop',
    speedLabel: 'Speed',
    resetSpeed: 'Reset',
    shadowYourTurn: 'Your turn',
    pauseForMe: 'Pause for me to speak',
    recordVoice: 'Record',
    stopRecording: 'Stop rec',
    playMyVoice: 'My voice',
    recordingVoice: 'Recording your voice…',
    playingVoice: 'Playing your recording…',
    listeningNative: 'Playing native audio…',
    listeningLoop: 'Listen carefully…',
    repeatNow: 'Repeat aloud now…',
    micRequest: 'Allow microphone access…',
    micDenied: 'Allow the microphone and try again.',
    micUnavailable: 'Microphone unavailable.',
    voiceFailed: 'Couldn’t play your recording.',
    recordingFailed: 'Try recording again.',
    cancelRecording: 'Cancel',
    audioUnavailable: 'Audio unavailable. Try Listen again.',
    playReply: 'Hear reply',
    rateHowItFelt: 'How easy was it to say?',
    needsWork: 'Needs practice',
    practicing: 'Getting closer',
    comfortable: 'Easy to say',
    prevCard: 'Previous',
    nextCard: 'Next',
    viewInStudy: 'See in Study',

    testYourselfHeading: 'Check real situations',
    testYourselfSub: 'Read each situation and choose the best English response.',
    correctFeedback: 'Good choice!',
    incorrectFeedback: 'Why another answer works better:',
    resetQuiz: 'Try again',
  },
  ja: {
    study: '学ぶ',
    practice: '練習する',
    inThisLesson: 'このレッスンの流れ',
    startSectionTitle: 'はじめに',
    explanationLangLabel: '解説の言語',
    allLessons: '全レッスン一覧',
    vocabularyNav: '単語帳',
    howItWorks: '使い方',
    unitLabel: 'ユニット',
    lessonLabel: 'レッスン',
    lessonsLabel: 'レッスン',
    expressionsLabel: 'フレーズ',
    goldStandardBadge: 'おすすめ基本編',
    lessonGoalLabel: '今日のゴール',
    prevLesson: '前のレッスン',
    nextLesson: '次のレッスン',
    backToStudy: '解説に戻る',
    close: '閉じる',

    searchButton: '検索',
    searchPlaceholder: 'レッスン名や英語フレーズを検索...',
    searchEmpty: '一致するレッスンやフレーズが見つかりませんでした。',

    whenToUseLabel: '使う場面',
    meaningLabel: '意味',
    playPair: 'やりとりを聞く',
    playAll: 'すべて再生',
    stopAudio: '停止',
    replyLabel: 'よくある返事',
    altReplyLabel: '別の返し方',
    clusterPromptDefault: '聞く・声かけ',
    clusterReplyDefault: '返し方',
    clusterPlayExchange: 'やり取りを聞く',
    clusterSpeakerYou: 'あなた',
    clusterSpeakerThem: '相手',
    clusterTapWordHint: '下線の単語をタップ',
    clusterOrConnector: 'または',
    vocabPrepTapHint: '単語をタップすると発音と例文が見られます',
    tipLabel: 'ポイント',
    noteLabel: 'メモ',
    tapPhraseHint: '日常のリアルな場面でそのまま使える英語表現。',
    flowPlayExchange: '選んだやりとりを再生',
    conversationFocusHint: '',
    emailSubjectLabel: '件名',
    emailFromLabel: '差出人',
    emailToLabel: '宛先',
    vocabMoreDefault: '関連する単語を単語帳でもっと見る',
    vocabBackToLesson: 'レッスンに戻る',
    vocabShowMore: 'さらに{count}語を見る',
    vocabShowLess: '閉じる',
    hearWordLabel: '単語を聞く',
    hearSentenceLabel: '例文を聞く',
    exampleTagPrefix: '会話例',
    inActionBadge: '実際の会話',
    phrasesStageTitle: '重要フレーズ',
    retryLoad: '再読み込み',

    tryOutLoudHeading: '声に出して言ってみましょう',
    tryOutLoudSub: '気になる表現をいくつか選んで、自分のペースで口に出して練習できます。',
    goToPractice: '練習モードへ進む',

    chooseExpressionsHeading: '練習する表現と単語を選ぶ',
    chooseExpressionsSub: '今日口に出して練習したいフレーズや重要単語にチェックを入れましょう。',
    practiceFilterAll: 'すべて',
    practiceFilterPhrases: 'フレーズ',
    practiceFilterWords: '重要単語',
    selectCoreStarters: '基本セットを選ぶ',
    selectAllWords: '単語をすべて選ぶ',
    wordBadge: '単語',
    selectAll: 'すべて選ぶ',
    clearSelection: '選択をはずす',
    selectedCountSuffix: '件を選択中',
    practiceSelected: '選んだフレーズを練習する',
    changeSelection: 'フレーズを選び直す',

    hideExpression: '英語を隠す',
    showExpression: '英語を見る',
    sayFromMemory: '上のヒントを見て、英語を声に出して言ってみましょう。',
    sayWordFromMemory: '単語を声に出して言ってみましょう。',
    listen: '聞く',
    slow: 'ゆっくり',
    shadowLoop: 'ループ',
    stopLoop: 'ループ停止',
    speedLabel: '速度',
    resetSpeed: '戻す',
    shadowYourTurn: 'あなたの番',
    pauseForMe: '発話の間をあける',
    recordVoice: '録音',
    stopRecording: '録音停止',
    playMyVoice: '自分の声',
    recordingVoice: '録音中…',
    playingVoice: '自分の声を再生中…',
    listeningNative: 'お手本を再生中…',
    listeningLoop: 'よく聞いてみましょう…',
    repeatNow: '声に出してみましょう…',
    micRequest: 'マイクの使用を許可してください…',
    micDenied: 'マイクを許可して再度お試しください。',
    micUnavailable: 'マイクを使用できません。',
    voiceFailed: '録音を再生できません。',
    recordingFailed: 'もう一度録音してください。',
    cancelRecording: 'キャンセル',
    audioUnavailable: '音声を再生できません。もう一度「聞く」を押してください。',
    playReply: '返事も聞く',
    rateHowItFelt: '言ってみてどうでしたか？',
    needsWork: 'まだ難しい',
    practicing: 'もう少し',
    comfortable: '言える！',
    prevCard: '前へ',
    nextCard: '次へ',
    viewInStudy: '解説ページで見る',

    testYourselfHeading: '場面チェッククイズ',
    testYourselfSub: '場面を読んで、いちばん自然な英語のひとことを選びましょう。',
    correctFeedback: 'ぴったりです！',
    incorrectFeedback: 'ここがポイント：',
    resetQuiz: 'もう一度やる',
  },
  ne: {
    study: 'पढ्नुहोस्',
    practice: 'अभ्यास',
    inThisLesson: 'यस पाठमा',
    startSectionTitle: 'सुरुवात',
    explanationLangLabel: 'बुझाउने भाषा',
    allLessons: 'सबै पाठहरू',
    vocabularyNav: 'शब्दभण्डार',
    howItWorks: 'कसरी सिक्ने',
    unitLabel: 'एकाइ',
    lessonLabel: 'पाठ',
    lessonsLabel: 'पाठहरू',
    expressionsLabel: 'वाक्यहरू',
    goldStandardBadge: 'विशेष पाठ',
    lessonGoalLabel: 'आजको लक्ष्य',
    prevLesson: 'अघिल्लो पाठ',
    nextLesson: 'अर्को पाठ',
    backToStudy: 'पढाइमा फर्कनुहोस्',
    close: 'बन्द गर्नुहोस्',

    searchButton: 'खोज्नुहोस्',
    searchPlaceholder: 'पाठ वा अंग्रेजी वाक्य खोज्नुहोस्...',
    searchEmpty: 'तपाईंले खोज्नुभएको पाठ वा वाक्य भेटिएन।',

    whenToUseLabel: 'कहिले बोल्ने',
    meaningLabel: 'नेपाली अर्थ',
    playPair: 'दुवै आवाज सुन्नुहोस्',
    playAll: 'सबै सुन्नुहोस्',
    stopAudio: 'रोक्नुहोस्',
    replyLabel: 'सामान्य जवाफ',
    altReplyLabel: 'अर्को जवाफ',
    clusterPromptDefault: 'सोध्ने / सुन्ने',
    clusterReplyDefault: 'जवाफ',
    clusterPlayExchange: 'संवाद सुन्नुस्',
    clusterSpeakerYou: 'तपाईं',
    clusterSpeakerThem: 'अर्को व्यक्ति',
    clusterTapWordHint: 'रेखांकित शब्द थिच्नुस्',
    clusterOrConnector: 'वा',
    vocabPrepTapHint: 'उच्चारण र उदाहरण सुन्न कुनै पनि शब्द थिच्नुहोस्',
    tipLabel: 'सुझाव',
    noteLabel: 'नोट',
    tapPhraseHint: 'दैनिक परिस्थितिमा तुरुन्तै बोल्न मिल्ने सहज अंग्रेजी वाक्यहरू।',
    flowPlayExchange: 'छानिएको कुराकानी सुन्नुहोस्',
    conversationFocusHint: '',
    emailSubjectLabel: 'विषय',
    emailFromLabel: 'पठाउने',
    emailToLabel: 'पाउने',
    vocabMoreDefault: 'थप सम्बन्धित शब्दहरू शब्दभण्डारमा हेर्नुहोस्',
    vocabBackToLesson: 'पाठमा फर्कनुहोस्',
    vocabShowMore: 'थप {count} शब्द हेर्नुहोस्',
    vocabShowLess: 'कम शब्द देखाउनुहोस्',
    hearWordLabel: 'शब्द सुन्नुहोस्',
    hearSentenceLabel: 'वाक्य सुन्नुहोस्',
    exampleTagPrefix: 'उदाहरण',
    inActionBadge: 'कुराकानीमा',
    phrasesStageTitle: 'मुख्य वाक्यहरू',
    retryLoad: 'फेरि प्रयास गर्नुहोस्',

    tryOutLoudHeading: 'आवाज निकालेर बोल्ने अभ्यास गरौँ',
    tryOutLoudSub: 'केही वाक्यहरू छान्नुहोस् र आफ्नै गतिमा मुखले बोलेर अभ्यास गर्नुहोस्।',
    goToPractice: 'अभ्यास सुरु गर्नुहोस्',

    chooseExpressionsHeading: 'अभ्यास गर्ने वाक्य र शब्द छान्नुहोस्',
    chooseExpressionsSub: 'आज तपाईंले बोलेर अभ्यास गर्न चाहनुभएको वाक्य वा मुख्य शब्द छान्नुहोस्।',
    practiceFilterAll: 'सबै',
    practiceFilterPhrases: 'वाक्यहरू',
    practiceFilterWords: 'मुख्य शब्द',
    selectCoreStarters: 'मुख्य वाक्य छान्नुहोस्',
    selectAllWords: 'सबै शब्द छान्नुहोस्',
    wordBadge: 'शब्द',
    selectAll: 'सबै छान्नुहोस्',
    clearSelection: 'सबै हटाउनुहोस्',
    selectedCountSuffix: 'वटा छानियो',
    practiceSelected: 'छानिएका वाक्य अभ्यास गर्नुहोस्',
    changeSelection: 'वाक्य फेरि छान्नुहोस्',

    hideExpression: 'अंग्रेजी लुकाउनुहोस्',
    showExpression: 'अंग्रेजी हेर्नुहोस्',
    sayFromMemory: 'माथिको संकेत पढेर अंग्रेजी वाक्य आवाज निकालेर भन्नुहोस्।',
    sayWordFromMemory: 'शब्द आवाज निकालेर भन्नुहोस्।',
    listen: 'सुन्नुहोस्',
    slow: 'बिस्तारै',
    shadowLoop: 'लूप',
    stopLoop: 'लूप रोक्नुहोस्',
    speedLabel: 'गति',
    resetSpeed: 'रिसेट',
    shadowYourTurn: 'तपाईंको पालो',
    pauseForMe: 'मलाई बोल्ने समय दिनुहोस्',
    recordVoice: 'रेकर्ड',
    stopRecording: 'रोक्नुहोस्',
    playMyVoice: 'मेरो आवाज',
    recordingVoice: 'आवाज रेकर्ड हुँदै छ…',
    playingVoice: 'तपाईंको रेकर्डिङ बज्दै छ…',
    listeningNative: 'नमुना अडियो बज्दै छ…',
    listeningLoop: 'ध्यान दिएर सुन्नुहोस्…',
    repeatNow: 'अब दोहोर्‍याउनुहोस्…',
    micRequest: 'माइक प्रयोग गर्न अनुमति दिनुहोस्…',
    micDenied: 'माइकको अनुमति दिएर फेरि प्रयास गर्नुहोस्।',
    micUnavailable: 'माइक उपलब्ध छैन।',
    voiceFailed: 'रेकर्डिङ बजाउन सकिएन।',
    recordingFailed: 'फेरि रेकर्ड गर्नुहोस्।',
    cancelRecording: 'रद्द गर्नुहोस्',
    audioUnavailable: 'अडियो उपलब्ध छैन। फेरि सुन्नुहोस्।',
    playReply: 'जवाफ सुन्नुहोस्',
    rateHowItFelt: 'बोल्दा कत्तिको सजिलो भयो?',
    needsWork: 'अझै अभ्यास चाहिन्छ',
    practicing: 'बानी पर्दैछ',
    comfortable: 'सजिलै भन्न सक्छु',
    prevCard: 'अघिल्लो',
    nextCard: 'अर्को',
    viewInStudy: 'पाठमा हेर्नुहोस्',

    testYourselfHeading: 'वास्तविक परिस्थिति जाँच्नुहोस्',
    testYourselfSub: 'परिस्थिति पढ्नुहोस् र सबैभन्दा सुहाउँदो अंग्रेजी वाक्य छान्नुहोस्।',
    correctFeedback: 'सही छ छनोट!',
    incorrectFeedback: 'यो कुरा याद गर्नुहोस्:',
    resetQuiz: 'फेरि प्रयास गर्नुहोस्',
  },
  zh: {
    study: '学习',
    practice: '练习',
    inThisLesson: '本课目录',
    startSectionTitle: '开始',
    explanationLangLabel: '讲解语言',
    allLessons: '全部课程',
    vocabularyNav: '词汇库',
    howItWorks: '使用方法',
    unitLabel: '单元',
    lessonLabel: '第',
    lessonsLabel: '课',
    expressionsLabel: '句常用表达',
    goldStandardBadge: '精讲核心课',
    lessonGoalLabel: '本课目标',
    prevLesson: '上一课',
    nextLesson: '下一课',
    backToStudy: '返回学习',
    close: '关闭',

    searchButton: '搜索',
    searchPlaceholder: '搜索课程或英文表达...',
    searchEmpty: '没有找到匹配的课程或表达。',

    whenToUseLabel: '什么时候说',
    meaningLabel: '中文意思',
    playPair: '连播一问一答',
    playAll: '全部播放',
    stopAudio: '停止',
    replyLabel: '常见回答',
    altReplyLabel: '也可以回答',
    clusterPromptDefault: '提问 / 听到',
    clusterReplyDefault: '回应',
    clusterPlayExchange: '听对话',
    clusterSpeakerYou: '你',
    clusterSpeakerThem: '对方',
    clusterTapWordHint: '点击下划线词',
    clusterOrConnector: '或',
    vocabPrepTapHint: '点击任意词汇即可听发音并查看例句',
    tipLabel: '小提示',
    noteLabel: '提示',
    tapPhraseHint: '适合真实日常场景的自然英语口语。',
    flowPlayExchange: '播放选中的对话',
    conversationFocusHint: '',
    emailSubjectLabel: '主题',
    emailFromLabel: '发件人',
    emailToLabel: '收件人',
    vocabMoreDefault: '在词汇库查看更多相关词汇',
    vocabBackToLesson: '返回本课',
    vocabShowMore: '展开另外 {count} 个词',
    vocabShowLess: '收起更多词汇',
    hearWordLabel: '听单词',
    hearSentenceLabel: '听例句',
    exampleTagPrefix: '对话示例',
    inActionBadge: '对话实战',
    phrasesStageTitle: '核心表达',
    retryLoad: '重试',

    tryOutLoudHeading: '开口读出来试试',
    tryOutLoudSub: '挑几句实用的表达，按自己的节奏大声说几遍，记得更牢。',
    goToPractice: '去练习本课表达',

    chooseExpressionsHeading: '选择要练习的表达与词汇',
    chooseExpressionsSub: '勾选你今天想开口练习的英文句子或核心词汇。',
    practiceFilterAll: '全部',
    practiceFilterPhrases: '常用表达',
    practiceFilterWords: '核心词汇',
    selectCoreStarters: '只选核心必会句',
    selectAllWords: '全选本课词汇',
    wordBadge: '词汇',
    selectAll: '全选',
    clearSelection: '清空选择',
    selectedCountSuffix: '句已选',
    practiceSelected: '开始练习所选句子',
    changeSelection: '重新挑选句子',

    hideExpression: '遮住英文',
    showExpression: '显示英文',
    sayFromMemory: '看上面的提示，试着把英文大声说出来。',
    sayWordFromMemory: '大声说出这个英文词。',
    listen: '听发音',
    slow: '慢速听',
    shadowLoop: '循环',
    stopLoop: '停止循环',
    speedLabel: '语速',
    resetSpeed: '重置',
    shadowYourTurn: '轮到你读',
    pauseForMe: '留出跟读时间',
    recordVoice: '录音',
    stopRecording: '停止录音',
    playMyVoice: '我的录音',
    recordingVoice: '正在录音…',
    playingVoice: '正在播放你的录音…',
    listeningNative: '正在播放示范音频…',
    listeningLoop: '仔细听…',
    repeatNow: '现在跟着读…',
    micRequest: '请允许使用麦克风…',
    micDenied: '请允许使用麦克风后重试。',
    micUnavailable: '麦克风不可用。',
    voiceFailed: '无法播放你的录音。',
    recordingFailed: '请重新录音。',
    cancelRecording: '取消',
    audioUnavailable: '音频无法播放，请再试一次。',
    playReply: '听对方回答',
    rateHowItFelt: '刚才说得顺口吗？',
    needsWork: '还要多练',
    practicing: '快熟悉了',
    comfortable: '很顺口！',
    prevCard: '上一句',
    nextCard: '下一句',
    viewInStudy: '回到课文查看',

    testYourselfHeading: '真实场景小测',
    testYourselfSub: '读一读下面的场景，选出最自然的一句英文回应。',
    correctFeedback: '选得很地道！',
    incorrectFeedback: '看看原因：',
    resetQuiz: '重新测一次',
  },
  ko: {
    study: '학습하기',
    practice: '연습하기',
    inThisLesson: '이번 레슨 목차',
    startSectionTitle: '시작하기',
    explanationLangLabel: '설명 언어',
    allLessons: '전체 레슨',
    vocabularyNav: '단어장',
    howItWorks: '이용 방법',
    unitLabel: '유닛',
    lessonLabel: '레슨',
    lessonsLabel: '개 레슨',
    expressionsLabel: '개 표현',
    goldStandardBadge: '핵심 추천 레슨',
    lessonGoalLabel: '오늘의 목표',
    prevLesson: '이전 레슨',
    nextLesson: '다음 레슨',
    backToStudy: '학습으로 돌아가기',
    close: '닫기',

    searchButton: '검색',
    searchPlaceholder: '레슨 제목이나 영어 표현 검색...',
    searchEmpty: '일치하는 레슨이나 표현이 없어요.',

    whenToUseLabel: '언제 쓰나요?',
    meaningLabel: '뜻',
    playPair: '문답 이어 듣기',
    playAll: '전체 듣기',
    stopAudio: '멈춤',
    replyLabel: '자주 쓰는 대답',
    altReplyLabel: '다른 대답',
    clusterPromptDefault: '질문 · 듣기',
    clusterReplyDefault: '대답',
    clusterPlayExchange: '주고받기 듣기',
    clusterSpeakerYou: '나',
    clusterSpeakerThem: '상대',
    clusterTapWordHint: '밑줄 단어 탭',
    clusterOrConnector: '또는',
    vocabPrepTapHint: '단어를 누르면 발음과 예문을 볼 수 있어요',
    tipLabel: '포인트',
    noteLabel: '참고',
    tapPhraseHint: '실제 일상 순간에 바로 쓰는 자연스러운 영어 표현.',
    flowPlayExchange: '고른 대화 이어 듣기',
    conversationFocusHint: '',
    emailSubjectLabel: '제목',
    emailFromLabel: '보낸 사람',
    emailToLabel: '받는 사람',
    vocabMoreDefault: '단어장에서 관련 단어 더 보기',
    vocabBackToLesson: '레슨으로 돌아가기',
    vocabShowMore: '단어 {count}개 더 보기',
    vocabShowLess: '단어 접기',
    hearWordLabel: '단어 듣기',
    hearSentenceLabel: '예문 듣기',
    exampleTagPrefix: '예시',
    inActionBadge: '실전 대화',
    phrasesStageTitle: '핵심 표현',
    retryLoad: '다시 시도',

    tryOutLoudHeading: '소리 내어 말해 보세요',
    tryOutLoudSub: '방금 본 표현 중 몇 개를 골라 내 속도에 맞춰 입 밖으로 말해 보세요.',
    goToPractice: '연습 모드로 이동',

    chooseExpressionsHeading: '연습할 표현과 단어 고르기',
    chooseExpressionsSub: '오늘 소리 내어 연습하고 싶은 영어 문장이나 핵심 단어를 골라 보세요.',
    practiceFilterAll: '전체',
    practiceFilterPhrases: '핵심 표현',
    practiceFilterWords: '핵심 단어',
    selectCoreStarters: '핵심 표현만 고르기',
    selectAllWords: '단어 전체 선택',
    wordBadge: '단어',
    selectAll: '전체 선택',
    clearSelection: '선택 해제',
    selectedCountSuffix: '개 선택됨',
    practiceSelected: '고른 표현 연습하기',
    changeSelection: '표현 다시 고르기',

    hideExpression: '영어 가리기',
    showExpression: '영어 보기',
    sayFromMemory: '위 힌트를 보고 영어 표현을 소리 내어 말해 보세요.',
    sayWordFromMemory: '단어를 소리 내어 말해 보세요.',
    listen: '듣기',
    slow: '천천히',
    shadowLoop: '루프',
    stopLoop: '루프 멈춤',
    speedLabel: '속도',
    resetSpeed: '초기화',
    shadowYourTurn: '따라 말하기',
    pauseForMe: '따라 말할 시간 두기',
    recordVoice: '녹음',
    stopRecording: '녹음 중지',
    playMyVoice: '내 목소리',
    recordingVoice: '녹음 중…',
    playingVoice: '내 목소리 재생 중…',
    listeningNative: '예시 음성 재생 중…',
    listeningLoop: '잘 들어 보세요…',
    repeatNow: '소리 내어 따라 해 보세요…',
    micRequest: '마이크 사용을 허용해 주세요…',
    micDenied: '마이크 사용을 허용하고 다시 시도해 주세요.',
    micUnavailable: '마이크를 사용할 수 없어요.',
    voiceFailed: '녹음을 재생할 수 없어요.',
    recordingFailed: '다시 녹음해 주세요.',
    cancelRecording: '취소',
    audioUnavailable: '오디오를 재생할 수 없습니다. 다시 시도해 주세요.',
    playReply: '대답도 듣기',
    rateHowItFelt: '직접 말해 보니 어땠나요?',
    needsWork: '더 연습할래요',
    practicing: '익숙해지는 중',
    comfortable: '편하게 말해요!',
    prevCard: '이전',
    nextCard: '다음',
    viewInStudy: '본문 설명 보기',

    testYourselfHeading: '실전 상황 체크',
    testYourselfSub: '상황을 읽고 가장 자연스러운 영어 한마디를 골라 보세요.',
    correctFeedback: '자연스러운 선택이에요!',
    incorrectFeedback: '포인트를 확인해 보세요:',
    resetQuiz: '다시 풀어보기',
  },
};
