import { ApplicationCourseHeader, CourseLinks } from './ApplicationCourseHeader'
import { useCallback, useEffect, useMemo } from 'react'
import { useLanguage } from './Language.jsx'
import {
  listFreewrites,
  listWritingDraftIds,
  readWritingDraft,
  readWritingMeta,
  writingWordCount,
} from './writingDrafts.js'
import {
  ALL_PROMPT_IDS,
  WRITING_CATEGORIES,
  WRITING_PROMPT_INDEX,
  getPromptMeta,
} from './writing/prompts/taxonomy.js'
import { EXPRESSION_LESSONS, getExpressionLesson } from './writing/expression/expressionData.js'
import { CREATIVE_LESSONS, getCreativeLesson } from './writing/creative/creativeData.js'
import {
  CREATIVE_WORKSHOPS,
  getCreativeWorkshop,
} from './writing/workshops/workshopsData.js'
import WritingLabWorkspace from './writing/WritingLabWorkspace.jsx'
import ExpressionStudio from './writing/expression/ExpressionStudio.jsx'
import CreativeStudio from './writing/creative/CreativeStudio.jsx'
import CreativeWorkshopsStudio from './writing/workshops/CreativeWorkshopsStudio.jsx'
import MyWritingPortfolio from './writing/MyWritingPortfolio.jsx'
import './writing/writing.css'

export { ALL_PROMPT_IDS, WRITING_CATEGORIES, WRITING_PROMPT_INDEX }

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

function setHashPath(hashHref) {
  if (typeof window === 'undefined' || !hashHref) return
  const normalized = hashHref.startsWith('#') ? hashHref : `#${hashHref}`
  if (window.location.hash !== normalized) {
    window.location.hash = normalized
  }
}

function resolveResumeLink(meta, storage, isJa = false) {
  if (!meta || !meta.lastId) return null
  const id = meta.lastId
  const draft = readWritingDraft(storage, id)
  const words = writingWordCount(draft)

  if (meta.lastStream === 'freewrite' || id.startsWith('free-')) {
    const fw = listFreewrites(storage).find((f) => f.id === id)
    if (!fw) return null
    const enTitle = fw.title || meta.lastTitle || 'Freewriting entry'
    const jaTitle = fw.title || meta.lastTitle || '自由執筆エントリー'
    return {
      href: `#/application/writing/portfolio?stream=freewrite&id=${id}`,
      title: isJa ? jaTitle : enTitle,
      jaTitle,
      streamEn: 'Freewriting',
      streamJa: '自由執筆',
      words,
    }
  }

  if (meta.lastStream === 'expression' || id.startsWith('exp-')) {
    if (!draft.trim()) return null
    const lessonId = id.replace(/^exp-/, '')
    const expLesson = getExpressionLesson(lessonId)
    const enTitle = expLesson ? `Expression ${expLesson.id}: ${expLesson.title}` : meta.lastTitle || 'Expression draft'
    const jaTitle = expLesson
      ? `表現 ${expLesson.id}: ${expLesson.jaTitle || expLesson.title}`
      : meta.lastTitle || '表現の下書き'
    return {
      href: `#/application/writing/expression/${lessonId}/practice`,
      title: isJa ? jaTitle : enTitle,
      jaTitle,
      streamEn: 'The Art of Expression',
      streamJa: '表現の技法',
      words,
    }
  }

  if (meta.lastStream === 'creative' || id.startsWith('crv-')) {
    if (!draft.trim()) return null
    const lessonId = id.replace(/^crv-/, '')
    const crvLesson = getCreativeLesson(lessonId)
    const enTitle = crvLesson ? `Creative ${crvLesson.id}: ${crvLesson.title}` : meta.lastTitle || 'Creative draft'
    const jaTitle = crvLesson
      ? `創作 ${crvLesson.id}: ${crvLesson.jaTitle || crvLesson.title}`
      : meta.lastTitle || '創作の下書き'
    return {
      href: `#/application/writing/creative/${lessonId}/practice`,
      title: isJa ? jaTitle : enTitle,
      jaTitle,
      streamEn: 'Creative Writing',
      streamJa: '創作・ストーリーテリング',
      words,
    }
  }

  if (meta.lastStream === 'workshop' || id.startsWith('cw-')) {
    if (!draft.trim()) return null
    const match = id.match(/^cw-(short-story|novel|memoir-cnf)-s(\d+)$/)
    const slug = match ? match[1] : 'short-story'
    const stage = match ? match[2] : '1'
    const workshop = getCreativeWorkshop(slug)
    const stageObj = workshop?.stages?.find((s) => String(s.step) === String(stage))
    const enTitle =
      meta.lastTitle ||
      (workshop
        ? `${workshop.title} (Stage ${stage}${stageObj?.title ? `: ${stageObj.title}` : ''})`
        : `Workshop Stage ${stage}`)
    const jaTitle = workshop
      ? `${workshop.jaTitle || workshop.title} (第${stage}段階${stageObj?.jaTitle ? `: ${stageObj.jaTitle}` : ''})`
      : meta.lastTitle || `創作ワークショップ 第${stage}段階`
    return {
      href: `#/application/writing/workshops?project=${slug}&stage=${stage}`,
      title: isJa ? jaTitle : enTitle,
      jaTitle,
      streamEn: 'Writing workshops',
      streamJa: '創作ワークショップ',
      words,
    }
  }

  const promptMeta = getPromptMeta(id)
  if (!promptMeta || !draft.trim()) return null
  const jaTitle = promptMeta.jaTitle || promptMeta.title
  return {
    href: `#/application/writing/lab?cat=${promptMeta.category}&prompt=${promptMeta.id}`,
    title: isJa ? jaTitle : promptMeta.title,
    jaTitle,
    streamEn: 'Writing Lab',
    streamJa: 'ライティング・ラボ',
    words,
  }
}

