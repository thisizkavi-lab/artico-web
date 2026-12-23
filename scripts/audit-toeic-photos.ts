#!/usr/bin/env node
/**
 * Artico TOEIC Part 1 Photo Auditor (Node 24 TS).
 *
 * Verifies:
 *   - JPEG magic bytes (0xFF 0xD8 0xFF)
 *   - Exact 1200x900 dimensions (via ffprobe, with ffmpeg/JPEG-SOF fallback)
 *   - Zero .svg Part 1 references in src/web/toeic (or scoped files)
 *   - Optional temporary B&W grayscale previews (--gray-dir /tmp/...) for visual inspection
 *
 * Usage:
 *   node scripts/audit-toeic-photos.ts [file1.jpg ...] [--dir public/assets/toeic/part1]
 *     [--gray-dir /tmp/toeic-gray] [--scan-svg] [--strict] [--json]
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const DEFAULT_PHOTO_DIR = resolve(ROOT, 'public/assets/toeic/part1')
const TOEIC_SRC_DIR = resolve(ROOT, 'src/web/toeic')

const args = process.argv.slice(2)
const STRICT = args.includes('--strict')
const JSON_OUT = args.includes('--json')
const SCAN_SVG = args.includes('--scan-svg') || args.every((a) => a.startsWith('--'))

function getFlagValue(flag: string): string | null {
  const eq = args.find((a) => a.startsWith(`${flag}=`))
  if (eq) return eq.slice(flag.length + 1)
  const idx = args.indexOf(flag)
  if (idx >= 0 && idx + 1 < args.length && !args[idx + 1].startsWith('--')) {
    return args[idx + 1]
  }
  return null
}

const GRAY_DIR = getFlagValue('--gray-dir')
const DIR_ARG = getFlagValue('--dir')

const positionalFiles: string[] = []
for (let i = 0; i < args.length; i += 1) {
  const a = args[i]
  if (a === '--gray-dir' || a === '--dir') {
    i += 1
    continue
  }
  if (a.startsWith('--')) continue
  positionalFiles.push(resolve(ROOT, a))
}

function collectJpgs(dirPath: string, out: string[] = []): string[] {
  if (!existsSync(dirPath)) return out
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    const full = resolve(dirPath, entry.name)
    if (entry.isDirectory()) collectJpgs(full, out)
    else if (/\.(jpe?g)$/i.test(entry.name)) out.push(full)
  }
  return out.sort()
}

function hasJpegMagic(buf: Buffer): boolean {
  return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff
}

function parseJpegSofDimensions(buf: Buffer): { width: number; height: number } | null {
  if (!hasJpegMagic(buf)) return null
  let offset = 2
  while (offset + 4 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1
      continue
    }
    while (offset < buf.length && buf[offset] === 0xff) offset += 1
    if (offset >= buf.length) break
    const marker = buf[offset]
    offset += 1
    if (marker === 0xd9 || marker === 0xda) break // EOI or SOS
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue
    if (offset + 2 > buf.length) break
    const segLen = buf.readUInt16BE(offset)
    if (segLen < 2 || offset + segLen > buf.length) break
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    if (isSof && segLen >= 7) {
      const height = buf.readUInt16BE(offset + 3)
      const width = buf.readUInt16BE(offset + 5)
      return { width, height }
    }
    offset += segLen
  }
  return null
}

function probeDimensions(filePath: string, buf: Buffer): { width: number; height: number; via: string } | null {
  // Prefer ffprobe when real ffprobe is installed
  try {
    const out = execFileSync(
      'ffprobe',
      ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', filePath],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    )
    const parsed = JSON.parse(out)
    const stream = parsed?.streams?.[0]
    if (stream?.width && stream?.height) {
      return { width: Number(stream.width), height: Number(stream.height), via: 'ffprobe' }
    }
  } catch {
    // Some environments ship a minimal ffprobe wrapper; fall back to JPEG SOF + ffmpeg -i
  }

  const sof = parseJpegSofDimensions(buf)
  if (sof) return { ...sof, via: 'jpeg-sof' }

  try {
    execFileSync('ffmpeg', ['-hide_banner', '-i', filePath], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  } catch (err: unknown) {
    const stderr = String((err as { stderr?: unknown })?.stderr || '')
    const m = stderr.match(/,\s*(\d{3,5})x(\d{3,5})\b/)
    if (m) return { width: Number(m[1]), height: Number(m[2]), via: 'ffmpeg' }
  }
  return null
}

function findPart1SvgRefs(dirPath: string): { file: string; line: number; match: string }[] {
  const hits: { file: string; line: number; match: string }[] = []
  if (!existsSync(dirPath)) return hits
  const walk = (cur: string) => {
    for (const entry of readdirSync(cur, { withFileTypes: true })) {
      const full = resolve(cur, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
        const lines = readFileSync(full, 'utf8').split(/\r?\n/)
        lines.forEach((lineText, idx) => {
          const m = lineText.match(/assets\/toeic\/part1\/[^\s'"`]+\.svg/)
          if (m) {
            hits.push({ file: full.replace(`${ROOT}/`, ''), line: idx + 1, match: m[0] })
          }
        })
      }
    }
  }
  walk(dirPath)
  return hits
}

function emitGrayPreview(filePath: string, grayDir: string): string {
  mkdirSync(grayDir, { recursive: true })
  const outPath = resolve(grayDir, `${basename(filePath, '.jpg')}.gray.jpg`)
  execFileSync(
    'ffmpeg',
    ['-y', '-hide_banner', '-loglevel', 'error', '-i', filePath, '-vf', 'format=gray', '-q:v', '3', outPath],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )
  return outPath
}

interface PhotoAuditResult {
  file: string
  exists: boolean
  bytes: number
  magicOk: boolean
  width: number | null
  height: number | null
  dimensionsOk: boolean
  via: string | null
  grayPreview?: string
  error?: string
}

function main(): void {
  const targets = positionalFiles.length
    ? positionalFiles
    : collectJpgs(DIR_ARG ? resolve(ROOT, DIR_ARG) : DEFAULT_PHOTO_DIR)

  const results: PhotoAuditResult[] = []
  let failures = 0

  for (const filePath of targets) {
    const rel = filePath.startsWith(`${ROOT}/`) ? filePath.slice(ROOT.length + 1) : filePath
    if (!existsSync(filePath)) {
      failures += 1
      results.push({
        file: rel,
        exists: false,
        bytes: 0,
        magicOk: false,
        width: null,
        height: null,
        dimensionsOk: false,
        via: null,
        error: 'File does not exist',
      })
      continue
    }

    const buf = readFileSync(filePath)
    const bytes = statSync(filePath).size
    const magicOk = hasJpegMagic(buf)
    const dims = probeDimensions(filePath, buf)
    const dimensionsOk = Boolean(dims && dims.width === 1200 && dims.height === 900)
    let grayPreview: string | undefined
    if (GRAY_DIR && magicOk) {
      grayPreview = emitGrayPreview(filePath, resolve(GRAY_DIR))
    }
    const ok = magicOk && dimensionsOk
    if (!ok) failures += 1
    results.push({
      file: rel,
      exists: true,
      bytes,
      magicOk,
      width: dims?.width ?? null,
      height: dims?.height ?? null,
      dimensionsOk,
      via: dims?.via ?? null,
      grayPreview,
      error: !magicOk ? 'Invalid JPEG magic bytes (expected FFD8FF)' : !dimensionsOk ? `Expected 1200x900, got ${dims?.width ?? '?'}x${dims?.height ?? '?'}` : undefined,
    })
  }

  const svgRefs = SCAN_SVG ? findPart1SvgRefs(TOEIC_SRC_DIR) : []
  if (SCAN_SVG && svgRefs.length > 0) failures += svgRefs.length

  if (JSON_OUT) {
    console.log(JSON.stringify({ totalPhotos: results.length, failures, svgRefs, results }, null, 2))
  } else {
    console.log(`=== ARTICO TOEIC PART 1 PHOTO AUDIT (${results.length} files) ===`)
    for (const r of results) {
      const status = r.magicOk && r.dimensionsOk ? 'OK  ' : 'FAIL'
      const dimStr = r.width && r.height ? `${r.width}x${r.height}` : 'unknown'
      const grayNote = r.grayPreview ? ` | gray=${r.grayPreview}` : ''
      const errNote = r.error ? ` | ${r.error}` : ''
      console.log(`  [${status}] ${r.file} (${Math.round(r.bytes / 1024)} KiB, ${dimStr}, ${r.via ?? 'none'})${grayNote}${errNote}`)
    }
    if (SCAN_SVG) {
      console.log(`Part 1 .svg references in src/web/toeic/: ${svgRefs.length}`)
      for (const s of svgRefs) console.log(`  [SVG] ${s.file}:${s.line} -> ${s.match}`)
    }
  }

  if (STRICT && failures > 0) process.exit(1)
}

main()
