import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const source=await readFile(new URL('./vocab-svg/lessons/Office37Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson37.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-37.json',root),'utf8'))
const tech=['copier / photocopier','printer','scanner','shredder']
const kit=[...source.match(/^const kitTerms=\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
test('15 office contrast artworks replace exact same-topic term keys without replacing audio',async()=>{
 assert.equal(new Set([...kit,...tech]).size,15)
 assert.match(registry,/Object\.fromEntries\(office37Terms\.map\(kind/)
 for(const term of [...kit,...tech]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Office cue differences reflect the physical inputs, outcomes, uses, and real length',()=>{
 for(const pair of ["copy:['Paper original','Paper copy']","print:['Screen file','Printed page']","scan:['Paper original','Screen file']","shred:['Whole page','Paper strips']"])assert.ok(source.includes(pair),pair)
 assert.match(source,/data-office37-fastener/)
 assert.match(source,/Yesterday/)
 assert.match(source,/Next week/)
 assert.match(source,/M63 92v-6h124v6M63 89h124/)
 assert.match(source,/63\+i\*12\.4/)
 assert.match(source,/t="10 cm"/)
})
