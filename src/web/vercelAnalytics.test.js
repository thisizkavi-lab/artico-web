import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeAnalyticsLocation, sanitizeAnalyticsEvent } from './vercelAnalytics.js'

test('normalizeAnalyticsLocation maps landing and hash routes to clean paths', () => {
  assert.deepEqual(normalizeAnalyticsLocation('', '/'), { path: '/', route: '/' })
  assert.deepEqual(normalizeAnalyticsLocation('#/landing', '/'), { path: '/', route: '/' })
  assert.deepEqual(normalizeAnalyticsLocation('#/courses?application', '/'), {
    path: '/courses/application',
    route: '/courses/application',
  })
  assert.deepEqual(normalizeAnalyticsLocation('#/courses?social', '/'), {
    path: '/courses/social',
    route: '/courses/social',
  })
  assert.deepEqual(normalizeAnalyticsLocation('#/application/tests', '/'), {
    path: '/application/tests',
    route: '/application/tests',
  })
  assert.deepEqual(normalizeAnalyticsLocation('#/application/tests/ielts/listening/study?part=1', '/'), {
    path: '/application/tests/ielts/listening/study/part-1',
    route: '/application/tests/ielts/[area]/[view]/[part]',
  })
  assert.deepEqual(normalizeAnalyticsLocation('#/application/tests/toeic/reading?mode=practice&part=5', '/'), {
    path: '/application/tests/toeic/reading/practice/part-5',
    route: '/application/tests/toeic/[area]/[part]',
  })
  assert.deepEqual(normalizeAnalyticsLocation('#/lesson/01/study', '/'), {
    path: '/lesson/01/study',
    route: '/lesson/[id]/[view]',
  })
  assert.deepEqual(normalizeAnalyticsLocation('#/lesson/146/study/03', '/'), {
    path: '/vocabulary/03',
    route: '/vocabulary/[topic]',
  })
  assert.deepEqual(normalizeAnalyticsLocation('#/invite/super-secret-token-123456', '/'), {
    path: '/invite',
    route: '/invite/[token]',
  })
})

test('sanitizeAnalyticsEvent strips invite tokens and sensitive query params while preserving UTM tags', () => {
  const cleaned = sanitizeAnalyticsEvent({
    type: 'pageview',
    url: 'https://articoweb.com/?utm_source=youtube&token=secret123&code=abc#/invite/secret-token-123456',
  })
  assert.equal(cleaned.url, 'https://articoweb.com/?utm_source=youtube#/invite')
})
