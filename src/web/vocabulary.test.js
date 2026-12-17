import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseRoute } from './learning.js'
import { getLessonNavigation } from './pathway.js'
import { countries, placePhrases, placeWords, regions } from './vocabularyLesson01.js'
import { numberGroups } from './vocabularyLesson02.js'
import { vocabularySpokenText } from './vocabularySpokenText.js'
import { timeStudyDuration } from './vocabularyTimeSupport.js'
import { vocabularyStudyObject, vocabularyStudyObjectCovers } from './vocabularyStudyGrouping.js'

const source=JSON.parse(readFileSync(new URL('./vocabularyCatalog.json',import.meta.url),'utf8'))
const topics=JSON.parse(readFileSync(new URL('./vocabularyTopics.json',import.meta.url),'utf8'))
const japaneseAM=JSON.parse(readFileSync(new URL('./vocabularyJapaneseAM.json',import.meta.url),'utf8'))
const japaneseNZ=JSON.parse(readFileSync(new URL('./vocabularyJapaneseNZ.json',import.meta.url),'utf8'))
const overrides=JSON.parse(readFileSync(new URL('./vocabularyJapaneseOverrides.json',import.meta.url),'utf8'))
const translated={...japaneseAM,...japaneseNZ,...overrides}

test('Vocabulary chapter 98 preserves all 78 source topics and term types',()=>{
  assert.equal(source.chapter,98)
  assert.equal(source.topics.length,78)
  assert.deepEqual(source.topics.map(x=>x.sourceLesson),Array.from({length:78},(_,i)=>i+1))
  assert.ok(source.topics.every(x=>x.topic&&x.ja))
  assert.equal(source.topics.reduce((n,x)=>n+x.core.length,0),3563)
  assert.equal(source.topics.reduce((n,x)=>n+x.extra.length,0),649)
  assert.equal(source.topics.reduce((n,x)=>n+x.variants.length,0),102)
  assert.equal(source.coreCount+source.extraCount,4212)
  assert.equal(source.topics[0].topic,'Countries and nationalities')
  assert.equal(source.topics[77].topic,'Science')
})

test('Japanese equivalents are grounded in CC0 dictionary or curated phrase translations',()=>{
  const words=new Set(source.topics.flatMap(x=>x.core.concat(x.extra)))
  assert.ok(words.size>=3750)
  const translatedWords=[...words].filter(x=>typeof translated[x]==='string'&&translated[x].trim())
  assert.ok(translatedWords.length>=2400, 'Expected substantial English–Japanese dictionary coverage')
  assert.match(overrides['break the ice'],/緊張/)
  assert.match(overrides['go to bed'],/寝る/)
  assert.match(overrides['in my opinion'],/考え/)
  assert.equal(typeof translated['scientist'],'string')
  assert.ok(source.topics.some(t=>t.extra.includes('time zone')))
})

test('Vocabulary directory metadata matches all 78 existing topic titles without including lesson words',()=>{
  assert.deepEqual(topics,source.topics.map(({sourceLesson,topic,ja})=>({sourceLesson,topic,ja})))
  assert.equal(topics.length,78)
  assert.ok(topics.every(topic=>Object.keys(topic).sort().join(',')==='ja,sourceLesson,topic'))
})

