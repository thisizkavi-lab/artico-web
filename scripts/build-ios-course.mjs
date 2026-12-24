import { constants } from 'node:fs'
import { createHash } from 'node:crypto'
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { languageFonts } from '../src/web/languageFonts.js'
import { applicationIds, applicationArtworkPath } from '../src/web/applicationTracks.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const resources = join(root, 'ios/Sources/ArticoCore/Resources')
const destination = join(resources, 'CourseWeb')
const source = path => join(root, 'public', path)
const audio = 'audio/artico-course/v1'
const stamped = join(resources, 'Content', 'audio', 'course', 'clips')
const cache = join(root, 'ios/.artico-asset-cache')
const safari = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1'

await stat(stamped).catch(() => {
  throw new Error('Run node scripts/export-ios-content.mjs to prepare the course audio first.')
})
const staging = await mkdtemp(join(resources, '.ios-web-'))
const course = join(staging, 'CourseWeb')

const prepare = path => mkdir(dirname(path), { recursive: true })
async function download(url) {
  const key = createHash('sha256').update(safari).update(url).digest('hex')
  const file = join(cache, key)
  const saved = await readFile(file).catch(error => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (saved) return saved
  const response = await fetch(url, { headers: { 'User-Agent': safari }, signal: AbortSignal.timeout(25_000) })
  if (!response.ok) throw new Error('Could not bundle ' + url + ' (' + response.status + ')')
  const bytes = Buffer.from(await response.arrayBuffer())
  await writeFile(file, bytes)
  return bytes
}

async function copy(path) {
  const destination = join(course, path)
  await prepare(destination)
  await cp(source(path), destination, { recursive: true, mode: constants.COPYFILE_FICLONE })
}

async function copyOrientationArt() {
  const folder = join(course, 'assets', 'orientation')
  await mkdir(folder, { recursive: true })
  await Promise.all(['reading.png', 'strolling.png', 'sitting-reading.png', 'coffee.png'].map(async name => {
    const url = 'https://opendoodles.s3-us-west-1.amazonaws.com/' + name
    await writeFile(join(folder, name), await download(url))
  }))
}

function compactFontWeights(stylesheet) {
  const rule = /@font-face\s*\{[^{}]*\}/g
  const weight = /font-weight:\s*(\d+)\s*;/
  const weightsByFace = new Map()

  for (const [face] of stylesheet.matchAll(rule)) {
    const match = face.match(weight)
    if (!match) continue
    // Google can list one variable file and Unicode range separately for each requested weight.
    const key = face.replace(weight, '')
    const weights = weightsByFace.get(key) ?? []
    weights.push(Number(match[1]))
    weightsByFace.set(key, weights)
  }

  return stylesheet.replace(rule, face => {
    if (!weight.test(face)) return face
    const key = face.replace(weight, '')
    const weights = weightsByFace.get(key)
    if (!weights) return ''
    weightsByFace.delete(key)
    return weights.length === 1 ? face : face.replace(weight,
      `font-weight: ${Math.min(...weights)} ${Math.max(...weights)};`)
  })
}

async function bundleFonts() {
  const index = join(course, 'index.html')
  const html = await readFile(index, 'utf8')
  // All supported scripts must work offline. Write one compact local CSS file
  // per script so LanguageProvider loads only the active language asynchronously
  // after first paint (avoiding a 293 KB render-blocking stylesheet on startup).
  const folder = join(course, 'assets/fonts')
  await mkdir(folder, { recursive: true })
  const urls = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g
  const files = new Map()
  const langEntries = Object.entries(languageFonts)
  const sheets = await Promise.all(langEntries.map(([, href]) => download(href)))

  for (let i = 0; i < langEntries.length; i += 1) {
    const [lang] = langEntries[i]
    const stylesheetText = sheets[i].toString('utf8')
    const css = stylesheetText.replace(urls, (_, address) => {
      const pathname = new URL(address).pathname
      const extMatch = /\.([a-z0-9]{2,6})$/i.exec(pathname)
      const extension = extMatch ? extMatch[1].toLowerCase() : 'woff2'
      const name = createHash('sha256').update(address).digest('hex').slice(0, 20) + '.' + extension
      files.set(address, name)
      return 'url("./' + name + '")'
    })
    await writeFile(join(folder, `${lang}.css`), compactFontWeights(css))
  }

  if (!files.size) throw new Error('No font files were returned by the typography stylesheet.')
  const entries = [...files]
  for (let start = 0; start < entries.length; start += 18) {
    await Promise.all(entries.slice(start, start + 18).map(async ([source, name]) =>
      writeFile(join(folder, name), await download(source))))
  }
  await writeFile(
    index,
    html.replace(/^\s*<link rel="preconnect" href="https:\/\/fonts\.(?:googleapis|gstatic)\.com"[^>]*\/>\s*$/gm, ''),
  )
}

try {
  await mkdir(cache, { recursive: true })
  await build({
    root, configFile: false, mode: 'ios', base: './',
    plugins: [react()],
    resolve: {
      alias: { './web/ArticoApp': join(root, 'src/web/ArticoIOSEntry.jsx') },
    },
    build: {
      // Resolve /fonts/ URLs relative to the built CSS but keep the curated
      // subset of public assets copied below.
      copyPublicDir: false,
      outDir: course, emptyOutDir: true, target: 'safari17', reportCompressedSize: false,
      chunkSizeWarningLimit: 1100,
    },
    logLevel: 'warn',
  })

  await Promise.all([
    'favicon.svg', 'fonts', 'social-fluency', 'ink-stage', 'worksheets', 'booklets',
    'models/rehearsal', 'models/rocketbox', 'models/ielts-studio',
    'assets/alphabet', 'assets/course', 'assets/figma', 'assets/grammar', 'assets/greetings', 'assets/illustrations', 'assets/landing', 'assets/toeic', 'assets/toeic-lexicon', 'assets/vocabulary',
    ...applicationIds.map(applicationArtworkPath),
    audio + '/index',
    audio + '/ambience',
    'audio/alphabet', 'audio/grammar', 'audio/ielts', 'audio/ielts-lexicon', 'audio/ielts-study-v3', 'audio/ipa-words-ga', 'audio/onboarding', 'audio/orientation', 'audio/toeic', 'audio/toeic-lexicon',
  ].map(copy))
  // Legacy exercises still use these recordings. The authored course MP3s and
  // the current tongue twisters are served from the existing native bundle.
  const audioFolder = await readdir(source('audio'), { withFileTypes: true })
  await Promise.all(audioFolder.filter(item => item.name.endsWith('.wav') ||
    item.name === 'segments' || item.name === 'ipa-one-voice').map(item => copy('audio/' + item.name)))
  await bundleFonts()

  const index = join(course, audio, 'index')
  const entries = await readdir(index)
  const clips = new Set()
  for (const entry of entries) {
    const recording = JSON.parse(await readFile(join(index, entry), 'utf8'))
    for (const [, path] of Object.values(recording.clips)) clips.add(path.slice('clips/'.length))
  }
  for (const path of clips) {
    await stat(join(stamped, path)).catch(() => {
      throw new Error('Missing audio ' + path + '. Refresh scripts/export-ios-content.mjs first.')
    })
  }

  const previous = join(staging, 'previous')
  const hadPrevious = await rename(destination, previous).then(() => true, error => {
    if (error.code === 'ENOENT') return false
    throw error
  })
  try {
    await rename(course, destination)
  } catch (error) {
    if (hadPrevious) await rename(previous, destination)
    throw error
  }
  console.log('Bundled the Artico interface, 145 lessons, 78 vocabulary topics, and ' + clips.size + ' shared recordings for iOS.')
} finally {
  await rm(staging, { recursive: true, force: true })
}
