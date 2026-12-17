import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { oceanNepaliNames,oceanExampleGloss } from './vocabularyOceanGlosses.js'
const waters=JSON.parse(fs.readFileSync(new URL('./vocabularyWorldMapData.json',import.meta.url),'utf8')).waters
test('the five oceans use known Nepali names and all original English examples have locale explanations',()=>{
 assert.equal(Object.keys(oceanNepaliNames).length,5)
 for(const [id,entry] of Object.entries(waters)){
  if(entry.kind!=='ocean') continue
  assert.match(oceanNepaliNames[id],/महासागर/)
  for(const example of entry.examples){
   assert.equal(oceanExampleGloss(example,'en'),null)
   for(const [lang,script] of [['ja',/\p{Script=Han}/u],['ne',/\p{Script=Devanagari}/u],['ko',/\p{Script=Hangul}/u],['zh',/\p{Script=Han}/u]]){
    assert.match(oceanExampleGloss(example,lang),script,id+':'+lang)
   }
  }
 }
})
