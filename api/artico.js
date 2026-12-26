import {
  clearOAuthCookie,
  clearSessionCookie,
  createPkcePair,
  ensureFreshSession,
  isSecureOrigin,
  readOAuthFlow,
  sanitizeReturnHash,
  setOAuthCookie,
  setSessionCookie,
} from './_lib/session.js'
import { buildProxyResponse } from './_lib/proxy.js'
import { applyLessonNuanceOverlay } from './_lib/nuanceOverlay.js'
import { INK_TIMING_FALLBACK } from './_lib/inkTimingFallback.js'
import { createSignedMediaUrl, isCloudflareMediaPath } from './_lib/mediaSigner.js'
import {
  DEFAULT_SUPPORT_LANGUAGE,
  detectGeoLanguage,
  isSupportLanguage,
  languageFromBrowserLanguages,
} from '../src/web/locale.js'
import {
  buildGoogleAuthorizeUrl,
  canUseDirectGoogleOAuth,
  createOAuthNoncePair,
  createOAuthState,
  exchangeGoogleCodeForSupabaseSession,
  verifyOAuthState,
} from './_lib/googleOAuth.js'

function getEnv() {
  const supabaseUrl = (process.env.ARTICO_SUPABASE_URL || '').replace(/\/$/, '')
  const publishableKey = process.env.ARTICO_SUPABASE_PUBLISHABLE_KEY || ''
  const internalSecret = process.env.ARTICO_INTERNAL_SECRET || ''
  const sessionSecret = process.env.ARTICO_SESSION_SECRET || ''
  const stripeKey = process.env.STRIPE_SECRET_KEY || ''
  const googleClientId = (process.env.GOOGLE_OAUTH_CLIENT_ID || '').trim()
  const googleClientSecret = (process.env.GOOGLE_OAUTH_CLIENT_SECRET || '').trim()
  const googleAllowedOrigins = (process.env.GOOGLE_OAUTH_ALLOWED_ORIGINS || '').trim()
  const mediaBaseUrl = (process.env.ARTICO_MEDIA_BASE_URL || '').trim().replace(/\/$/, '')
  const mediaSecret = (process.env.ARTICO_MEDIA_SECRET || '').trim()
  return {
    ARTICO_SUPABASE_URL: supabaseUrl,
    ARTICO_SUPABASE_PUBLISHABLE_KEY: publishableKey,
    ARTICO_INTERNAL_SECRET: internalSecret,
    ARTICO_SESSION_SECRET: sessionSecret,
    STRIPE_SECRET_KEY: stripeKey,
    GOOGLE_OAUTH_CLIENT_ID: googleClientId,
    GOOGLE_OAUTH_CLIENT_SECRET: googleClientSecret,
    GOOGLE_OAUTH_ALLOWED_ORIGINS: googleAllowedOrigins,
    ARTICO_MEDIA_BASE_URL: mediaBaseUrl,
    ARTICO_MEDIA_SECRET: mediaSecret,
    EDGE_BASE: `${supabaseUrl}/functions/v1/artico-api`,
  }
}

function resolveOrigin(request) {
  const url = new URL(request.url)
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || url.host
  const proto = request.headers.get('x-forwarded-proto') || url.protocol.replace(':', '')
  return `${proto}://${host}`
}

function resolveSubpath(request) {
  const url = new URL(request.url)
  const rewritten = url.searchParams.get('__path')
  if (rewritten !== null) {
    const clean = rewritten.replace(/^\/+/, '')
    return clean ? '/' + clean : '/'
  }
  const stripped = url.pathname.replace(/^\/api\/artico(?=\/|$)/, '')
  return stripped || '/'
}

function jsonResponse(status, body, extraHeaders) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
  })
  if (extraHeaders) {
    for (const [k, v] of extraHeaders.entries()) headers.append(k, v)
  }
  return new Response(JSON.stringify(body), { status, headers })
}

