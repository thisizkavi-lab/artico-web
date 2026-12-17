import test from 'node:test'
import assert from 'node:assert/strict'
import {
  createPkcePair,
  decryptCookiePayload,
  encryptCookiePayload,
  sanitizeReturnHash,
} from './session.js'

const SECRET = 'test-secret-with-at-least-32-characters-for-aes-gcm'

test('AES-256-GCM cookie encryption roundtrips and rejects tampered tokens', () => {
  const payload = { access_token: 'tok_abc', refresh_token: 'ref_123', expires_at: 1999999999 }
  const token = encryptCookiePayload(payload, SECRET)
  assert.deepEqual(decryptCookiePayload(token, SECRET), payload)
  // Flip a byte in the middle of the ciphertext/tag -> must fail GCM auth tag
  const mid = 20
  const tampered = token.slice(0, mid) + (token[mid] === 'A' ? 'B' : 'A') + token.slice(mid + 1)
  assert.equal(decryptCookiePayload(tampered, SECRET), null)
  assert.equal(decryptCookiePayload(token, 'wrong-secret-with-32-characters-min'), null)
})

test('PKCE S256 produces high-entropy base64url verifier and challenge', () => {
  const { verifier, challenge } = createPkcePair()
  assert.ok(verifier.length >= 43)
  assert.ok(challenge.length >= 43)
  assert.notEqual(verifier, challenge)
  assert.match(verifier, /^[A-Za-z0-9_-]+$/)
  assert.match(challenge, /^[A-Za-z0-9_-]+$/)
})

test('sanitizeReturnHash preserves exact valid Artico lessons and rejects open redirects', () => {
  assert.equal(sanitizeReturnHash('#/lesson/02/study'), '#/lesson/02/study')
  assert.equal(sanitizeReturnHash('#/lesson/146/study/05'), '#/lesson/146/study/05')
  assert.equal(sanitizeReturnHash('#/application/tests/ielts/listening/study'), '#/application/tests/ielts/listening/study')
  assert.equal(sanitizeReturnHash('#/courses?social'), '#/courses?social')
  assert.equal(sanitizeReturnHash('https://evil.example/phish'), '#/home')
  assert.equal(sanitizeReturnHash('//evil.example'), '#/home')
  assert.equal(sanitizeReturnHash('javascript:alert(1)'), '#/home')
})
