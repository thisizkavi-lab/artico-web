import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const health=readFileSync(new URL('./vocab-svg/lessons/Health68Context.jsx',import.meta.url),'utf8')
test('health visuals teach word meanings without implying that an example diagnoses a condition',()=>{
 for(const source of ['One possible rash','One example: a bad headache with sensitivity to light','A ligament injury around a joint','A cuff is used to measure','The emergency department at a hospital','WALK-IN CLINIC'])assert.ok(health.includes(source),source)
 assert.ok(!health.includes('the bone is intact'))
})
