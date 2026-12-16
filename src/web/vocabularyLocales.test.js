import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, test } from 'node:test'
import { createServer } from 'vite'

const read = name => JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8'))
const course = read('./vocabularyTopics.json')
const catalog = read('./vocabularyCatalog.json')
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
})
after(() => vite.close())

const { vocabularyStudyGloss: gloss, vocabularyStudyGroupTitle: groupTitle, vocabularyTopicTitle: title }
  = await vite.ssrLoadModule('/src/web/vocabularyStudyLocale.js')
const { vocabularyPracticeGroups: practice } = await vite.ssrLoadModule('/src/web/vocabularyPracticeData.js')
const { buildVocabularySearchIndex: buildSearch, searchVocabularyWords: search }
  = await vite.ssrLoadModule('/src/web/vocabularySearch.js')

const locales = [
  ['en',/[A-Za-z]/u],
  ['ja',/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u],
  ['ne',/\p{Script=Devanagari}/u],
  ['zh',/\p{Script=Han}/u],
  ['ko',/\p{Script=Hangul}/u],
]

test('all 78 topics and every practiced group name render in five languages', () => {
  assert.equal(course.length,78)
  for (const {sourceLesson:n,topic,ja} of course) {
    assert.equal(title(n,'en'),topic)
    assert.equal(title(n,'ja'),ja)
    for (const [lang,script] of locales) {
      assert.match(title(n,lang),script,n+':'+lang)
      for (const group of practice(n)) assert.match(groupTitle(n,group.id,lang),script,n+':'+group.id+':'+lang)
    }
  }
})

test('countries and numbers share localized meanings without changing English recording keys', () => {
  for (const n of [1,2]) for (const group of practice(n)) for (const word of group.items) {
    assert.equal(typeof word.audioKey,'string')
    for (const [lang] of locales.slice(1)) assert.ok(gloss(word.term,n,lang),word.term+':'+lang)
  }
  assert.equal(gloss('Czech Republic / Czechia',1,'ko'),'체코')
  assert.equal(gloss('Czech',1,'ko'),'체코 사람')
  assert.equal(gloss('二',2,'ne'),null)
  assert.equal(gloss('second',2,'zh'),'第二')
  assert.equal(gloss('second',3,'zh'),'秒')
  assert.equal(gloss('brown',5,'ko'),'갈색')
  assert.equal(gloss('pupil',14,'ko'),'동공')
  assert.equal(gloss('stepbrother',20,'ne'),'आमा वा बुबाको नयाँ जीवनसाथीको छोरा')
  assert.equal(gloss('freeze',78,'zh'),'冻结／使冻结')
  assert.equal(gloss('hypothesis',78,'ko'),'가설')
  assert.equal(gloss('second',3,'invalid'),null)
  assert.equal(gloss('not a course word',99,'ne'),null)
  assert.equal(gloss('second',3,'en'),null)
})

test('each topic has vetted multilingual meanings; ten topics have complete Practice-row coverage', () => {
  const complete = new Set([1,2,3,4,5,7,9,14,20,78])
  for (const {sourceLesson:n} of course) {
    const words=practice(n).flatMap(group=>group.items)
    for (const [lang,script] of locales.slice(2)) {
      const vetted=words.map(word=>gloss(word.term,n,lang)).filter(Boolean)
      assert.ok(vetted.length>=3,n+':'+lang)
      if (complete.has(n)) assert.equal(vetted.length,words.length,n+':'+lang)
      // A number may use figures, but all other meanings must actually use
      // the target script rather than an English or unrelated JA fallback.
      if (n!==2) for (const meaning of vetted) assert.match(meaning,script,n+':'+lang)
    }
  }
})

test('voicing keys stay English, search uses genuine selected-language meanings and indexes recognition variants', () => {
  assert.equal(search('आँखाको नानी',{lang:'ne'}).items[0].term,'pupil')
  assert.ok(search('蓝色',{lang:'zh'}).items.some(hit=>hit.lesson===5 && hit.term==='blue'))
  assert.equal(search('가설',{lang:'ko'}).items[0].term,'hypothesis')
  assert.equal(search('瞳孔',{lang:'ja'}).items[0].term,'pupil')
  const index=buildSearch()
  assert.ok(!index.some(entry=>entry.term==='[object Object]'))
  const variantRows = catalog.topics.flatMap(topic=>topic.variants.map(variant=>[topic.sourceLesson,variant]))
  assert.equal(variantRows.length,102)
  for (const [n, { from, to }] of variantRows) {
    const match=index.find(entry=>entry.lesson===n && entry.term.toLowerCase().trim()===from.toLowerCase().trim())
    assert.ok(match,n+':'+from)
    if (match.canonical) assert.equal(match.canonical,to)
  }
})
