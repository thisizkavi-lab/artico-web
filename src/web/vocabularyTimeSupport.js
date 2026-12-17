// Topic 03 only. These are explanation-language meanings, not new English
// headwords, aliases, examples to record, or replacement audio keys.
const noteLocale = { en: 0, ja: 1, ne: 2, zh: 3, ko: 4 }
const keyOf = term => typeof term === 'string'
  ? term.trim().toLowerCase().replace(/[‘’]/g, "'") : ''

const notes = {
  noon: [
    'Exactly 12:00 in the daytime. Use “noon” when 12 a.m. or 12 p.m. might be unclear.',
    '昼の12時ちょうど。12 a.m. と 12 p.m. が紛らわしいときは noon と言います。',
    'दिउँसोको ठीक १२ बजे। 12 a.m. वा 12 p.m. ले झुक्याउन सक्छ भने noon भन्नुहोस्।',
    '白天正好 12 点。12 a.m. 和 12 p.m. 容易混淆时，可以说 noon。',
    '낮 12시 정각이에요. 12 a.m.과 12 p.m.이 헷갈릴 때는 noon이라고 하면 분명해요.',
  ],
  midday: [
    'The middle of the daytime, usually around noon. It does not have to be exactly 12:00.',
    '日中の真ん中、ふつうは正午ごろ。12時ちょうどとは限りません。',
    'दिनको बीचतिर, प्रायः दिउँसो १२ बजेको आसपास। ठीक १२ नै हुनुपर्दैन।',
    '一天中接近中午的时段，不一定正好 12 点。',
    '한낮, 보통 정오 무렵을 말해요. 꼭 12시 정각을 뜻하지는 않아요。',
  ],
  midnight: [
    'Exactly 12:00 at night, when one day ends and the next starts. In 24-hour time this is 00:00 at the start of the new day.',
    '夜の12時ちょうど。日付が変わる時刻で、24時間表記では新しい日の0:00です。',
    'रातको ठीक १२ बजे, जुन बेला एउटा दिन सकिन्छ र अर्को दिन सुरु हुन्छ। २४ घण्टे ढाँचामा नयाँ दिनको ००:०० हो।',
    '夜里正好 12 点，新旧两天的交界。用 24 小时制表示，是新一天的 00:00。',
    '밤 12시 정각으로, 날짜가 바뀌는 때예요. 24시간제로 새날의 00:00이에요。',
  ],
  'a.m.': [
    'From midnight up to, but not including, noon. 10:00 a.m. is ten in the morning.',
    '午前0時から正午の直前まで。10:00 a.m. は朝の10時です。',
    'मध्यरातदेखि दिउँसो १२ बज्नुअघिसम्म। 10:00 a.m. भनेको बिहानको १० बजे हो।',
    '从午夜到中午 12 点之前。10:00 a.m. 是早上 10 点。',
    '자정부터 정오 전까지예요. 10:00 a.m.은 아침 10시예요。',
  ],
  'p.m.': [
    'From noon up to, but not including, midnight. 4:00 p.m. is four in the afternoon.',
    '正午から午前0時の直前まで。4:00 p.m. は午後4時です。',
    'दिउँसो १२ बजेदेखि मध्यरात हुनुअघिसम्म। 4:00 p.m. भनेको दिउँसोको ४ बजे हो।',
    '从中午到午夜之前。4:00 p.m. 是下午 4 点。',
    '정오부터 자정 전까지예요. 4:00 p.m.은 오후 4시예요。',
  ],
  dawn: [
    'The first light of morning, before the sun rises above the horizon.',
    '日の出の前、空が明るくなり始めるころ。',
    'सूर्योदयअघि आकाश उज्यालो हुन थाल्ने बिहानको बेला।',
    '太阳升起之前，天空刚开始变亮的时候。',
    '해가 뜨기 전에 하늘이 밝아지기 시작하는 때예요。',
  ],
  sunrise: [
    'When the sun appears above the horizon.',
    '太陽が地平線から姿を現すとき。',
    'घाम क्षितिजमाथि देखिन थाल्ने बेला।',
    '太阳从地平线上出现的时候。',
    '해가 지평선 위로 떠오르는 때예요。',
  ],
  sunset: [
    'When the sun disappears below the horizon.',
    '太陽が地平線の下に沈んで見えなくなるとき。',
    'घाम क्षितिजमुनि हराउने बेला।',
    '太阳落到地平线下、看不见的时候。',
    '해가 지평선 아래로 내려가 보이지 않게 되는 때예요。',
  ],
  dusk: [
    'The period of fading evening light after sunset, before it is fully dark.',
    '日没の後、まだ完全に暗くなる前の薄明かりが残るころ。',
    'सूर्यास्तपछि पूरै अँध्यारो हुनुअघि उज्यालो बिस्तारै हराउँदै जाने बेला।',
    '日落后、天完全黑下来之前，光线逐渐变暗的时段。',
    '해가 진 뒤 완전히 어두워지기 전, 빛이 서서히 사라지는 때예요。',
  ],
  "o'clock": [
    'Use it for an exact hour: “three o’clock” is 3:00. At 3:15, say “three fifteen” without o’clock.',
    '3:00 のように分が付かないときに使います。3:15 は o’clock を付けずに three fifteen と言います。',
    'ठीक घण्टा बताउँदा प्रयोग गर्नुहोस्: three o’clock भनेको ३:०० हो। ३:१५ मा o’clock नथपी three fifteen भन्नुहोस्।',
    '用在整点：three o’clock 是 3:00。3:15 说 three fifteen，不加 o’clock。',
    '정각에 써요. three o’clock은 3시 정각이에요. 3시 15분은 o’clock 없이 three fifteen이라고 해요。',
  ],
  weekday: [
    'In the calendar shown, Monday through Friday are weekdays. A weekday can also be a public holiday.',
    'このカレンダーでは月曜から金曜までのこと。平日に祝日が重なる場合もあります。',
    'यो पात्रोमा सोमबारदेखि शुक्रबारसम्मका बारलाई weekday भनिएको छ। तीमध्ये कुनै दिन सार्वजनिक बिदा पनि पर्न सक्छ।',
    '这张日历把周一到周五列为 weekday；其中某一天也可能是公众假日。',
    '이 달력에서는 월요일부터 금요일까지예요. 평일이 공휴일과 겹칠 수도 있어요。',
  ],
  weekend: [
    'In the calendar shown, the weekend is Saturday and Sunday. Usual days off can differ by place and schedule.',
    'このカレンダーでは土曜と日曜のこと。休日の曜日は地域や予定によって異なります。',
    'यो पात्रोमा शनिबार र आइतबारलाई weekend भनिएको छ। नियमित बिदाका दिन ठाउँ र तालिकाअनुसार फरक पर्न सक्छन्।',
    '这张日历上的周末指周六和周日。不同地方、不同班表的休息日可能不一样。',
    '이 달력에서는 토요일과 일요일을 뜻해요. 보통 쉬는 날은 지역이나 일정에 따라 다를 수 있어요。',
  ],
  'fall (season) / autumn': [
    'Both name the same season. “Fall” is common in American English, and “autumn” is especially common in British English.',
    '同じ季節のことです。アメリカ英語では fall、イギリス英語ではとくに autumn がよく使われます。',
    'दुवैले एउटै ऋतु जनाउँछन्। अमेरिकी अंग्रेजीमा fall र बेलायती अंग्रेजीमा खासगरी autumn प्रचलित छन्।',
    '两者都指秋天。美式英语常说 fall，英式英语特别常用 autumn。',
    '둘 다 가을을 뜻해요. 미국 영어에서는 fall, 영국 영어에서는 특히 autumn을 많이 써요。',
  ],
  'two weeks / a fortnight': [
    'Both mean 14 days. In everyday American English, “two weeks” is more common than “a fortnight.”',
    'どちらも14日間です。日常のアメリカ英語では a fortnight より two weeks が一般的です。',
    'दुवैको अर्थ १४ दिन हो। दैनिक अमेरिकी अंग्रेजीमा a fortnight भन्दा two weeks बढी चल्छ।',
    '两者都是 14 天。日常美式英语更常说 two weeks，而不是 a fortnight。',
    '둘 다 14일이에요. 일상적인 미국 영어에서는 a fortnight보다 two weeks를 더 많이 써요。',
  ],
  decade: ['A period of 10 years.','10年の期間。','१० वर्षको अवधि।','十年的时间。','10년의 기간이에요.'],
  century: ['A period of 100 years.','100年の期間。','१०० वर्षको अवधि।','一百年的时间。','100년의 기간이에요.'],
  'millennium / millennia': [
    'A millennium is 1,000 years. “Millennia” is the plural of “millennium.”',
    'millennium は1000年。millennia は millennium の複数形です。',
    'एउटा millennium भनेको १,००० वर्ष हो। millennia, millennium को बहुवचन हो।',
    '一个 millennium 是一千年；millennia 是 millennium 的复数形式。',
    'millennium은 1,000년이에요. millennia는 millennium의 복수형이에요。',
  ],
  'every other day': [
    'Do it one day, skip a day, then do it again. For example: Monday, Wednesday, Friday.',
    '1日おきにすること。たとえば月曜にして、火曜は休み、水曜と金曜にまたします。',
    'एक दिन गर्नुहोस्, अर्को दिन छोड्नुहोस्, अनि फेरि गर्नुहोस्। जस्तै: सोमबार, बुधबार, शुक्रबार।',
    '做一天，隔一天再做。例如周一、周三、周五做。',
    '하루 하고 하루 쉬는 식이에요. 예를 들어 월요일, 수요일, 금요일에 해요。',
  ],
  ago: [
    'Count back from now: “two days ago” means two days before today.',
    '今からさかのぼる表現です。two days ago は「今日から2日前」。',
    'अहिलेबाट पछाडि गन्नुहोस्। two days ago भनेको आजभन्दा दुई दिनअघि हो।',
    '从现在往回数：two days ago 指今天之前两天。',
    '지금부터 거꾸로 세는 표현이에요. two days ago는 오늘보다 이틀 전이에요。',
  ],
}

