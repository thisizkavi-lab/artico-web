import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const art=readFileSync(new URL('./vocab-svg/lessons/Fame67Context.jsx',import.meta.url),'utf8')
test('one fictional media topic separates original fact, exaggeration, headline, and the story itself',()=>{
 for(const source of ['A ten-minute delay','The same 10 minutes','Travel chaos!','The short title printed directly above the article','Only one outlet has this conversation'])assert.ok(art.includes(source),source)
})
test('visual recall uses people and concrete events for figurative fame and social verbs',()=>{
 for(const source of ['Keeps the pay','Recognized widely','cuts in line','Buying groceries','Restored a lost film','reply-under-post','future-creator-posts','same-post-to-another-person'])assert.ok(art.includes(source),source)
})