function buildEdgeHeaders(env, accessToken, extra = {}) {
  const headers = new Headers({
    'x-artico-internal-secret': env.ARTICO_INTERNAL_SECRET,
    ...extra,
  })
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`)
  if (env.STRIPE_SECRET_KEY) headers.set('x-artico-stripe-key', env.STRIPE_SECRET_KEY)
  return headers
}

async function handleRequest(request) {
  try {
    const subpath = resolveSubpath(request)
    const method = request.method.toUpperCase()
    const url = new URL(request.url)

    // 0. Instant GeoIP default language detection (Vercel x-vercel-ip-country, zero DB calls)
    if (method === 'GET' && subpath === '/geo') {
      const rawCountry =
        request.headers.get('x-vercel-ip-country') ||
        request.headers.get('cf-ipcountry') ||
        ''
      const country = /^[A-Za-z]{2}$/.test(rawCountry.trim()) ? rawCountry.trim().toUpperCase() : ''
      const acceptLanguage = request.headers.get('accept-language') || ''
      const language = detectGeoLanguage({ country, browserLanguages: acceptLanguage })
      const supportLanguage = isSupportLanguage(language)
        ? language
        : (languageFromBrowserLanguages(acceptLanguage, { supportOnly: true }) ?? DEFAULT_SUPPORT_LANGUAGE)
      return jsonResponse(
        200,
        { country: country || null, language, supportLanguage },
        new Headers({ Vary: 'x-vercel-ip-country, accept-language' }),
      )
    }

    const env = getEnv()
    if (!env.ARTICO_SUPABASE_URL || !env.ARTICO_SUPABASE_PUBLISHABLE_KEY || !env.ARTICO_SESSION_SECRET) {
      return jsonResponse(503, { error: 'accounts_not_configured' })
    }

    const secure = isSecureOrigin(request)
    const origin = resolveOrigin(request)

    // 1. Health check
    if (method === 'GET' && subpath === '/health') {
      const upstream = await fetch(`${env.EDGE_BASE}/health`, { headers: buildEdgeHeaders(env, null) })
      const data = await upstream.json().catch(() => ({ ok: false }))
      return jsonResponse(upstream.status, {
        ...data,
        bff: true,
        mediaBackend: env.ARTICO_MEDIA_BASE_URL && env.ARTICO_MEDIA_SECRET ? 'cloudflare-r2' : 'supabase',
        googleDirectOAuth: canUseDirectGoogleOAuth(env, origin),
        googleDirectConfigured: Boolean(env.GOOGLE_OAUTH_CLIENT_ID && env.GOOGLE_OAUTH_CLIENT_SECRET),
      })
    }

    // 2. Start Google OAuth (Direct Google OAuth -> Supabase id_token when configured, hiding supabase.co!)
    if (method === 'POST' && subpath === '/auth/google') {
      const body = await request.json().catch(() => ({}))
      const returnTo = sanitizeReturnHash(body?.returnTo, '#/home')
      const { verifier, challenge } = createPkcePair()
      const redirectTo = `${origin}/api/artico/auth/callback`
      const headers = new Headers()

      if (canUseDirectGoogleOAuth(env, origin)) {
        const state = createOAuthState()
        const { rawNonce, hashedNonce } = createOAuthNoncePair()
        setOAuthCookie(
          headers,
          { mode: 'google_direct', state, verifier, rawNonce, redirectUri: redirectTo, returnTo },
          env.ARTICO_SESSION_SECRET,
          secure,
        )
        const googleUrl = buildGoogleAuthorizeUrl({
          clientId: env.GOOGLE_OAUTH_CLIENT_ID,
          redirectUri: redirectTo,
          state,
          hashedNonce,
          codeChallenge: challenge,
        })
        return jsonResponse(200, { url: googleUrl }, headers)
      }

      const authUrl = new URL(`${env.ARTICO_SUPABASE_URL}/auth/v1/authorize`)
      authUrl.searchParams.set('provider', 'google')
      authUrl.searchParams.set('redirect_to', redirectTo)
      authUrl.searchParams.set('code_challenge', challenge)
      authUrl.searchParams.set('code_challenge_method', 's256')
      authUrl.searchParams.set('prompt', 'select_account')

      setOAuthCookie(headers, { mode: 'supabase_pkce', verifier, returnTo }, env.ARTICO_SESSION_SECRET, secure)
      return jsonResponse(200, { url: authUrl.toString() }, headers)
    }

    // 3. Google OAuth Callback (returns to EXACT chosen lesson on success OR cancel!)
    if (method === 'GET' && subpath === '/auth/callback') {
      const flow = readOAuthFlow(request, env.ARTICO_SESSION_SECRET)
      const returnTo = sanitizeReturnHash(flow?.returnTo, '#/home')
      const code = url.searchParams.get('code')
      const errParam = url.searchParams.get('error')
      const stateParam = url.searchParams.get('state')
      const headers = new Headers()
      clearOAuthCookie(headers, secure)

      let outcome = 'cancel'
      if (!errParam && code && flow?.verifier) {
        outcome = 'error'
        try {
          if (flow.mode === 'google_direct') {
            if (
              verifyOAuthState(flow.state, stateParam) &&
              typeof flow.rawNonce === 'string' &&
              typeof flow.redirectUri === 'string' &&
              env.GOOGLE_OAUTH_CLIENT_ID &&
              env.GOOGLE_OAUTH_CLIENT_SECRET
            ) {
              const result = await exchangeGoogleCodeForSupabaseSession({
                code,
                redirectUri: flow.redirectUri,
                codeVerifier: flow.verifier,
                rawNonce: flow.rawNonce,
                env,
              })
              if (result.ok && result.session?.access_token) {
                setSessionCookie(headers, result.session, env.ARTICO_SESSION_SECRET, secure)
                outcome = 'success'
              } else {
                console.error('[artico-bff] Direct Google OAuth exchange failed:', result.reason)
              }
            } else {
              console.error('[artico-bff] Direct Google OAuth state or flow check failed')
            }
          } else {
            const tokenRes = await fetch(`${env.ARTICO_SUPABASE_URL}/auth/v1/token?grant_type=pkce`, {
              method: 'POST',
              headers: {
                apikey: env.ARTICO_SUPABASE_PUBLISHABLE_KEY,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ auth_code: code, code_verifier: flow.verifier }),
            })
            const tokenData = await tokenRes.json().catch(() => null)
            if (tokenRes.ok && tokenData?.access_token) {
              setSessionCookie(headers, tokenData, env.ARTICO_SESSION_SECRET, secure)
              outcome = 'success'
            }
          }
        } catch (err) {
          console.error('[artico-bff] OAuth exchange failed:', err instanceof Error ? err.message : err)
        }
      } else if (errParam && errParam !== 'access_denied') {
        outcome = 'error'
      }

      headers.set('Location', `${origin}/?signin=${outcome}${returnTo}`)
      headers.set('Cache-Control', 'private, no-store')
      return new Response(null, { status: 303, headers })
    }

    // 4. Email + Password Login
    if (method === 'POST' && subpath === '/auth/email-login') {
      const body = await request.json().catch(() => ({}))
      const upstream = await fetch(`${env.EDGE_BASE}/auth/email-login`, {
        method: 'POST',
        headers: buildEdgeHeaders(env, null, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ email: body?.email, password: body?.password }),
      })
      const data = await upstream.json().catch(() => ({ error: 'login_failed' }))
      if (!upstream.ok || !data?.access_token) {
        return jsonResponse(upstream.status || 401, { error: data?.error || 'invalid_credentials' })
      }
      const headers = new Headers()
      setSessionCookie(headers, data, env.ARTICO_SESSION_SECRET, secure)
      return jsonResponse(200, { ok: true }, headers)
    }

    // 4b. Public Email + Password Sign-Up (direct to Supabase Auth — zero extra Edge hop)
    if (method === 'POST' && subpath === '/auth/email-signup') {
      const body = await request.json().catch(() => ({}))
      const email = String(body?.email || '').trim().toLowerCase()
      const password = String(body?.password || '')
      const name = String(body?.name || '').trim().slice(0, 80)
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
        return jsonResponse(400, { error: 'invalid_email' })
      }
      if (password.length < 8 || password.length > 128) {
        return jsonResponse(400, { error: 'weak_password' })
      }
      const signupUrl = `${env.ARTICO_SUPABASE_URL}/auth/v1/signup?redirect_to=${encodeURIComponent(`${origin}/#/home`)}`
      const authRes = await fetch(signupUrl, {
        method: 'POST',
        headers: {
          apikey: env.ARTICO_SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          data: name ? { full_name: name, name } : {},
        }),
      })
      const authData = await authRes.json().catch(() => ({}))
      if (!authRes.ok) {
        const code = String(authData?.error_code || authData?.code || '').toLowerCase()
        const msg = String(authData?.msg || authData?.error_description || authData?.error || '').toLowerCase()
        if (code.includes('user_already_exists') || msg.includes('already registered')) {
          return jsonResponse(409, { error: 'email_already_registered' })
        }
        if (code.includes('weak_password') || msg.includes('password')) {
          return jsonResponse(400, { error: 'weak_password' })
        }
        if (authRes.status === 429) return jsonResponse(429, { error: 'rate_limited' })
        return jsonResponse(400, { error: 'signup_failed' })
      }
      const userObj = authData?.user ?? (authData?.id ? authData : null)
      if (Array.isArray(userObj?.identities) && userObj.identities.length === 0) {
        return jsonResponse(409, { error: 'email_already_registered' })
      }
      const headers = new Headers()
      if (authData?.access_token) {
        setSessionCookie(headers, authData, env.ARTICO_SESSION_SECRET, secure)
        return jsonResponse(200, { ok: true, needsEmailConfirmation: false }, headers)
      }
      return jsonResponse(200, { ok: true, needsEmailConfirmation: true })
    }

    // 4c. Password Reset Request (direct to Supabase Auth, non-enumerating)
    if (method === 'POST' && subpath === '/auth/password-reset') {
      const body = await request.json().catch(() => ({}))
      const email = String(body?.email || '').trim().toLowerCase()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
        return jsonResponse(400, { error: 'invalid_email' })
      }
      const recoverUrl = `${env.ARTICO_SUPABASE_URL}/auth/v1/recover?redirect_to=${encodeURIComponent(`${origin}/#/account`)}`
      await fetch(recoverUrl, {
        method: 'POST',
        headers: {
          apikey: env.ARTICO_SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      }).catch(() => {})
      return jsonResponse(200, { ok: true })
    }

    // 5. Logout
    if (method === 'POST' && subpath === '/auth/logout') {
      const { session } = await ensureFreshSession(request, env)
      if (session?.access_token) {
        await fetch(`${env.ARTICO_SUPABASE_URL}/auth/v1/logout`, {
          method: 'POST',
          headers: {
            apikey: env.ARTICO_SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${session.access_token}`,
          },
        }).catch(() => {})
      }
      const headers = new Headers()
      clearSessionCookie(headers, secure)
      clearOAuthCookie(headers, secure)
      return new Response(null, { status: 204, headers })
    }

    // 6. Single-use Instagram Beta Invite Endpoints
    if (method === 'GET' && subpath === '/invites/preview') {
      const token = url.searchParams.get('token') || ''
      const upstream = await fetch(`${env.EDGE_BASE}/invites/preview?token=${encodeURIComponent(token)}`, {
        headers: buildEdgeHeaders(env, null),
      })
      return jsonResponse(upstream.status, await upstream.json().catch(() => ({ valid: false })))
    }

    if (method === 'POST' && subpath === '/invites/start') {
      const body = await request.json().catch(() => ({}))
      const upstream = await fetch(`${env.EDGE_BASE}/invites/start`, {
        method: 'POST',
        headers: buildEdgeHeaders(env, null, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ token: body?.token, email: body?.email }),
      })
      return jsonResponse(upstream.status, await upstream.json().catch(() => ({ error: 'invite_start_failed' })))
    }

    if (method === 'POST' && subpath === '/invites/complete') {
      const body = await request.json().catch(() => ({}))
      const upstream = await fetch(`${env.EDGE_BASE}/invites/complete`, {
        method: 'POST',
        headers: buildEdgeHeaders(env, null, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          token: body?.token,
          email: body?.email,
          code: body?.code,
          password: body?.password,
        }),
      })
      const data = await upstream.json().catch(() => ({ error: 'invite_complete_failed' }))
      if (!upstream.ok) return jsonResponse(upstream.status, { error: data?.error || 'invite_complete_failed' })
      const headers = new Headers()
      if (data.access_token) setSessionCookie(headers, data, env.ARTICO_SESSION_SECRET, secure)
      return jsonResponse(200, { ok: true, grantedCourses: data.grantedCourses }, headers)
    }

    if (method === 'POST' && subpath === '/invites/create') {
      const adminSecret = request.headers.get('x-artico-admin-secret') || ''
      const body = await request.text()
      const upstream = await fetch(`${env.EDGE_BASE}/invites/create`, {
        method: 'POST',
        headers: buildEdgeHeaders(env, null, {
          'Content-Type': 'application/json',
          'x-artico-admin-secret': adminSecret,
        }),
        body,
      })
      return jsonResponse(upstream.status, await upstream.json().catch(() => ({ error: 'invite_create_failed' })))
    }

    // All remaining routes inspect the encrypted HttpOnly session cookie (auto-refreshing if needed)
    const { session, refreshed, clear } = await ensureFreshSession(request, env)
    const cookieHeaders = new Headers()
    if (refreshed && session) setSessionCookie(cookieHeaders, session, env.ARTICO_SESSION_SECRET, secure)
    if (clear) clearSessionCookie(cookieHeaders, secure)

    // 7. Current identity & entitlements
    if (method === 'GET' && subpath === '/me') {
      const upstream = await fetch(`${env.EDGE_BASE}/me`, {
        headers: buildEdgeHeaders(env, session?.access_token || null),
      })
      const data = await upstream.json().catch(() => ({ user: null, entitlements: [] }))
      return jsonResponse(upstream.status, data, cookieHeaders)
    }

    // 7b. Self-Service Account Deletion
    if ((method === 'DELETE' && subpath === '/account') || (method === 'POST' && subpath === '/account/delete')) {
      if (!session?.access_token) return jsonResponse(401, { error: 'unauthorized' }, cookieHeaders)
      const body = await request.json().catch(() => ({}))
      const upstream = await fetch(`${env.EDGE_BASE}/account/delete`, {
        method: 'POST',
        headers: buildEdgeHeaders(env, session.access_token, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ confirm: body?.confirm }),
      })
      const data = await upstream.json().catch(() => ({ error: 'account_delete_failed' }))
      if (!upstream.ok) return jsonResponse(upstream.status, data, cookieHeaders)
      const headers = new Headers(cookieHeaders)
      clearSessionCookie(headers, secure)
      clearOAuthCookie(headers, secure)
      return jsonResponse(200, { ok: true }, headers)
    }

    // 8. Cloud Learner Progress Sync
    if (subpath === '/progress' && (method === 'GET' || method === 'PUT')) {
      if (!session?.access_token) return jsonResponse(401, { error: 'unauthorized' }, cookieHeaders)
      const upstream = await fetch(`${env.EDGE_BASE}/progress`, {
        method,
        headers: buildEdgeHeaders(env, session.access_token, method === 'PUT' ? { 'Content-Type': 'application/json' } : {}),
        body: method === 'PUT' ? await request.text() : undefined,
      })
      const data = await upstream.json().catch(() => ({ error: 'progress_error' }))
      return jsonResponse(upstream.status, data, cookieHeaders)
    }

    // 9. Stripe Sandbox Checkout Create / Return / Cancel
    if (method === 'POST' && subpath === '/checkout/create') {
      if (!session?.access_token) return jsonResponse(401, { error: 'unauthorized' }, cookieHeaders)
      const body = await request.json().catch(() => ({}))
      const returnTo = sanitizeReturnHash(body?.returnTo, '#/lesson/02/study')
      const upstream = await fetch(`${env.EDGE_BASE}/checkout/create`, {
        method: 'POST',
        headers: buildEdgeHeaders(env, session.access_token, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ courseId: body?.courseId || 'social-fluency', returnTo, origin }),
      })
      const data = await upstream.json().catch(() => ({ error: 'checkout_failed' }))
      return jsonResponse(upstream.status, data, cookieHeaders)
    }

    if (method === 'GET' && subpath === '/checkout/return') {
      const sessionId = url.searchParams.get('session_id') || ''
      const headers = new Headers(cookieHeaders)
      if (!session?.access_token || !sessionId) {
        headers.set('Location', `${origin}/?checkout=error#/courses?social`)
        return new Response(null, { status: 303, headers })
      }
      const upstream = await fetch(`${env.EDGE_BASE}/checkout/verify`, {
        method: 'POST',
        headers: buildEdgeHeaders(env, session.access_token, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ sessionId }),
      })
      const data = await upstream.json().catch(() => ({ status: 'error', returnTo: '#/courses?social' }))
      const returnTo = sanitizeReturnHash(data?.returnTo, '#/courses?social')
      const statusTag = upstream.ok ? (data?.status || 'pending') : 'error'
      headers.set('Location', `${origin}/?checkout=${encodeURIComponent(statusTag)}${returnTo}`)
      headers.set('Cache-Control', 'private, no-store')
      return new Response(null, { status: 303, headers })
    }

    if (method === 'GET' && subpath === '/checkout/cancel') {
      const orderId = url.searchParams.get('order_id') || ''
      const headers = new Headers(cookieHeaders)
      let returnTo = '#/courses?social'
      if (session?.access_token && orderId) {
        const upstream = await fetch(`${env.EDGE_BASE}/checkout/cancel`, {
          method: 'POST',
          headers: buildEdgeHeaders(env, session.access_token, { 'Content-Type': 'application/json' }),
          body: JSON.stringify({ orderId }),
        })
        const data = await upstream.json().catch(() => null)
        if (data?.returnTo) returnTo = sanitizeReturnHash(data.returnTo, '#/courses?social')
      }
      headers.set('Location', `${origin}/?checkout=cancel${returnTo}`)
      headers.set('Cache-Control', 'private, no-store')
      return new Response(null, { status: 303, headers })
    }

    // 10. Server-Hosted Course Content & Media (open to all while ARTICO_OPEN_ACCESS !== '0')
    if ((method === 'GET' || method === 'HEAD') && (subpath.startsWith('/content/') || subpath.startsWith('/media/'))) {
      const openAccess = process.env.ARTICO_OPEN_ACCESS !== '0'
      if (!openAccess && !session?.access_token) {
        return jsonResponse(401, { error: 'sign_in_required' }, cookieHeaders)
      }

      if (env.ARTICO_MEDIA_BASE_URL && env.ARTICO_MEDIA_SECRET && isCloudflareMediaPath(subpath)) {
        if (!openAccess) {
          const meRes = await fetch(`${env.EDGE_BASE}/me`, {
            headers: buildEdgeHeaders(env, session.access_token),
          })
          const meData = await meRes.json().catch(() => null)
          const ents = Array.isArray(meData?.entitlements) ? meData.entitlements : []
          if (!meRes.ok || !ents.includes('social-fluency')) {
            return jsonResponse(403, { error: 'course_locked', courseId: 'social-fluency' }, cookieHeaders)
          }
        }

        const signedUrl = createSignedMediaUrl({
          baseUrl: env.ARTICO_MEDIA_BASE_URL,
          secret: env.ARTICO_MEDIA_SECRET,
          subpath,
        })
        if (signedUrl) {
          const headers = new Headers(cookieHeaders)
          headers.set('Location', signedUrl)
          headers.set('Cache-Control', 'private, no-store')
          headers.set('X-Content-Type-Options', 'nosniff')
          headers.set('Referrer-Policy', 'no-referrer')
          return new Response(null, { status: 302, headers })
        }
      }

      const upstream = await fetch(`${env.EDGE_BASE}${subpath}`, {
        headers: buildEdgeHeaders(env, session?.access_token || null),
        redirect: 'manual',
      })
      const sfLessonMatch = /^\/content\/sf\/lesson\/(\d{1,3})$/.exec(subpath)
      if (sfLessonMatch && upstream.status === 200) {
        const lesson = await upstream.json().catch(() => null)
        if (lesson) {
          applyLessonNuanceOverlay(lesson, Number(sfLessonMatch[1]))
          return jsonResponse(200, lesson, cookieHeaders)
        }
      }
      const inkTimingMatch = /^\/content\/ink-timing\/([a-zA-Z0-9_-]{2,64})$/.exec(subpath)
      if (inkTimingMatch && upstream.status === 404 && Object.prototype.hasOwnProperty.call(INK_TIMING_FALLBACK, inkTimingMatch[1])) {
        return jsonResponse(200, INK_TIMING_FALLBACK[inkTimingMatch[1]], cookieHeaders)
      }
      return buildProxyResponse(upstream, cookieHeaders, request.headers.get('range'))
    }

    return jsonResponse(404, { error: 'not_found' }, cookieHeaders)
  } catch (err) {
    console.error('[artico-bff] Unhandled error:', err instanceof Error ? err.message : err)
    return jsonResponse(500, { error: 'internal_error' })
  }
}

export async function GET(request) {
  return handleRequest(request)
}

export async function HEAD(request) {
  return handleRequest(request)
}

export async function POST(request) {
  return handleRequest(request)
}

export async function PUT(request) {
  return handleRequest(request)
}

export async function DELETE(request) {
  return handleRequest(request)
}