function collectHomeStats(storage) {
  const promptDraftIds = listWritingDraftIds(storage, ALL_PROMPT_IDS)
  const perCategoryDrafts = {}
  const perCategoryTotal = {}
  for (const prompt of WRITING_PROMPT_INDEX) {
    perCategoryTotal[prompt.category] = (perCategoryTotal[prompt.category] || 0) + 1
    if (promptDraftIds.has(prompt.id)) {
      perCategoryDrafts[prompt.category] = (perCategoryDrafts[prompt.category] || 0) + 1
    }
  }

  return {
    promptDraftCount: promptDraftIds.size,
    perCategoryDrafts,
    perCategoryTotal,
  }
}

function resolveDocumentTitle(route, isJa) {
  const section = route?.section || 'home'
  if (section === 'lab') {
    const prompt = route?.prompt ? getPromptMeta(route.prompt) : null
    if (prompt) {
      return isJa
        ? `${prompt.jaTitle || prompt.title} | ライティング・ラボ | artico`
        : `${prompt.title} | Writing Lab | artico`
    }
    return isJa ? 'ライティング・ラボ (259テーマ) | artico' : 'Writing Lab (259 Prompts) | artico'
  }
  if (section === 'expression') {
    const lesson = route?.lesson ? getExpressionLesson(route.lesson) : null
    if (lesson) {
      return isJa
        ? `表現 ${lesson.id}: ${lesson.jaTitle || lesson.title} | artico`
        : `Expression ${lesson.id}: ${lesson.title} | artico Writing`
    }
    return isJa ? '表現の技法 (全15レッスン) | artico' : 'The Art of Expression | artico Writing'
  }
  if (section === 'creative') {
    const lesson = route?.lesson ? getCreativeLesson(route.lesson) : null
    if (lesson) {
      return isJa
        ? `創作 ${lesson.id}: ${lesson.jaTitle || lesson.title} | artico`
        : `Creative ${lesson.id}: ${lesson.title} | artico Writing`
    }
    return isJa
      ? '創作・ストーリーテリング (全20レッスン) | artico'
      : 'Creative Writing & Storytelling | artico Writing'
  }
  if (section === 'workshops') {
    const ws = route?.project ? getCreativeWorkshop(route.project) : null
    if (ws) {
      return isJa
        ? `${ws.jaTitle || ws.title} | artico`
        : `${ws.title} | artico Writing Workshops`
    }
    return isJa
      ? '創作ワークショップ | artico'
      : 'Writing Workshops | artico Writing'
  }
  if (section === 'portfolio') {
    return isJa ? '自分の作品集 | artico' : 'My Writing | artico'
  }
  return isJa ? 'ライティング | artico' : 'Writing | artico'
}

