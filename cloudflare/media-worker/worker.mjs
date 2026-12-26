/**
 * Artico Private Media Worker (Cloudflare Workers Free Plan + Private R2)
 *
 * Security & Zero-Overage Design:
 * - Strictly READ-ONLY against private R2 bucket `artico-media` (0 Class A writes in production).
 * - Public `r2.dev` bucket URL is disabled; every content/media request requires either
 *   the internal `x-artico-media-secret` header or a short-lived HMAC-SHA256 signed URL (`?exp=&sig=`).
 * - Unauthorized requests fail fast with HTTP 403 before touching R2 (0 R2 ops).
 * - Workers Free Plan enforces a hard 100,000 req/day ceiling (HTTP 1027 on exceed; $0 billed).
 * - Combined `audio/meta/<group>.json` + contiguous scene packing caps every request at <= 2 R2 reads
 *   cold (<= 1 warm), keeping monthly Class B reads mathematically well under R2's 10M free tier.
 */

const ALLOWED_EXACT_ORIGINS = new Set([
  'https://articoweb.com',
  'https://www.articoweb.com',
  'http://localhost:5222',
  'http://127.0.0.1:5222',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
])
const VERCEL_PREVIEW_RE = /^https:\/\/artico-[a-z0-9-]{1,80}\.vercel\.app$/

const META_TTL_MS = 600_000
const MAX_META_ENTRIES = 24
const TIMINGS_TTL_MS = 600_000

const metaCache = new Map()
let inkTimingsCache = null

function resolveCorsOrigin(request) {
  const origin = request.headers.get('origin') || ''
  if (!origin) return null
  if (ALLOWED_EXACT_ORIGINS.has(origin) || VERCEL_PREVIEW_RE.test(origin)) {
    return origin
  }
  return null
}

function applyCorsHeaders(headers, request) {
  const origin = resolveCorsOrigin(request)
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin)
    headers.set('Access-Control-Allow-Credentials', 'true')
    headers.set('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
    headers.set('Access-Control-Allow-Headers', 'Range, Content-Type')
    headers.set('Access-Control-Expose-Headers', 'Content-Length, Content-Range, Accept-Ranges')
    headers.set('Access-Control-Max-Age', '86400')
    headers.set('Vary', 'Origin')
  }
  return headers
}

function jsonResponse(request, status, body, cacheControl = 'private, no-store') {
  const headers = applyCorsHeaders(
    new Headers({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    }),
    request,
  )
  return new Response(JSON.stringify(body), { status, headers })
}

async function constantTimeEqualStrings(a, b) {
  const enc = new TextEncoder()
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(String(a || ''))),
    crypto.subtle.digest('SHA-256', enc.encode(String(b || ''))),
  ])
  return crypto.subtle.timingSafeEqual(ha, hb)
}

async function computeHmacHex(secret, message) {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message))
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

async function isAuthorized(request, url, env) {
  const secret = env.ARTICO_MEDIA_SECRET
  if (!secret || typeof secret !== 'string' || secret.length < 16) return false

  const headerSecret = request.headers.get('x-artico-media-secret')
  if (headerSecret && (await constantTimeEqualStrings(headerSecret, secret))) {
    return true
  }

  const expStr = url.searchParams.get('exp') || ''
  const sig = url.searchParams.get('sig') || ''
  if (!/^\d{9,12}$/.test(expStr) || !/^[a-f0-9]{64}$/i.test(sig)) {
    return false
  }
  const exp = Number(expStr)
  const nowSec = Math.floor(Date.now() / 1000)
  if (!Number.isFinite(exp) || exp < nowSec - 30 || exp > nowSec + 7200) {
    return false
  }
  const expected = await computeHmacHex(secret, `${url.pathname}:${expStr}`)
  return constantTimeEqualStrings(sig.toLowerCase(), expected)
}

function parseByteRange(rangeHeader, totalLength) {
  if (!rangeHeader || totalLength <= 0) return null
  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim())
  if (!match) return null
  const [, startStr, endStr] = match
  if (!startStr && !endStr) return null

  let start
  let end
  if (!startStr) {
    const suffix = Number(endStr)
    if (!Number.isFinite(suffix) || suffix <= 0) return { invalid: true }
    start = Math.max(0, totalLength - suffix)
    end = totalLength - 1
  } else {
    start = Number(startStr)
    end = endStr ? Math.min(Number(endStr), totalLength - 1) : totalLength - 1
  }

  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= totalLength || end < start) {
    return { invalid: true }
  }
  return { start, end }
}