// Partial overrides only: unrelated or already precise course glosses should
// continue to come from the core vocabulary locale instead.
const glosses = {
  'morning / in the morning': { ja:'朝／朝に', zh:'早上／在早上' },
  midnight: { ne:'रातको ठीक १२ बजे' },
  'a.m.': { ne:'मध्यरातदेखि दिउँसो १२ बज्नुअघिसम्म', zh:'午夜到中午前（十二小时制）' },
  'p.m.': { ne:'दिउँसो १२ बजेदेखि मध्यरात हुनुअघिसम्म', zh:'中午到午夜前（十二小时制）' },
  dawn: { ko:'동틀 무렵' },
  dusk: { ne:'सूर्यास्तपछिको मधुरो उज्यालो' },
  "o'clock": { ja:'〜時（正時）' },
  monday: { ja:'月曜日' },
  tuesday: { ja:'火曜日' },
  wednesday: { ja:'水曜日' },
  thursday: { ja:'木曜日' },
  friday: { ja:'金曜日' },
  saturday: { ja:'土曜日' },
  sunday: { ja:'日曜日' },
  weekday: { ne:'हप्ताको कामकाजी दिन (यो पात्रोमा सोमबारदेखि शुक्रबार)', zh:'平日（这里指周一到周五）' },
  weekend: { ne:'सप्ताहन्त (यो पात्रोमा शनिबार र आइतबार)' },
  spring: { ja:'春' },
  'millennium / millennia': { ja:'千年（単数）／数千年（複数）', ne:'एक हजार वर्ष (एकवचन) / हजारौँ वर्ष (बहुवचन)' },
  'every other day': { zh:'每隔一天' },
  'now / right now': { ja:'今／まさに今・今すぐ' },
  'on time / late / early': { ja:'時間どおりに／遅れて／時間より早く', ne:'समयमै / ढिलो / तोकिएको समयभन्दा अगाडि' },
}

