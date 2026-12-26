import test from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import { createSignedMediaUrl, isCloudflareMediaPath } from './mediaSigner.js'

test('isCloudflareMediaPath accepts only valid R2-hosted routes', () => {
  assert.equal(isCloudflareMediaPath('/content/sf/lesson/2'), true)
  assert.equal(isCloudflareMediaPath('/content/sf/lesson/145'), true)
  assert.equal(isCloudflareMediaPath('/content/sf/lesson/1'), false)
  assert.equal(isCloudflareMediaPath('/content/sf/lesson/146'), false)
  assert.equal(isCloudflareMediaPath('/content/audio-index/lesson-002'), true)
  assert.equal(isCloudflareMediaPath('/content/audio-index/vocab-78'), true)
  assert.equal(isCloudflareMediaPath('/content/ink-timing/l2-conv-1'), true)
  assert.equal(
    isCloudflareMediaPath('/media/clip/lesson-002/clips/ab/0123456789abcdef01234567-0123456789ab.mp3'),
    true,
  )
  assert.equal(isCloudflareMediaPath('/media/scene/lesson-002/l2-conv-1'), true)
  assert.equal(isCloudflareMediaPath('/media/app/audio/ielts/foo.mp3'), false)
  assert.equal(isCloudflareMediaPath('/content/sf/lesson/../secret'), false)
})

test('createSignedMediaUrl produces verifiable bucketed HMAC signatures', () => {
  const secret = '0123456789abcdef0123456789abcdef'
  const u1 = createSignedMediaUrl({
    baseUrl: 'https://media.artico-media.workers.dev/',
    secret,
    subpath: '/media/scene/lesson-002/l2-conv-1',
    ttlSeconds: 1800,
    bucketSeconds: 600,
    nowSec: 1700000001,
  })
  const u2 = createSignedMediaUrl({
    baseUrl: 'https://media.artico-media.workers.dev',
    secret,
    subpath: '/media/scene/lesson-002/l2-conv-1',
    ttlSeconds: 1800,
    bucketSeconds: 600,
    nowSec: 1700000123,
  })
  assert.ok(u1)
  assert.equal(u1, u2)

  const parsed = new URL(u1)
  assert.equal(parsed.origin, 'https://media.artico-media.workers.dev')
  assert.equal(parsed.pathname, '/media/scene/lesson-002/l2-conv-1')
  const exp = parsed.searchParams.get('exp')
  const sig = parsed.searchParams.get('sig')
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${parsed.pathname}:${exp}`)
    .digest('hex')
  assert.equal(sig, expected)
})

test('createSignedMediaUrl rejects missing or weak secrets', () => {
  assert.equal(
    createSignedMediaUrl({ baseUrl: 'https://media.artico-media.workers.dev', secret: 'short', subpath: '/health' }),
    null,
  )
})
