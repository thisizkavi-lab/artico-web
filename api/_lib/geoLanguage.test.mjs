import test from 'node:test'
import assert from 'node:assert/strict'
import {
  GEO_LANGUAGE_KEY,
  LANGUAGE_KEY,
  SUPPORT_LANGUAGE_KEY,
  detectGeoLanguage,
  hasSavedLanguageChoice,
  readLanguage,
  readSupportLanguage,
} from '../../src/web/locale.js'
import { GET as handleArticoApiGet } from '../artico.js'

test('geo detection maps Japan, Nepal, Korea, Taiwan, Hong Kong, Macau, China and falls back cleanly', () => {
  assert.equal(detectGeoLanguage({ country: 'JP' }), 'ja')
  assert.equal(detectGeoLanguage({ country: 'NP' }), 'ne')
  assert.equal(detectGeoLanguage({ country: 'KR' }), 'ko')
  assert.equal(detectGeoLanguage({ country: 'TW' }), 'zh')
  assert.equal(detectGeoLanguage({ country: 'HK' }), 'zh')
  assert.equal(detectGeoLanguage({ country: 'MO' }), 'zh')
  assert.equal(detectGeoLanguage({ country: 'CN' }), 'zh')
  assert.equal(detectGeoLanguage({ country: 'US', browserLanguages: ['en-US'] }), 'en')
  assert.equal(detectGeoLanguage({ country: 'GB', browserLanguages: ['en-GB'] }), 'en')
  assert.equal(detectGeoLanguage({ country: 'AU', browserLanguages: ['ne-NP', 'en-AU'] }), 'ne')

  // Instant frame-0 timezone fallback
  assert.equal(detectGeoLanguage({ timeZone: 'Asia/Tokyo' }), 'ja')
  assert.equal(detectGeoLanguage({ timeZone: 'Asia/Kathmandu' }), 'ne')
  assert.equal(detectGeoLanguage({ timeZone: 'Asia/Seoul' }), 'ko')
  assert.equal(detectGeoLanguage({ timeZone: 'Asia/Taipei' }), 'zh')
  assert.equal(detectGeoLanguage({ timeZone: 'Asia/Hong_Kong' }), 'zh')
  assert.equal(detectGeoLanguage({ timeZone: 'Asia/Shanghai' }), 'zh')
})

test('saved manual user choice always overrides cached or detected geo language', () => {
  // Backward-compatible 1-arg default
  assert.equal(readLanguage({ getItem: () => null }), 'ja')

  const cachedOnly = { getItem: (k) => (k === GEO_LANGUAGE_KEY ? 'ne' : null) }
  assert.equal(hasSavedLanguageChoice(cachedOnly), false)
  assert.equal(readLanguage(cachedOnly, 'ja'), 'ne')
  assert.equal(readSupportLanguage(cachedOnly, 'ja'), 'ne')

  const manualEnglishInNepal = {
    getItem: (k) =>
      k === LANGUAGE_KEY
        ? 'en'
        : k === SUPPORT_LANGUAGE_KEY
          ? 'ne'
          : k === GEO_LANGUAGE_KEY
            ? 'ne'
            : null,
  }
  assert.equal(hasSavedLanguageChoice(manualEnglishInNepal), true)
  assert.equal(readLanguage(manualEnglishInNepal, 'ne'), 'en')
  assert.equal(readSupportLanguage(manualEnglishInNepal, 'ja'), 'ne')
})

test('GET /api/artico/geo reads Vercel x-vercel-ip-country header with proper Vary & no-store headers', async () => {
  for (const [country, expectedLang, expectedSupport] of [
    ['JP', 'ja', 'ja'],
    ['NP', 'ne', 'ne'],
    ['KR', 'ko', 'ko'],
    ['TW', 'zh', 'zh'],
    ['HK', 'zh', 'zh'],
    ['MO', 'zh', 'zh'],
    ['CN', 'zh', 'zh'],
    ['US', 'en', 'ja'],
  ]) {
    const req = new Request('https://articoweb.com/api/artico/geo', {
      headers: { 'x-vercel-ip-country': country, 'accept-language': 'en-US,en;q=0.9' },
    })
    const res = await handleArticoApiGet(req)
    assert.equal(res.status, 200)
    assert.match(res.headers.get('vary') || '', /x-vercel-ip-country/i)
    assert.match(res.headers.get('cache-control') || '', /no-store/i)
    const body = await res.json()
    assert.deepEqual(body, { country, language: expectedLang, supportLanguage: expectedSupport })
  }
})
