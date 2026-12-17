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

const { vocabularyEditorialNote: editorialNote, vocabularyStudyGloss: gloss, vocabularyStudyGroupTitle: groupTitle, vocabularyTopicTitle: title }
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
  assert.equal(gloss('Czech',1,'ko'),'체코인')
  assert.equal(gloss('二',2,'ne'),null)
  assert.equal(gloss('second',2,'zh'),'第二')
  assert.equal(gloss('second',3,'zh'),'秒')
  assert.equal(gloss('brown',5,'ko'),'갈색')
  assert.equal(gloss('pupil',14,'ko'),'동공')
  assert.equal(gloss('stepbrother',20,'ne'),'सौतेनी दाजु वा भाइ')
  assert.equal(gloss('freeze',78,'zh'),'结冰')
  assert.equal(gloss('hypothesis',78,'ko'),'가설')
  assert.equal(gloss('second',3,'invalid'),null)
  assert.equal(gloss('not a course word',99,'ne'),null)
  assert.equal(gloss('second',3,'en'),null)
})

const { vocabularyStudyPlan: lessonPlan } = await vite.ssrLoadModule('/src/web/vocabularyStudyInventory.js')
test('every visible Practice row in all 78 topics has a meaning in all four support languages', () => {
  let count = 0
  for (const {sourceLesson:n} of course) {
    const words = practice(n).flatMap(group => group.items)
    count += words.length
    for (const word of words) for (const [lang] of locales.slice(1)) {
      const reviewed = lang === 'ja' ? lessonPlan(n)?.jaGloss?.[word.term] : null
      const meaning = gloss(word.term,n,lang,reviewed) || word.meanings?.[lang] || (lang === 'ja' ? word.ja : null)
      assert.ok(meaning?.trim(), n+':'+word.term+':'+lang)
    }
  }
  assert.equal(count,4139)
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

test('reviewed glossary fixes use exact lesson senses in both displayed and searchable Japanese',()=>{
  assert.equal(gloss('tablet (gadget)',76,'ja'),'タブレット端末')
  assert.equal(gloss('mouse (computer)',76,'ja'),'パソコンのマウス')
  assert.equal(gloss('microwave',10,'ja'),'電子レンジ')
  assert.ok(search('タブレット端末',{lang:'ja'}).items.some(e=>e.lesson===76 && e.term==='tablet (gadget)'))
  assert.ok(!search('ハツカネズミ',{lang:'ja'}).items.some(e=>e.lesson===76 && e.term==='mouse (computer)'))
  for (const language of ['ne','zh','ko']) {
    assert.ok(gloss('fantastic',6,language))
    assert.ok(gloss('get cold feet',8,language))
  }
})

test('CASV multilingual vocabulary has zero blanks, zero CC0 dictionary artifacts, and exact lesson polysemy across all four languages', () => {
  for (const [lang] of locales.slice(1)) {
    for (let n = 3; n <= 78; n++) {
      for (const group of practice(n)) {
        for (const word of group.items) {
          const m = gloss(word.term, n, lang)
          assert.ok(m && m.trim(), `${lang} L${n} ${word.term}: blank gloss`)
          assert.ok(!/^\s*[（(]/.test(m), `${lang} L${n} ${word.term}: leading CC0 parens => ${m}`)
          assert.ok(!/[;；—]/.test(m), `${lang} L${n} ${word.term}: banned semicolon/em-dash => ${m}`)
          if (lang === 'ja' || lang === 'zh') {
            assert.ok(!m.includes(','), `${lang} L${n} ${word.term}: ASCII comma => ${m}`)
          }
        }
      }
    }
    // Context-anchored polysemy across all 4 languages
    assert.notEqual(gloss('leg', 14, lang), gloss('leg', 28, lang), `${lang}: L14 body leg != L28 food leg`)
    assert.notEqual(gloss('date', 3, lang), gloss('date', 29, lang), `${lang}: L3 date != L29 fruit date`)
    assert.notEqual(gloss('date', 21, lang), gloss('date', 29, lang), `${lang}: L21 romantic date != L29 fruit date`)
    assert.notEqual(gloss('nuts', 12, lang), gloss('nuts', 29, lang), `${lang}: L12 hardware nuts != L29 food nuts`)
    assert.notEqual(gloss('coach', 44, lang), gloss('coach', 60, lang), `${lang}: L44 transport coach != L60 sports coach`)
    assert.ok(editorialNote("o'clock", 3, lang), `${lang}: expected localized editorial note for L3 o'clock`)
  }
  assert.match(gloss('gym', 58, 'ja'), /ジム/)
  assert.doesNotMatch(gloss('homework', 23, 'ja'), /学庭学習/)
  assert.doesNotMatch(gloss('ticket', 44, 'ja'), /入道券/)
  assert.doesNotMatch(gloss('dinner', 32, 'ja'), /正餐/)
  assert.match(gloss('one hundred thousand / a hundred thousand', 2, 'ne'), /लाख/)
})
