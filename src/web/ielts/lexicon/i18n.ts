import type { IeltsTrack, LexiconLocaleCode, LocalizedStrings } from './types'

export type SupportedLang = 'en' | LexiconLocaleCode

export function normalizeLang(lang: string | undefined): SupportedLang {
  if (lang === 'ja' || lang === 'ne' || lang === 'zh' || lang === 'ko') return lang
  return 'en'
}

export function pickLocalized(
  enText: string,
  localized: LocalizedStrings | undefined,
  lang: SupportedLang,
): string {
  if (lang === 'en' || !localized) return enText
  return localized[lang] || enText
}

export interface LexiconUiCopy {
  backToVocab: string
  backToHub: string
  hubTitle: string
  searchPlaceholder: (count: number) => string
  searchAria: string
  clearSearch: string
  savedPill: (count: number) => string
  savedHeading: string
  close: string
  remove: string
  save: string
  saved: string
  noteLabel: string
  loading: string
  resultCount: (count: number) => string
  noMatches: string
  clear: string
  showMore: (remaining: number) => string
  trackAll: string
  trackAcademic: string
  trackGt: string
  trackBadgeAcademic: string
  trackBadgeGt: string
  notesTab: string
  worksheetTab: string
  focusOn: string
  focusOff: string
  prev: string
  next: string
  openWorksheet: string
  inTalk: string
  inExtract: string
  showGloss: string
  hideGloss: string
  inThisChapter: string
  totalQuestions: (n: number) => string
  scoreSummary: (right: number, total: number) => string
  clearAnswers: string
  wsCheckMeaning: string
  hideText: string
  tapPlayEar: string
  wsPickWord: string
  wsListenDecide: string
}