test('Chapter 146 Vocabulary supports a directory and direct routes for all 78 lesson pages',()=>{
  assert.deepEqual(parseRoute('#/lesson/146/study'),{path:'/lesson/146/study',page:'vocabulary',id:'146'})
  assert.equal(parseRoute('#/vocabulary').page,'vocabulary')
  for (let n=1;n<=78;n++) {
    const topic=String(n).padStart(2,'0')
    assert.deepEqual(parseRoute(`#/lesson/146/study/${topic}`),{
      path:`/lesson/146/study/${topic}`,page:'vocabulary',id:'146',topic,
    })
  }
  assert.deepEqual(parseRoute('#/lesson/146/study/1'),{
    path:'/lesson/146/study/01',page:'vocabulary',id:'146',topic:'01',
  })
  assert.deepEqual(parseRoute('#/vocabulary/78'),{
    path:'/lesson/146/study/78',page:'vocabulary',id:'146',topic:'78',
  })
  for (const invalid of ['00','79','100','not-a-lesson'])
    assert.deepEqual(parseRoute(`#/lesson/146/study/${invalid}`),{
      path:'/lesson/146/study',page:'vocabulary',id:'146',
    })
  assert.equal(parseRoute('#/lesson/98/study').page,'lesson')
  assert.equal(getLessonNavigation({page:'lesson',id:'145'}).next,'/lesson/146/study')
  const shell=readFileSync(new URL('./ArticoWeb.jsx',import.meta.url),'utf8')
  const learn=readFileSync(new URL('./Library.jsx',import.meta.url),'utf8')
  const ui=readFileSync(new URL('./Vocabulary.jsx',import.meta.url),'utf8')
  const css=readFileSync(new URL('./vocabulary.css',import.meta.url),'utf8')
  const loaders=readFileSync(new URL('./screenLoaders.js',import.meta.url),'utf8')
  assert.match(loaders,/loadVocabulary = \(\) => import\('\.\/Vocabulary'\)/)
  assert.match(shell,/lazy\(loadVocabulary\)/)
  assert.match(shell,/route\.page === 'vocabulary'/)
  assert.match(shell,/<Vocabulary route=\{route\}/)
  assert.match(learn,/VOCABULARY_CHAPTER_ID/)
  assert.match(learn,/78 topics/)
  assert.match(ui,/vocabularyTopics\.json/)
  assert.match(ui,/topics\.map/)
  assert.doesNotMatch(ui,/This lesson is being prepared/)
  assert.match(ui,/<VocabularyTopicLesson key=\{topic\.sourceLesson\}/)
  assert.match(ui,/\[\[previous,'previous'\],\[next,'next'\]\]/)
  assert.match(ui,/topicHref\(target\.sourceLesson\)/)
  assert.match(ui,/topic\.sourceLesson === 1/)
  assert.match(ui,/topic\.sourceLesson === 2/)
  assert.match(ui,/VocabularyCountriesLesson/)
  assert.match(ui,/VocabularyNumbersLesson/)
  assert.match(ui,/lazy\(\(\) => import\('\.\/VocabularyTopicLesson'\)\)/)
  assert.match(ui,/lazy\(\(\) => import\('\.\/VocabularyCountriesLesson'\)\)/)
  assert.match(ui,/lazy\(\(\) => import\('\.\/VocabularyNumbersLesson'\)\)/)
  assert.doesNotMatch(ui,/vocabularyCatalog\.json|vocabularyJapaneseAM|vocabularyJapaneseNZ|vocabularyJapaneseOverrides/)
  assert.match(css,/@media \(max-width: 620px\)/)
})

test('Lesson 2 presents the complete everyday-number categories with Japanese clues',()=>{
  assert.deepEqual(numberGroups.map(group=>group.id),[
    'counting','tens','large','ordinals','fractions','decimals','percent','everyday',
  ])
  assert.equal(numberGroups.reduce((total,group)=>total+group.items.length,0),110)
  const counting=numberGroups.find(group=>group.id==='counting')
  assert.equal(counting.items.length,21)
  assert.deepEqual(counting.items.map(item=>item.cue),Array.from({length:21},(_,i)=>String(i)))
  const terms=new Set(numberGroups.flatMap(group=>group.items.map(item=>item.term)))
  for (const term of [
    'twenty-one','twenty-two','thirty-four','fifty-six','ninety-nine',
    'ten thousand','one hundred thousand / a hundred thousand',
    'quadrillion / one quadrillion / a quadrillion','twenty-first','one hundredth',
    'one and a half','half a dozen','one point two five','zero point five percent',
    'at least','no more than','phone number','nineteen dollars and ninety-nine cents / nineteen ninety-nine',
    '1.2 million','3.5 billion dollars',
  ]) assert.ok(terms.has(term),`Missing lesson 2 term: ${term}`)
  assert.ok(numberGroups.every(group=>group.ja&&group.intro.ja&&group.items.every(item=>item.ja)))
  assert.match(numberGroups.find(group=>group.id==='large').note.ja,/hundred/)
  assert.match(numberGroups.find(group=>group.id==='decimals').intro.ja,/一桁ずつ/)
  const ui=readFileSync(new URL('./VocabularyNumbersLesson.jsx',import.meta.url),'utf8')
  assert.match(ui,/Practice recall/)
  assert.match(ui,/NumberTable group=\{group\}/)
  assert.match(ui,/VocabularyNumberVisual/)
  assert.match(ui,/答えを見る/)
  assert.match(ui,/aria-pressed=\{practice\}/)
  assert.doesNotMatch(ui,/vl02-card-grid/)
  const illustrations=readFileSync(new URL('./VocabularyNumberVisual.jsx',import.meta.url),'utf8')
  assert.match(illustrations,/FractionDisc/)
  assert.match(illustrations,/PercentGrid/)
  assert.match(illustrations,/ComparisonLine/)
})

