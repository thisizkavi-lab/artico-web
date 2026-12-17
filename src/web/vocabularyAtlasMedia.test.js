import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { atlasFlagCode, atlasSpokenName, chooseAtlasVoice } from './vocabularyAtlasMedia.js'

const geometry = JSON.parse(readFileSync(new URL('./vocabularyWorldMapData.json', import.meta.url)))
const flags = new URL('../../public/assets/vocabulary/atlas-flags/', import.meta.url)
const svg = code => readFileSync(new URL(code + '.svg', flags), 'utf8')

test('all 195 country cards fit exactly their own locally packaged flag and never put flags on water', () => {
  const official = Object.entries(geometry.countries).filter(([, place]) =>
    place.kind === 'member' || place.kind === 'observer')
  assert.equal(official.length, 195)
  for (const [code, place] of official) assert.equal(atlasFlagCode(code, place.kind), code)
  const active = Object.entries(geometry.countries).filter(([code, place]) => atlasFlagCode(code, place.kind))
  assert.equal(active.length, 208)
  for (const [code, place] of active) {
    const art = svg(code)
    assert.match(art, new RegExp('^<svg [^>]+id="flag-icons-' + code + '"'), place.name)
    assert.match(art, /viewBox="0 0 (640 480|512 512)"/, place.name)
    assert.doesNotMatch(art, /<script\b|<!entity\b|\bonload=|(?:xlink:)?href="(?:https?:)?\/\//i)
  }
  assert.equal(readdirSync(flags).filter(name => name.endsWith('.svg')).length, active.length)
  assert.match(readFileSync(new URL('LICENSE', flags), 'utf8'), /MIT License/)
  assert.match(svg('ps'), /#(?:ed2e38)/i)
  assert.match(svg('va'), /viewBox="0 0 512 512"/)
  assert.match(svg('ch'), /viewBox="0 0 512 512"/)
  assert.match(svg('sy'), /#007a3d/)
  assert.equal(atlasFlagCode('eh','other'), '')
  assert.equal(atlasFlagCode('nc','territory'), '')
  for (const [code, place] of Object.entries(geometry.waters)) assert.equal(atlasFlagCode(code, place.kind), '')
})

test('Atlas speech uses only confirmed female US English local voices, not male, another accent, or network',()=>{
  const standard={name:'Samantha',lang:'en-US',localService:true,default:true}
  const natural={name:'Voice 4',voiceURI:'com.apple.siri.natural.Nora',lang:'en-US',localService:true}
  const enhanced={name:'Ava (Enhanced)',lang:'en_US',localService:true}
  const blocked=[
    {name:'Daniel (Enhanced)',lang:'en-GB',localService:true},
    {name:'Serena (Enhanced)',lang:'en-GB',localService:true},
    {name:'Alex (Enhanced)',lang:'en-US',localService:true},
    {name:'Unknown voice',lang:'en-US',localService:true},
    {name:'Nora (Natural Female)',lang:'en-US',localService:false},
    {name:'Bad News (Natural Female)',lang:'en-US',localService:true},
    {name:'Samantha (Male)',lang:'en-US',localService:true},
  ]
  assert.equal(chooseAtlasVoice([...blocked, standard]),standard)
  assert.equal(chooseAtlasVoice([...blocked, standard, natural]),natural)
  assert.equal(chooseAtlasVoice([standard, enhanced]),enhanced)
  assert.equal(chooseAtlasVoice(blocked),null)
  assert.equal(chooseAtlasVoice(undefined),null)
  assert.equal(atlasSpokenName(geometry.waters['water-sea-japan']),'Sea of Japan. East Sea')
})