export const IELTS_LEXICON_UI: Record<SupportedLang, LexiconUiCopy> = {
  en: {
    backToVocab: 'Vocabulary',
    backToHub: 'Lexicon',
    hubTitle: 'IELTS Specialized Lexicon',
    searchPlaceholder: (n) => `Search ${n.toLocaleString()} words...`,
    searchAria: 'Search IELTS Specialized Lexicon',
    clearSearch: 'Clear search',
    savedPill: (n) => `Saved (${n})`,
    savedHeading: 'Saved for review',
    close: 'Close',
    remove: 'Remove',
    save: 'Save',
    saved: 'Saved',
    noteLabel: 'Note: ',
    loading: 'Loading...',
    resultCount: (n) => `${n} ${n === 1 ? 'result' : 'results'}`,
    noMatches: 'No matching words found.',
    clear: 'Clear',
    showMore: (n) => `Show more (${n})`,
    trackAll: 'All',
    trackAcademic: 'Academic',
    trackGt: 'GT',
    trackBadgeAcademic: 'Academic',
    trackBadgeGt: 'GT',
    notesTab: 'Notes',
    worksheetTab: 'Worksheet',
    focusOn: 'Focus',
    focusOff: 'Exit focus',
    prev: 'Previous',
    next: 'Next',
    openWorksheet: 'Open worksheet →',
    inTalk: 'In talk',
    inExtract: 'In context',
    showGloss: 'Translation',
    hideGloss: 'Hide translation',
    inThisChapter: 'In this chapter',
    totalQuestions: (n) => `${n} questions`,
    scoreSummary: (r, t) => `${r} / ${t} right`,
    clearAnswers: 'Clear answers',
    wsCheckMeaning: 'Check the meaning',
    hideText: 'Hide text',
    tapPlayEar: 'Tap play and answer by ear',
    wsPickWord: 'Pick the right word',
    wsListenDecide: 'Listen and decide',
  },
  ja: {
    backToVocab: '語彙',
    backToHub: '語彙一覧',
    hubTitle: 'IELTS 専門語彙',
    searchPlaceholder: (n) => `${n.toLocaleString()}語から検索...`,
    searchAria: 'IELTS専門語彙を検索',
    clearSearch: '検索をクリア',
    savedPill: (n) => `保存 (${n})`,
    savedHeading: '保存した語彙',
    close: '閉じる',
    remove: '解除',
    save: '保存',
    saved: '保存済み',
    noteLabel: 'ポイント: ',
    loading: '読み込み中...',
    resultCount: (n) => `${n}件`,
    noMatches: '一致する語彙が見つかりませんでした。',
    clear: 'クリア',
    showMore: (n) => `さらに表示 (${n})`,
    trackAll: 'すべて',
    trackAcademic: 'Academic',
    trackGt: 'GT',
    trackBadgeAcademic: 'Academic',
    trackBadgeGt: 'GT',
    notesTab: '解説',
    worksheetTab: '確認テスト',
    focusOn: '集中',
    focusOff: '集中終了',
    prev: '前へ',
    next: '次へ',
    openWorksheet: '確認テストへ →',
    inTalk: '会話で',
    inExtract: '文脈で',
    showGloss: '日本語訳',
    hideGloss: '訳を隠す',
    inThisChapter: 'この章のまとめ',
    totalQuestions: (n) => `全${n}問`,
    scoreSummary: (r, t) => `${r} / ${t} 正解`,
    clearAnswers: 'やり直す',
    wsCheckMeaning: '意味と状況を見抜く',
    hideText: '英文を隠す',
    tapPlayEar: '音声を聞いて答えてください',
    wsPickWord: '文に合う語を選ぶ',
    wsListenDecide: '音声で聞き分ける',
  },
  ne: {
    backToVocab: 'शब्दभण्डार',
    backToHub: 'शब्दकोश',
    hubTitle: 'IELTS विशेष शब्दकोश',
    searchPlaceholder: (n) => `${n.toLocaleString()} शब्द खोज्नुहोस्...`,
    searchAria: 'IELTS विशेष शब्दकोश खोज्नुहोस्',
    clearSearch: 'खोजी हटाउनुहोस्',
    savedPill: (n) => `सङ्ग्रहित (${n})`,
    savedHeading: 'पुनरावलोकनका लागि सङ्ग्रहित',
    close: 'बन्द गर्नुहोस्',
    remove: 'हटाउनुहोस्',
    save: 'सङ्ग्रह',
    saved: 'सङ्ग्रहित',
    noteLabel: 'नोट: ',
    loading: 'लोड हुँदैछ...',
    resultCount: (n) => `${n} नतिजा`,
    noMatches: 'मिल्दो शब्द फेला परेन।',
    clear: 'खाली गर्नुहोस्',
    showMore: (n) => `थप देखाउनुहोस् (${n})`,
    trackAll: 'सबै',
    trackAcademic: 'Academic',
    trackGt: 'GT',
    trackBadgeAcademic: 'Academic',
    trackBadgeGt: 'GT',
    notesTab: 'व्याख्या',
    worksheetTab: 'अभ्यास',
    focusOn: 'फोकस',
    focusOff: 'फोकस बन्द',
    prev: 'अघिल्लो',
    next: 'अर्को',
    openWorksheet: 'अभ्यास खोल्नुहोस् →',
    inTalk: 'संवादमा',
    inExtract: 'सन्दर्भमा',
    showGloss: 'नेपाली अनुवाद',
    hideGloss: 'अनुवाद लुकाउनुहोस्',
    inThisChapter: 'यस अध्यायमा',
    totalQuestions: (n) => `${n} प्रश्न`,
    scoreSummary: (r, t) => `${r} / ${t} सही`,
    clearAnswers: 'उत्तर सफा गर्नुहोस्',
    wsCheckMeaning: 'अर्थ र सन्दर्भ जाँच्नुहोस्',
    hideText: 'पाठ लुकाउनुहोस्',
    tapPlayEar: 'अडियो सुनेर उत्तर दिनुहोस्',
    wsPickWord: 'सही शब्द छान्नुहोस्',
    wsListenDecide: 'सुन्नुहोस् र छान्नुहोस्',
  },
  zh: {
    backToVocab: '词汇',
    backToHub: '词库列表',
    hubTitle: 'IELTS 专项词库',
    searchPlaceholder: (n) => `搜索 ${n.toLocaleString()} 个词条...`,
    searchAria: '搜索 IELTS 专项词库',
    clearSearch: '清除搜索',
    savedPill: (n) => `已收藏 (${n})`,
    savedHeading: '已收藏词条',
    close: '关闭',
    remove: '移除',
    save: '收藏',
    saved: '已收藏',
    noteLabel: '要点: ',
    loading: '加载中...',
    resultCount: (n) => `${n} 条结果`,
    noMatches: '未找到匹配的词条。',
    clear: '清除',
    showMore: (n) => `显示更多 (${n})`,
    trackAll: '全部',
    trackAcademic: 'Academic',
    trackGt: 'GT',
    trackBadgeAcademic: 'Academic',
    trackBadgeGt: 'GT',
    notesTab: '讲解',
    worksheetTab: '练习',
    focusOn: '专注',
    focusOff: '退出专注',
    prev: '上一张',
    next: '下一张',
    openWorksheet: '进入练习 →',
    inTalk: '对话中',
    inExtract: '语境中',
    showGloss: '中文译文',
    hideGloss: '隐藏译文',
    inThisChapter: '本章小结',
    totalQuestions: (n) => `共 ${n} 题`,
    scoreSummary: (r, t) => `答对 ${r} / ${t}`,
    clearAnswers: '重做',
    wsCheckMeaning: '判断词义与语境',
    hideText: '隐藏文本',
    tapPlayEar: '点击播放，听音作答',
    wsPickWord: '选出恰当用词',
    wsListenDecide: '听音辨析',
  },
  ko: {
    backToVocab: '어휘',
    backToHub: '어휘 목록',
    hubTitle: 'IELTS 전문 어휘',
    searchPlaceholder: (n) => `${n.toLocaleString()}개 어휘 검색...`,
    searchAria: 'IELTS 전문 어휘 검색',
    clearSearch: '검색 지우기',
    savedPill: (n) => `저장됨 (${n})`,
    savedHeading: '복습용 저장 어휘',
    close: '닫기',
    remove: '삭제',
    save: '저장',
    saved: '저장됨',
    noteLabel: '포인트: ',
    loading: '불러오는 중...',
    resultCount: (n) => `${n}개 결과`,
    noMatches: '일치하는 어휘가 없습니다.',
    clear: '지우기',
    showMore: (n) => `더 보기 (${n})`,
    trackAll: '전체',
    trackAcademic: 'Academic',
    trackGt: 'GT',
    trackBadgeAcademic: 'Academic',
    trackBadgeGt: 'GT',
    notesTab: '해설',
    worksheetTab: '연습',
    focusOn: '집중',
    focusOff: '집중 종료',
    prev: '이전',
    next: '다음',
    openWorksheet: '연습 풀기 →',
    inTalk: '대화에서',
    inExtract: '문맥에서',
    showGloss: '한국어 번역',
    hideGloss: '번역 숨기기',
    inThisChapter: '이번 챕터 요약',
    totalQuestions: (n) => `총 ${n}문항`,
    scoreSummary: (r, t) => `${r} / ${t} 정답`,
    clearAnswers: '다시 풀기',
    wsCheckMeaning: '의미와 상황 파악',
    hideText: '텍스트 숨기기',
    tapPlayEar: '음성을 듣고 답해 보세요',
    wsPickWord: '알맞은 단어 고르기',
    wsListenDecide: '듣고 구별하기',
  },
}

export function trackMatches(itemTrack: IeltsTrack, filter: 'all' | 'academic' | 'gt'): boolean {
  if (filter === 'all') return true
  if (itemTrack === 'shared') return true
  return itemTrack === filter
}
