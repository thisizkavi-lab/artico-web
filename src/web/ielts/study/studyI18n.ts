import { normalizeIeltsLang, type IeltsLang } from '../i18n/ui'
import type { CriterionTag } from './types'

export interface StudyV3Ui {
  stepByStepMethod: string
  timeBudget: string
  avoidHabits: string
  howToTacklePart: string
  workedWalkthrough: string
  showAnnotations: string
  hideAnnotations: string
  tapHighlightHint: string
  questionAnalysis: string
  fiveMinPlan: string
  fourMinPlan: string
  tryFirst: string
  hideDraft: string
  band9Model: string
  revealBand9Model: string
  hideBand9Model: string
  keyPhrases: string
  pitfallToAvoid: string
  allTypes: string
  wordsLabel: string
  startTimer: string
  pauseTimer: string
  resetTimer: string
  prepTimer: string
  speakTimer: string
  oneMinNoteSheet: string
  listenModel: string
  pauseModel: string
  listenRecording: string
  checkAnswers: string
  tryAgain: string
  revealAll: string
  yourDraftPlaceholder: string
  broadTopic: string
  microTopic: string
  instruction: string
  ifMisread: string
  position: string
  body1: string
  body2: string
  salutation: string
  signOff: string
  toneRule: string
  visualJob: string
  overviewAngles: string
  tenseUnits: string
  roundingOff: string
  tags: Record<CriterionTag, string>
}

const EN_TAGS: Record<CriterionTag, string> = {
  ta: 'Task Achievement',
  tr: 'Task Response',
  cc: 'Coherence',
  lr: 'Lexical Precision',
  gra: 'Grammar Range',
  fc: 'Natural Fluency',
  pr: 'Rhythm & Stress',
  cue: 'Signpost / Cue',
  trap: 'Distractor Trap',
  ans: 'Answer Evidence',
}