function WritingHomeHub({ isJa }) {
  const tx = (en, ja) => (isJa ? ja : en)
  const storage = getSafeStorage()
  const stats = useMemo(() => collectHomeStats(storage), [storage])
  const resume = useMemo(() => {
    const meta = readWritingMeta(storage)
    return resolveResumeLink(meta, storage, isJa)
  }, [storage, isJa])

  return (
    <div className="wr2-page ac-home">
      <ApplicationCourseHeader
        trackId="writing"
        primary={
          resume
            ? { href: resume.href, label: tx('Continue writing', '続きを書く') }
            : { href: '#/application/writing/lab', label: tx('Choose a writing prompt', 'テーマを選んで書く') }
        }
        secondary={{ href: '#/application/writing/portfolio', label: tx('My Writing', '自分の作品集') }}
        detail={
          resume &&
          `${resume.title} · ${resume.words}${isJa ? '語' : resume.words === 1 ? ' word' : ' words'}`
        }
      />

      <CourseLinks
        title={tx('Writing spaces', '書く・学ぶ')}
        items={[
          {
            href: '#/application/writing/lab',
            title: tx('Writing Lab', 'ライティング・ラボ'),
            description: tx(
              'Choose a topic and write on a clean page with optional vocabulary, worksheets, and examples.',
              'テーマを選び、必要なときだけ語彙や思考シートを開いて書き進めます。',
            ),
            detail: tx(`${WRITING_PROMPT_INDEX.length} prompts`, `${WRITING_PROMPT_INDEX.length}テーマ`),
          },
          {
            href: '#/application/writing/expression',
            title: tx('The Art of Expression', '表現の技法'),
            description: tx(
              'Work on the voice, rhythm, and precision of a sentence.',
              '一文の声、リズム、言葉の精度を磨きます。',
            ),
            detail: tx(`${EXPRESSION_LESSONS.length} lessons`, `${EXPRESSION_LESSONS.length}レッスン`),
          },
          {
            href: '#/application/writing/creative',
            title: tx('Creative Writing & Storytelling', '創作とストーリーテリング'),
            description: tx(
              'Build characters, shape scenes, and revise a story.',
              '登場人物や場面を描き、物語として推敲します。',
            ),
            detail: tx(`${CREATIVE_LESSONS.length} lessons`, `${CREATIVE_LESSONS.length}レッスン`),
          },
          {
            href: '#/application/writing/workshops',
            title: tx('Writing workshops', '創作ワークショップ'),
            description: tx(
              'Take a longer project from an opening idea to a finished draft.',
              '着想から完成稿まで、一つの作品にじっくり取り組みます。',
            ),
            detail: tx(`${CREATIVE_WORKSHOPS.length} projects`, `${CREATIVE_WORKSHOPS.length}作品`),
          },
          {
            href: '#/application/writing/portfolio?stream=freewrite',
            title: tx('Freewriting', '自由に書く'),
            description: tx(
              'Open a blank page for a piece of your own or revisit an earlier draft.',
              '真っ白なページで自由に書き始めたり、書きかけの作品に戻ったりできます。',
            ),
          },
          ...(stats.promptDraftCount
            ? [
                {
                  href: '#/application/writing/lab?cat=drafts',
                  title: tx('My prompt drafts', 'テーマ別の下書き'),
                  detail: tx(`${stats.promptDraftCount} drafts`, `${stats.promptDraftCount}件`),
                },
              ]
            : []),
        ]}
      />

      <details className="ac-options wr2-topic-section">
        <summary>{tx(`Browse ${WRITING_PROMPT_INDEX.length} prompts by topic`, `テーマから選ぶ（全${WRITING_PROMPT_INDEX.length}問）`)}</summary>
        <div className="wr2-topic-head">
          <a href="#/application/writing/lab?cat=all" className="wr2-text-link">
            {tx(`All ${WRITING_PROMPT_INDEX.length} prompts`, `全${WRITING_PROMPT_INDEX.length}テーマを見る`)}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="wr2-topic-index">
          {WRITING_CATEGORIES.map((cat, idx) => {
            const count = stats.perCategoryTotal[cat.id] || 0
            const drafted = stats.perCategoryDrafts[cat.id] || 0
            return (
              <a
                key={cat.id}
                href={`#/application/writing/lab?cat=${cat.id}`}
                className="wr2-topic-row"
              >
                <span className="wr2-topic-main">
                  <span className="wr2-topic-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="wr2-topic-copy">
                    <strong className="wr2-topic-title">{isJa ? cat.jaTitle : cat.title}</strong>
                    <span className="wr2-topic-tagline">{isJa ? cat.jaTagline : cat.tagline}</span>
                  </span>
                </span>
                <span className="wr2-topic-meta">
                  <span>
                    {drafted > 0
                      ? isJa
                        ? `${drafted}/${count}件`
                        : `${drafted}/${count}`
                      : isJa
                        ? `${count}問`
                        : `${count}`}
                  </span>
                  <span className="wr2-topic-arrow" aria-hidden="true">→</span>
                </span>
              </a>
            )
          })}
        </div>
      </details>
    </div>
  )
}

