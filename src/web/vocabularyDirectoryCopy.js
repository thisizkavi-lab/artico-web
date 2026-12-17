// Directory chrome only. The course still shows its authored English and
// Japanese topic titles and plays the original English recordings.
const languages = ['en','ja','ne','zh','ko']
const lines = {
  back: ['Back to Social Fluency','日常のやりとりに戻る','दैनिक कुराकानीमा फर्कनुहोस्','返回日常会话','일상 회화로 돌아가기'],
  prompt: ['Choose a topic, or find a word or phrase.','テーマを選ぶか、単語やフレーズを探しましょう。','विषय छान्नुहोस् वा शब्द र वाक्यांश खोज्नुहोस्।','选一个主题，或查找单词和短语。','주제를 고르거나 단어와 표현을 찾아보세요.'],
  all: ['All topics','すべてのテーマ','सबै विषय','所有主题','모든 주제'],
  results: ['Search results','検索結果','खोज नतिजा','搜索结果','검색 결과'],
  topic: ['topic','テーマ','विषय','个主题','개 주제'],
  topics: ['topics','テーマ','विषय','个主题','개 주제'],
  word: ['word','語','शब्द','个词','개 단어'],
  words: ['words','語','शब्द','个词','개 단어'],
  search: ['Search words, phrases, or topics','単語・フレーズ・テーマを検索','शब्द, वाक्यांश वा विषय खोज्नुहोस्','搜索单词、短语或主题','단어, 표현 또는 주제 검색'],
  hint: ['Search vocabulary','語彙を検索','शब्दावली खोज्नुहोस्','搜索词汇','어휘 검색'],
  clear: ['Clear search','検索をクリア','खोज हटाउनुहोस्','清除搜索','검색 지우기'],
  loading: ['Searching…','検索中…','खोजिँदै छ…','正在搜索…','검색 중…'],
  matching: ['Matching topics','一致したテーマ','मिलेका विषय','匹配的主题','일치하는 주제'],
  phrases: ['Words & phrases','単語・フレーズ','शब्द र वाक्यांश','单词和短语','단어와 표현'],
  none: ['No words or topics found.','一致する単語やテーマがありません。','मिल्ने शब्द वा विषय भेटिएन।','没有找到匹配的单词或主题。','일치하는 단어나 주제가 없어요.'],
  reset: ['Reset search','検索をリセット','खोज फेरि सुरु गर्नुहोस्','重置搜索','검색 초기화'],
  more: ['Show more matches','さらに表示','थप नतिजा हेर्नुहोस्','查看更多结果','결과 더 보기'],
  indexLink:['All vocabulary lessons','語彙のレッスン一覧へ','सबै शब्दावलीका पाठहरू','所有词汇课','모든 어휘 수업'],
  previous:['Previous lesson','前のレッスン','अघिल्लो पाठ','上一课','이전 수업'],
  next:['Next lesson','次のレッスン','अर्को पाठ','下一课','다음 수업'],
  lessonNav:['Vocabulary lesson navigation','語彙レッスンの移動','शब्दावली पाठका लिङ्क','词汇课程导航','어휘 수업 탐색'],
  loadingLesson:['Loading vocabulary…','レッスンを読み込んでいます…','शब्दावली लोड हुँदै छ…','正在加载词汇…','어휘 불러오는 중…'],
  navigation: ['Learning navigation','学習ナビゲーション','सिकाइका लिङ्क','学习导航','학습 탐색'],
}

export function vocabularyDirectoryCopy(lang) {
  const index = Math.max(0, languages.indexOf(lang))
  return Object.fromEntries(Object.entries(lines).map(([key, values]) => [key, values[index]]))
}

function localizedNumber(n, lang) {
  const value = new Intl.NumberFormat(lang).format(n)
  // Some lightweight native WebViews ship no default Nepali numbering data.
  return lang === 'ne' ? value.replace(/\d/g, digit => '०१२३४५६७८९'[Number(digit)]) : value
}

export function vocabularyCount(n, label, lang) {
  const value = localizedNumber(n, lang)
  return value + (['ja', 'zh', 'ko'].includes(lang) ? '' : ' ') + label
}

export function vocabularyLessonNumber(n, lang) {
  const value = localizedNumber(n, lang)
  switch (lang) {
    case 'ja': return 'レッスン' + value
    case 'zh': return '第' + value + '课'
    case 'ko': return value + '과'
    case 'ne': return 'पाठ ' + value
    default: return 'Lesson ' + value
  }
}