test('Lesson 1 preserves the organized country, nationality and place vocabulary',()=>{
  assert.equal(countries.length,34)
  assert.equal(new Set(countries.map(item=>item.code)).size,34)
  assert.deepEqual(countries.map(item=>item.country),[
    'Argentina','Australia','Brazil','Canada','China','Czech Republic / Czechia','Egypt','France','Germany','Greece',
    'India','Indonesia','Japan','Mexico','Mongolia','Nepal','the Netherlands','New Zealand','Pakistan','the Philippines',
    'Poland','Portugal','Republic of Ireland / ROI','Russia','Singapore','Slovakia','South Africa','South Korea','Spain',
    'Thailand','Turkey','the United Arab Emirates / UAE','the United Kingdom / UK',
    'the United States of America / United States / US / USA',
  ])
  assert.deepEqual(countries.map(item=>item.nationality),[
    'Argentinian / Argentine','Australian','Brazilian','Canadian','Chinese','Czech','Egyptian','French','German','Greek',
    'Indian','Indonesian','Japanese','Mexican','Mongolian','Nepali','Dutch','New Zealander','Pakistani','Filipino',
    'Polish','Portuguese','Irish','Russian','Singaporean','Slovak','South African','South Korean','Spanish','Thai',
    'Turkish','Emirati','British','American',
  ])
  assert.ok(countries.every(item=>item.nationality && item.ja && item.nationalityJa && item.regions.length))
  assert.equal(countries.find(item=>item.code==='nl').nationality,'Dutch')
  assert.equal(countries.find(item=>item.code==='np').nationality,'Nepali')
  assert.equal(countries.find(item=>item.code==='kr').nationality,'South Korean')
  assert.equal(countries.find(item=>item.code==='ie').nationality,'Irish')
  assert.ok(countries.filter(item=>['ru','tr'].includes(item.code)).every(item=>item.regions.includes('europe')&&item.regions.includes('asia')))
  assert.ok(countries.every(item=>item.regions.every(region=>regions.some(entry=>entry.id===region))))
  assert.deepEqual(placeWords.map(item=>item.en),['country / countries','nationality / nationalities','city','hometown','state','ZIP code'])
  assert.deepEqual(placePhrases.map(item=>item.en),['Where are you from?',"I'm from ..."])
  for (const item of countries) {
    const svg=readFileSync(new URL(`../../public/assets/vocabulary/flags/${item.code}.svg`,import.meta.url),'utf8')
    assert.match(svg,/<svg/)
  }
  assert.match(readFileSync(new URL('../../public/assets/vocabulary/flags/LICENSE',import.meta.url),'utf8'),/MIT License/)
})


test('Grouped source vocabulary covers every remaining lesson with the original topic order',()=>{
  const grouped=JSON.parse(readFileSync(new URL('./vocabularyOrganized.json',import.meta.url),'utf8'))
  assert.deepEqual(grouped.lessons.map(lesson=>lesson.sourceLesson),Array.from({length:76},(_,i)=>i+3))
  assert.ok(grouped.lessons.every(lesson=>lesson.groups.length>0))
  assert.ok(grouped.lessons.every(lesson=>lesson.groups.every(group=>group.title && group.items.length>0)))
  const items=grouped.lessons.flatMap(lesson=>lesson.groups.flatMap(group=>group.items))
  assert.ok(items.length>=3900)
  assert.ok(items.every(entry=>typeof entry[0]==='string'&&entry[0].trim()))
  assert.ok(!items.some(entry=>entry[0].includes('](https://')))
  assert.deepEqual(grouped.lessons[0].groups[0].items.slice(0,3).map(x=>x[0]),['morning / in the morning','noon','midday'])
  assert.ok(grouped.lessons.find(lesson=>lesson.sourceLesson===78).groups.some(group=>group.items.some(entry=>entry[0]==='genetic engineering')))
  const view=readFileSync(new URL('./VocabularyTopicLesson.jsx',import.meta.url),'utf8')
  const style=readFileSync(new URL('./vocabulary-topic.css',import.meta.url),'utf8')
  assert.match(view,/vocabularyVisual\(term,topic\)/)
  assert.match(view,/data-study-term=\{term\}/)
  assert.doesNotMatch(view,/VocabularyAdaptiveStudy|vlt-filters/)
  assert.match(style,/@media\(max-width:620px\)/)
})


