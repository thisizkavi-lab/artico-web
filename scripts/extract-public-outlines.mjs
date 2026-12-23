#!/usr/bin/env node
/**
 * Extracts real public course outlines (sections, chapter titles, short descriptions,
 * learning goals, and free Lesson 1 preview) from Artico's actual Application Layer
 * course modules into `src/web/publicCourseOutlines.json`.
 *
 * ZERO locked teaching material, exercises, answers, mock tests, or audio are included.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'

const REPO_ROOT = path.resolve(import.meta.dirname, '..')
const OUT_FILE = path.join(REPO_ROOT, 'src/web/publicCourseOutlines.json')

const vite = await createServer({
  root: REPO_ROOT,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

function toList(val) {
  if (Array.isArray(val)) return val
  if (val && typeof val === 'object') return Object.values(val)
  return []
}
function trimText(val, max = 260) {
  const s = String(val || '').replace(/\s+/g, ' ').trim()
  return s.length > max ? s.slice(0, max - 1) + '…' : s
}

try {
  const readingElem = await vite.ssrLoadModule('/src/web/reading/data/elementaryIndex.js')
  const readingInt = await vite.ssrLoadModule('/src/web/reading/data/intermediateData.js')
  const readingAdv = await vite.ssrLoadModule('/src/web/reading/data/advancedData.js')
  const ieltsOverview = await vite.ssrLoadModule('/src/web/ielts/data/overviewCurriculum.js')
  const ieltsListening = await vite.ssrLoadModule('/src/web/ielts/data/listeningCurriculum.js')
  const ieltsReading = await vite.ssrLoadModule('/src/web/ielts/data/readingCurriculum.js')
  const ieltsWriting = await vite.ssrLoadModule('/src/web/ielts/data/writingCurriculum.js')
  const ieltsSpeaking = await vite.ssrLoadModule('/src/web/ielts/data/speakingCurriculum.js')
  const toeicNav = await vite.ssrLoadModule('/src/web/toeic/toeicNavigation.ts')
  const toeicStudy = await vite.ssrLoadModule('/src/web/toeic/study/index.ts')
  const jobs = await vite.ssrLoadModule('/src/web/jobs/curriculum/index.js')
  const pres = await vite.ssrLoadModule('/src/web/presentations/curriculum/index.js')
  const acad = await vite.ssrLoadModule('/src/web/academic/curriculum/index.js')
  const writExpr = await vite.ssrLoadModule('/src/web/writing/expression/expressionData.js')
  const writCreat = await vite.ssrLoadModule('/src/web/writing/creative/creativeData.js')
  const ideas = await vite.ssrLoadModule('/src/web/ideas/curriculum/index.js')
  const ohBook = await vite.ssrLoadModule('/src/web/other-half/ohBookData.js')

  const firstReading = readingElem.ELEMENTARY_STORIES[0]
  const firstToeic = toeicStudy.getStudyLessonById('l1-photo-aspect') || toeicStudy.getStudyLessons('listening')[0]
  const firstIelts = ieltsOverview.OVERVIEW_LESSONS[0]
  const firstJob = jobs.JOBS_LESSONS[0]
  const firstPres = pres.PRESENTATION_LESSONS[0]
  const firstAcad = acad.ACADEMIC_LESSONS[0]
  const firstWrit = writExpr.EXPRESSION_LESSONS[0]
  const firstIdea = ideas.IDEAS_LESSONS[0]
  const ohChapters = ohBook.OH_CHAPTERS || ohBook.CHAPTERS || []
  const firstOh = ohChapters[0]

  const outlines = {
    reading: {
      id: 'reading',
      eyebrow: 'APPLICATION · READING',
      title: 'Reading & Understanding',
      jaTitle: '読解・理解',
      summary: 'Read illustrated picture books, everyday documents, and classic literature with built-in vocabulary glosses.',
      jaSummary: '絵本、暮らしの中の文書、名作文学を語彙サポート付きで読み解きます。',
      freeRoute: `#/application/reading/elementary/${firstReading.id}`,
      freeLessonId: firstReading.id,
      freePreview: {
        kind: 'reading',
        id: firstReading.id,
        title: firstReading.title,
        jaTitle: firstReading.jaTitle || '',
        subtitle: firstReading.subtitle || '',
        bandLabel: firstReading.bandLabel || '',
        readingMinutes: firstReading.readingMinutes || 3,
        grammarFocus: firstReading.grammarFocus || '',
        pages: (firstReading.pages || []).map(p => ({
          heading: p.heading || '',
          text: p.text || p.body || '',
          ja: p.ja || '',
        })),
      },
      sections: [
        {
          id: 'elementary',
          title: 'Elementary · Illustrated Stories',
          jaTitle: '初級・絵本と短い物語',
          description: '14 graded picture books from 100 to 1,000 headwords.',
          items: readingElem.ELEMENTARY_STORIES.map((s, idx) => ({
            id: s.id,
            number: String(idx + 1).padStart(2, '0'),
            title: s.title,
            jaTitle: s.jaTitle || '',
            description: trimText(s.subtitle || s.bandLabel || ''),
            href: `#/application/reading/elementary/${s.id}`,
            free: idx === 0,
          })),
        },
        {
          id: 'intermediate',
          title: 'Intermediate · Everyday & Media Texts',
          jaTitle: '中級・日常文書とメディア',
          description: '14 authentic emails, articles, workplace notes, and essays.',
          items: readingInt.INTERMEDIATE_ITEMS.map((s, idx) => ({
            id: s.id,
            number: String(idx + 1).padStart(2, '0'),
            title: s.title,
            jaTitle: s.jaTitle || '',
            description: trimText(s.subtitle || s.category || ''),
            href: `#/application/reading/intermediate/${s.id}`,
            free: false,
          })),
        },
        {
          id: 'advanced',
          title: 'Advanced · Literature & Ideas',
          jaTitle: '上級・文学と思想',
          description: '11 unabridged literary works and essays with commentary.',
          items: readingAdv.ADVANCED_WORKS.map((s, idx) => ({
            id: s.id,
            number: String(idx + 1).padStart(2, '0'),
            title: s.title,
            jaTitle: s.jaTitle || '',
            description: trimText(s.author ? `${s.author}${s.subtitle ? ' · ' + s.subtitle : ''}` : s.subtitle || ''),
            href: `#/application/reading/advanced/${s.id}`,
            free: false,
          })),
        },
      ],
    },

    ielts: {
      id: 'ielts',
      eyebrow: 'ENGLISH TESTS · IELTS',
      title: 'IELTS',
      jaTitle: 'IELTS対策',
      summary: 'Everything about IELTS, four skill tracks (Listening, Reading, Writing, Speaking), 3D examiner studio, and 25 timed mock tests.',
      jaSummary: '試験の全体像、4技能の集中学習、面接スタジオ、25回分の模擬試験でIELTSに備えます。',
      freeRoute: '#/application/tests/ielts/overview/study?part=1',
      freeLessonId: 'overview:1',
      freePreview: {
        kind: 'lesson',
        id: firstIelts?.id || 'overview-1',
        title: firstIelts?.title || 'Everything about IELTS - Format & Band Scoring',
        subtitle: trimText(firstIelts?.subtitle || firstIelts?.summary || 'Understand Academic vs General Training, how the 0–9 band score works, and how to plan your preparation.', 400),
        highlights: toList(firstIelts?.keyPoints || firstIelts?.objectives || [
          'Four sections: Listening (30 min), Reading (60 min), Writing (60 min), Speaking (11–14 min).',
          'Overall band score is the average of the four skills rounded to the nearest 0.5.',
          'Listening and Speaking are identical in Academic and General Training; Reading and Writing differ by test type.',
          'Use guided walkthroughs first to learn each task type before taking timed full-length simulated tests.',
        ]).slice(0, 8),
      },
      sections: [
        {
          id: 'overview',
          title: 'Everything about IELTS',
          jaTitle: 'IELTSの基本',
          description: 'Test format, band descriptors, Academic vs General Training, and study strategy.',
          items: (ieltsOverview.OVERVIEW_LESSONS || []).map((l, idx) => ({
            id: l.id || `overview-${idx + 1}`,
            number: String(idx + 1).padStart(2, '0'),
            title: l.title || `Part ${idx + 1}`,
            description: trimText(l.subtitle || l.summary || ''),
            href: `#/application/tests/ielts/overview/study?part=${idx + 1}`,
            free: idx === 0,
          })),
        },
        {
          id: 'listening',
          title: 'Listening',
          jaTitle: 'リスニング',
          description: 'Parts 1–4 strategies, distractors, signposting, and audio drills.',
          items: (ieltsListening.LISTENING_LESSONS || []).map((l, idx) => ({
            id: l.id,
            number: String(idx + 1).padStart(2, '0'),
            title: l.title,
            description: trimText(l.subtitle || l.summary || ''),
            href: `#/application/tests/ielts/listening/study?unit=${encodeURIComponent(l.id)}`,
            free: false,
          })),
        },
        {
          id: 'reading',
          title: 'Reading',
          jaTitle: 'リーディング',
          description: 'True/False/Not Given, matching headings, inference, and 60-minute pacing.',
          items: (ieltsReading.READING_LESSONS || []).map((l, idx) => ({
            id: l.id,
            number: String(idx + 1).padStart(2, '0'),
            title: l.title,
            description: trimText(l.subtitle || l.summary || ''),
            href: `#/application/tests/ielts/reading/study?unit=${encodeURIComponent(l.id)}`,
            free: false,
          })),
        },
        {
          id: 'writing',
          title: 'Writing',
          jaTitle: 'ライティング',
          description: 'Task 1 data & letters, Task 2 essays, band 7–9 coherence and lexis.',
          items: (ieltsWriting.WRITING_LESSONS || []).map((l, idx) => ({
            id: l.id,
            number: String(idx + 1).padStart(2, '0'),
            title: l.title,
            description: trimText(l.subtitle || l.summary || ''),
            href: `#/application/tests/ielts/writing/study?unit=${encodeURIComponent(l.id)}`,
            free: false,
          })),
        },
        {
          id: 'speaking',
          title: 'Speaking & Mock Tests',
          jaTitle: 'スピーキング・模試',
          description: 'Parts 1–3 interview coaching, 3D examiner practice, and 25 full mock tests.',
          items: [
            ...(ieltsSpeaking.SPEAKING_LESSONS || []).map((l, idx) => ({
              id: l.id,
              number: String(idx + 1).padStart(2, '0'),
              title: l.title,
              description: trimText(l.subtitle || l.summary || ''),
              href: `#/application/tests/ielts/speaking/study?unit=${encodeURIComponent(l.id)}`,
              free: false,
            })),
            {
              id: 'mock-tests',
              number: 'M',
              title: 'Guided & 25 Simulated Full Mock Tests',
              description: 'Full timed 4-skill IELTS tests with audio and model evaluations.',
              href: '#/application/tests/ielts/mock/practice',
              free: false,
            },
          ],
        },
      ],
    },

    toeic: {
      id: 'toeic',
      eyebrow: 'ENGLISH TESTS · TOEIC',
      title: 'TOEIC Listening & Reading',
      jaTitle: 'TOEIC L&R対策',
      summary: 'Complete 7-part TOEIC L&R curriculum, connected-speech & grammar mastery, part drills, and full 200-question timed mock tests.',
      jaSummary: 'Part 1〜7の戦略、リスニング音声変化、速読文法、200問模試でスコアアップを目指します。',
      freeRoute: toeicNav.toeicHash('listening', { mode: 'study', lesson: firstToeic.id }),
      freeLessonId: firstToeic.id,
      freePreview: {
        kind: 'lesson',
        id: firstToeic.id,
        title: firstToeic.title || 'Active Action vs. Stative State & the "is being" Empty-Scene Trap',
        subtitle: trimText(firstToeic.subtitle || firstToeic.summary || firstToeic.goal || '', 400),
        highlights: toList(firstToeic.principles || firstToeic.keyTakeaways || firstToeic.objectives || firstToeic.rules || [
          'Classify every Part 1 photograph within 1 second (1 person, multiple people, or 0 people) before the audio starts.',
          'Distinguish dynamic putting on / being arranged from static wearing / have been arranged.',
          'Listen for hypernym workplace nouns such as equipment, produce, merchandise, and vessels.',
        ]).map(x => (typeof x === 'string' ? x : x?.title || x?.point || x?.en || '')).filter(Boolean).slice(0, 8),
      },
      sections: [
        {
          id: 'toeic-listening',
          title: 'Listening · Parts 1–4',
          jaTitle: 'リスニング（Part 1–4）',
          description: 'Photographs, Question-Response, Conversations, and Talks.',
          items: toeicStudy.getStudyLessons('listening').map((l, idx) => ({
            id: l.id,
            number: String(idx + 1).padStart(2, '0'),
            title: l.title,
            description: trimText(l.subtitle || l.summary || ''),
            href: toeicNav.toeicHash('listening', { mode: 'study', lesson: l.id }),
            free: l.id === firstToeic.id,
          })),
        },
        {
          id: 'toeic-reading',
          title: 'Reading · Parts 5–7 & Mock Tests',
          jaTitle: 'リーディング（Part 5–7）・模試',
          description: 'Incomplete sentences, text completion, multi-passage reading, and timed 200-question mocks.',
          items: [
            ...toeicStudy.getStudyLessons('reading').map((l, idx) => ({
              id: l.id,
              number: String(idx + 1).padStart(2, '0'),
              title: l.title,
              description: trimText(l.subtitle || l.summary || ''),
              href: toeicNav.toeicHash('reading', { mode: 'study', lesson: l.id }),
              free: false,
            })),
            {
              id: 'toeic-mocks',
              number: 'M',
              title: 'Full-Length Timed TOEIC Mock Tests',
              description: '200-question Listening & Reading simulated exams with score estimates.',
              href: toeicNav.toeicHash('mocks'),
              free: false,
            },
          ],
        },
      ],
    },

    interviews: {
      id: 'interviews',
      eyebrow: 'APPLICATION · CAREERS',
      title: 'Interviews',
      jaTitle: '面接',
      summary: 'Write a clear résumé, prepare strong STAR stories, and rehearse real English interview answers.',
      jaSummary: '英文レジュメ作成から面接の受け答えまで、実戦的に準備します。',
      freeRoute: `#/application/interviews/lesson/${firstJob.id}`,
      freeLessonId: firstJob.id,
      freePreview: {
        kind: 'lesson',
        id: firstJob.id,
        title: firstJob.title,
        jaTitle: firstJob.jaTitle || '',
        subtitle: trimText(firstJob.subtitle || '', 400),
        highlights: [
          trimText(firstJob.study?.lead || firstJob.study?.overview || firstJob.subtitle || '', 260),
          ...toList(firstJob.study?.keyPoints || firstJob.study?.principles).map(p => typeof p === 'string' ? p : p?.title || p?.heading || '').filter(Boolean),
        ].filter(Boolean).slice(0, 6),
      },
      sections: jobs.JOBS_STAGES.map(stage => ({
        id: stage.id,
        title: stage.title,
        jaTitle: stage.jaTitle || '',
        description: trimText(stage.summary || stage.description || ''),
        items: jobs.getStageLessons(stage.id).map((l, idx) => ({
          id: l.id,
          number: String(l.number || idx + 1).padStart(2, '0'),
          title: l.title,
          jaTitle: l.jaTitle || '',
          description: trimText(l.subtitle || ''),
          href: `#/application/interviews/lesson/${l.id}`,
          free: l.id === firstJob.id,
        })),
      })),
    },

    presentations: {
      id: 'presentations',
      eyebrow: 'APPLICATION · SPEAKING',
      title: 'Presentations & Public Speaking',
      jaTitle: '発表・人前で話す',
      summary: 'Structure a persuasive talk, explain evidence clearly, handle Q&A calmly, and project vocal authority.',
      jaSummary: '伝わる構成、データ説明、質疑応答の英語表現を体系的に学びます。',
      freeRoute: `#/application/presentations/${firstPres.id}/study`,
      freeLessonId: firstPres.id,
      freePreview: {
        kind: 'lesson',
        id: firstPres.id,
        title: firstPres.title,
        jaTitle: firstPres.jaTitle || '',
        subtitle: trimText(firstPres.subtitle || '', 400),
        highlights: [
          trimText(firstPres.study?.overview || firstPres.study?.lead || firstPres.subtitle || '', 260),
          ...toList(firstPres.study?.principles || firstPres.study?.keyPoints).map(p => typeof p === 'string' ? p : p?.title || p?.heading || '').filter(Boolean),
        ].filter(Boolean).slice(0, 6),
      },
      sections: pres.PRESENTATION_MODULES.map(mod => ({
        id: mod.id,
        title: mod.title,
        jaTitle: mod.jaTitle || '',
        description: trimText(mod.summary || mod.description || ''),
        items: pres.getModuleLessons(mod.id).map(l => ({
          id: l.id,
          number: l.id,
          title: l.title,
          jaTitle: l.jaTitle || '',
          description: trimText(l.subtitle || ''),
          href: `#/application/presentations/${l.id}/study`,
          free: l.id === firstPres.id,
        })),
      })),
    },

    academic: {
      id: 'academic',
      eyebrow: 'APPLICATION · ACADEMIC',
      title: 'Academic & Research Writing',
      jaTitle: '学術・研究ライティング',
      summary: 'Master scholarly register, literature synthesis, argument structure, and manuscript revision across 10 parts.',
      jaSummary: '論文の文体、先行研究の整理、論理構成、推敲技術を10部構成で学びます。',
      freeRoute: `#/application/academic/lesson/${firstAcad.id}/study`,
      freeLessonId: firstAcad.id,
      freePreview: {
        kind: 'lesson',
        id: firstAcad.id,
        title: firstAcad.title,
        jaTitle: firstAcad.jaTitle || '',
        subtitle: trimText(firstAcad.subtitle || firstAcad.guidingQuestion || '', 400),
        highlights: toList(firstAcad.pillars || firstAcad.sections).map(p => typeof p === 'string' ? p : p?.title || p?.heading || p?.summary || '').filter(Boolean).slice(0, 6),
      },
      sections: acad.ACADEMIC_PARTS.map(part => ({
        id: part.id,
        title: part.title,
        jaTitle: part.jaTitle || '',
        description: trimText(part.summary || part.description || ''),
        items: acad.getPartLessons(part.id).map(l => ({
          id: l.id,
          number: l.id,
          title: l.title,
          jaTitle: l.jaTitle || '',
          description: trimText(l.subtitle || l.guidingQuestion || ''),
          href: `#/application/academic/lesson/${l.id}/study`,
          free: l.id === firstAcad.id,
        })),
      })),
    },

    writing: {
      id: 'writing',
      eyebrow: 'APPLICATION · WRITING',
      title: 'Writing',
      jaTitle: 'ライティング',
      summary: 'Develop clear everyday expression, craft compelling narratives, and refine drafts across guided workshops.',
      jaSummary: '明快な表現力、ストーリー構成、実践ワークショップで書く力を磨きます。',
      freeRoute: `#/application/writing/expression/${firstWrit.id}/study`,
      freeLessonId: firstWrit.id,
      freePreview: {
        kind: 'lesson',
        id: firstWrit.id,
        title: firstWrit.title,
        jaTitle: firstWrit.jaTitle || '',
        subtitle: trimText(firstWrit.subtitle || firstWrit.guidingQuestion || '', 400),
        highlights: toList(firstWrit.principles || firstWrit.sections).map(p => typeof p === 'string' ? p : p?.title || p?.heading || p?.body || '').filter(Boolean).slice(0, 6),
      },
      sections: [
        {
          id: 'expression',
          title: 'Art of Expression',
          jaTitle: '表現の技術',
          description: '15 lessons on clarity, rhythm, voice, and precision.',
          items: writExpr.EXPRESSION_LESSONS.map(l => ({
            id: l.id,
            number: l.id,
            title: l.title,
            jaTitle: l.jaTitle || '',
            description: trimText(l.subtitle || l.guidingQuestion || ''),
            href: `#/application/writing/expression/${l.id}/study`,
            free: l.id === firstWrit.id,
          })),
        },
        {
          id: 'creative',
          title: 'Creative Writing Craft',
          jaTitle: '創作ライティング',
          description: '20 lessons on scene, character, dialogue, and narrative arc.',
          items: writCreat.CREATIVE_LESSONS.map(l => ({
            id: l.id,
            number: l.id,
            title: l.title,
            jaTitle: l.jaTitle || '',
            description: trimText(l.subtitle || ''),
            href: `#/application/writing/creative/${l.id}/study`,
            free: false,
          })),
        },
      ],
    },

    ideas: {
      id: 'ideas',
      eyebrow: 'APPLICATION · IDEAS',
      title: 'Ideas & Expression',
      jaTitle: 'アイデア・表現',
      summary: 'Build nuanced arguments, explain complex ideas concisely, and practise spontaneous spoken reasoning.',
      jaSummary: '複雑な考えを整理し、説得力を持って英語で語るための30レッスン。',
      freeRoute: `#/application/ideas/lesson/${firstIdea.id}/study`,
      freeLessonId: firstIdea.id,
      freePreview: {
        kind: 'lesson',
        id: firstIdea.id,
        title: firstIdea.title,
        jaTitle: firstIdea.titleJa || '',
        subtitle: trimText(firstIdea.summary || firstIdea.goal || '', 400),
        highlights: toList(firstIdea.principles || firstIdea.frames).map(p => typeof p === 'string' ? p : p?.title || p?.body || '').filter(Boolean).slice(0, 6),
      },
      sections: ideas.IDEAS_PARTS.map(part => ({
        id: part.id,
        title: part.title,
        jaTitle: part.titleJa || '',
        description: trimText(part.summary || part.description || ''),
        items: ideas.IDEAS_LESSONS.filter(l => l.partId === part.id).map(l => ({
          id: l.id,
          number: l.id,
          title: l.title,
          jaTitle: l.titleJa || '',
          description: trimText(l.summary || l.goal || ''),
          href: `#/application/ideas/lesson/${l.id}/study`,
          free: l.id === firstIdea.id,
        })),
      })),
    },

    'other-half': {
      id: 'other-half',
      eyebrow: 'APPLICATION · PRAGMATICS',
      title: 'The Other Half of English',
      jaTitle: '英語のもう半分',
      summary: 'Understand the unwritten social rules, tone, idioms, humor, and register shifts behind everyday English.',
      jaSummary: '教科書には載っていない英語のトーン、ニュアンス、社交のルールを学びます。',
      freeRoute: '#/application/other-half/introduction',
      freeLessonId: 'introduction',
      freePreview: {
        kind: 'lesson',
        id: 'introduction',
        title: firstOh?.title || 'Introduction - What Grammar Never Teaches You',
        subtitle: trimText(firstOh?.subtitle || firstOh?.summary || 'Why two grammatically identical sentences can feel warm in one room and abrupt in another.', 400),
        highlights: [
          'Register, politeness, and indirectness carry half the real meaning of spoken English.',
          'Learn how native speakers soften disagreement, signal closeness, and read unspoken cues.',
          '13 deep chapters covering tone, conversational habits, idioms, slang, and cultural framing.',
        ],
      },
      sections: [
        {
          id: 'chapters',
          title: 'Book Chapters',
          jaTitle: '全13章',
          description: 'Introduction plus 13 chapters on spoken pragmatics and register.',
          items: [
            {
              id: 'introduction',
              number: '00',
              title: 'Introduction · Start Here',
              description: 'Why spoken pragmatics is the other half of real fluency.',
              href: '#/application/other-half/introduction',
              free: true,
            },
            ...ohChapters.map((ch, idx) => ({
              id: String(idx + 1).padStart(2, '0'),
              number: String(idx + 1).padStart(2, '0'),
              title: ch.title || `Chapter ${idx + 1}`,
              description: trimText(ch.subtitle || ch.summary || ''),
              href: `#/application/other-half/${String(idx + 1).padStart(2, '0')}/study`,
              free: false,
            })),
          ],
        },
      ],
    },
  }

  fs.writeFileSync(OUT_FILE, JSON.stringify(outlines, null, 2))
  const sizeKb = (fs.statSync(OUT_FILE).size / 1024).toFixed(1)
  console.log(`Wrote ${OUT_FILE} (${sizeKb} KB) covering ${Object.keys(outlines).length} Application courses`)
} finally {
  await vite.close()
}
