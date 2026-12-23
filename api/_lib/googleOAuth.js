import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'

export const DEFAULT_DIRECT_GOOGLE_ORIGINS = Object.freeze([
  'https://articoweb.com',
  'https://www.articoweb.com',
  'https://artico-app.vercel.app',
  'https://artico-web.vercel.app',
])

export function createOAuthState() {
  return randomBytes(24).toString('base64url')
}

export function createOAuthNoncePair() {
  const rawNonce = randomBytes(32).toString('base64url')
  const hashedNonce = createHash('sha256').update(rawNonce, 'utf8').digest('hex')
  return { rawNonce, hashedNonce }
}

export function verifyOAuthState(expectedState, receivedState) {
  if (typeof expectedState !== 'string' || typeof receivedState !== 'string') return false
  if (!expectedState || !receivedState) return false
  const a = Buffer.from(expectedState, 'utf8')
  const b = Buffer.from(receivedState, 'utf8')
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

function normalizeOrigin(value) {
  if (typeof value !== 'string') return null
  try {
    const u = new URL(value.trim())
    if (u.protocol === 'https:') return u.origin
    if (u.protocol === 'http:' && (u.hostname === 'localhost' || u.hostname === '127.0.0.1')) {
      return u.origin
    }
    return null
  } catch {
    return null
  }
}

export function isDirectGoogleOriginAllowed(origin, allowedOriginsEnv) {
  const normalized = normalizeOrigin(origin)
  if (!normalized) return false
  const raw = typeof allowedOriginsEnv === 'string' ? allowedOriginsEnv.trim() : ''
  if (raw === '*') return true
  const list = raw
    ? raw.split(',').map((item) => normalizeOrigin(item)).filter(Boolean)
    : DEFAULT_DIRECT_GOOGLE_ORIGINS
  return list.includes(normalized)
}

export function canUseDirectGoogleOAuth(env, origin) {
  const clientId = String(env?.GOOGLE_OAUTH_CLIENT_ID || '').trim()
  const clientSecret = String(env?.GOOGLE_OAUTH_CLIENT_SECRET || '').trim()
  if (!clientId || !clientSecret) return false
  return isDirectGoogleOriginAllowed(origin, env?.GOOGLE_OAUTH_ALLOWED_ORIGINS)
}

export function buildGoogleAuthorizeUrl({ clientId, redirectUri, state, hashedNonce, codeChallenge }) {
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  url.searchParams.set('client_id', clientId)
  url.searchParams.set('redirect_uri', redirectUri)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('scope', 'openid email profile')
  url.searchParams.set('state', state)
  url.searchParams.set('nonce', hashedNonce)
  url.searchParams.set('code_challenge', codeChallenge)
  url.searchParams.set('code_challenge_method', 'S256')
  url.searchParams.set('prompt', 'select_account')
  return url.toString()
}

export async function exchangeGoogleCodeForSupabaseSession({
  code,
  redirectUri,
  codeVerifier,
  rawNonce,
  env,
  fetchImpl = fetch,
}) {
  const tokenBody = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    client_id: env.GOOGLE_OAUTH_CLIENT_ID,
    client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET,
    redirect_uri: redirectUri,
    code_verifier: codeVerifier,
  })

  const googleRes = await fetchImpl('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: tokenBody.toString(),
  })
  const googleData = await googleRes.json().catch(() => null)
  if (!googleRes.ok || !googleData?.id_token) {
    return { ok: false, reason: googleData?.error || `google_token_http_${googleRes.status}` }
  }

  const sbPayload = {
    provider: 'google',
    id_token: googleData.id_token,
    nonce: rawNonce,
  }
  if (typeof googleData.access_token === 'string' && googleData.access_token) {
    sbPayload.access_token = googleData.access_token
  }

  const sbRes = await fetchImpl(`${env.ARTICO_SUPABASE_URL}/auth/v1/token?grant_type=id_token`, {
    method: 'POST',
    headers: {
      apikey: env.ARTICO_SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(sbPayload),
  })
  const sbData = await sbRes.json().catch(() => null)
  if (!sbRes.ok || !sbData?.access_token) {
    return {
      ok: false,
      reason: sbData?.error_code || sbData?.error || `supabase_id_token_http_${sbRes.status}`,
    }
  }

  return { ok: true, session: sbData }
}
