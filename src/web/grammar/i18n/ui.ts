// Complete 5-language UI copy for Artico Essential Grammar (en, ja, ne, zh, ko).
// Strictly zero em dashes or en dashes across all strings.

import type { GrammarLang } from './types'

export interface GrammarExamRoadmapCopy {
  title: string
  subtitle: string
  tileMeta: string
  items: { code: string; title: string; detail: string }[]
  extraLabel?: string
}

export interface GrammarUiCopy {
  grammar: string
  essentialGrammar: string
  socialFluency: string
  hubLead: string
  searchPlaceholder: string
  searchAria: string
  noMatches: (q: string) => string
  showAllChapters: string
  sectionLabel: (num: string) => string
  rangeLabel: (start: string, end: string) => string
  doneCount: (count: number, total: number) => string
  doneBadge: (count: number) => string
  essentialTileMeta: string
  inDevelopment: string
  openEssentialGrammar: string
  chapterLabel: (id: string) => string
  loadingChapter: string
  loadError: string
  notesTab: string
  worksheetTab: string
  focusBtn: string
  exitFocus: string
  previousBtn: string
  nextBtn: string
  notePrefix: string
  moreExamples: string
  inTalk: string
  playExchange: string
  stopAudio: string
  listenLine: string
  normalSpeed: string
  slowSpeed: string
  speedTitle: string
  solvedExampleBadge: string
  worksheetTitle: (id: string) => string
  showAnswers: string
  hideAnswers: string
  resetWorksheet: string
  printPdf: string
  yourTurnHeading: string
  markComplete: string
  chapterCompleted: string
  nextWorksheet: string
  nextChapter: (title: string) => string
  allChapters: string
  recapPillReview: (id: string) => string
  recapPillComplete: (id: string) => string
  recapHeading: string
  recapBackToNotes: string
  recapStayOnWorksheet: string
  recapMoveToWorksheet: string
  recapExampleTag: string
  pdfModalTitle: (title: string) => string
  pdfIncludeAnswers: string
  pdfAnswersIncluded: string
  pdfDownload: string
  pdfClose: string
  pdfSubbrand: string
  pdfNameField: string
  pdfDateField: string
  pdfAnswerKey: string
  yourTurnMinWords: (min: number) => string
  yourTurnDefaultSuccess: string
  focusToggleAria: string
  focusIelts: string
  focusToeic: string
  focusLeadIelts: (n: number) => string
  focusLeadToeic: (n: number) => string
  focusBadgeIelts: string
  focusBadgeToeic: string
  focusResetAll: string
  examRoadmaps: {
    ielts: GrammarExamRoadmapCopy
    toeic: GrammarExamRoadmapCopy
  }
}

export function normalizeGrammarLang(raw: unknown): GrammarLang {
  if (raw === 'ja' || raw === 'ne' || raw === 'zh' || raw === 'ko') return raw
  return 'en'
}

