const FORWARDED_HEADERS = [
  'content-type',
  'cache-control',
  'location',
  'x-content-type-options',
  'referrer-policy',
]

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

/**
 * Proxies an upstream fetch() Response safely without copying a compressed
 * Content-Length onto an already transparently decompressed response body.
 * Also supports HTTP byte-range requests for gated audio clips (Safari/iOS).
 */
export async function buildProxyResponse(upstream, extraHeaders, rangeHeader = null) {
  const resHeaders = new Headers(extraHeaders || undefined)
  for (const h of FORWARDED_HEADERS) {
    const val = upstream.headers.get(h)
    if (val) resHeaders.set(h, val)
  }

  if (upstream.status >= 300 && upstream.status < 400 && resHeaders.has('location')) {
    return new Response(null, { status: upstream.status, headers: resHeaders })
  }
  if (upstream.status === 204 || upstream.status === 304) {
    return new Response(null, { status: upstream.status, headers: resHeaders })
  }

  // Always read the decompressed payload so Content-Length matches the real byte length.
  const bodyBytes = new Uint8Array(await upstream.arrayBuffer())
  const contentType = (resHeaders.get('content-type') || '').toLowerCase()

  if (upstream.status === 200 && contentType.startsWith('audio/')) {
    resHeaders.set('accept-ranges', 'bytes')
    const parsedRange = parseByteRange(rangeHeader, bodyBytes.byteLength)
    if (parsedRange?.invalid) {
      resHeaders.set('content-range', `bytes */${bodyBytes.byteLength}`)
      resHeaders.set('content-length', '0')
      return new Response(null, { status: 416, headers: resHeaders })
    }
    if (parsedRange) {
      const slice = bodyBytes.subarray(parsedRange.start, parsedRange.end + 1)
      resHeaders.set('content-range', `bytes ${parsedRange.start}-${parsedRange.end}/${bodyBytes.byteLength}`)
      resHeaders.set('content-length', String(slice.byteLength))
      return new Response(slice, { status: 206, headers: resHeaders })
    }
  }

  resHeaders.set('content-length', String(bodyBytes.byteLength))
  return new Response(bodyBytes, { status: upstream.status, headers: resHeaders })
}
