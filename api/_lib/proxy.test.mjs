import test from 'node:test'
import assert from 'node:assert/strict'
import { buildProxyResponse } from './proxy.js'

test('buildProxyResponse recomputes Content-Length instead of forwarding compressed upstream length', async () => {
  const bigLesson = {
    lessonNumber: 2,
    title: 'Introductions',
    sections: Array.from({ length: 120 }, (_, i) => ({
      id: `s-${i}`,
      text: `Hello, nice to meet you — introduction turn #${i} with Japanese こんにちは`,
    })),
  }
  const rawJson = JSON.stringify(bigLesson)
  const trueByteLength = Buffer.byteLength(rawJson, 'utf8')
  assert.ok(trueByteLength > 10_000)

  // Simulate Node fetch() after transparent gzip decompression:
  // body is full uncompressed UTF-8 JSON, while upstream headers still carry
  // the smaller compressed content-length and content-encoding: gzip.
  const upstream = new Response(rawJson, {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'content-encoding': 'gzip',
      'content-length': '1420',
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
    },
  })

  const cookies = new Headers()
  cookies.append('Set-Cookie', 'artico_session_v1=abc; Path=/; HttpOnly')

  const proxied = await buildProxyResponse(upstream, cookies)
  assert.equal(proxied.status, 200)
  assert.equal(proxied.headers.get('content-encoding'), null)
  assert.equal(Number(proxied.headers.get('content-length')), trueByteLength)
  assert.equal(proxied.headers.get('content-type'), 'application/json; charset=utf-8')
  assert.match(proxied.headers.get('set-cookie') || '', /artico_session_v1=abc/)

  const parsed = await proxied.json()
  assert.deepEqual(parsed, bigLesson)
})

test('buildProxyResponse preserves 302 redirects without reading body', async () => {
  const upstream = new Response(null, {
    status: 302,
    headers: {
      location: 'https://storage.example/signed-audio.mp3',
      'cache-control': 'private, no-store',
    },
  })
  const proxied = await buildProxyResponse(upstream)
  assert.equal(proxied.status, 302)
  assert.equal(proxied.headers.get('location'), 'https://storage.example/signed-audio.mp3')
})

test('buildProxyResponse supports byte-range audio requests for Safari/iOS', async () => {
  const mp3 = new Uint8Array(Array.from({ length: 100 }, (_, i) => i))

  const full = await buildProxyResponse(
    new Response(mp3, { status: 200, headers: { 'content-type': 'audio/mpeg', 'content-length': '12' } }),
    null,
    null,
  )
  assert.equal(full.status, 200)
  assert.equal(full.headers.get('accept-ranges'), 'bytes')
  assert.equal(full.headers.get('content-length'), '100')

  const partial = await buildProxyResponse(
    new Response(mp3, { status: 200, headers: { 'content-type': 'audio/mpeg' } }),
    null,
    'bytes=0-1',
  )
  assert.equal(partial.status, 206)
  assert.equal(partial.headers.get('content-range'), 'bytes 0-1/100')
  assert.equal(partial.headers.get('content-length'), '2')
  assert.deepEqual(Array.from(new Uint8Array(await partial.arrayBuffer())), [0, 1])

  const invalid = await buildProxyResponse(
    new Response(mp3, { status: 200, headers: { 'content-type': 'audio/mpeg' } }),
    null,
    'bytes=200-300',
  )
  assert.equal(invalid.status, 416)
  assert.equal(invalid.headers.get('content-range'), 'bytes */100')
})
