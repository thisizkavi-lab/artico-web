import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import {
  buildGoogleAuthorizeUrl,
  canUseDirectGoogleOAuth,
  createOAuthNoncePair,
  createOAuthState,
  exchangeGoogleCodeForSupabaseSession,
  isDirectGoogleOriginAllowed,
  verifyOAuthState,
} from './googleOAuth.js'

test('createOAuthNoncePair generates SHA-256 hex hashedNonce matching Supabase id_token contract', () => {
  const { rawNonce, hashedNonce } = createOAuthNoncePair()
  assert.ok(rawNonce.length >= 40)
  assert.match(hashedNonce, /^[0-9a-f]{64}$/)
  assert.equal(createHash('sha256').update(rawNonce, 'utf8').digest('hex'), hashedNonce)
})

test('verifyOAuthState validates matching state in constant time and rejects mismatches', () => {
  const state = createOAuthState()
  assert.equal(verifyOAuthState(state, state), true)
  assert.equal(verifyOAuthState(state, state.slice(0, -1) + (state.endsWith('a') ? 'b' : 'a')), false)
  assert.equal(verifyOAuthState(state, ''), false)
  assert.equal(verifyOAuthState(state, null), false)
})

test('isDirectGoogleOriginAllowed defaults to clean artico custom and vercel origins and respects custom allowlists', () => {
  assert.equal(isDirectGoogleOriginAllowed('https://articoweb.com', ''), true)
  assert.equal(isDirectGoogleOriginAllowed('https://www.articoweb.com', ''), true)
  assert.equal(isDirectGoogleOriginAllowed('https://artico-app.vercel.app', ''), true)
  assert.equal(isDirectGoogleOriginAllowed('https://artico-web.vercel.app', ''), true)
  assert.equal(
    isDirectGoogleOriginAllowed('https://artico-web-git-feat-foo-123.vercel.app', ''),
    false,
  )
  assert.equal(
    isDirectGoogleOriginAllowed('https://artico.jp', 'https://artico.jp, https://artico-app.vercel.app'),
    true,
  )
  assert.equal(isDirectGoogleOriginAllowed('https://anything.example', '*'), true)
  assert.equal(isDirectGoogleOriginAllowed('http://evil.example', '*'), false)
})

test('canUseDirectGoogleOAuth requires both client id, client secret, and allowed origin', () => {
  const baseEnv = {
    GOOGLE_OAUTH_CLIENT_ID: '123.apps.googleusercontent.com',
    GOOGLE_OAUTH_CLIENT_SECRET: 'GOCSPX-secret',
  }
  assert.equal(canUseDirectGoogleOAuth(baseEnv, 'https://artico-app.vercel.app'), true)
  assert.equal(canUseDirectGoogleOAuth({ GOOGLE_OAUTH_CLIENT_ID: '123' }, 'https://artico-app.vercel.app'), false)
  assert.equal(canUseDirectGoogleOAuth(baseEnv, 'https://unlisted-preview.vercel.app'), false)
})

test('buildGoogleAuthorizeUrl points directly to accounts.google.com with our own callback URL', () => {
  const url = new URL(
    buildGoogleAuthorizeUrl({
      clientId: '123.apps.googleusercontent.com',
      redirectUri: 'https://artico-app.vercel.app/api/artico/auth/callback',
      state: 'state_xyz',
      hashedNonce: 'deadbeef'.repeat(8),
      codeChallenge: 'challenge_abc',
    }),
  )
  assert.equal(url.origin, 'https://accounts.google.com')
  assert.equal(url.pathname, '/o/oauth2/v2/auth')
  assert.equal(url.searchParams.get('redirect_uri'), 'https://artico-app.vercel.app/api/artico/auth/callback')
  assert.equal(url.searchParams.get('scope'), 'openid email profile')
  assert.equal(url.searchParams.get('code_challenge_method'), 'S256')
  assert.equal(url.searchParams.get('prompt'), 'select_account')
  assert.ok(!url.toString().includes('supabase.co'))
})

test('exchangeGoogleCodeForSupabaseSession exchanges Google auth code then signs into Supabase via id_token', async () => {
  const calls = []
  const fakeFetch = async (url, init) => {
    calls.push({ url, init })
    if (url === 'https://oauth2.googleapis.com/token') {
      return new Response(
        JSON.stringify({ id_token: 'google.jwt.token', access_token: 'google_access_123' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )
    }
    if (url === 'https://proj.supabase.co/auth/v1/token?grant_type=id_token') {
      const body = JSON.parse(init.body)
      assert.equal(body.provider, 'google')
      assert.equal(body.id_token, 'google.jwt.token')
      assert.equal(body.access_token, 'google_access_123')
      assert.equal(body.nonce, 'raw_nonce_123')
      return new Response(
        JSON.stringify({ access_token: 'sb_access', refresh_token: 'sb_refresh', expires_in: 3600 }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )
    }
    throw new Error(`Unexpected fetch URL: ${url}`)
  }

  const res = await exchangeGoogleCodeForSupabaseSession({
    code: 'auth_code_123',
    redirectUri: 'https://artico-app.vercel.app/api/artico/auth/callback',
    codeVerifier: 'verifier_123',
    rawNonce: 'raw_nonce_123',
    env: {
      GOOGLE_OAUTH_CLIENT_ID: 'client_123',
      GOOGLE_OAUTH_CLIENT_SECRET: 'secret_123',
      ARTICO_SUPABASE_URL: 'https://proj.supabase.co',
      ARTICO_SUPABASE_PUBLISHABLE_KEY: 'sb_pub_123',
    },
    fetchImpl: fakeFetch,
  })

  assert.equal(res.ok, true)
  assert.equal(res.session.access_token, 'sb_access')
  assert.equal(calls.length, 2)
})