export const STUDY_V3_UI: Record<IeltsLang, StudyV3Ui> = {
  en: {
    stepByStepMethod: 'Step-by-step exam method',
    timeBudget: 'Exam timing',
    avoidHabits: 'Common habits that cap your band',
    howToTacklePart: 'How to tackle this part',
    workedWalkthrough: 'Solved exam walkthrough',
    showAnnotations: 'Annotations on',
    hideAnnotations: 'Annotations off',
    tapHighlightHint: 'Select any highlighted phrase to see why it scores Band 9.',
    questionAnalysis: '1. Question analysis',
    fiveMinPlan: '2. 8-minute outline before writing',
    fourMinPlan: '1. 4-minute plan before writing',
    tryFirst: 'Try writing first',
    hideDraft: 'Hide draft pad',
    band9Model: 'Band 9 annotated model',
    revealBand9Model: 'Reveal Band 9 model',
    hideBand9Model: 'Hide Band 9 model',
    keyPhrases: 'Key vocabulary & phrasing',
    pitfallToAvoid: 'Band 6 trap to avoid',
    allTypes: 'All types',
    wordsLabel: 'words',
    startTimer: 'Start timer',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    prepTimer: '1-min prep',
    speakTimer: '2-min speak',
    oneMinNoteSheet: '1-minute keyword notes',
    listenModel: 'Listen to Band 9 model',
    pauseModel: 'Pause audio',
    listenRecording: 'Play recording',
    checkAnswers: 'Check answers',
    tryAgain: 'Reset',
    revealAll: 'Show all answers',
    yourDraftPlaceholder: 'Plan your outline or write your own answer first, then compare with the Band 9 model below...',
    broadTopic: 'Broad topic',
    microTopic: 'Specific focus',
    instruction: 'Exact task',
    ifMisread: 'If misread',
    position: 'Clear position',
    body1: 'Body 1',
    body2: 'Body 2',
    salutation: 'Salutation',
    signOff: 'Sign-off',
    toneRule: 'Register rule',
    visualJob: 'Visual job',
    overviewAngles: 'Overview points',
    tenseUnits: 'Tense & units',
    roundingOff: 'Examiner follow-up',
    tags: EN_TAGS,
  },
  ja: {
    stepByStepMethod: 'ステップ別の攻略法',
    timeBudget: '時間配分',
    avoidHabits: 'スコアが伸び悩む典型的なクセ',
    howToTacklePart: 'このパートの解き方',
    workedWalkthrough: '本番形式の解説つき実例',
    showAnnotations: '解説ハイライト ON',
    hideAnnotations: '解説ハイライト OFF',
    tapHighlightHint: '色付き表現をクリックすると、Band 9 の理由が表示されます。',
    questionAnalysis: '1. 設問の分解',
    fiveMinPlan: '2. 書く前の8分設計図',
    fourMinPlan: '1. 書く前の4分プラン',
    tryFirst: '先に自分で書いてみる',
    hideDraft: '下書きを閉じる',
    band9Model: 'Band 9 解説付きモデル解答',
    revealBand9Model: 'Band 9 モデル解答を見る',
    hideBand9Model: 'モデル解答を隠す',
    keyPhrases: '押さえるべき表現・語彙',
    pitfallToAvoid: 'Band 6 で止まる典型ミス',
    allTypes: 'すべての形式',
    wordsLabel: '語',
    startTimer: 'タイマー開始',
    pauseTimer: '一時停止',
    resetTimer: 'リセット',
    prepTimer: '1分メモ',
    speakTimer: '2分スピーチ',
    oneMinNoteSheet: '1分キーワードメモ例',
    listenModel: 'Band 9 音声を聴く',
    pauseModel: '一時停止',
    listenRecording: '音声を再生',
    checkAnswers: '答え合わせ',
    tryAgain: 'やり直す',
    revealAll: 'すべて解説を見る',
    yourDraftPlaceholder: '先に構成メモや自分の解答を書いてから、下の Band 9 モデル解答と比べましょう...',
    broadTopic: '大きなテーマ',
    microTopic: '問われている焦点',
    instruction: '指示内容',
    ifMisread: '読み違え注意',
    position: '明確な立場',
    body1: '本論 1',
    body2: '本論 2',
    salutation: '書き出し',
    signOff: '結び',
    toneRule: '文体ルール',
    visualJob: '図表の役割',
    overviewAngles: '概要の柱',
    tenseUnits: '時制と単位',
    roundingOff: '試験官の締め質問',
    tags: {
      ta: '課題達成 (TA)',
      tr: '課題応答 (TR)',
      cc: '一貫性 (CC)',
      lr: '語彙の正確さ (LR)',
      gra: '文法幅 (GRA)',
      fc: '自然な流暢さ (FC)',
      pr: 'リズム・強勢',
      cue: '合図・転換語',
      trap: 'ひっかけ',
      ans: '正解の根拠',
    },
  },
  ne: {
    stepByStepMethod: 'चरणबद्ध परीक्षा विधि',
    timeBudget: 'समय व्यवस्थापन',
    avoidHabits: 'अंक रोक्ने सामान्य बानीहरू',
    howToTacklePart: 'यो भाग कसरी हल गर्ने',
    workedWalkthrough: 'व्याख्यासहित समाधान गरिएको उदाहरण',
    showAnnotations: 'व्याख्या अन',
    hideAnnotations: 'व्याख्या अफ',
    tapHighlightHint: 'Band 9 कारण हेर्न रङ लगाइएको वाक्यांशमा थिच्नुहोस्।',
    questionAnalysis: '१. प्रश्न विश्लेषण',
    fiveMinPlan: '२. लेख्नुअघि ८ मिनेटको रूपरेखा',
    fourMinPlan: '१. लेख्नुअघि ४ मिनेटको योजना',
    tryFirst: 'पहिले आफैं लेख्ने प्रयास गर्नुहोस्',
    hideDraft: 'ड्राफ्ट लुकाउनुहोस्',
    band9Model: 'Band 9 व्याख्यासहित नमुना उत्तर',
    revealBand9Model: 'Band 9 नमुना उत्तर हेर्नुहोस्',
    hideBand9Model: 'नमुना उत्तर लुकाउनुहोस्',
    keyPhrases: 'मुख्य शब्दावली र अभिव्यक्ति',
    pitfallToAvoid: 'बच्नुपर्ने Band 6 गल्ती',
    allTypes: 'सबै प्रकार',
    wordsLabel: 'शब्द',
    startTimer: 'टाइमर सुरु',
    pauseTimer: 'रोक्नुहोस्',
    resetTimer: 'रिसेट',
    prepTimer: '१ मिनेट तयारी',
    speakTimer: '२ मिनेट बोल्नुहोस्',
    oneMinNoteSheet: '१ मिनेटको मुख्य शब्द नोट',
    listenModel: 'Band 9 अडियो सुन्नुहोस्',
    pauseModel: 'रोक्नुहोस्',
    listenRecording: 'रेकर्डिङ सुन्नुहोस्',
    checkAnswers: 'उत्तर जाँच्नुहोस्',
    tryAgain: 'फेरि प्रयास',
    revealAll: 'सबै उत्तर देखाउनुहोस्',
    yourDraftPlaceholder: 'पहिले आफ्नै रूपरेखा वा उत्तर लेख्नुहोस्, त्यसपछि तलको Band 9 नमुनासँग तुलना गर्नुहोस्...',
    broadTopic: 'मुख्य विषय',
    microTopic: 'खास केन्द्रबिन्दु',
    instruction: 'प्रश्नको माग',
    ifMisread: 'गलत बुझेमा',
    position: 'स्पष्ट धारणा',
    body1: 'मुख्य अनुच्छेद १',
    body2: 'मुख्य अनुच्छेद २',
    salutation: 'सम्बोधन',
    signOff: 'अन्त्य',
    toneRule: 'शैली नियम',
    visualJob: 'चित्रको प्रकृति',
    overviewAngles: 'सारांश बुँदाहरू',
    tenseUnits: 'काल र एकाइ',
    roundingOff: 'परीक्षकको थप प्रश्न',
    tags: EN_TAGS,
  },
  zh: {
    stepByStepMethod: '分步实战方法',
    timeBudget: '考场时间分配',
    avoidHabits: '限制提分的常见误区',
    howToTacklePart: '本部分解题流程',
    workedWalkthrough: '全真带批注精讲示例',
    showAnnotations: '精讲批注 开',
    hideAnnotations: '精讲批注 关',
    tapHighlightHint: '点击任意高亮短语，查看其达到 Band 9 的具体原因。',
    questionAnalysis: '1. 审题拆解',
    fiveMinPlan: '2. 动笔前 8 分钟提纲',
    fourMinPlan: '1. 动笔前 4 分钟规划',
    tryFirst: '先自己练笔',
    hideDraft: '收起草稿区',
    band9Model: 'Band 9 批注范文',
    revealBand9Model: '查看 Band 9 批注范文',
    hideBand9Model: '隐藏范文',
    keyPhrases: '核心高频表达与搭配',
    pitfallToAvoid: '需避开的 Band 6 常见失误',
    allTypes: '全部题型',
    wordsLabel: '词',
    startTimer: '开始计时',
    pauseTimer: '暂停',
    resetTimer: '重置',
    prepTimer: '1 分钟准备',
    speakTimer: '2 分钟作答',
    oneMinNoteSheet: '1 分钟关键词笔记示范',
    listenModel: '收听 Band 9 示范音频',
    pauseModel: '暂停音频',
    listenRecording: '播放录音',
    checkAnswers: '核对答案',
    tryAgain: '重置',
    revealAll: '显示全部答案',
    yourDraftPlaceholder: '先列出提纲或写出自己的答案，再对照下方的 Band 9 范文复盘...',
    broadTopic: '宏观话题',
    microTopic: '核心切入点',
    instruction: '具体指令',
    ifMisread: '跑题风险',
    position: '明确立场',
    body1: '主体段 1',
    body2: '主体段 2',
    salutation: '称呼',
    signOff: '落款',
    toneRule: '语域要求',
    visualJob: '图表类型',
    overviewAngles: '总览要点',
    tenseUnits: '时态与单位',
    roundingOff: '考官收尾追问',
    tags: {
      ta: '任务完成 (TA)',
      tr: '任务回应 (TR)',
      cc: '连贯衔接 (CC)',
      lr: '词汇精准 (LR)',
      gra: '语法多样 (GRA)',
      fc: '自然流利 (FC)',
      pr: '节奏重音',
      cue: '信号词',
      trap: '干扰陷阱',
      ans: '答案依据',
    },
  },
  ko: {
    stepByStepMethod: '단계별 실전 공략법',
    timeBudget: '시험 시간 배분',
    avoidHabits: '점수를 막는 흔한 습관',
    howToTacklePart: '이 파트 접근 순서',
    workedWalkthrough: '해설 포함 실전 예시',
    showAnnotations: '해설 표시 켜짐',
    hideAnnotations: '해설 표시 꺼짐',
    tapHighlightHint: '강조된 표현을 누르면 Band 9 포인트 설명이 열립니다.',
    questionAnalysis: '1. 문제 분석',
    fiveMinPlan: '2. 쓰기 전 8분 설계',
    fourMinPlan: '1. 쓰기 전 4분 계획',
    tryFirst: '먼저 직접 써보기',
    hideDraft: '작성 칸 닫기',
    band9Model: 'Band 9 해설 모범 답안',
    revealBand9Model: 'Band 9 모범 답안 보기',
    hideBand9Model: '모범 답안 숨기기',
    keyPhrases: '핵심 어휘 및 표현',
    pitfallToAvoid: '피해야 할 Band 6 함정',
    allTypes: '전체 유형',
    wordsLabel: '단어',
    startTimer: '타이머 시작',
    pauseTimer: '일시 정지',
    resetTimer: '초기화',
    prepTimer: '1분 메모',
    speakTimer: '2분 말하기',
    oneMinNoteSheet: '1분 키워드 메모 예시',
    listenModel: 'Band 9 음성 듣기',
    pauseModel: '일시 정지',
    listenRecording: '녹음 듣기',
    checkAnswers: '정답 확인',
    tryAgain: '다시 풀기',
    revealAll: '전체 정답 보기',
    yourDraftPlaceholder: '먼저 개요나 답안을 직접 적어 본 뒤 아래 Band 9 모범 답안과 비교해 보세요...',
    broadTopic: '큰 주제',
    microTopic: '핵심 초점',
    instruction: '요구 사항',
    ifMisread: '오독 주의',
    position: '명확한 입장',
    body1: '본론 1',
    body2: '본론 2',
    salutation: '인사말',
    signOff: '맺음말',
    toneRule: '어조 규칙',
    visualJob: '시각 자료 유형',
    overviewAngles: '개요 핵심',
    tenseUnits: '시제 및 단위',
    roundingOff: '시험관 마무리 질문',
    tags: {
      ta: '과제 달성 (TA)',
      tr: '과제 응답 (TR)',
      cc: '일관성 (CC)',
      lr: '어휘 정확도 (LR)',
      gra: '문법 범위 (GRA)',
      fc: '자연스러운 유창성',
      pr: '리듬·강세',
      cue: '신호어',
      trap: '함정',
      ans: '정답 근거',
    },
  },
}

export function getStudyV3Ui(rawLang: string | null | undefined): StudyV3Ui {
  return STUDY_V3_UI[normalizeIeltsLang(rawLang)]
}