export default function WritingStudio({ route = { section: 'home' } } = {}) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const section = route?.section || 'home'

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = resolveDocumentTitle(route, isJa)
    }
  }, [route, isJa])

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [section, route?.lesson, route?.mode])

  const handleNavigate = useCallback((href) => {
    setHashPath(href)
  }, [])

  const handleSelectPrompt = useCallback(
    (cat, promptId) => {
      const query = new URLSearchParams()
      if (cat && /^(?:all|drafts|t(?:0[1-9]|1[0-3]))$/.test(cat)) query.set('cat', cat)
      if (promptId && /^(?:c(?:0[1-9]|1[0-4])|x(?:0[1-9]|1[0-2]))-\d{3}$/.test(promptId)) {
        query.set('prompt', promptId)
      }
      const qs = query.toString()
      const nextHash = `#/application/writing/lab${qs ? `?${qs}` : ''}`
      if (typeof window !== 'undefined' && typeof window.history?.replaceState === 'function') {
        window.history.replaceState(null, '', nextHash)
      } else {
        setHashPath(nextHash)
      }
      if (typeof document !== 'undefined') {
        document.title = resolveDocumentTitle({ section: 'lab', cat, prompt: promptId }, isJa)
      }
    },
    [isJa],
  )

  const handleSelectProject = useCallback(
    (projectSlug, stageNum) => {
      const query = new URLSearchParams()
      if (projectSlug) query.set('project', projectSlug)
      if (stageNum) query.set('stage', String(stageNum))
      const qs = query.toString()
      const nextHash = `#/application/writing/workshops${qs ? `?${qs}` : ''}`
      if (typeof window !== 'undefined' && typeof window.history?.replaceState === 'function') {
        window.history.replaceState(null, '', nextHash)
      } else {
        setHashPath(nextHash)
      }
      if (typeof document !== 'undefined') {
        document.title = resolveDocumentTitle(
          { section: 'workshops', project: projectSlug, stage: String(stageNum || '') },
          isJa,
        )
      }
    },
    [isJa],
  )

  if (section === 'lab') {
    return (
      <WritingLabWorkspace
        initialCat={route.cat}
        initialPromptId={route.prompt}
        onSelectPrompt={handleSelectPrompt}
      />
    )
  }

  if (section === 'expression') {
    return (
      <ExpressionStudio
        activeLessonId={route.lesson}
        mode={route.mode || 'study'}
        onNavigate={handleNavigate}
      />
    )
  }

  if (section === 'creative') {
    return (
      <CreativeStudio
        activeLessonId={route.lesson}
        mode={route.mode || 'study'}
        onNavigate={handleNavigate}
      />
    )
  }

  if (section === 'workshops') {
    return (
      <CreativeWorkshopsStudio
        initialProject={route.project}
        initialStage={route.stage}
        onSelectProject={handleSelectProject}
      />
    )
  }

  if (section === 'portfolio') {
    return (
      <MyWritingPortfolio
        initialStream={route.stream}
        initialDraftId={route.draftId || route.id}
        onNavigate={handleNavigate}
      />
    )
  }

  return <WritingHomeHub isJa={isJa} />
}
