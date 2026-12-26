import crypto from 'node:crypto'

const SF_LESSON_RE = /^\/content\/sf\/lesson\/(\d{1,3})$/
const AUDIO_INDEX_RE = /^\/content\/audio-index\/(?:lesson-\d{3}|vocab-\d{2})$/
const INK_TIMING_RE = /^\/content\/ink-timing\/[a-zA-Z0-9_-]{2,64}$/
const MEDIA_CLIP_RE = /^\/media\/clip\/(?:lesson-\d{3}|vocab-\d{2})\/clips\/[a-f0-9]{2}\/[a-f0-9]{24}-[a-f0-9]{12}\.mp3$/
const MEDIA_SCENE_RE = /^\/media\/scene\/lesson-\d{3}\/l\d+-conv-\d+$/

/**
 * Returns true when `subpath` is a Social Fluency / Vocabulary content or audio route
 * hosted on Cloudflare R2 behind Artico's read-only Free-tier media Worker.
 */
export function isCloudflareMediaPath(subpath) {
  if (typeof subpath !== 'string') return false
  const sf = SF_LESSON_RE.exec(subpath)
  if (sf) {
    const num = Number(sf[1])
    return num >= 2 && num <= 145
  }
  return (
    AUDIO_INDEX_RE.test(subpath) ||
    INK_TIMING_RE.test(subpath) ||
    MEDIA_CLIP_RE.test(subpath) ||
    MEDIA_SCENE_RE.test(subpath)
  )
}

/**
 * Mints a short-lived HMAC-SHA256 signed URL for the Cloudflare R2 media Worker.
 * Expiry is rounded up to `bucketSeconds` so repeated loads within the same window
 * share an identical URL and hit browser cache cleanly.
 */
export function createSignedMediaUrl({
  baseUrl,
  secret,
  subpath,
  ttlSeconds = 1800,
  bucketSeconds = 600,
  nowSec = Math.floor(Date.now() / 1000),
}) {
  if (!baseUrl || !secret || secret.length < 16 || !subpath || !subpath.startsWith('/')) {
    return null
  }
  const cleanBase = String(baseUrl).replace(/\/+$/, '')
  const exp = Math.ceil((nowSec + ttlSeconds) / bucketSeconds) * bucketSeconds
  const sig = crypto
    .createHmac('sha256', secret)
    .update(`${subpath}:${exp}`)
    .digest('hex')
  return `${cleanBase}${subpath}?exp=${exp}&sig=${sig}`
}
