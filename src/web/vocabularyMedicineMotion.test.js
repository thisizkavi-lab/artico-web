import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {healPose69,recline69,medicine69Motion} from './vocab-svg/lessons/medicine69Motion.js'
test('a small scratch fades across the same visible area without invented treatment or healing duration',()=>{
 assert.deepEqual(Object.keys(medicine69Motion),['heal','lie down'])
 const a=healPose69(.4),b=healPose69(1.65),c=healPose69(3.8)
 assert.ok(a.opacity>b.opacity&&b.opacity>c.opacity)
 assert.equal(a.opacity,1);assert.equal(c.opacity,0)
 assert.ok(a.length>b.length&&c.length<b.length)
 assert.deepEqual([a.phase,b.phase,c.phase],[0,1,2])
})
test('on a fixed bed the anchored pelvis rotates as the heels rise and the head meets a compressed pillow',()=>{
 const a=recline69(.4),b=recline69(1.60),c=recline69(2.8)
 assert.deepEqual(a.hip,c.hip);assert.deepEqual(recline69(1.48).hand,[309,276]);assert.equal(Math.abs(a.rotation),0)
 assert.ok(a.head[1]<b.head[1]&&b.head[1]<c.head[1])
 assert.ok(a.heels[0][1]>b.heels[0][1]&&b.heels[0][1]>c.heels[0][1])
 assert.ok(c.pillowTop>a.pillowTop)
 assert.ok(Math.abs(c.head[1]+21-c.pillowTop)<2)
 assert.equal(c.touch,1)
})
test('illustrations do not provide recommended medication quantities or emergency procedure instructions',()=>{
 const s=readFileSync(new URL('./vocab-svg/lessons/Medicine69Context.jsx',import.meta.url),'utf8')
 for(const cue of ['No quantities shown','An unintended effect','The person receiving care','A team attempts to restore vital functions'])assert.ok(s.includes(cue))
})