test('Lesson 03 groups weekdays and weekend with their written abbreviations', () => {
  const lesson = JSON.parse(readFileSync(new URL('./vocabularyOrganized.json', import.meta.url), 'utf8'))
    .lessons.find(item => item.sourceLesson === 3)
  assert.deepEqual(lesson.groups[1].items.map(item => item[0]), [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday',
    'Saturday', 'Sunday', 'weekday', 'weekend',
  ])
  const view = readFileSync(new URL('./VocabularyTopicLesson.jsx', import.meta.url), 'utf8')
  for (const [day, short] of [
    ['Monday', 'Mon'], ['Tuesday', 'Tue'], ['Wednesday', 'Wed'],
    ['Thursday', 'Thu'], ['Friday', 'Fri'], ['Saturday', 'Sat'], ['Sunday', 'Sun'],
  ]) assert.ok(view.includes(`name: '${day}', short: '${short}'`))
  assert.equal(vocabularyStudyObject(3,1),'week')
  assert.ok(lesson.groups[1].items.every(([term])=>vocabularyStudyObjectCovers(3,1,term)))
  assert.match(view, /WeekDaysChart lang=\{lang\}/)
  assert.match(view, /vlt-week-day-short/)
  const style = readFileSync(new URL('./vocabulary-topic.css', import.meta.url), 'utf8')
  assert.match(style, /vlt-week-section\.is-weekend/)
  assert.match(style, /@media\(max-width:620px\)/)
})


