import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'

const SESSION_COOKIE = 'artico_session_v1'
const OAUTH_COOKIE = 'artico_oauth_v1'
const SESSION_TTL_SEC = 60 * 60 * 24 * 30 // 30 days
const OAUTH_TTL_SEC = 60 * 10 // 10 minutes

function deriveKey(secret) {
  if (!secret || secret.length < 16) throw new Error('session_secret_missing')
  return createHash('sha256').update(secret, 'utf8').digest()
}

export function encryptCookiePayload(obj, secret) {
  const key = deriveKey(secret)
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const plaintext = Buffer.from(JSON.stringify(obj), 'utf8')
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()])
  const tag = cipher.getAuthTag()
  return Buffer.concat([iv, tag, ciphertext]).toString('base64url')
}

export function decryptCookiePayload(token, secret) {
  if (!token || typeof token !== 'string') return null
  try {
    const key = deriveKey(secret)
    const buf = Buffer.from(token, 'base64url')
    if (buf.length < 29) return null
    const iv = buf.subarray(0, 12)
    const tag = buf.subarray(12, 28)
    const ciphertext = buf.subarray(28)
    const decipher = createDecipheriv('aes-256-gcm', key, iv)
    decipher.setAuthTag(tag)
    const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()])
    return JSON.parse(plaintext.toString('utf8'))
  } catch {
    return null
  }
}

export function parseCookies(request) {
  const header = request.headers.get('cookie') || ''
  const out = {}
  for (const part of header.split(';')) {
    const idx = part.indexOf('=')
    if (idx <= 0) continue
    const k = part.slice(0, idx).trim()
    const v = part.slice(idx + 1).trim()
    if (k) out[k] = decodeURIComponent(v)
  }
  return out
}

export function isSecureOrigin(request) {
  const proto = request.headers.get('x-forwarded-proto') || new URL(request.url).protocol.replace(':', '')
  return proto === 'https'
}

export function buildCookieHeader(name, value, maxAgeSec, secure) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ]
  if (secure) parts.push('Secure')
  return parts.join('; ')
}

export function readSession(request, secret) {
  const cookies = parseCookies(request)
  const payload = decryptCookiePayload(cookies[SESSION_COOKIE], secret)
  if (!payload || typeof payload.access_token !== 'string') return null
  return payload
}

export function setSessionCookie(headers, session, secret, secure) {
  const encoded = encryptCookiePayload(
    {
      access_token: session.access_token,
      refresh_token: session.refresh_token || '',
      expires_at: session.expires_at || Math.floor(Date.now() / 1000) + Number(session.expires_in || 3600),
    },
    secret,
  )
  headers.append('Set-Cookie', buildCookieHeader(SESSION_COOKIE, encoded, SESSION_TTL_SEC, secure))
}

export function clearSessionCookie(headers, secure) {
  headers.append('Set-Cookie', buildCookieHeader(SESSION_COOKIE, '', 0, secure))
}

export function readOAuthFlow(request, secret) {
  const cookies = parseCookies(request)
  const payload = decryptCookiePayload(cookies[OAUTH_COOKIE], secret)
  if (!payload || typeof payload.verifier !== 'string') return null
  if (typeof payload.exp === 'number' && payload.exp < Math.floor(Date.now() / 1000)) return null
  return payload
}

export function setOAuthCookie(headers, flow, secret, secure) {
  const encoded = encryptCookiePayload(
    { ...flow, exp: Math.floor(Date.now() / 1000) + OAUTH_TTL_SEC },
    secret,
  )
  headers.append('Set-Cookie', buildCookieHeader(OAUTH_COOKIE, encoded, OAUTH_TTL_SEC, secure))
}

export function clearOAuthCookie(headers, secure) {
  headers.append('Set-Cookie', buildCookieHeader(OAUTH_COOKIE, '', 0, secure))
}

export function createPkcePair() {
  const verifier = randomBytes(32).toString('base64url')
  const challenge = createHash('sha256').update(verifier, 'ascii').digest('base64url')
  return { verifier, challenge }
}

export function sanitizeReturnHash(hash, fallback = '#/home') {
  if (typeof hash !== 'string' || hash.length > 320) return fallback
  const trimmed = hash.trim()
  if (/^#\/(?:landing|home|courses(?:\?[a-z0-9=&_-]+)?|progress|saved|practice|account|lesson\/\d{1,3}(?:\/[a-z0-9/_-]+)?(?:\?[a-zA-Z0-9_.~=&+-]+)?|foundation\/[a-z0-9/_-]+|application\/[a-z0-9/_-]+(?:\?[a-zA-Z0-9_.~=&+-]+)?|other-half(?:\/[a-z0-9/_-]+)?(?:\?[a-zA-Z0-9_.~=&+-]+)?)$/.test(trimmed)) {
    return trimmed
  }
  return fallback
}

export async function ensureFreshSession(request, env) {
  const secret = env.ARTICO_SESSION_SECRET
  const session = readSession(request, secret)
  if (!session) return { session: null, refreshed: false }
  const nowSec = Math.floor(Date.now() / 1000)
  if (session.expires_at > nowSec + 90) {
    return { session, refreshed: false }
  }
  if (!session.refresh_token) {
    return { session: null, refreshed: false }
  }
  const res = await fetch(`${env.ARTICO_SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
    method: 'POST',
    headers: {
      apikey: env.ARTICO_SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refresh_token: session.refresh_token }),
  })
  const data = await res.json().catch(() => null)
  if (!res.ok || !data?.access_token) {
    return { session: null, refreshed: false, clear: true }
  }
  return {
    session: {
      access_token: data.access_token,
      refresh_token: data.refresh_token || session.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
    },
    refreshed: true,
  }
}
