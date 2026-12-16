const languages=['en','ja','ne','zh','ko']

// Captions describe the same scene in each language. The English collocation
// is retained for the learner and separates these uses from other senses.
const notes={
  brilliant:[
    'A brilliant idea: her plan solves the problem.',
    'a brilliant idea（すばらしいアイデア）。彼女の案で問題が解決します。',
    'a brilliant idea (उत्कृष्ट उपाय)। उनको योजनाले समस्या समाधान गर्छ।',
    'a brilliant idea（一个绝妙的主意）。她的方案解决了问题。',
    'a brilliant idea(기발한 아이디어). 그녀의 계획으로 문제를 해결해요.',
  ],
  fantastic:[
    'A fantastic concert: the crowd loved the music.',
    'a fantastic concert（最高のコンサート）。観客は演奏をとても気に入りました。',
    'a fantastic concert (गजबको कन्सर्ट)। दर्शकहरूलाई सङ्गीत साह्रै मन पर्‍यो।',
    'a fantastic concert（一场精彩的音乐会）。观众非常喜欢这场演出。',
    'a fantastic concert(정말 멋진 콘서트). 관객은 공연을 무척 좋아했어요.',
  ],
  horrible:[
    'A horrible smell: something in the fridge has gone bad.',
    'a horrible smell（ひどいにおい）。冷蔵庫の中の何かが傷んでいます。',
    'a horrible smell (साह्रै नराम्रो गन्ध)। फ्रिजमा केही बिग्रिएको छ।',
    'a horrible smell（一股难闻的气味）。冰箱里有东西坏了。',
    'a horrible smell(고약한 냄새). 냉장고 안의 음식이 상했어요.',
  ],
}
export const vocabularyOpinionNote=(term,lang)=>notes[term]?.[languages.indexOf(lang)] ?? null
