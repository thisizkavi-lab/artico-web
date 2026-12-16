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

test('device voice stays offline, English and clear regardless of explanation language', () => {
  const minimal = { name:'Local Standard', lang:'en-US', localService:true }
  const good = { name:'Daniel (Enhanced)', lang:'en_GB', localService:true }
  const novel = { name:'Bad News (Natural)', lang:'en-US', localService:true, default:true }
  const remote = { name:'American (Natural)', lang:'en-US', localService:false, default:true }
  const unknown = { name:'Locale unclear', lang:'en-US' }
  const wrongLanguage = { name:'Kyoko (Premium)', lang:'ja-JP', localService:true }
  assert.equal(chooseAtlasVoice([remote, wrongLanguage, novel, minimal, good, unknown]), good)
  assert.equal(chooseAtlasVoice([wrongLanguage, novel, remote, unknown]), null)
  assert.equal(chooseAtlasVoice([minimal]), minimal)
  assert.equal(chooseAtlasVoice(undefined), null)
  assert.equal(atlasSpokenName(geometry.waters['water-sea-japan']), 'Sea of Japan. East Sea')
})
