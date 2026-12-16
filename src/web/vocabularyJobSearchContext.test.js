import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const source=await readFile(new URL('./vocab-svg/lessons/JobSearch42Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson42.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-42.json',root),'utf8'))
const words=[...source.matchAll(/^ (?:'([^']+)'|([\w ]+)):\{head:/gm)].map(m=>m[1]||m[2])
test('29 original job-search vocabulary identities keep their original caption keys and recorded MP3s',async()=>{
 assert.equal(new Set(words).size,29)
 assert.match(registry,/Object\.fromEntries\(jobSearch42Terms\.map/)
 for(const term of words){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Matched job examples distinguish request, blank form, sending and training outcomes',()=>{
 for(const p of ['submitted','blank','send','write','summary','letter','statement','history','knows','ability','training'])assert.ok(source.includes(`pic:'${p}'`),p)
 assert.equal((source.match(/Gallery seeks an assistant/g)||[]).length,2)
 assert.match(source,/An example, not a pay offer/)
 assert.match(source,/Agreed: \$3,200/)
})
