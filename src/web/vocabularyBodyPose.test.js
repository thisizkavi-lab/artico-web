import test from 'node:test'
import assert from 'node:assert/strict'
import { bodyActionPose, bodyActionTimeline } from './bodyMotion14Pose.js'
import { bodyTerms, bodyCloseTags } from './vocabularyBodyAtlas.js'

test('eye key targets keep exact anatomy and independently reachable close-up callouts',()=>{
 const by=new Map(bodyTerms.map(r=>[r.id,r.close]))
 assert.deepEqual(by.get('pupil'),['eye',310,373])
 const [,x,y]=by.get('iris')
 assert.ok(Math.hypot(x-310,y-373)>24&&Math.hypot(x-310,y-373)<61)
 assert.ok(Math.hypot(by.get('eyes')[1]-310,by.get('eyes')[2]-373)>61)
 for(const [plate,tags] of Object.entries(bodyCloseTags)){
  for(const [a,one] of Object.entries(tags)){
   assert.equal(by.get(a)[0],plate)
   assert.ok(one[0]>=100&&one[0]<=520)
   for(const [b,two] of Object.entries(tags))if(a!==b)assert.ok(Math.hypot(one[0]-two[0],one[1]-two[1])>=104,a+' / '+b)
  }
 }
})

test('blink, bow, clap, nod, horizontal head shake, and shrug are six physically distinct gestures',()=>{
 assert.equal(Object.keys(bodyActionTimeline).length,12)
 assert.equal(bodyActionPose('blink',1.15).closed,1)
 assert.equal(bodyActionPose('blink',1.45).closed,0)
 assert.equal(bodyActionPose('bow (gesture)',1.47).tilt,35)
 assert.equal(bodyActionPose('bow (gesture)',1.86).tilt,35)
 assert.equal(bodyActionPose('bow (gesture)',2.88).tilt,0)
 assert.equal(bodyActionPose('clap',.88).clap,1)
 assert.equal(bodyActionPose('clap',1.27).clap,0)
 assert.equal(bodyActionPose('clap',1.75).clap,1)
 assert.ok(bodyActionPose('nod',.89).tilt>=18)
 assert.equal(bodyActionPose('nod',.89).shoulders,0)
 assert.equal(bodyActionPose('shake your head',.82).tilt,0)
 assert.ok(bodyActionPose('shake your head',.82).yaw<0&&bodyActionPose('shake your head',1.45).yaw>0)
 assert.equal(bodyActionPose('shrug',1.52).shoulders,14)
})

test('chest and elbow physics distinguish breathing, holding, sighing, coughing, shivering and sneezing',()=>{
 const e=(term,t,key)=>bodyActionPose(term,t)[key]
 assert.ok(e('breathe',1.1,'chest')>.9&&e('breathe',2.12,'chest')<.1&&e('breathe',3.1,'chest')>.9)
 assert.equal(e('hold your breath',1.1,'chest'),e('hold your breath',2.8,'chest'))
 assert.equal(e('hold your breath',3.7,'chest'),0)
 assert.ok(e('sigh',1.03,'shoulders')>e('sigh',2.2,'shoulders'))
 assert.ok(e('sigh',2.2,'shoulders')>e('sigh',3.03,'shoulders'))
 for(const t of [1.21,1.92])assert.ok(e('cough',t,'pitch')>=12 && e('cough',t,'elbow')===1)
 assert.equal(e('cough',1.58,'pitch'),0)
 assert.ok(e('sneeze',1.04,'pitch')<0 && e('sneeze',1.47,'pitch')>17 && e('sneeze',1.46,'elbow')===1)
 assert.ok(e('shiver',1.22,'folded')&&e('shiver',1.23,'tremor')!==e('shiver',1.28,'tremor'))
})
