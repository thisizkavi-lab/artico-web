import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {finance38Transfer,transfer38Example,transfer38Pose} from './vocab-svg/lessons/finance38Transfer.js'
const source=await readFile(new URL('./vocab-svg/lessons/Finance38Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson38.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-38.json',root),'utf8'))
const art=[...source.match(/^const recorded=\[([\s\S]*?)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])

test('24 exact still artworks, the transfer scene, and dedicated PIN keep recorded audio',async()=>{
 assert.equal(new Set(art).size,24)
 assert.match(registry,/Object\.fromEntries\(finance38StaticTerms\.map/)
 assert.match(registry,/'transfer money':\(_uid,_term,still\)=> <RoutineCanvas scene=\{finance38Transfer\} still=\{still\}\/>/)
 for(const term of [...art,'transfer money','PIN']){
  if(term!=='PIN') assert.ok(registry.includes(`'${term}':`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
 assert.ok(clips.PIN__female && clips.PIN__male)
})
test('One equal transfer is posted to both accounts simultaneously, without a transient change in their combined total',()=>{
 const initial=transfer38Pose(.38),flying=transfer38Pose(1.58),settled=transfer38Pose(finance38Transfer.poster)
 assert.deepEqual([initial.phase,flying.phase,settled.phase],['before','moving','complete'])
 assert.ok(initial.x<flying.x&&flying.x<settled.x)
 assert.ok(flying.y<initial.y&&flying.y<settled.y)
 assert.deepEqual([initial.from,initial.to],[120,60])
 assert.deepEqual([settled.from,settled.to],[80,100])
 const {from,to,amount}=transfer38Example
 assert.equal(initial.from-settled.from,amount)
 assert.equal(settled.to-initial.to,amount)
 for(let i=0;i<469;i++){
  const p=transfer38Pose(i/100)
  assert.equal(p.from+p.to,from+to)
  assert.equal(p.from===from,p.to===to)
 }
})
test('Printed examples keep transaction, repayment, and exchange calculations consistent',()=>{
 assert.match(source,/\?\'\$30\':\'\$90\'/)
 assert.match(source,/\?\'5% per year\':\'\$5 extra\'/)
 assert.match(source,/\?\'0.90 EUR\':\'€9\'/)
 assert.match(source,/\?\'−\$10\':\'\$0\'/)
 assert.match(source,/Example only/)
})
