import test from 'node:test'
import assert from 'node:assert/strict'
import {fitness71Motion,jog71,skip71,rope71,push71,sit71,squat71,breath71,fitness71RopeStarts} from './vocab-svg/lessons/fitness71Motion.js'
test('short jog, alternate step/hop and separate paired rope clearance',()=>{
 assert.equal(Object.keys(fitness71Motion).length,7)
 assert.ok(jog71(2.2).hip[0]>jog71(1).hip[0]+40)
 assert.equal(skip71(.48).phase,'step');assert.equal(skip71(.70).phase,'hop')
 assert.notEqual(skip71(.70).support,skip71(1.51).support)
 for(const t of fitness71RopeStarts){
  const r=rope71(t+.52)
  assert.equal(r.under,true);assert.equal(r.feet[0][1],r.feet[1][1]);assert.ok(r.ropeY-r.feet[0][1]>20)
 }
})
test('exercise contacts stay fixed as the intended joints bend',()=>{
 const p=[push71(0),push71(.74),push71(1.43)]
 assert.deepEqual(p[0].palm,p[1].palm);assert.deepEqual(p[0].toe,p[2].toe)
 assert.ok(p[1].shoulder[1]>p[0].shoulder[1]+50)
 const a=sit71(.1),b=sit71(.8)
 assert.deepEqual(a.feet,b.feet);assert.ok(b.shoulder[1]<a.shoulder[1]-64)
 const x=squat71(.1),y=squat71(.82)
 assert.deepEqual(x.feet,y.feet);assert.ok(y.hip[1]>x.hip[1]+42)
})
test('the visibly fuller slower breath follows the normal reference',()=>{
 assert.equal(breath71(.6).long,false)
 assert.ok(breath71(3.59).expand>breath71(.49).expand+.62)
 assert.equal(breath71(3.40).inward,true);assert.equal(breath71(4.21).inward,false)
})