export const GRAMMAR_UI: Record<GrammarLang, GrammarUiCopy> = {
  en: {
    grammar: 'Grammar',
    essentialGrammar: 'Essential Grammar',
    socialFluency: 'Social Fluency',
    hubLead: 'From absolute zero to advanced English, taught visually across 175 short chapters.',
    searchPlaceholder: 'Find a chapter',
    searchAria: 'Find a chapter',
    noMatches: (q) => `No chapters matched "${q}".`,
    showAllChapters: 'Show all chapters',
    sectionLabel: (num) => `Section ${num}`,
    rangeLabel: (start, end) => `${start} to ${end}`,
    doneCount: (count, total) => `${count} / ${total} done`,
    doneBadge: (count) => `${count} done`,
    essentialTileMeta: '175 chapters · Zero to advanced',
    inDevelopment: 'In development',
    openEssentialGrammar: 'Open Essential Grammar',
    chapterLabel: (id) => `Chapter ${id}`,
    loadingChapter: 'Loading chapter...',
    loadError: 'Chapter could not be loaded.',
    notesTab: 'Notes',
    worksheetTab: 'Worksheet',
    focusBtn: 'Focus',
    exitFocus: 'Exit focus',
    previousBtn: 'Previous',
    nextBtn: 'Next',
    notePrefix: 'Note: ',
    moreExamples: 'More examples',
    inTalk: 'In talk',
    playExchange: 'Play exchange',
    stopAudio: 'Stop',
    listenLine: 'Listen',
    normalSpeed: '1x',
    slowSpeed: '0.8x',
    speedTitle: 'Switch audio speed between normal and slow',
    solvedExampleBadge: 'Ex.',
    worksheetTitle: (id) => `Grammar Worksheet · ${id}`,
    showAnswers: 'Show answers',
    hideAnswers: 'Hide answers',
    resetWorksheet: 'Reset',
    printPdf: 'Print / PDF',
    yourTurnHeading: 'Your turn',
    markComplete: 'Mark chapter complete',
    chapterCompleted: 'Chapter completed',
    nextWorksheet: 'Next: Worksheet',
    nextChapter: (title) => `Next: ${title}`,
    allChapters: 'All chapters',
    recapPillReview: (id) => `Chapter ${id} · Review note`,
    recapPillComplete: (id) => `Chapter ${id} complete`,
    recapHeading: 'In this chapter, you learned',
    recapBackToNotes: 'Back to notes',
    recapStayOnWorksheet: 'Stay on worksheet',
    recapMoveToWorksheet: 'Move to worksheet',
    recapExampleTag: 'e.g.',
    pdfModalTitle: (title) => `${title} · Worksheet PDF`,
    pdfIncludeAnswers: 'Include answers',
    pdfAnswersIncluded: 'Answers included',
    pdfDownload: 'Download PDF',
    pdfClose: 'Close',
    pdfSubbrand: 'Essential Grammar Worksheet',
    pdfNameField: 'Name:',
    pdfDateField: 'Date:',
    pdfAnswerKey: 'Answer Key',
    yourTurnMinWords: (min) => `Keep going - write a full natural sentence (at least ${min} words).`,
    yourTurnDefaultSuccess: "Nice! That uses this chapter's pattern naturally.",
    focusToggleAria: 'Exam grammar focus',
    focusIelts: 'IELTS focus',
    focusToeic: 'TOEIC focus',
    focusLeadIelts: (n) => `${n} high-impact chapters curated from Essential Grammar for IELTS Writing and Reading.`,
    focusLeadToeic: (n) => `${n} high-impact chapters curated from Essential Grammar for TOEIC Reading and Listening.`,
    focusBadgeIelts: 'IELTS focus',
    focusBadgeToeic: 'TOEIC focus',
    focusResetAll: 'All 175 chapters',
    examRoadmaps: {
      ielts: {
        title: 'IELTS Grammar',
        subtitle: 'Focused exam grammar built on top of Essential Grammar for Band 7+ Writing and Speaking.',
        tileMeta: '8 Band 7+ chapters · 32 drills',
        items: [
          { code: '01', title: 'Task 1 trends and comparisons', detail: 'rose sharply vs. a sharp rise, while / whereas, passive process steps' },
          { code: '02', title: 'Complex clauses and concession', detail: 'although / despite, relative clauses, participle reductions for Task 2' },
          { code: '03', title: 'Academic hedging and register', detail: 'tend to, appear to, cautious claims without losing clarity' },
          { code: '04', title: 'Cohesion without heavy linkers', detail: 'this + summary noun, referencing, clean paragraph flow' },
        ],
      },
      toeic: {
        title: 'TOEIC Grammar',
        subtitle: 'High-frequency Part 5 and Part 6 sentence patterns, built directly on top of Essential Grammar.',
        tileMeta: 'Parts 5 & 6 patterns · Coming soon',
        items: [
          { code: '01', title: 'Word-family slots at a glance', detail: 'noun, verb, adjective, and adverb endings for fast Part 5 timing' },
          { code: '02', title: 'Preposition vs. conjunction traps', detail: 'despite vs. although, during vs. while, because vs. because of' },
          { code: '03', title: 'Tense anchors and time markers', detail: 'since / by the time / once / before + present for future deadlines' },
          { code: '04', title: 'Reduced clauses and business conditionals', detail: 'enclosed / attached / requested, should you need, recommend that he be' },
        ],
        extraLabel: 'Open TOEIC Part 5 Study',
      },
    },
  },
  ja: {
    grammar: '文法',
    essentialGrammar: '基礎からわかる英文法',
    socialFluency: '日常のやりとり',
    hubLead: 'まったくのゼロから上級レベルまで。175の短いチャプターで見てわかる英文法。',
    searchPlaceholder: 'チャプターを検索',
    searchAria: 'チャプターを検索',
    noMatches: (q) => `「${q}」に一致するチャプターが見つかりませんでした。`,
    showAllChapters: 'すべてのチャプターを表示',
    sectionLabel: (num) => `セクション ${num}`,
    rangeLabel: (start, end) => `${start} - ${end}`,
    doneCount: (count, total) => `${count} / ${total} 完了`,
    doneBadge: (count) => `${count}件完了`,
    essentialTileMeta: '175チャプター · ゼロから上級まで',
    inDevelopment: '準備中',
    openEssentialGrammar: '基礎からわかる英文法を開く',
    chapterLabel: (id) => `チャプター ${id}`,
    loadingChapter: 'チャプターを読み込んでいます...',
    loadError: 'チャプターを読み込めませんでした。',
    notesTab: '解説',
    worksheetTab: 'ワークシート',
    focusBtn: '集中',
    exitFocus: '集中を終了',
    previousBtn: '前へ',
    nextBtn: '次へ',
    notePrefix: 'ポイント：',
    moreExamples: 'ほかの例文',
    inTalk: '会話で使うと',
    playExchange: 'やりとりを聞く',
    stopAudio: '停止',
    listenLine: '音声を聞く',
    normalSpeed: '1x',
    slowSpeed: '0.8x',
    speedTitle: '音声スピードを通常とゆっくりで切り替える',
    solvedExampleBadge: '例',
    worksheetTitle: (id) => `文法ワークシート · ${id}`,
    showAnswers: '答えを見る',
    hideAnswers: '答えを隠す',
    resetWorksheet: 'リセット',
    printPdf: '印刷 / PDF',
    yourTurnHeading: '自分で書いてみよう',
    markComplete: 'チャプターを完了にする',
    chapterCompleted: 'チャプター完了',
    nextWorksheet: '次へ：ワークシート',
    nextChapter: (title) => `次へ：${title}`,
    allChapters: 'すべてのチャプター',
    recapPillReview: (id) => `チャプター ${id} · まとめノート`,
    recapPillComplete: (id) => `チャプター ${id} 完了`,
    recapHeading: 'このチャプターで学んだこと',
    recapBackToNotes: '解説に戻る',
    recapStayOnWorksheet: 'ワークシートに残る',
    recapMoveToWorksheet: 'ワークシートへ進む',
    recapExampleTag: '例',
    pdfModalTitle: (title) => `${title} · ワークシートPDF`,
    pdfIncludeAnswers: '解答を含める',
    pdfAnswersIncluded: '解答あり',
    pdfDownload: 'PDFをダウンロード',
    pdfClose: '閉じる',
    pdfSubbrand: 'Essential Grammar Worksheet',
    pdfNameField: 'Name:',
    pdfDateField: 'Date:',
    pdfAnswerKey: 'Answer Key',
    yourTurnMinWords: (min) => `もう少し続けましょう。自然な英文で書いてみてください（${min}語以上）。`,
    yourTurnDefaultSuccess: 'いいですね！このチャプターの型を自然に使えています。',
    focusToggleAria: '試験別フォーカス',
    focusIelts: 'IELTS 重点',
    focusToeic: 'TOEIC 重点',
    focusLeadIelts: (n) => `基礎からわかる英文法の中から、IELTS のスコアに直結する ${n} チャプターを厳選しました。`,
    focusLeadToeic: (n) => `基礎からわかる英文法の中から、TOEIC のスコアに直結する ${n} チャプターを厳選しました。`,
    focusBadgeIelts: 'IELTS 重点',
    focusBadgeToeic: 'TOEIC 重点',
    focusResetAll: '全175チャプターを表示',
    examRoadmaps: {
      ielts: {
        title: 'IELTS 文法',
        subtitle: '基礎英文法を土台に、IELTS Writing・SpeakingでBand 7+を狙う実践文法。',
        tileMeta: 'Band 7+ 全8章 · 32問ドリル',
        items: [
          { code: '01', title: 'Task 1 の変化と比較の表し方', detail: 'rose sharply と a sharp rise、while / whereas、プロセスの受動態' },
          { code: '02', title: '複文と譲歩の自然な組み立て', detail: 'although / despite、関係詞、Task 2 で効く分詞構文' },
          { code: '03', title: 'アカデミックな断定の和らげ方', detail: 'tend to、appear to で説得力と客観性を両立する' },
          { code: '04', title: '重くならないパラグラフのつなぎ方', detail: 'this + 要約名詞、代名詞の指し方、すっきりした論理展開' },
        ],
      },
      toeic: {
        title: 'TOEIC 文法',
        subtitle: '基礎英文法を土台に、Part 5・Part 6 で頻出するビジネス文法パターンを徹底整理。',
        tileMeta: 'Part 5 & 6 頻出型 · 準備中',
        items: [
          { code: '01', title: '品詞問題を一瞬で見抜く型', detail: '名詞・動詞・形容詞・副詞の語尾と空欄前後の見方' },
          { code: '02', title: '前置詞と接続詞のひっかけ整理', detail: 'despite と although、during と while、because と because of' },
          { code: '03', title: '時制の目印と期限のルール', detail: 'since / by the time / once / before + 現在形で未来を表す形' },
          { code: '04', title: '分詞の短縮とビジネス仮定法', detail: 'enclosed / attached / requested、should you need、recommend that he be' },
        ],
        extraLabel: 'TOEIC Part 5 学習を開く',
      },
    },
  },
  ne: {
    grammar: 'व्याकरण',
    essentialGrammar: 'आधारभूत व्याकरण',
    socialFluency: 'दैनिक कुराकानी',
    hubLead: 'बिल्कुल शून्यदेखि उच्च स्तरसम्मको अंग्रेजी, १७५ छोटो र स्पष्ट अध्यायहरूमा।',
    searchPlaceholder: 'अध्याय खोज्नुहोस्',
    searchAria: 'अध्याय खोज्नुहोस्',
    noMatches: (q) => `"${q}" सँग मिल्ने कुनै अध्याय भेटिएन।`,
    showAllChapters: 'सबै अध्याय हेर्नुहोस्',
    sectionLabel: (num) => `खण्ड ${num}`,
    rangeLabel: (start, end) => `${start} देखि ${end}`,
    doneCount: (count, total) => `${count} / ${total} पूरा`,
    doneBadge: (count) => `${count} पूरा`,
    essentialTileMeta: '175 अध्याय · शून्यदेखि उच्च स्तर',
    inDevelopment: 'तयारी हुँदैछ',
    openEssentialGrammar: 'आधारभूत व्याकरण खोल्नुहोस्',
    chapterLabel: (id) => `अध्याय ${id}`,
    loadingChapter: 'अध्याय लोड हुँदैछ...',
    loadError: 'अध्याय लोड गर्न सकिएन।',
    notesTab: 'नोट्स',
    worksheetTab: 'अभ्यास पाना',
    focusBtn: 'फोकस',
    exitFocus: 'फोकस बन्द',
    previousBtn: 'अघिल्लो',
    nextBtn: 'अर्को',
    notePrefix: 'नोट: ',
    moreExamples: 'थप उदाहरणहरू',
    inTalk: 'कुराकानीमा',
    playExchange: 'संवाद सुन्नुहोस्',
    stopAudio: 'रोक्नुहोस्',
    listenLine: 'सुन्नुहोस्',
    normalSpeed: '1x',
    slowSpeed: '0.8x',
    speedTitle: 'अडियोको गति सामान्य र बिस्तारै बीच बदल्नुहोस्',
    solvedExampleBadge: 'उदा.',
    worksheetTitle: (id) => `व्याकरण अभ्यास पाना · ${id}`,
    showAnswers: 'उत्तर हेर्नुहोस्',
    hideAnswers: 'उत्तर लुकाउनुहोस्',
    resetWorksheet: 'रिसेट',
    printPdf: 'प्रिन्ट / PDF',
    yourTurnHeading: 'तपाईंको पालो',
    markComplete: 'अध्याय पूरा भयो',
    chapterCompleted: 'अध्याय पूरा भइसक्यो',
    nextWorksheet: 'अर्को: अभ्यास पाना',
    nextChapter: (title) => `अर्को: ${title}`,
    allChapters: 'सबै अध्यायहरू',
    recapPillReview: (id) => `अध्याय ${id} · सारांश नोट`,
    recapPillComplete: (id) => `अध्याय ${id} पूरा भयो`,
    recapHeading: 'यस अध्यायमा तपाईंले सिक्नुभएको कुरा',
    recapBackToNotes: 'नोट्समा फर्कनुहोस्',
    recapStayOnWorksheet: 'अभ्यास पानामै रहनुहोस्',
    recapMoveToWorksheet: 'अभ्यास पानामा जानुहोस्',
    recapExampleTag: 'उदा.',
    pdfModalTitle: (title) => `${title} · अभ्यास PDF`,
    pdfIncludeAnswers: 'उत्तर सहित',
    pdfAnswersIncluded: 'उत्तर समावेश छ',
    pdfDownload: 'PDF डाउनलोड गर्नुहोस्',
    pdfClose: 'बन्द गर्नुहोस्',
    pdfSubbrand: 'Essential Grammar Worksheet',
    pdfNameField: 'Name:',
    pdfDateField: 'Date:',
    pdfAnswerKey: 'Answer Key',
    yourTurnMinWords: (min) => `अझै थप्नुहोस् - कम्तीमा ${min} शब्दको पूरा अंग्रेजी वाक्य लेख्नुहोस्।`,
    yourTurnDefaultSuccess: 'स्याबास! यस अध्यायको नियम एकदमै प्राकृतिक रूपमा प्रयोग भयो।',
    focusToggleAria: 'परीक्षा व्याकरण फोकस',
    focusIelts: 'IELTS फोकस',
    focusToeic: 'TOEIC फोकस',
    focusLeadIelts: (n) => `आधारभूत व्याकरणबाट IELTS का लागि सबैभन्दा उपयोगी ${n} अध्यायहरू छानिएका छन्।`,
    focusLeadToeic: (n) => `आधारभूत व्याकरणबाट TOEIC का लागि सबैभन्दा उपयोगी ${n} अध्यायहरू छानिएका छन्।`,
    focusBadgeIelts: 'IELTS फोकस',
    focusBadgeToeic: 'TOEIC फोकस',
    focusResetAll: 'सबै १७५ अध्याय हेर्नुहोस्',
    examRoadmaps: {
      ielts: {
        title: 'IELTS व्याकरण',
        subtitle: 'आधारभूत व्याकरणमाथि आधारित, IELTS Band 7+ लेखाइ र बोलाइका लागि विशेष व्याकरण।',
        tileMeta: 'Band 7+ ८ अध्याय · ३२ अभ्यास',
        items: [
          { code: '01', title: 'Task 1 तुलना र परिवर्तनका ढाँचा', detail: 'rose sharply vs. a sharp rise, while / whereas, passive process steps' },
          { code: '02', title: 'जटिल वाक्य र सन्तुलित तर्क', detail: 'although / despite, relative clauses, Task 2 participle reductions' },
          { code: '03', title: 'शैक्षिक भाषा र सन्तुलित अभिव्यक्ति', detail: 'tend to, appear to जस्ता स्पष्ट र विनम्र अभिव्यक्ति' },
          { code: '04', title: 'सहज अनुच्छेद प्रवाह', detail: 'this + summary noun र स्पष्ट सन्दर्भ जोड्ने तरिका' },
        ],
      },
      toeic: {
        title: 'TOEIC व्याकरण',
        subtitle: 'आधारभूत व्याकरणमाथि आधारित, TOEIC Part 5 र Part 6 मा बारम्बार आउने वाक्य ढाँचाहरू।',
        tileMeta: 'Part 5 र 6 ढाँचा · छिट्टै आउँदैछ',
        items: [
          { code: '01', title: 'शब्द वर्ग तुरुन्तै चिन्ने तरिका', detail: 'Part 5 छिटो हल गर्न noun, verb, adjective र adverb को अन्त्य चिन्ने' },
          { code: '02', title: 'Preposition र Conjunction झुक्किने ठाउँ', detail: 'despite vs. although, during vs. while, because vs. because of' },
          { code: '03', title: 'काल (Tense) र समयका संकेत', detail: 'since / by the time / once / before + present भविष्यको समयसीमाका लागि' },
          { code: '04', title: 'छोटो वाक्य र व्यापारिक शर्तहरू', detail: 'enclosed / attached / requested, should you need, recommend that he be' },
        ],
        extraLabel: 'TOEIC Part 5 अध्ययन खोल्नुहोस्',
      },
    },
  },
  zh: {
    grammar: '语法',
    essentialGrammar: '核心英语语法',
    socialFluency: '日常会话',
    hubLead: '从完全零基础到高阶英语，用 175 节直观小课轻松掌握语法。',
    searchPlaceholder: '搜索章节',
    searchAria: '搜索章节',
    noMatches: (q) => `没有找到与 "${q}" 匹配的章节。`,
    showAllChapters: '查看全部章节',
    sectionLabel: (num) => `第 ${num} 单元`,
    rangeLabel: (start, end) => `${start} 至 ${end}`,
    doneCount: (count, total) => `已完成 ${count} / ${total}`,
    doneBadge: (count) => `已完成 ${count}`,
    essentialTileMeta: '175 节小课 · 零基础到高阶',
    inDevelopment: '开发中',
    openEssentialGrammar: '打开核心英语语法',
    chapterLabel: (id) => `第 ${id} 课`,
    loadingChapter: '正在加载章节...',
    loadError: '无法加载该章节。',
    notesTab: '图解笔记',
    worksheetTab: '练习纸',
    focusBtn: '专注模式',
    exitFocus: '退出专注',
    previousBtn: '上一页',
    nextBtn: '下一页',
    notePrefix: '提示：',
    moreExamples: '更多例句',
    inTalk: '对话实景',
    playExchange: '播放对话',
    stopAudio: '停止',
    listenLine: '听发音',
    normalSpeed: '1x',
    slowSpeed: '0.8x',
    speedTitle: '在正常语速和慢速之间切换',
    solvedExampleBadge: '例',
    worksheetTitle: (id) => `语法练习纸 · ${id}`,
    showAnswers: '显示答案',
    hideAnswers: '隐藏答案',
    resetWorksheet: '重置',
    printPdf: '打印 / PDF',
    yourTurnHeading: '轮到你了',
    markComplete: '标记本课完成',
    chapterCompleted: '本课已完成',
    nextWorksheet: '下一步：练习纸',
    nextChapter: (title) => `下一课：${title}`,
    allChapters: '全部章节',
    recapPillReview: (id) => `第 ${id} 课 · 复习卡片`,
    recapPillComplete: (id) => `第 ${id} 课已完成`,
    recapHeading: '本课重点回顾',
    recapBackToNotes: '返回笔记',
    recapStayOnWorksheet: '留在练习纸',
    recapMoveToWorksheet: '前往练习纸',
    recapExampleTag: '例',
    pdfModalTitle: (title) => `${title} · 练习纸 PDF`,
    pdfIncludeAnswers: '包含答案',
    pdfAnswersIncluded: '已包含答案',
    pdfDownload: '下载 PDF',
    pdfClose: '关闭',
    pdfSubbrand: 'Essential Grammar Worksheet',
    pdfNameField: 'Name:',
    pdfDateField: 'Date:',
    pdfAnswerKey: 'Answer Key',
    yourTurnMinWords: (min) => `继续写完一句完整的英文句子（至少 ${min} 个词）。`,
    yourTurnDefaultSuccess: '很棒！这句话非常自然地用上了本课句型。',
    focusToggleAria: '考试语法聚焦',
    focusIelts: 'IELTS 重点',
    focusToeic: 'TOEIC 重点',
    focusLeadIelts: (n) => `从核心英语语法中精选 ${n} 节最直接影响 IELTS 成绩的重点章节。`,
    focusLeadToeic: (n) => `从核心英语语法中精选 ${n} 节最直接影响 TOEIC 成绩的重点章节。`,
    focusBadgeIelts: 'IELTS 重点',
    focusBadgeToeic: 'TOEIC 重点',
    focusResetAll: '显示全部 175 节',
    examRoadmaps: {
      ielts: {
        title: 'IELTS 语法',
        subtitle: '在核心英语语法基础上，专为雅思写作与口语 7 分以上打造的精准语法。',
        tileMeta: '7分+ 全8章 · 32道实战题',
        items: [
          { code: '01', title: '小作文趋势与对比表达', detail: 'rose sharply 与 a sharp rise、while / whereas、流程图被动语态' },
          { code: '02', title: '复合从句与让步结构', detail: 'although / despite、定语从句、大作文分词简化结构' },
          { code: '03', title: '学术谨慎表达与语域', detail: 'tend to、appear to，表达严谨又不失清晰' },
          { code: '04', title: '自然衔接不堆砌连接词', detail: 'this + 概括名词、指代呼应、干净流畅的段落衔接' },
        ],
      },
      toeic: {
        title: 'TOEIC 语法',
        subtitle: '在核心英语语法基础上，集中突破托业 Part 5 和 Part 6 高频商务句型。',
        tileMeta: 'Part 5 & 6 高频型 · 即将上线',
        items: [
          { code: '01', title: '词性填空一眼定位', detail: '名词、动词、形容词、副词后缀规律，加快 Part 5 答题速度' },
          { code: '02', title: '介词与连词易混陷阱', detail: 'despite 与 although、during 与 while、because 与 because of' },
          { code: '03', title: '时态信号词与截止时间', detail: 'since / by the time / once / before + 一般现在时表将来' },
          { code: '04', title: '简化从句与商务虚拟语气', detail: 'enclosed / attached / requested、should you need、recommend that he be' },
        ],
        extraLabel: '打开 TOEIC Part 5 精讲',
      },
    },
  },
  ko: {
    grammar: '문법',
    essentialGrammar: '핵심 영문법',
    socialFluency: '일상 회화',
    hubLead: '완전 기초부터 고급 영어까지, 175개의 짧은 시각 챕터로 쉽게 익혀요.',
    searchPlaceholder: '챕터 찾기',
    searchAria: '챕터 찾기',
    noMatches: (q) => `"${q}"에 맞는 챕터를 찾지 못했어요.`,
    showAllChapters: '전체 챕터 보기',
    sectionLabel: (num) => `섹션 ${num}`,
    rangeLabel: (start, end) => `${start} - ${end}`,
    doneCount: (count, total) => `${count} / ${total} 완료`,
    doneBadge: (count) => `${count}개 완료`,
    essentialTileMeta: '175개 챕터 · 완전 기초부터 고급까지',
    inDevelopment: '준비 중',
    openEssentialGrammar: '핵심 영문법 열기',
    chapterLabel: (id) => `챕터 ${id}`,
    loadingChapter: '챕터를 불러오는 중...',
    loadError: '챕터를 불러오지 못했어요.',
    notesTab: '핵심 노트',
    worksheetTab: '워크시트',
    focusBtn: '집중 모드',
    exitFocus: '집중 끝내기',
    previousBtn: '이전',
    nextBtn: '다음',
    notePrefix: '참고: ',
    moreExamples: '더 많은 예문',
    inTalk: '대화 속 표현',
    playExchange: '대화 듣기',
    stopAudio: '정지',
    listenLine: '발음 듣기',
    normalSpeed: '1x',
    slowSpeed: '0.8x',
    speedTitle: '오디오 속도를 보통과 느리게 전환해요',
    solvedExampleBadge: '예시',
    worksheetTitle: (id) => `문법 워크시트 · ${id}`,
    showAnswers: '정답 보기',
    hideAnswers: '정답 숨기기',
    resetWorksheet: '초기화',
    printPdf: '인쇄 / PDF',
    yourTurnHeading: '직접 써 보기',
    markComplete: '챕터 완료로 표시',
    chapterCompleted: '챕터 완료됨',
    nextWorksheet: '다음: 워크시트',
    nextChapter: (title) => `다음: ${title}`,
    allChapters: '전체 챕터',
    recapPillReview: (id) => `챕터 ${id} · 복습 노트`,
    recapPillComplete: (id) => `챕터 ${id} 완료`,
    recapHeading: '이번 챕터에서 배운 내용',
    recapBackToNotes: '노트로 돌아가기',
    recapStayOnWorksheet: '워크시트에 머무르기',
    recapMoveToWorksheet: '워크시트로 이동',
    recapExampleTag: '예',
    pdfModalTitle: (title) => `${title} · 워크시트 PDF`,
    pdfIncludeAnswers: '정답 포함',
    pdfAnswersIncluded: '정답 포함됨',
    pdfDownload: 'PDF 다운로드',
    pdfClose: '닫기',
    pdfSubbrand: 'Essential Grammar Worksheet',
    pdfNameField: 'Name:',
    pdfDateField: 'Date:',
    pdfAnswerKey: 'Answer Key',
    yourTurnMinWords: (min) => `조금만 더 적어 보세요. 자연스러운 영어 문장(최소 ${min}단어)으로 완성해 주세요.`,
    yourTurnDefaultSuccess: '좋아요! 이번 챕터의 패턴을 아주 자연스럽게 썼어요.',
    focusToggleAria: '시험별 문법 집중',
    focusIelts: 'IELTS 집중',
    focusToeic: 'TOEIC 집중',
    focusLeadIelts: (n) => `핵심 영문법에서 IELTS 점수에 바로 연결되는 핵심 ${n}개 챕터만 추렸어요.`,
    focusLeadToeic: (n) => `핵심 영문법에서 TOEIC 점수에 바로 연결되는 핵심 ${n}개 챕터만 추렸어요.`,
    focusBadgeIelts: 'IELTS 집중',
    focusBadgeToeic: 'TOEIC 집중',
    focusResetAll: '전체 175개 챕터 보기',
    examRoadmaps: {
      ielts: {
        title: 'IELTS 문법',
        subtitle: '핵심 영문법을 바탕으로 IELTS 라이팅과 스피킹 Band 7+를 위한 실전 문법을 정리해요.',
        tileMeta: 'Band 7+ 8개 챕터 · 32개 드릴',
        items: [
          { code: '01', title: 'Task 1 추세와 비교 표현', detail: 'rose sharply vs. a sharp rise, while / whereas, 공정 수동태' },
          { code: '02', title: '복합절과 양보 구문', detail: 'although / despite, 관계절, Task 2 분사 구문 축약' },
          { code: '03', title: '아카데믹 완곡 표현과 어조', detail: 'tend to, appear to로 명확하면서도 균형 잡힌 주장 쓰기' },
          { code: '04', title: '자연스러운 문단 연결', detail: 'this + 요약 명사, 지시어 활용, 매끄러운 글의 흐름' },
        ],
      },
      toeic: {
        title: 'TOEIC 문법',
        subtitle: '핵심 영문법을 바탕으로 토익 Part 5와 Part 6 빈출 비즈니스 문장 구조를 정리해요.',
        tileMeta: 'Part 5 & 6 빈출형 · 준비 중',
        items: [
          { code: '01', title: '품사 자리 한눈에 파악하기', detail: 'Part 5 풀이 속도를 높이는 명사·동사·형용사·부사 어미 패턴' },
          { code: '02', title: '전치사 vs. 접속사 함정 정리', detail: 'despite vs. although, during vs. while, because vs. because of' },
          { code: '03', title: '시제 단서와 시간 표현', detail: 'since / by the time / once / before + 현재형으로 미래 기한 나타내기' },
          { code: '04', title: '축약절과 비즈니스 가정법', detail: 'enclosed / attached / requested, should you need, recommend that he be' },
        ],
        extraLabel: 'TOEIC Part 5 학습 열기',
      },
    },
  },
}
