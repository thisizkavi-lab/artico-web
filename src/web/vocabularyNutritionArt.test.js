import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('./vocab-svg/lessons/Nutrition70Context.jsx',import.meta.url),'utf8')
test('the dietary illustrations show contextual words rather than endorsements or numerical diets',()=>{
 for(const cue of ['Marketing, not','medical evidence','not an official food class','A planned amount','No milk ingredients','Checked for gluten','Same serving','Dry edible seeds'])assert.ok(source.includes(cue))
 assert.ok(!source.includes('1800'))
})
