import test from 'node:test'
import assert from 'node:assert/strict'
import { mailAction,mailOriginal,mailTimeline,mailRoute,routePoint } from './vocabularyMailMotion.js'

test('three responses to the same original have precise recipient and content semantics',()=>{
 assert.deepEqual(mailOriginal,{from:'maya',to:['jo','mina']})
 assert.deepEqual(mailAction('forward (email action)'),{type:'forward',to:['alex'],packet:'original'})
 assert.deepEqual(mailAction('reply'),{type:'reply',to:['maya'],packet:'answer'})
 assert.deepEqual(mailAction('reply all'),{type:'reply-all',to:['maya','mina'],packet:'answer'})
 assert.equal(mailAction('send'),null)
})
test('arrival finishes before the answer; packet endpoints are anchored for both branches',()=>{
 for(const term of ['forward (email action)','reply','reply all']){
  const s=mailTimeline(term,.65),a=mailTimeline(term,1.66),f=mailTimeline(term,2.52)
  assert.ok(s.incoming.every(x=>x.position>0&&x.position<1))
  assert.equal(s.answering,false)
  assert.ok(a.incoming.every(x=>x.position===1))
  assert.ok(a.outgoing.every(x=>x.position>0&&x.position<1))
  assert.ok(f.outgoing.every(x=>x.position===1 && x.to!=='jo'))
  assert.ok(f.done)
  for(const item of [...f.incoming,...f.outgoing]){
   const {start,end}=item.route
   assert.deepEqual(routePoint(item.route,0),start)
   assert.deepEqual(routePoint(item.route,1),end)
  }
 }
 assert.notDeepEqual(mailRoute('jo','maya'),mailRoute('jo','mina'))
})