// Values in the existing duration column; use the active explanation
// language, while the headword and original English recording stay unchanged.
const durations = {
  second: ['1/60 of a minute','1分を60等分した1つ分','एक मिनेटको ६० भागमध्ये एक भाग','1 分钟的六十分之一','1분을 60으로 나눈 시간'],
  minute: ['60 seconds','60秒','६० सेकेन्ड','60 秒','60초'],
  hour: ['60 minutes','60分','६० मिनेट','60 分钟','60분'],
  day: ['24 hours','24時間','२४ घण्टा','24 小时','24시간'],
  week: ['7 days','7日','७ दिन','7 天','7일'],
  'two weeks / a fortnight': ['14 days','14日','१४ दिन','14 天','14일'],
  month: ['28–31 days','28〜31日','२८–३१ दिन','28 至 31 天','28~31일'],
  year: ['12 months','12か月','१२ महिना','12 个月','12개월'],
  decade: ['10 years','10年','१० वर्ष','10 年','10년'],
  century: ['100 years','100年','१०० वर्ष','100 年','100년'],
  'millennium / millennia': ['1,000 years','1000年','१,००० वर्ष','1,000 年','1,000년'],
}

const localized = (table, term, lang) => {
  const key = keyOf(term)
  return Object.hasOwn(table,key) && Object.hasOwn(noteLocale,lang) ? table[key][noteLocale[lang]] : null
}

const sceneNotes = {
  'on time / late / early': [
    'The appointment is at 9:00. Arriving at 8:55 is early, 9:00 is on time, and 9:05 is late.',
    '約束は9:00。8:55に着くと早く、9:00なら時間どおり、9:05なら遅刻です。',
    'भेट्ने समय 9:00 हो। 8:55 मा पुग्नु चाँडो, 9:00 मा पुग्नु समयमै, र 9:05 मा पुग्नु ढिलो हो।',
    '约定的时间是 9:00。8:55 到是早到，9:00 到是准时，9:05 到是迟到。',
    '약속은 9:00예요. 8:55에 도착하면 일찍, 9:00에 도착하면 제시간에, 9:05에 도착하면 늦은 거예요.',
  ],
}
export const timeStudySceneNote = (term,lang) => localized(sceneNotes,term,lang)

export const timeStudyNote = (term, lang) => localized(notes,term,lang)
export const timeStudyDuration = (term, lang) => localized(durations,term,lang)
export function timeStudyGloss(term,lang) {
  const key=keyOf(term)
  return Object.hasOwn(glosses,key) && Object.hasOwn(glosses[key],lang) ? glosses[key][lang] : null
}