test('Lesson 03 displays twelve months with their written abbreviations but no day counts', () => {
  const lesson = JSON.parse(readFileSync(new URL('./vocabularyOrganized.json', import.meta.url), 'utf8'))
    .lessons.find(item => item.sourceLesson === 3)
  const months = lesson.groups[2].items.map(([name]) => name)
  assert.deepEqual(months, [
    'January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December',
  ])
  const view = readFileSync(new URL('./VocabularyTopicLesson.jsx', import.meta.url), 'utf8')
  const chart = view.slice(view.indexOf('const yearMonths'), view.indexOf('function TimeSpansTable'))
  for (const [name, short] of [
    ['January', 'Jan.'], ['February', 'Feb.'], ['March', 'Mar.'],
    ['April', 'Apr.'], ['May', 'May'], ['June', 'Jun.'],
    ['July', 'Jul.'], ['August', 'Aug.'], ['September', 'Sep.'],
    ['October', 'Oct.'], ['November', 'Nov.'], ['December', 'Dec.'],
  ]) assert.ok(chart.includes(`name: '${name}', short: '${short}'`))
  assert.match(chart, /<th scope="col">#<\/th>/)
  assert.match(chart, /<MonthsOfYearChart|function MonthsOfYearChart/)
  assert.doesNotMatch(chart, /daysInMonth|daysPerMonth|28\/29|31 days|30 days/)
  assert.equal(vocabularyStudyObject(3,2),'months')
  assert.ok(months.every(term=>vocabularyStudyObjectCovers(3,2,term)))
  const style = readFileSync(new URL('./vocabulary-topic.css', import.meta.url), 'utf8')
  assert.match(style, /vlt-month-table/)
  assert.match(style, /@media\(max-width:620px\)/)
})


test('Lesson 03 displays every original time span as a coherent equivalence table', () => {
  const lesson = JSON.parse(readFileSync(new URL('./vocabularyOrganized.json', import.meta.url), 'utf8'))
    .lessons.find(item => item.sourceLesson === 3)
  const terms = lesson.groups[4].items.map(([term]) => term)
  assert.deepEqual(terms, [
    'second', 'minute', 'hour', 'day', 'week',
    'two weeks / a fortnight', 'month', 'year', 'decade',
    'century', 'millennium / millennia',
  ])
  const view = readFileSync(new URL('./VocabularyTopicLesson.jsx', import.meta.url), 'utf8')
  const table = view.slice(view.indexOf('function TimeSpansTable'), view.indexOf('function Visual({visual,'))
  assert.deepEqual(terms.map(term=>timeStudyDuration(term,'en')),[
    '1/60 of a minute','60 seconds','60 minutes','24 hours','7 days','14 days',
    '28–31 days','12 months','10 years','100 years','1,000 years',
  ])
  assert.match(table,/timeStudyDuration\(term,lang\)/)
  assert.match(table, /items\.map\(\(\[term\]\)/)
  assert.match(table, /<th scope="row"/)
  assert.equal(vocabularyStudyObject(3,4),'time-spans')
  assert.ok(terms.every(term=>vocabularyStudyObjectCovers(3,4,term)))
  assert.match(view, /<TimeSpansTable items=\{group\.items\} lang=\{lang\}/)
  const style = readFileSync(new URL('./vocabulary-topic.css', import.meta.url), 'utf8')
  assert.match(style, /vlt-span-table/)
  assert.match(style, /@media\(max-width:620px\)/)
})


test('Lesson 03 frequency expressions remain separate Study cards in the authored order',()=>{
  const lesson=JSON.parse(readFileSync(new URL('./vocabularyOrganized.json',import.meta.url),'utf8'))
    .lessons.find(item=>item.sourceLesson===3)
  const terms=lesson.groups[5].items.map(([term])=>term)
  assert.deepEqual(terms.slice(0,6),['always','usually','often','sometimes','rarely / seldom','never'])
  assert.equal(terms.length,15)
  assert.equal(vocabularyStudyObject(3,5),null)
  assert.ok(terms.every(term=>!vocabularyStudyObjectCovers(3,5,term)))
})


test('vocabulary pronunciation reads alternatives, never visual punctuation or editorial notes', () => {
  assert.equal(vocabularySpokenText('U.S./USA, America'), 'U S. U S A. America.')
  assert.equal(vocabularySpokenText('U.S./USA'), 'U S. U S A.')
  assert.equal(vocabularySpokenText('U.S.'), 'U S.')
  assert.equal(vocabularySpokenText('morning / in the morning'), 'morning. in the morning')
  assert.equal(vocabularySpokenText('take a shower / have a shower (also common in UK)'), 'take a shower. have a shower')
  assert.equal(vocabularySpokenText('Human Resources / HR (department)'), 'Human Resources. H R')
  assert.equal(vocabularySpokenText('bowl / bowl (container) (same sense)'), 'bowl')
  assert.equal(vocabularySpokenText('yesterday / today / tomorrow'), 'yesterday. today. tomorrow')
  assert.equal(vocabularySpokenText('1/2'), 'one half')
  assert.equal(vocabularySpokenText('Hello!'), 'Hello!')
})
test('The reference player and Vocabulary use owned recordings', () => {
  for (const name of ['components.jsx', 'LessonExperience.jsx', 'ReferencePhraseShelf.jsx', 'GreetingsReferenceStudy.jsx', 'Chapter03Context.jsx']) {
    const source = readFileSync(new URL('./' + name, import.meta.url), 'utf8')
    assert.ok(!source.includes('kokoroSpeech'), name + ' must not import Kokoro')
    assert.ok(!source.includes('speakKokoroSpeech'), name + ' must not synthesize speech')
  }
  const socialAudio = readFileSync(new URL('./components.jsx', import.meta.url), 'utf8')
  assert.match(socialAudio, /approvedAudio\[id\]/)
  const speaker = readFileSync(new URL('./RecordedVocabularyButton.jsx', import.meta.url), 'utf8')
  assert.match(speaker, /audioUrl: clip.url/)
  assert.doesNotMatch(speaker, /kokoroSpeech|speechSynthesis|prefetchKokoro/)
})

test('Vocabulary uses recorded audio and keeps pronunciation labels intact', () => {
  assert.equal(vocabularySpokenText('Tea'), 'Tea')
  assert.equal(vocabularySpokenText('tea'), 'tea')
  const view = readFileSync(new URL('./Vocabulary.jsx', import.meta.url), 'utf8')
  const button = readFileSync(new URL('./RecordedVocabularyButton.jsx', import.meta.url), 'utf8')
  assert.match(view, /VocabularyAudioScope/)
  assert.match(button, /recordedClip\(group, text, undefined, voiceGender\)/)
  assert.match(button, /fallbackUrl: clip\.fallbackUrl/)
  assert.match(button, /\[id, voiceGender, fallbackGroup\]/)
  assert.match(button, /recordedSpeechPosition\(id\)/)
  assert.match(button, /This recording is being prepared/)
  assert.doesNotMatch(view, /VoiceSettings|KokoroSpeakButton|vocabularyVoiceMode/)
})

test('Route code preserves lazy app navigation', () => {
  const app = readFileSync(new URL('./ArticoWeb.jsx', import.meta.url), 'utf8')
  assert.match(app, /Home: lazy\(/)
  assert.match(app, /Progress: lazy\(/)
  assert.match(app, /Courses: lazy\(/)
})

test('Vocabulary topics and individual cards retain pronunciation controls', () => {
  const topicUi=readFileSync(new URL('./VocabularyTopicLesson.jsx',import.meta.url),'utf8')
  const overviewUi=readFileSync(new URL('./Vocabulary.jsx',import.meta.url),'utf8')
  const numbersUi=readFileSync(new URL('./VocabularyNumbersLesson.jsx',import.meta.url),'utf8')
  const countriesUi=readFileSync(new URL('./VocabularyCountriesLesson.jsx',import.meta.url),'utf8')
  const groupJapanese=JSON.parse(readFileSync(new URL('./vocabularyGroupJapanese.json',import.meta.url),'utf8'))
  assert.equal(groupJapanese['5'][0],'色')
  assert.match(topicUi,/term!=='colors'/)
  assert.match(topicUi,/<StudyAudio term=\{term\} topic=\{topic\} lang=\{lang\}/)
  assert.match(topicUi,/vocabularyStudyGroupTitle\(number,index,lang\)/)
  assert.match(overviewUi,/RecordedVocabularyButton text=\{topic\.topic\}/)
  assert.match(numbersUi,/RecordedVocabularyButton text=\{group\.en\}/)
  assert.match(countriesUi,/RecordedVocabularyButton text="Countries and nationalities"/)
})


test('Lesson 05 colors use reference-style SVG swatches only in the color group', () => {
  const organized = JSON.parse(readFileSync(new URL('./vocabularyOrganized.json', import.meta.url), 'utf8'))
  const colors = organized.lessons.find(lesson => lesson.sourceLesson === 5).groups[0].items
  assert.ok(colors.some(([term]) => term === 'yellow'), 'yellow is included in the core color vocabulary')
  const visual = readFileSync(new URL('./vocabularyVisual.js', import.meta.url), 'utf8')
  const swatch = readFileSync(new URL('./VocabularyColorSwatch.jsx', import.meta.url), 'utf8')
  const topic = readFileSync(new URL('./VocabularyTopicLesson.jsx', import.meta.url), 'utf8')
  const support = readFileSync(new URL('./vocabularySupport.js', import.meta.url), 'utf8')
  const style = readFileSync(new URL('./vocabulary-topic.css', import.meta.url), 'utf8')
  assert.match(visual, /chapter === 5 && colorSwatches\[term\]/)
  assert.match(visual, /type: 'color-swatch'/)
  assert.match(swatch, /<svg[\s\S]*viewBox="0 0 240 200"/)
  assert.doesNotMatch(swatch, /<text/)
  assert.match(topic, /<VocabularyColorSwatch color=\{visual\.color\} variant=\{visual\.variant\} \/>/)
  assert.match(topic, /className="vlt-grid vsc-grid"/)
  assert.match(support, /'5:yellow':'黄色'/)
  assert.match(style, /\.vlt-color-swatch\{display:block;width:100%;height:100%\}/)
})

test('Vocabulary directory provides lazy full-library search across all 78 lessons', () => {
  const ui = readFileSync(new URL('./Vocabulary.jsx', import.meta.url), 'utf8')
  const search = readFileSync(new URL('./vocabularySearch.js', import.meta.url), 'utf8')
  const css = readFileSync(new URL('./vocabulary.css', import.meta.url), 'utf8')
  assert.match(ui, /import\('\.\/vocabularySearch'\)/)
  assert.match(ui, /type="search"/)
  assert.match(ui, /vl-search-input/)
  assert.match(ui, /RecordedVocabularyButton[\s\S]*topic=\{hit\.lesson\}/)
  assert.match(search, /export function buildVocabularySearchIndex/)
  assert.match(search, /export function searchVocabularyWords/)
  assert.match(search, /export function filterVocabularyTopics/)
  assert.match(css, /\.vl-search-box/)
  assert.match(css, /\.vl-word-hit/)
})

test('Every authored Vocabulary topic has one original, distinguishable directory stamp', async () => {
  const { vocabularyTopicStamps } = await import('./vocabularyTopicStamps.js')
  const { vocabularyDirectoryCopy, vocabularyCount, vocabularyLessonNumber } = await import('./vocabularyDirectoryCopy.js')
  const ids = topics.map(topic => topic.sourceLesson)
  assert.deepEqual(Object.keys(vocabularyTopicStamps).map(Number), ids)
  const stamps = ids.map(number => vocabularyTopicStamps[number])
  assert.equal(new Set(stamps.map(icon => icon.name)).size, ids.length)
  assert.equal(new Set(stamps.map(icon => JSON.stringify(icon.shapes))).size, ids.length)
  for (const icon of stamps) {
    assert.ok(icon.shapes.length >= 3 && icon.shapes.length <= 12, icon.name)
    assert.ok(icon.shapes.every(([tag, attr]) => ['path','circle','rect','ellipse'].includes(tag) && !('href' in attr)))
  }
  const lesson9 = { en:'Lesson 9', ja:'レッスン9', ne:'पाठ ९', zh:'第9课', ko:'9과' }
  for (const [lang, title] of Object.entries(lesson9)) {
    assert.equal(vocabularyLessonNumber(9, lang), title)
    assert.ok(vocabularyDirectoryCopy(lang).search)
    assert.ok(vocabularyCount(78, vocabularyDirectoryCopy(lang).topics, lang))
  }
})

test('Vocabulary 01’s world atlas covers the UN roster, marine features and all original country recordings', () => {
  const data = JSON.parse(readFileSync(new URL('./vocabularyWorldMapData.json', import.meta.url), 'utf8'))
  const recordings = JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-01.json', import.meta.url), 'utf8'))
  assert.equal(Object.values(data.countries).filter(x=>x.kind==='member').length,193)
  assert.equal(Object.values(data.countries).filter(x=>x.kind==='observer').length,2)
  assert.equal(Object.values(data.countries).filter(x=>['associated','other','territory'].includes(x.kind)).length,15)
  assert.equal(Object.values(data.waters).filter(x=>x.kind==='ocean').length,5)
  assert.equal(Object.keys(data.waters).length,39)
  assert.equal(data.countries.va.kind,'observer')
  assert.equal(data.countries.ps.kind,'observer')
  assert.ok(data.countries.va.d && data.countries.va.offset)
  assert.ok(data.countries.gi.pin.length===2 && !data.countries.gi.d)
  const phrases = new Set()
  for (const [key, place] of Object.entries({...data.countries,...data.waters})) {
    assert.ok(place.name && place.kind && place.examples.length>0,key)
    assert.ok(place.pin.every(Number.isFinite),key)
    assert.ok(place.examples.every(sentence=>sentence.length>=16 && sentence.length<170),key)
    place.examples.forEach(sentence=>phrases.add(sentence))
  }
  assert.ok(phrases.size>249)
  assert.ok(data.waters['water-pacific'].pins.length>1)
  assert.ok(data.waters['water-mediterranean'].d)
  assert.ok(data.waters['water-southern'].d)
  assert.match(data.land, /^M/)
  assert.ok(data.land.length > 1000)
  assert.ok(data.countries.sg.offset, 'Singapore must have an overview pin because its outline is tiny')
  const pairs = new Set()
  for (const item of countries) {
    const geometry = data.countries[item.code]
    assert.match(geometry.d, /^M/)
    assert.ok(geometry.d.endsWith('Z'))
    const [x,y] = geometry.pin
    assert.ok(x > 0 && x < data.width && y > 0 && y < data.height, item.country)
    const [left,top,right,bottom] = geometry.bounds
    assert.ok(left < right && top < bottom, item.country)
    const term = item.country + '. ' + item.nationality
    assert.ok(recordings.clips[term], term)
    const [, uri] = recordings.clips[term]
    assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/' + uri, import.meta.url)).length > 1000)
    assert.match(readFileSync(new URL('../../public/assets/vocabulary/flags/' + item.code + '.svg', import.meta.url), 'utf8'), /<svg/)
    pairs.add(uri)
  }
  assert.equal(pairs.size, 34)
})

test('Atlas camera zoom does not drift away from the wheel anchor, and pan stays bounded', async () => {
  const { atlasFit, atlasZoomAt, boundAtlasCamera, ATLAS_MAX_ZOOM } = await import('./useAtlasCamera.js')
  const start = { k:2, x:-280, y:-85 }
  const keep = atlasZoomAt(start,1.5,420,190)
  assert.equal(keep.k,3)
  assert.equal((420-keep.x)/keep.k,(420-start.x)/start.k)
  assert.equal((190-keep.y)/keep.k,(190-start.y)/start.k)
  const pinch = atlasZoomAt(start,2,310,240,280,194)
  assert.equal((310-pinch.x)/pinch.k,(280-start.x)/start.k)
  assert.equal((240-pinch.y)/pinch.k,(194-start.y)/start.k)
  assert.deepEqual(boundAtlasCamera({k:0,x:97,y:-127},1000,510),{k:1,x:0,y:0})
  assert.deepEqual(boundAtlasCamera({k:100,x:-99999,y:82},1000,510),
    {k:ATLAS_MAX_ZOOM,x:1000*(1-ATLAS_MAX_ZOOM),y:0})
  assert.ok(atlasFit({ bounds:[478,145,480,148],pin:[479,146] },1000,510).k>=20)
  assert.ok(atlasFit({ kind:'ocean',pin:[125,350] },1000,510).k>1)
})

test('World Atlas and Vocabulary Search route all playback through RecordedVocabularyButton without browser TTS', () => {
  const worldMap = readFileSync(new URL('./VocabularyWorldMap.jsx', import.meta.url), 'utf8')
  const searchUi = readFileSync(new URL('./Vocabulary.jsx', import.meta.url), 'utf8')
  const searchLib = readFileSync(new URL('./vocabularySearch.js', import.meta.url), 'utf8')
  assert.doesNotMatch(worldMap, /VocabularyAtlasSpeak|useAtlasSpeech|speechSynthesis/)
  assert.match(worldMap, /<RecordedVocabularyButton[\s\S]*atlasSpokenName\(place\)/)
  assert.match(worldMap, /<RecordedVocabularyButton[\s\S]*place\.examples\.join\(' '\)/)
  assert.match(searchLib, /export function vocabularySearchAudio/)
  assert.match(searchUi, /vocabularySearchAudio/)
  assert.match(searchUi, /fallbackTopic=\{audio\?\.fallbackTopic\}/)
})

test('All 78 Vocabulary indexes provide dual-voice female and male clips including PIN and all World Atlas entries', async () => {
  const { atlasSpokenName } = await import('./vocabularyAtlasMedia.js')
  const atlasData = JSON.parse(readFileSync(new URL('./vocabularyWorldMapData.json', import.meta.url), 'utf8'))
  const recordedByCode = Object.fromEntries(countries.map(c => [c.code, c]))
  const audioBase = new URL('../../public/audio/artico-course/v1/', import.meta.url)

  for (let t = 1; t <= 78; t++) {
    const pad = String(t).padStart(2, '0')
    const idx = JSON.parse(readFileSync(new URL(`index/vocab-${pad}.json`, audioBase), 'utf8'))
    const clips = idx.clips || {}
    const baseKeys = Object.keys(clips).filter(k => !k.endsWith('__female') && !k.endsWith('__male'))
    assert.ok(baseKeys.length > 0, `vocab-${pad} has clips`)
    for (const key of baseKeys) {
      const base = clips[key]
      const fem = clips[`${key}__female`]
      const mal = clips[`${key}__male`]
      assert.ok(fem && mal, `vocab-${pad}:${key} missing dual-voice pair`)
      assert.equal(base[0], fem[0], `vocab-${pad}:${key} female transcript mismatch`)
      assert.equal(base[0], mal[0], `vocab-${pad}:${key} male transcript mismatch`)
      assert.ok(readFileSync(new URL(fem[1], audioBase)).length > 1000, `vocab-${pad}:${key} female clip too small`)
      assert.ok(readFileSync(new URL(mal[1], audioBase)).length > 1000, `vocab-${pad}:${key} male clip too small`)
    }
    if (t === 38) {
      assert.ok(clips['PIN'] && clips['PIN__female'] && clips['PIN__male'], 'vocab-38 includes dual-voice PIN')
    }
    if (t === 1) {
      for (const [code, place] of [...Object.entries(atlasData.countries), ...Object.entries(atlasData.waters)]) {
        const ex = recordedByCode[code]
        const nameKey = ex ? `${ex.country}. ${ex.nationality}` : atlasSpokenName(place)
        assert.ok(clips[nameKey] && clips[`${nameKey}__male`], `vocab-01 missing atlas name: ${nameKey}`)
        const exKey = (place.examples || []).join(' ').trim()
        assert.ok(clips[exKey] && clips[`${exKey}__male`], `vocab-01 missing atlas examples for ${code}`)
      }
    }
  }
})
