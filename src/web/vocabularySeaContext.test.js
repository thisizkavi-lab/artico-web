import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
const source=readFileSync(new URL('./vocab-svg/lessons/Sea57Context.jsx',import.meta.url),'utf8')
const registered=readFileSync(new URL('./vocab-svg/lessons/lesson57.jsx',import.meta.url),'utf8')
test('all exact comparison and anatomy rows use original shared artwork registry',()=>{
 for(const headword of ['blue whale','humpback whale','sperm whale','dolphin','porpoise','sea lion','seal','fin','gill','scale (fish)','ray','anemone','coral','reef']) {
  assert.ok(source.includes(`'${headword}'`))
 }
 assert.match(registered,/for \(const term of sea57Terms\) LESSON_VECTORS\[term\]=/)
})
test('the anatomy plate anchors each close-up on the same fish',()=>{
 for(const feature of ['dorsal','isolated-fin','gill-cover','gill-marker','gill-filaments','scale-marker','scale-plates','inset'])assert.ok(source.includes(`data-sea57-part="${feature}"`))
 assert.match(source,/id={`\$\{uid\}-fish-detail`}/)
})
test('the anatomy distinction is on the animal, not encoded solely in a tint',()=>{
 for(const feature of ['body','flipper','ear-flap','tentacles','holdfast','polyp','ridge'])assert.ok(source.includes(`data-sea57-part="${feature}"`))
 assert.match(source,/lion\?<path[^>]*data-sea57-part="ear-flap"/)
})