async function getGroupMeta(env, group) {
  const now = Date.now()
  const cached = metaCache.get(group)
  if (cached && cached.until > now) {
    metaCache.delete(group)
    metaCache.set(group, cached)
    return cached.data
  }
  const obj = await env.MEDIA.get(`audio/meta/${group}.json`)
  if (!obj) return null
  const data = await obj.json()
  metaCache.set(group, { data, until: now + META_TTL_MS })
  if (metaCache.size > MAX_META_ENTRIES) {
    const oldest = metaCache.keys().next().value
    if (oldest !== undefined) metaCache.delete(oldest)
  }
  return data
}

async function getInkTimings(env) {
  const now = Date.now()
  if (inkTimingsCache && inkTimingsCache.until > now) {
    return inkTimingsCache.data
  }
  const obj = await env.MEDIA.get('ink/timings.json')
  if (!obj) return null
  const data = await obj.json()
  inkTimingsCache = { data, until: now + TIMINGS_TTL_MS }
  return data
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const method = request.method.toUpperCase()

    try {
      if (method === 'OPTIONS') {
        const headers = applyCorsHeaders(new Headers(), request)
        return new Response(null, { status: 204, headers })
      }

      if (method === 'GET' && url.pathname === '/health') {
        return jsonResponse(request, 200, {
          ok: true,
          service: 'artico-media',
          mode: 'read-only',
        })
      }

      if (method !== 'GET' && method !== 'HEAD') {
        return jsonResponse(request, 405, { error: 'method_not_allowed' })
      }

      if (!(await isAuthorized(request, url, env))) {
        return jsonResponse(request, 403, { error: 'forbidden' })
      }

      // 1. Social Fluency Lesson JSON (Chapters 2..145, Option C nuance baked in)
      const sfMatch = /^\/content\/sf\/lesson\/(\d{1,3})$/.exec(url.pathname)
      if (sfMatch && method === 'GET') {
        const num = Number(sfMatch[1])
        if (num < 2 || num > 145) return jsonResponse(request, 404, { error: 'invalid_lesson' })
        const obj = await env.MEDIA.get(`sf/lessons/lesson-${num}.json`)
        if (!obj) return jsonResponse(request, 404, { error: 'lesson_not_found' })
        const headers = applyCorsHeaders(
          new Headers({
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'private, max-age=3600',
            'X-Content-Type-Options': 'nosniff',
            'Referrer-Policy': 'no-referrer',
          }),
          request,
        )
        return new Response(obj.body, { status: 200, headers })
      }

      // 2. Audio Index JSON (lesson-002..145, vocab-05..78)
      const idxMatch = /^\/content\/audio-index\/((?:lesson-\d{3}|vocab-\d{2}))$/.exec(url.pathname)
      if (idxMatch && method === 'GET') {
        const meta = await getGroupMeta(env, idxMatch[1])
        if (!meta?.index) return jsonResponse(request, 404, { error: 'index_not_found' })
        return jsonResponse(request, 200, meta.index, 'private, max-age=3600')
      }

      // 3. InkStage Timing JSON (l2..l145)
      const timingMatch = /^\/content\/ink-timing\/([a-zA-Z0-9_-]{2,64})$/.exec(url.pathname)
      if (timingMatch && method === 'GET') {
        const all = await getInkTimings(env)
        const timing = all?.[timingMatch[1]]
        if (!timing) return jsonResponse(request, 404, { error: 'timing_not_found' })
        return jsonResponse(request, 200, timing, 'private, max-age=3600')
      }

      // 4. Individual MP3 Clip with HTTP Byte-Range Support (<= 1 pack R2 read)
      const clipMatch = /^\/media\/clip\/((?:lesson-\d{3}|vocab-\d{2}))\/clips\/([a-f0-9]{2})\/([a-f0-9]{24}-[a-f0-9]{12}\.mp3)$/.exec(
        url.pathname,
      )
      if (clipMatch) {
        const [, group, sub, file] = clipMatch
        const meta = await getGroupMeta(env, group)
        const span = meta?.offsets?.[`clips/${sub}/${file}`]
        if (!span) return jsonResponse(request, 404, { error: 'clip_not_found' })

        const [clipOffset, clipLength] = span
        const baseHeaders = applyCorsHeaders(
          new Headers({
            'Content-Type': 'audio/mpeg',
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'private, max-age=3600',
            'X-Content-Type-Options': 'nosniff',
            'Referrer-Policy': 'no-referrer',
          }),
          request,
        )

        if (method === 'HEAD') {
          baseHeaders.set('Content-Length', String(clipLength))
          return new Response(null, { status: 200, headers: baseHeaders })
        }

        const rangeHeader = request.headers.get('range')
        const parsed = parseByteRange(rangeHeader, clipLength)
        if (parsed?.invalid) {
          baseHeaders.set('Content-Range', `bytes */${clipLength}`)
          baseHeaders.set('Content-Length', '0')
          return new Response(null, { status: 416, headers: baseHeaders })
        }

        const reqStart = parsed ? parsed.start : 0
        const reqEnd = parsed ? parsed.end : clipLength - 1
        const sliceLen = reqEnd - reqStart + 1

        const obj = await env.MEDIA.get(`audio/packs/${group}.pack`, {
          range: { offset: clipOffset + reqStart, length: sliceLen },
        })
        if (!obj) return jsonResponse(request, 404, { error: 'pack_not_found' })

        baseHeaders.set('Content-Length', String(sliceLen))
        if (parsed) {
          baseHeaders.set('Content-Range', `bytes ${reqStart}-${reqEnd}/${clipLength}`)
          return new Response(obj.body, { status: 206, headers: baseHeaders })
        }
        return new Response(obj.body, { status: 200, headers: baseHeaders })
      }

      // 5. One-Shot Contiguous Scene Bundle (1 single R2 range read!)
      const sceneMatch = /^\/media\/scene\/(lesson-\d{3})\/(l\d+-conv-\d+)$/.exec(url.pathname)
      if (sceneMatch && method === 'GET') {
        const [, group, sceneId] = sceneMatch
        const meta = await getGroupMeta(env, group)
        const idx = meta?.index
        const offsets = meta?.offsets
        const lines = idx?.scenes?.[sceneId]?.lines
        if (!idx?.clips || !offsets || !Array.isArray(lines) || lines.length === 0) {
          return jsonResponse(request, 404, { error: 'scene_not_found' })
        }

        const entries = []
        let minOff = Infinity
        let maxEnd = 0
        for (const turnId of lines) {
          const clip = idx.clips[turnId]
          if (!Array.isArray(clip)) continue
          const [, asset, seconds] = clip
          const span = typeof asset === 'string' ? offsets[asset] : undefined
          if (!span) continue
          const [off, len] = span
          if (off < minOff) minOff = off
          if (off + len > maxEnd) maxEnd = off + len
          entries.push({ id: turnId, asset, seconds: Number(seconds) || 0, off, len })
        }
        if (entries.length === 0 || !Number.isFinite(minOff) || maxEnd <= minOff) {
          return jsonResponse(request, 404, { error: 'scene_clips_not_found' })
        }

        const packObj = await env.MEDIA.get(`audio/packs/${group}.pack`, {
          range: { offset: minOff, length: maxEnd - minOff },
        })
        if (!packObj) return jsonResponse(request, 502, { error: 'storage_read_failed' })
        const spanBuf = new Uint8Array(await packObj.arrayBuffer())

        const slices = entries.map((item) => {
          const relStart = item.off - minOff
          return spanBuf.subarray(relStart, relStart + item.len)
        })

        const headerMeta = {
          turns: entries.map((item, i) => ({
            id: item.id,
            asset: item.asset,
            seconds: item.seconds,
            byteLength: slices[i].byteLength,
          })),
        }
        const headerBytes = new TextEncoder().encode(JSON.stringify(headerMeta))
        const totalAudioBytes = slices.reduce((sum, s) => sum + s.byteLength, 0)
        const out = new Uint8Array(4 + headerBytes.byteLength + totalAudioBytes)
        new DataView(out.buffer).setUint32(0, headerBytes.byteLength, false)
        out.set(headerBytes, 4)
        let cursor = 4 + headerBytes.byteLength
        for (const s of slices) {
          out.set(s, cursor)
          cursor += s.byteLength
        }

        const headers = applyCorsHeaders(
          new Headers({
            'Content-Type': 'application/octet-stream',
            'Content-Length': String(out.byteLength),
            'Cache-Control': 'private, max-age=3600',
            'X-Content-Type-Options': 'nosniff',
            'Referrer-Policy': 'no-referrer',
          }),
          request,
        )
        return new Response(out, { status: 200, headers })
      }

      return jsonResponse(request, 404, { error: 'not_found' })
    } catch (err) {
      console.error(
        JSON.stringify({
          service: 'artico-media',
          method,
          path: url.pathname,
          error: err instanceof Error ? err.message : String(err),
        }),
      )
      return jsonResponse(request, 500, { error: 'internal_error' })
    }
  },
}
