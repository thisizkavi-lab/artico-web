import { applicationTrack } from './applicationTracks'
import { ieltsArea, ieltsPath } from './ieltsNavigation'
import { parseRoute } from './learning'
import { findSocialLessonMeta } from './social-fluency/catalog'
import { socialChapterTitle } from './social-fluency/navigationLabels'
import { selfAssessmentCopy } from './selfAssessmentModel'
import { getGuideCopy } from './guide/guideCopy'

export function breadcrumbItems(route, { t = value => value, language = 'en', activeLanguage = language, foundationTitle, stageTitle } = {}) {
  const ja = language === 'ja'
  const learn = { label:t('Learn'), href:'#/courses' }
  const application = { label:ja ? '実践' : t('Application'), href:'#/courses?application' }
  let items
  if (route.page === 'application') {
    items = [learn, application]
    if (route.id) items.push({ label:ja ? applicationTrack(route.id)?.ja || route.id : t(applicationTrack(route.id)?.en || route.id), href:'#/application/' + route.id })
    if (route.exam) {
      items.push({ label:route.exam === 'ielts' ? 'IELTS' : 'TOEIC', href:route.exam === 'ielts' ? '#' + ieltsPath('home', 'study') : '#/application/tests/toeic/home' })
      if (route.area && route.area !== 'home') items.push({ label:(route.exam === 'ielts' ? ieltsArea(route.area)?.title : { overview:'Everything about TOEIC', listening:'Listening', reading:'Reading', mocks:'Mock Tests' }[route.area]) || route.area, href:`#/application/tests/${route.exam}/${route.area}${route.exam === 'ielts' ? '/' + route.view : ''}` })
      if (route.exam === 'toeic' && (route.lesson || route.task || route.form || route.part !== undefined)) {
        if (route.part !== undefined && !route.form) {
          const partLabel =
            route.part === 0
              ? route.area === 'reading'
                ? (ja ? 'リーディングの基本' : 'About Reading')
                : (ja ? 'リスニングの基本' : 'About Listening')
              : `Part ${route.part}`
          items.push({
            label: partLabel,
            href: `#/application/tests/toeic/${route.area}?part=${route.part}`,
          })
        }
        if (route.form || route.task || route.lesson) {
          const subLabel = route.form === 'guided-walkthrough'
            ? (ja ? 'ガイド付き模試' : 'Guided Test')
            : route.form
              ? (ja ? '模試' : 'Mock Exam')
              : route.task === 'review'
                ? (ja ? '間違いノート' : 'Review')
                : route.task
                  ? (ja ? '実践演習' : 'Practice')
                  : (ja ? '学習レッスン' : 'Study Lesson')
          items.push({ label: subLabel, href: '#' + route.path })
        }
      } else if (route.task) {
        items.push({ label:t('Practice'), href:'#' + route.path })
      } else if (route.exam === 'ielts' && ['listening', 'reading', 'writing', 'speaking'].includes(route.area) && route.part) {
        const prefix = route.area === 'writing' ? 'Task' : route.area === 'reading' ? (route.track === 'gt' ? 'Section' : 'Passage') : 'Part'
        items.push({ label: `${prefix} ${route.part}`, href: `#/application/tests/ielts/${route.area}/${route.view}?part=${route.part}${route.track ? `&track=${route.track}` : ''}` })
      } else if (route.exam === 'ielts' && (route.unit || route.lesson)) {
        items.push({ label: t('Lesson'), href: '#' + route.path })
      } else if (route.exam === 'ielts' && route.set) {
        const simMatch = route.area === 'simulation' && String(route.set).match(/^sim-(\d+)$/)
        const label =
          route.area === 'simulation'
            ? simMatch
              ? `Simulated Test ${Number(simMatch[1])}`
              : 'Simulated Test'
            : 'Guided Walkthrough'
        items.push({ label, href: '#' + route.path })
      } else if (route.exam === 'ielts' && route.form) {
        items.push({ label: 'CD-IELTS Exam', href: '#' + route.path })
      }
    } else if (route.id === 'interviews' && route.section && route.section !== 'home') {
      const sectionLabels = {
        questions: ja ? '面接の質問' : 'Interview questions',
        space: ja ? 'マイスペース' : 'My Space',
        practice: ja ? '面接練習' : 'Interview practice',
        studio: ja ? 'リハーサルスタジオ' : 'Rehearsal Studio',
        curriculum: ja ? 'カリキュラム' : 'Curriculum',
        resume: ja ? 'レジュメ・CVスタジオ' : 'Resume & CV Studio',
        'cover-letter': ja ? 'カバーレタースタジオ' : 'Cover Letter Studio',
        stories: ja ? '経験ストーリーバンク' : 'Story Bank',
        mock: ja ? '模擬面接シミュレーター' : 'Mock Interview',
      }
      items.push({ label: sectionLabels[route.section] || route.section, href: `#/application/interviews/${route.section}` })
      if (route.lesson) items.push({ label: route.mode === 'practice' ? (ja ? '実践演習' : 'Practice') : (ja ? '学習' : 'Study'), href: '#' + route.path })
    } else if (route.id === 'presentations' && route.lesson) {
      const presLabels = {
        guide: ja ? '動画・研究ソース一覧' : 'Video & Research Registry',
        registry: ja ? '動画・研究ソース一覧' : 'Video & Research Registry',
        cases: ja ? '実践ケーススタディ' : 'End-to-End Case Studies',
        blueprint: ja ? '発表設計ワークショップ' : 'Presentation Workshop',
      }
      if (presLabels[route.lesson]) {
        items.push({ label: presLabels[route.lesson], href: '#' + route.path })
      } else {
        items.push({
          label: ja ? `レッスン ${route.lesson}` : `Lesson ${route.lesson}`,
          href: `#/application/presentations/${route.lesson}/study`,
        })
        if (route.mode) {
          items.push({ label: route.mode === 'practice' ? (ja ? '実践演習' : 'Practice') : (ja ? '学習' : 'Study'), href: '#' + route.path })
        }
      }
    } else if (route.id === 'academic' && route.section && route.section !== 'home') {
      if (route.section === 'lesson' && route.lesson) {
        items.push({
          label: ja ? `レッスン ${route.lesson}` : `Lesson ${route.lesson}`,
          href: `#/application/academic/lesson/${route.lesson}/study`,
        })
        if (route.mode) {
          items.push({ label: route.mode === 'practice' ? (ja ? '実践演習' : 'Practice') : (ja ? '学習' : 'Study'), href: '#' + route.path })
        }
      } else {
        const acadLabels = {
          language: ja ? '学術英語表現スタジオ' : 'Academic Language Studio',
          workshops: ja ? '長期執筆ワークショップ' : 'Writing Workshops',
          sources: ja ? '検証済み論文・講義一覧' : 'Verified Source Registry',
        }
        items.push({ label: acadLabels[route.section] || route.section, href: '#' + route.path })
      }
    } else if (route.id === 'writing' && route.section && route.section !== 'home') {
      const writingLabels = {
        lab: ja ? 'ライティング・ラボ' : 'Writing Lab',
        expression: ja ? '表現の技法' : 'The Art of Expression',
        creative: ja ? '創作・ストーリーテリング' : 'Creative Writing & Storytelling',
        workshops: ja ? '長期創作ワークショップ' : 'Creative Workshops',
        portfolio: ja ? '自分の作品集' : 'My Writing',
      }
      items.push({
        label: writingLabels[route.section] || route.section,
        href: `#/application/writing/${route.section}`,
      })
      if ((route.section === 'expression' || route.section === 'creative') && route.lesson) {
        items.push({
          label: ja ? `レッスン ${route.lesson}` : `Lesson ${route.lesson}`,
          href: `#/application/writing/${route.section}/${route.lesson}/study`,
        })
        if (route.mode) {
          items.push({ label: route.mode === 'practice' ? (ja ? '実践演習' : 'Practice') : (ja ? '学習' : 'Study'), href: '#' + route.path })
        }
      }
    } else if (route.id === 'business' && route.section && route.section !== 'home') {
      if (route.section === 'lesson' && route.lesson) {
        items.push({
          label: ja ? `レッスン ${route.lesson}` : `Lesson ${route.lesson}`,
          href: `#/application/business/${route.lesson}/study`,
        })
        if (route.mode) {
          items.push({ label: route.mode === 'practice' ? (ja ? '実践演習' : 'Practice') : (ja ? '学習' : 'Study'), href: '#' + route.path })
        }
      } else {
        const bizLabels = {
          lexicon: ja ? 'ビジネス語彙辞典' : 'Corporate Lexicon',
          lingo: ja ? '職場スラング・本音辞典' : 'Lingo Decoder',
        }
        items.push({ label: bizLabels[route.section] || route.section, href: `#/application/business/${route.section}` })
      }
    } else if (route.id === 'ideas' && (route.section || (route.lesson && route.lesson !== 'home'))) {
      if (route.section) {
        const ideasLabels = {
          lab: ja ? 'アイデア・ラボ' : 'The Ideas Laboratory',
          speak: ja ? '即興発話スタジオ' : 'Spontaneous Spoken Studio',
          language: ja ? '明晰な思考の英語表現' : 'Language of Clear Thought',
          thinkers: ja ? '検証済み思想家・対談アーカイブ' : 'Thinkers & Podcasts Archive',
        }
        items.push({ label: ideasLabels[route.section] || route.section, href: `#/application/ideas/${route.section}` })
      } else if (route.lesson && route.lesson !== 'home') {
        items.push({
          label: ja ? `レッスン ${route.lesson}` : `Lesson ${route.lesson}`,
          href: `#/application/ideas/${route.lesson}/study`,
        })
        if (route.mode) {
          items.push({ label: route.mode === 'practice' ? (ja ? '実践演習' : 'Practice') : (ja ? '学習' : 'Study'), href: '#' + route.path })
        }
      }
    } else if (route.chapter || (route.lesson && route.lesson !== 'home')) {
      const chapter = route.chapter || route.lesson
      items.push({ label:{ introduction:'About this guide', guide:'Course guide & resources', blueprint:'Presentation blueprint', cases:'Worked presentations' }[chapter] || chapter, href:'#' + route.path })
    } else if (route.stage && route.id === 'reading') {
      const stageLabels = {
        elementary: ja ? '初級 · 読むことを学ぶ' : 'Elementary',
        intermediate: ja ? '中級 · 世界を読む' : 'Intermediate',
        advanced: ja ? '上級 · 考えるために読む' : 'Advanced',
      }
      items.push({ label: stageLabels[route.stage] || route.stage, href: `#/application/reading/${route.stage}` })
      if (route.text) items.push({ label: ja ? '読書' : 'Reader', href: '#' + route.path })
    } else if (route.collection && route.collection !== 'home') {
      items.push({ label:route.collection === 'saved' ? (ja ? '保存した単語と表現' : 'Saved words & expressions') : route.collection[0].toUpperCase() + route.collection.slice(1), href:`#/application/reading/${route.collection}/${route.view}` })
      if (route.text) items.push({ label:ja ? '読む' : 'Reading', href:'#' + route.path })
    }
  } else if (route.page === 'lesson') {
    const meta = findSocialLessonMeta(route.id)
    items = [
      learn,
      { label: t('Social Fluency'), href: '#/courses?social' },
      { label: meta ? `${meta.id} · ${socialChapterTitle(meta.id, activeLanguage)}` : route.id },
    ]
  } else if (route.page === 'other-half' || route.page === 'principles') {
    items = [
      learn,
      { label: ja ? '日常のやりとり' : 'Social Fluency', href: '#/courses?social' },
      { label: ja ? '英語のもう半分' : t('The Other Half of English'), href: '#/other-half' },
    ]
    if (route.chapter) {
      const label = route.chapter === 'introduction'
        ? (ja ? 'このガイドについて' : 'About this guide')
        : (ja ? `チャプター ${Number(route.chapter)}` : `Chapter ${route.chapter}`)
      items.push({ label, href: `#/other-half/${route.chapter}` })
    } else if (route.section === 'slang') {
      items.push({ label: ja ? '日常スラング辞典' : 'Everyday slang dictionary', href: '#/other-half?view=slang' })
    } else if (route.section === 'adult') {
      items.push({ label: ja ? '成人向け表現リファレンス' : 'Adult-language reference', href: '#/other-half?view=adult' })
    } else if (route.section === 'reference') {
      items.push({ label: ja ? '原文アーカイブ' : 'Full source archive', href: '#/other-half?view=reference' })
    } else if (route.section && /^ref-(?:0[1-9]|1[1-3])$/.test(route.section)) {
      const num = route.section.slice(4)
      items.push({ label: ja ? '原文アーカイブ' : 'Full source archive', href: '#/other-half?view=reference' })
      items.push({ label: ja ? `原文 ${num}` : `Reference ${num}`, href: `#/other-half?view=${route.section}` })
    }
  } else if (route.page === 'vocabulary') {
    if (route.from === 'ielts' || route.from === 'toeic') {
      const isIelts = route.from === 'ielts'
      const examLabel = isIelts ? 'IELTS' : 'TOEIC'
      const examHref = isIelts ? '#/application/tests/ielts/home/study' : '#/application/tests/toeic/home'
      items = [
        learn,
        application,
        { label: ja ? '英語試験' : 'English Tests', href: '#/application/tests' },
        { label: examLabel, href: examHref },
        { label: t('Vocabulary'), href: `#/lesson/146/study?from=${route.from}` },
      ]
      if (route.tab === 'core' || route.topic) {
        items.push({ label: 'Core Vocabulary', href: `#/lesson/146/study?from=${route.from}&tab=core` })
      } else if (route.tab === 'lexicon') {
        items.push({ label: isIelts ? 'IELTS Lexicon' : 'TOEIC Lexicon', href: `#/lesson/146/study?from=${route.from}&tab=lexicon` })
      }
    } else {
      items = [learn, { label:t('Vocabulary'), href:'#/lesson/146/study' }]
    }
    if (route.topic) items.push({ label:route.topic, href:'#' + route.path })
  } else if (route.page === 'grammar') {
    const gLang = ['ja', 'ne', 'zh', 'ko'].includes(activeLanguage) ? activeLanguage : 'en'
    const gNames = {
      en: { grammar: 'Grammar', essential: 'Essential Grammar', chapter: (id) => `Chapter ${id}`, exam: (ex) => `${ex} Grammar` },
      ja: { grammar: '文法', essential: '基礎からわかる英文法', chapter: (id) => `チャプター ${id}`, exam: (ex) => `${ex} 文法` },
      ne: { grammar: 'व्याकरण', essential: 'आधारभूत व्याकरण', chapter: (id) => `अध्याय ${id}`, exam: (ex) => `${ex} व्याकरण` },
      zh: { grammar: '语法', essential: '核心英语语法', chapter: (id) => `第 ${id} 课`, exam: (ex) => `${ex} 语法` },
      ko: { grammar: '문법', essential: '핵심 영문법', chapter: (id) => `챕터 ${id}`, exam: (ex) => `${ex} 문법` },
    }[gLang]
    if (route.from === 'social') {
      items = [
        learn,
        { label: t('Social Fluency'), href: '#/courses?social' },
        { label: gNames.essential, href: '#/grammar?from=social' },
      ]
    } else if (route.from === 'ielts' || route.from === 'toeic') {
      const isIelts = route.from === 'ielts'
      const examLabel = isIelts ? 'IELTS' : 'TOEIC'
      const examHref = isIelts ? '#/application/tests/ielts/home/study' : '#/application/tests/toeic/home'
      items = [
        learn,
        application,
        { label: ja ? '英語試験' : 'English Tests', href: '#/application/tests' },
        { label: examLabel, href: examHref },
        { label: gNames.essential, href: `#/grammar?from=${route.from}` },
      ]
    } else {
      items = [learn, { label: gNames.essential, href: '#/grammar' }]
    }
    if (route.lesson) {
      items.push({ label: gNames.chapter(route.lesson), href: '#' + route.path })
    }
  } else if (route.page === 'foundation') {
    const orientation = ['orientation', 'how-it-works'].includes(route.id)
    items = [orientation ? { label:t('Home'), href:'#/home' } : learn]
    if (!orientation) items.push({ label:t(stageTitle || 'Level Zero'), href:'#/courses?foundation' })
    items.push({ label:foundationTitle || route.id, href:'#' + route.path })
  } else if (route.path === '/courses?application') items = [learn, application]
  else if (route.page === 'courses' && ['/courses?social', '/courses?foundation'].includes(route.path))
    items = [learn, { label:t(route.path === '/courses?social' ? 'Social Fluency' : 'Level Zero') }]
  else if (route.page === 'account') items = [{label:t('Account')}]
  else if (route.page === 'privacy' || route.page === 'terms')
    items = [
      { label:t('Account'), href:'#/account' },
      { label:route.page === 'privacy' ? (ja ? 'プライバシーポリシー' : 'Privacy Policy') : (ja ? '利用規約' : 'Terms of Service') },
    ]
  else if (route.page === 'connect')
    items = [{ label:t('Home'), href:'#/home' }, { label:t('Artico Connect') }]
  else if (route.page === 'guide')
    items = [{ label:t('Home'), href:'#/home' }, { label:getGuideCopy(activeLanguage).pageTitle }]
  else if (route.page === 'self-assessment')
    items = [{ label:t('Home'), href:'#/home' }, { label:selfAssessmentCopy(activeLanguage).pageTitle }]
  else if (route.page === 'notes')
    items = [
      { label:t('Home'), href:'#/home' },
      { label:({ en:'My Notes', ja:'マイノート', ko:'내 노트', ne:'मेरा नोटहरू', zh:'我的笔记' }[activeLanguage] ?? 'My Notes') },
    ]
  else if (route.page === 'saved' || route.page === 'progress')
    items = [{ label:t('Home'), href:'#/home' }, { label:t(route.page === 'saved' ? 'Saved phrases' : route.path === '/progress?review' ? 'Review' : 'Progress') }]
  else items = [{ label:t({ home:'Home', courses:'Learn', progress:'Progress', practice:'Practice' }[route.page] || 'Learn'), href:'#' + route.path }]
  return items.map((item, index) => index === items.length - 1 ? { label:item.label } : item)
}

export function savedApplicationCourse(path, options) {
  if (!path?.startsWith('/application/')) return null
  const route = parseRoute('#' + path)
  if (route.page !== 'application' || !route.id) return null
  const [course, ...location] = breadcrumbItems(route, options).slice(2)
  return { title: course.label, href: '#' + route.path, detail: location.map(item => item.label).join(' · ') }
}
