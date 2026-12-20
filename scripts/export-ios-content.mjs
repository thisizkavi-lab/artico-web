import { createHash } from 'node:crypto'
import { constants } from 'node:fs'
import { copyFile, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { foundationReading } from '../src/course/foundations-en.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const resources = join(root, 'ios/Sources/ArticoCore/Resources')
const output = join(resources, 'Content')
const recordingRoot = 'public/audio/artico-course/v1'
const version = createHash('sha256')
const read = path => readFile(join(root, path))
const readJSON = async path => JSON.parse(await read(path))
const pad = (value, width = 2) => String(value).padStart(width, '0')
const localized = (en, ja) => ({ en, ja })

await mkdir(resources, { recursive: true })
const staging = await mkdtemp(join(resources, '.ios-content-'))
const generated = join(staging, 'Content')
await mkdir(generated)
const directories = new Map()
function prepare(path) {
  const directory = dirname(path)
  if (!directories.has(directory)) directories.set(directory, mkdir(directory, { recursive: true }))
  return directories.get(directory)
}
async function write(path, value) {
  const file = join(generated, path)
  await prepare(file)
  const bytes = Buffer.from(JSON.stringify(value))
  version.update(path).update(bytes)
  await writeFile(file, bytes)
}
async function copy(source, destination) {
  const file = join(generated, destination)
  await prepare(file)
  await copyFile(join(root, source), file, constants.COPYFILE_FICLONE)
}

const vite = await createServer({
  root, configFile: false, cacheDir: join(staging, 'vite-cache'), appType: 'custom',
  server: { middlewareMode: true, ws: false, watch: null },
})

const parseRuns = text => text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(part =>
  part.startsWith('**') && part.endsWith('**')
    ? { text: part.slice(2, -2), emphasis: true }
    : { text: part })
const block = (id, type, fields) => ({ id, type, ...fields })
function foundationSection(section, english, language) {
  const { id, title, paragraphs, items, note, examples, link, video } = section
  const value = section.blocks ? section.blocks.filter(item => item.type !== 'twister') : [
    ...(paragraphs ?? []).map((text, index) => block(id + '-p' + index, 'explanation', { runs: parseRuns(text) })),
    ...(items ? [block(id + '-list', 'list', {
      ordered: true, items: items.map((text, index) => ({ number: index + 1, runs: parseRuns(text) })),
    })] : []),
    ...(note ? [block(id + '-note', 'quote', { paragraphs: note.map(parseRuns) })] : []),
    ...(examples ?? []).map((entry, index) => block(id + '-ex' + index, 'example', { paragraphs: entry.map(parseRuns) })),
  ]
  const resource = link ?? english?.link
  const movie = video ?? english?.video
  return {
    id, title, blocks: value,
    widget: id === 'letters-board' ? 'alphabet' : id === 'tongue-watch' ? 'twisters' :
      section.widget ?? english?.widget,
    linkURL: resource?.[0], linkTitle: resource?.[1],
    videoURL: movie ? 'https://www.youtube.com/watch?v=' + movie[0] + '&t=' + (movie[3] ?? 0) + 's' : undefined,
    videoTitle: movie?.[1],
  }
}

async function exportOrientation() {
  const [{ foundationSteps }, twisters, ipa] = await Promise.all([
    vite.ssrLoadModule('/src/web/content.js'),
    vite.ssrLoadModule('/src/web/twisterCollection.js'),
    vite.ssrLoadModule('/src/web/ipaSounds.js'),
  ])
  const japanese = await readJSON('src/course/locales/ja/foundations.json')
  const lessons = []
  for (const [index, step] of foundationSteps.entries()) {
    const { id } = step
    const english = foundationReading[id]
    const enSections = new Map(english.sections.map(section => [section.id, section]))
    for (const language of ['en', 'ja']) {
      const source = language === 'ja' ? japanese[id] : english
      const sections = source.sections.map(section => foundationSection(section, enSections.get(section.id), language))
      if (id === 'tongue-intro') {
        for (const section of sections) if (section.widget === 'twisters') delete section.widget
        sections.push({
          id: 'recorded-twisters',
          title: language === 'ja' ? '24の早口言葉' : '24 recorded tongue twisters',
          blocks: [], widget: 'twisters',
        })
      }
      if (id === 'sounds') sections.push({
        id: 'ipa-reference', title: language === 'ja' ? '発音記号のガイド' : 'Guide to English sounds',
        blocks: [], widget: 'ipa',
      })
      await write(language + '/' + id + '.json', {
        id, language, title: source.title, goal: source.subtitle || step.description, stage: 'orientation',
        study: sections, practice: [], practiceGuidance: source.practice ?? [],
        phrases: [], studyPhrases: [], starterIds: [],
      })
    }
    lessons.push({
      id, title: step.en, titleJa: japanese[id].title, goal: step.description, goalJa: japanese[id].subtitle,
      stage: 'orientation', group: 'Orientation', groupJa: 'オリエンテーション', ordinal: index + 1,
    })
  }

  const release = new Set()
  function twisterAudio(card, selection) {
    const entry = twisters.twisterAudioClip(card, selection)
    if (!entry) throw new Error('Missing validated tongue-twister recording for ' + card.id)
    const source = 'public/' + entry.src.replace(/^\//, '')
    release.add(source)
    return 'twisters/' + basename(source)
  }
  await write('twisters.json', twisters.twisterCards.map(card => ({
    ...card, cue: card.whyEn, guidance: card.tipEn,
    audio: twisterAudio(card, { kind: 'study' }),
    naturalAudio: twisterAudio(card, { kind: 'practice', step: card.buildSteps.length - 1, delivery: 'natural' }),
    chunkAudio: card.buildSteps.map((_, step) => twisterAudio(card, { kind: 'practice', step })),
    focus: twisters.twisterAudioGroups(card).focusUnits.map((entry, index) => ({
      text: entry.text, audio: twisterAudio(card, { kind: 'focus', index }),
    })),
    transferAudio: card.transfer.map((_, index) => twisterAudio(card, { kind: 'transfer', index })),
  })))
  await Promise.all([...release].map(source => copy(source, 'audio/twisters/' + basename(source))))

  const examples = await readJSON('src/web/ipaExamples.json')
  await write('ipa.json', ipa.ipaGroups.map(group => ({
    id: group.id, title: localized(group.title, group.ja),
    sounds: group.sounds.map(item => ({
      ipa: item.ipa, cue: localized(item.clue, item.ja), words: (examples[item.ipa] ?? [item.word]).filter(Boolean),
    })),
  })))
  return { lessons, twisters: twisters.twisterCards.length, twisterAssets: release.size }
}

function validateAudio(index, label, assets) {
  if (!index.complete || index.schema !== 1 || !index.clips) throw new Error('Incomplete recording index ' + label)
  for (const [transcript, path, duration] of Object.values(index.clips)) {
    if (typeof transcript !== 'string' || !/^clips\/[a-f0-9]{2}\/[a-f0-9]{24}-[a-f0-9]{12}\.mp3$/.test(path)
      || !Number.isFinite(duration) || duration <= 0) throw new Error('Invalid recording in ' + label)
    assets.add(path)
  }
}
function validateSocial(lesson, index, expected) {
  if (lesson.lessonNumber !== expected || !lesson.sections.length || !lesson.practicePhrases.length) {
    throw new Error('Invalid Social Fluency lesson ' + expected)
  }
  const clips = index.clips
  const check = (id, spoken) => {
    if (clips[id]?.[0] !== spoken) throw new Error('Missing or outdated recording ' + id + ' in lesson ' + expected)
  }
  const sceneIds = new Set()
  for (const section of lesson.sections) {
    for (const item of section.blocks) {
      switch (item.kind) {
      case 'phrase-clusters':
        for (const cluster of item.clusters) {
          for (const phrase of [...cluster.prompts, ...cluster.replies]) check(phrase.id, phrase.spokenText)
        }
        for (const entry of item.inlineVocab ?? []) {
          check(entry.id + '-word', entry.spokenText)
          if (entry.exampleSpokenText) check(entry.id + '-example', entry.exampleSpokenText)
        }
        break
      case 'vocab-prep':
        for (const entry of item.groups.flatMap(group => group.items)) {
          check(entry.id + '-word', entry.spokenText)
          if (entry.exampleSpokenText) check(entry.id + '-example', entry.exampleSpokenText)
        }
        break
      case 'conversation': {
        const lines = item.mode === 'email-thread' ? item.emails : item.turns
        const scene = index.scenes?.[item.id]
        if (!scene || JSON.stringify(lines.map(line => line.id)) !== JSON.stringify(scene.lines)) {
          throw new Error('Mismatched scene ' + item.id)
        }
        sceneIds.add(item.id)
        for (const line of lines) check(line.id, line.spokenText)
        break
      }
      default: throw new Error('Unsupported study block ' + item.kind)
      }
    }
  }
  for (const phrase of lesson.practicePhrases) {
    const spoken = phrase.practiceKind === 'vocab'
      ? phrase.vocabWordSpoken || phrase.vocabWord || phrase.spokenText : phrase.spokenText
    check('practice-' + phrase.id, spoken)
  }
  for (const question of lesson.situationalQuestions) {
    const key = 'quiz-' + question.id
    if (!clips[key]) throw new Error('Missing situational prompt ' + key)
  }
  return sceneIds.size
}

async function exportCourses(orientation) {
  const manifest = await readJSON('public/social-fluency/manifest.json')
  const learning = [...orientation.lessons]
  const strong = { schemaVersion: 2, contentVersion: '', lessons: learning }
  const audioAssets = new Set()
  let controls = 0
  let scenes = 0
  for (const unit of manifest.units) {
    for (const subunit of unit.subunits) {
      for (const entry of subunit.lessons) {
        const number = entry.lessonNumber
        const file = 'lesson-' + number + '.json'
        const [lesson, audio] = await Promise.all([
          readJSON('public/social-fluency/lessons/' + file),
          readJSON(recordingRoot + '/index/lesson-' + pad(number, 3) + '.json'),
        ])
        validateAudio(audio, file, audioAssets)
        scenes += validateSocial(lesson, audio, number)
        controls += Object.keys(audio.clips).length
        await write('social/' + file, lesson)
        await write('recordings/lesson-' + pad(number, 3) + '.json', audio)
        learning.push({
          id: pad(number), title: entry.title, titleJa: entry.localizedTitle?.ja ?? entry.title,
          goal: entry.goal, goalJa: entry.localizedGoal?.ja ?? entry.goal, stage: 'social',
          group: unit.title, groupJa: unit.localizedTitle?.ja ?? unit.title, ordinal: orientation.lessons.length + number,
        })
      }
    }
  }
  if (learning.length !== orientation.lessons.length + manifest.totalLessons) throw new Error('Mismatched social lesson count')
  await write('social-catalog.json', manifest)
  await copy('public/social-fluency/search-index.json', 'social-search.json')

  const [{ vocabularyJapanese, vocabularyGroupJapanese }, { countries, placeWords, placePhrases }, { numberGroups }] = await Promise.all([
    vite.ssrLoadModule('/src/web/vocabularySupport.js'),
    vite.ssrLoadModule('/src/web/vocabularyLesson01.js'),
    vite.ssrLoadModule('/src/web/vocabularyLesson02.js'),
  ])
  const topics = await readJSON('src/web/vocabularyTopics.json')
  const { lessons } = await readJSON('src/web/vocabularyOrganized.json')
  const grouped = new Map(lessons.map(item => [item.sourceLesson, item.groups]))
  const vocabulary = []
  for (const item of topics) {
    const topic = item.sourceLesson
    const label = 'vocab-' + pad(topic)
    const index = await readJSON(recordingRoot + '/index/' + label + '.json')
    validateAudio(index, label, audioAssets)
    controls += Object.keys(index.clips).length
    const used = new Set([item.topic, item.topic + '__female', item.topic + '__male'])
    const title = localized(item.topic, item.ja)
    const take = (label, details = {}) => {
      if (used.has(label) || !index.clips[label]) return []
      used.add(label)
      used.add(label + '__female')
      used.add(label + '__male')
      const usageKey = 'usage::' + label
      const usageClip = index.clips[usageKey]
      if (usageClip) {
        used.add(usageKey)
        used.add(usageKey + '__female')
        used.add(usageKey + '__male')
      }
      return [{
        id: 'vocab-' + topic + ':' + label, label,
        ja: details.ja || vocabularyJapanese(label, topic) || undefined,
        note: details.note, cue: details.cue,
        source: 'course/' + index.clips[label][1],
        usageSource: usageClip ? 'course/' + usageClip[1] : undefined,
      }]
    }
    const group = (id, en, ja, entries, note) => {
      const heading = index.clips[en]
      used.add(en)
      used.add(en + '__female')
      used.add(en + '__male')
      return { id, title: localized(en, ja), entries, note, source: heading ? 'course/' + heading[1] : undefined }
    }
    let groups
    if (topic === 1) {
      groups = [
        group('countries', 'Countries and nationalities', '国と国籍', countries.flatMap(country =>
          take(country.country + '. ' + country.nationality, { ja: country.ja + '・' + country.nationalityJa }))),
        group('place', 'Words for places', '場所を表すことば', placeWords.flatMap(entry => take(entry.en, entry))),
        group('questions', 'Asking where someone is from', '出身地を聞く', placePhrases.flatMap(entry => take(entry.en, entry))),
      ]
    } else if (topic === 2) {
      groups = numberGroups.map(entry => group(entry.id, entry.en, entry.ja,
        entry.items.flatMap(card => take(card.term, card)), entry.note))
    } else {
      groups = (grouped.get(topic) ?? []).map((entry, order) =>
        group('group-' + order, entry.title, vocabularyGroupJapanese(topic, order),
          entry.items.flatMap(([term, note]) => take(term, { note }))))
    }
    const remaining = Object.keys(index.clips)
      .filter(k => !k.startsWith('usage::') && !k.endsWith('__female') && !k.endsWith('__male'))
      .flatMap(label => take(label))
    for (const k of Object.keys(index.clips)) {
      if (k.startsWith('usage::') || k.endsWith('__female') || k.endsWith('__male')) used.add(k)
    }
    if (remaining.length) groups.push(group('more', 'More expressions', 'そのほかの表現', remaining))
    if (Object.keys(index.clips).some(label => !used.has(label))) throw new Error('Vocabulary recording missing from ' + label)
    const nonempty = groups.filter(group => group.entries.length > 0)
    const count = nonempty.reduce((total, group) => total + group.entries.length, 0)
    if (!count) throw new Error('Empty vocabulary chapter ' + topic)
    await write('vocabulary/' + label + '.json', {
      id: topic, title, groups: nonempty,
      source: index.clips[item.topic] ? 'course/' + index.clips[item.topic][1] : undefined,
    })
    vocabulary.push({ id: topic, title, count })
  }
  await write('vocabulary-catalog.json', vocabulary)
  await copy('public/assets/landing/artico-social-fluency.png', 'art/conversation.png')
  await copy('public/assets/landing/artico-raw-mechanics.png', 'art/orientation.png')
  await copy('public/assets/greetings/morning.png', 'art/greetings.png')
  await copy('public/assets/greetings/friendly.png', 'art/friendly.png')
  await copy('public/assets/greetings/reunion.png', 'art/reunion.png')

  const files = [...audioAssets]
  for (let start = 0; start < files.length; start += 128) {
    await Promise.all(files.slice(start, start + 128).map(path =>
      copy(recordingRoot + '/' + path, 'audio/course/' + path)))
  }

  // Optional local examples have only ever existed in a few web working copies.
  // The native pronunciation guide can also pronounce example words with AVSpeechSynthesizer.
  const ipaDirectory = 'public/audio/ipa-one-voice'
  const ipaFiles = await readdir(join(root, ipaDirectory)).catch(error => {
    if (error.code === 'ENOENT') return []
    throw error
  })
  await Promise.all(ipaFiles.filter(name => /^[a-z]+\.wav$/.test(name)).map(name =>
    copy(ipaDirectory + '/' + name, 'audio/ipa/' + name)))
  strong.contentVersion = version.digest('hex').slice(0, 16)
  await writeFile(join(generated, 'manifest.json'), JSON.stringify(strong))
  return { social: manifest.totalLessons, vocabulary: vocabulary.length, controls, scenes, audio: files.length }
}

try {
  const orientation = await exportOrientation()
  const courses = await exportCourses(orientation)
  const backup = join(staging, 'previous')
  const previous = await rename(output, backup).then(() => true, error => {
    if (error.code === 'ENOENT') return false
    throw error
  })
  try {
    await rename(generated, output)
  } catch (error) {
    if (previous) await rename(backup, output)
    throw error
  }
  console.log('Artico iOS content', {
    orientation: orientation.lessons.length, tongueTwisters: orientation.twisters,
    tongueTwisterRecordings: orientation.twisterAssets, ...courses,
  })
} finally {
  await vite.close()
  await rm(staging, { recursive: true, force: true })
}
