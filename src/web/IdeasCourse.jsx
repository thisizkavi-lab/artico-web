import { ApplicationCourseHeader, CourseLinks, CourseOutline, CoursePlan } from './ApplicationCourseHeader'
import { useMemo } from 'react'
import { useLanguage } from './Language'
import {
  IDEAS_PARTS,
  IDEAS_LESSONS,
  ideasLesson,
  ideasPath,
} from './ideas/curriculum/index.js'
import { INCUBATOR_STAGES } from './ideas/languageData.js'
import { useIdeasWorkbook } from './ideas/ideasStorage.js'
import IdeasLessonStudio from './ideas/IdeasLessonStudio.jsx'
import IdeasLabIncubator from './ideas/IdeasLabIncubator.jsx'
import IdeasSpokenStudio from './ideas/IdeasSpokenStudio.jsx'
import IdeasLanguageStudio from './ideas/IdeasLanguageStudio.jsx'
import IdeasThinkersArchive from './ideas/IdeasThinkersArchive.jsx'
import './ideas/ideas.css'

function CourseTopBar({ activeSection, ja }) {
  const navItems = [
    {
      id: 'curriculum',
      href: '#/application/ideas',
      label: ja ? 'カリキュラム (30)' : 'Curriculum (30)',
    },
    {
      id: 'lab',
      href: '#/application/ideas/lab',
      label: ja ? 'アイデア・ラボ' : 'Ideas Lab',
    },
    {
      id: 'speak',
      href: '#/application/ideas/speak',
      label: ja ? '即興発話スタジオ' : 'Spoken Studio',
    },
    {
      id: 'language',
      href: '#/application/ideas/language',
      label: ja ? '思考の英語表現' : 'Clear Language',
    },
    {
      id: 'thinkers',
      href: '#/application/ideas/thinkers',
      label: ja ? '思想家と対談 (36)' : 'Thinkers (36)',
    },
  ]

  return (
    <nav
      className="id2-subnav"
      aria-label={ja ? 'Ideas & Expression のセクション移動' : 'Ideas & Expression workspaces'}
    >
      {navItems.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className={`id2-nav-pill${activeSection === item.id ? ' is-active' : ''}`}
          aria-current={activeSection === item.id ? 'page' : undefined}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

function IdeasHub({ defaultMode, store, ja }) {
  const tx = (en, jp) => (ja ? jp : en)

  const completedTaskSet = store.state.completed || {}
  const needsPractice = (lesson) => (lesson.tasks || []).some((task) => !completedTaskSet[task.id])
  const visited = store.state.visitedLessons || {}
  const nextLesson =
    IDEAS_LESSONS.find((lesson) => visited[lesson.id] && needsPractice(lesson)) ||
    IDEAS_LESSONS.find(needsPractice)
  const startLabel = !nextLesson
    ? tx('Review lessons', 'レッスンを復習する')
    : visited[nextLesson.id]
      ? tx(`Resume lesson ${Number(nextLesson.id)}`, `レッスン${Number(nextLesson.id)}の続きへ`)
      : tx(`Start lesson ${Number(nextLesson.id)}`, `レッスン${Number(nextLesson.id)}を始める`)

  const lessonById = useMemo(
    () => Object.fromEntries(IDEAS_LESSONS.map((lesson) => [lesson.id, lesson])),
    [],
  )

  const activeIdea = useMemo(() => {
    const list = store.state.ideas || []
    if (!list.length) return null
    return list.find((entry) => entry.id === store.state.activeIdeaId) || list[0]
  }, [store.state.ideas, store.state.activeIdeaId])

  const activeIdeaExploredCount = useMemo(() => {
    if (!activeIdea) return 0
    const stagesObj =
      activeIdea.stages && typeof activeIdea.stages === 'object' ? activeIdea.stages : {}
    return INCUBATOR_STAGES.filter((stage) => {
      const stageRecord = stagesObj[stage.id]
      return (
        stageRecord &&
        typeof stageRecord === 'object' &&
        stageRecord.status !== 'skipped' &&
        typeof stageRecord.content === 'string' &&
        stageRecord.content.trim().length > 0
      )
    }).length
  }, [activeIdea])

  return (
    <>
      <ApplicationCourseHeader
        trackId="ideas"
        primary={{ href: '#' + ideasPath(nextLesson?.id || '01', 'study'), label: startLabel }}
        detail={ja ? nextLesson?.titleJa || nextLesson?.title : nextLesson?.title}
      />

      {activeIdea && (
        <section
          className="id2-active-thread-bar"
          aria-label={tx('Active idea in laboratory', '進行中のアイデア')}
        >
          <div className="id2-active-thread-copy">
            <span className="id2-kicker">
              {tx('In your Ideas Laboratory', 'アイデア・ラボで進行中')}
            </span>
            <p className="id2-active-thread-title">
              <strong>{activeIdea.title || tx('Untitled idea', '無題のアイデア')}</strong>{' '}
              <span className="id2-muted">
                ({activeIdeaExploredCount}/{INCUBATOR_STAGES.length}{' '}
                {tx('stages drafted', 'ステージ記述済み')})
              </span>
            </p>
          </div>
          <div className="id2-btn-row">
            <a
              href={`#/application/ideas/lab?idea=${encodeURIComponent(activeIdea.id)}`}
              className="id2-btn id2-btn-primary id2-btn-sm"
            >
              {tx('Continue developing →', '続きを展開する →')}
            </a>
            <a
              href={`#/application/ideas/speak?idea=${encodeURIComponent(activeIdea.id)}`}
              className="id2-btn id2-btn-sm"
            >
              {tx('Explain aloud', '声に出して試す')}
            </a>
          </div>
        </section>
      )}

      <CoursePlan>
        <CourseOutline
          title={tx('Course outline', 'カリキュラム')}
          detail={tx(
            `${IDEAS_PARTS.length} parts · ${IDEAS_LESSONS.length} lessons`,
            `全${IDEAS_PARTS.length}部・${IDEAS_LESSONS.length}レッスン`,
          )}
          groups={IDEAS_PARTS.map((part) => ({
            id: part.id,
            title: ja ? part.titleJa : part.title,
            open: part.lessonIds.includes(nextLesson?.id || '01'),
            description: ja ? part.subtitleJa : part.subtitle,
            detail: tx(`${part.lessonIds.length} lessons`, `${part.lessonIds.length}課`),
            items: part.lessonIds
              .map((id) => lessonById[id])
              .filter(Boolean)
              .map((lesson) => ({
                number: lesson.id,
                title: ja ? lesson.titleJa || lesson.title : lesson.title,
                description: ja ? lesson.summaryJa || lesson.summary : lesson.summary,
                detail: [
                  tx(`${lesson.estimatedMinutes} min`, `${lesson.estimatedMinutes}分`),
                  lesson.tasks?.length && !needsPractice(lesson)
                    ? tx('Reviewed', '演習済み')
                    : visited[lesson.id] && tx('Opened', '閲覧済み'),
                ]
                  .filter(Boolean)
                  .join(' · '),
                href: '#' + ideasPath(lesson.id, defaultMode),
                secondary: {
                  href: '#' + ideasPath(lesson.id, defaultMode === 'practice' ? 'study' : 'practice'),
                  label: defaultMode === 'practice' ? tx('Study', '学習') : tx('Practice', '実践'),
                },
              })),
          }))}
        />
        <CourseLinks
          id="ideas-tools" title={tx('Studios and references', '思考の練習と参考資料')}
          items={[
            {
              href: '#/application/ideas/lab',
              title: tx('The Ideas Laboratory', 'アイデア・ラボ'),
              description: tx(
                'Develop a question of your own from a first hunch to a considered argument.',
                '自分の問いを出発点に、直感を筋の通った考えへ育てます。',
              ),
            },
            {
              href: '#/application/ideas/speak',
              title: tx('Spontaneous Spoken Studio', '即興発話スタジオ'),
              description: tx(
                'Think aloud, listen back, and try a clearer version.',
                '考えを声に出し、聞き返して言葉を磨きます。',
              ),
            },
            {
              href: '#/application/ideas/language',
              title: tx('Language of Clear Thought', '考えを伝える英語表現'),
              description: tx(
                'Find words for a distinction, an objection, or a change of mind.',
                '区別や反論、考えの変化を伝える言い回しを探します。',
              ),
            },
            {
              href: '#/application/ideas/thinkers',
              title: tx('Thinkers and interviews', '思想家とインタビュー'),
              description: tx(
                'Listen to how speakers question, explain, and revise their ideas.',
                '実際の対談から、問い方、説明の仕方、考え直し方を学びます。',
              ),
            },
          ]}
        />
      </CoursePlan>

      <p
        className={`id2-save-status${store.status === 'unavailable' ? ' is-warning' : ''}`}
        role="status"
      >
        {store.status === 'unavailable'
          ? tx(
              'Browser storage is unavailable right now. Copy or export your Ideas Lab notes before leaving this page.',
              'このブラウザでは端末保存が利用できません。ページを離れる前にメモをコピーまたは書き出してください。',
            )
          : tx(
              'Lesson drafts, self-checks, and Ideas Lab threads save locally on this device. Voice recordings remain in this browser tab until downloaded.',
              'レッスンの下書き・自己点検・アイデア・ラボの記録はこの端末内にのみ保存されます。音声録音はダウンロードするまでタブ内に保持されます。',
            )}
      </p>
    </>
  )
}

export default function IdeasCourse({ route }) {
  const { language } = useLanguage()
  const ja = language === 'ja'
  const store = useIdeasWorkbook()

  const section = route?.section
  const lesson = route?.lesson && route.lesson !== 'home' ? ideasLesson(route.lesson) : null
  const mode = route?.mode === 'practice' ? 'practice' : 'study'

  const activeSection = section || 'curriculum'
  const isHome = !lesson && !['lab', 'speak', 'language', 'thinkers'].includes(section)

  return (
    <div className={`aw-page id2-page${isHome ? ' ac-home' : ''}`}>
      {!isHome && <CourseTopBar activeSection={activeSection} ja={ja} />}

      {section === 'lab' ? (
        <IdeasLabIncubator store={store} />
      ) : section === 'speak' ? (
        <IdeasSpokenStudio store={store} />
      ) : section === 'language' ? (
        <IdeasLanguageStudio />
      ) : section === 'thinkers' ? (
        <IdeasThinkersArchive store={store} />
      ) : lesson ? (
        <IdeasLessonStudio
          key={lesson.id}
          lesson={lesson}
          mode={mode}
          taskId={route?.task}
          store={store}
        />
      ) : (
        <IdeasHub defaultMode={mode} store={store} ja={ja} />
      )}
    </div>
  )
}
