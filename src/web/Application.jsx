import { lazy, Suspense, useState } from 'react'
import { useLanguage } from './Language'
import { applicationTrack, applicationResponseKey, isApplicationTrackReleased } from './applicationTracks'
import EnglishTestsDirectory from './EnglishTestsDirectory'
import CourseAccessGate from './CourseAccessGate'
import Glyph from './Glyph'
import { useAccount } from './account/AccountContext'
import { getApplicationGate, isProtectedMode } from './account/accessPolicy'
import { loadIeltsCourse, loadOtherHalf, loadToeicCourse } from './screenLoaders'
import outlines from './publicCourseOutlines.json'
import './application.css'
import './course-access.css'

const OtherHalfCourse = lazy(loadOtherHalf)
const IeltsCourse = lazy(loadIeltsCourse)
const ToeicCourse = lazy(loadToeicCourse)
const ReadingCourse = lazy(() => import('./ReadingCourse'))
const IdeasCourse = lazy(() => import('./IdeasCourse'))
const InterviewsCourse = lazy(() => import('./interviews/InterviewsCourse'))
const PresentationCourse = lazy(() => import('./PresentationCourse'))
const AcademicCourse = lazy(() => import('./AcademicCourse'))
const WritingStudio = lazy(() => import('./WritingStudio'))
const BusinessCourse = lazy(() => import('./business/BusinessCourse'))

function TrackExercise({ track, language, learning, update }) {
  const ja = language === 'ja'
  const [selected, setSelected] = useState(0)
  const task = track.tasks[selected]
  const key = applicationResponseKey(track.id, selected)
  const draft = learning.responses?.[key] ?? ''
  const changes = (value) => update(prev => ({
    ...prev, responses:{ ...prev.responses, [key]:value },
  }))
  const steps = ja ? task.checkpointsJa : task.checkpointsEn

  return (
    <div className="aw-page ap-page">
      <a className="ap-back" href="#/courses?application">← {ja ? 'すべての目的' : 'All application tracks'}</a>
      <header className="ap-header">
        <p className="ap-eyebrow">APPLICATION / {track.en.toUpperCase()}</p>
        <h1 lang="en">{track.en}</h1>
        <p>{ja ? track.jaSummary : track.enSummary}</p>
      </header>

      <div className="ap-exercise-tabs" role="group" aria-label={ja ? '練習を選ぶ' : 'Choose an exercise'}>
        {track.tasks.map((option,i) =>
          <button key={option.en} type="button" className={selected===i ? 'is-selected' : ''}
            aria-pressed={selected===i} onClick={() => setSelected(i)}>
            {String(i+1).padStart(2,'0')} · {ja ? option.ja : option.en}
          </button>
        )}
      </div>

      <section className="ap-exercise" aria-label={ja ? task.ja : task.en}>
        <span className="ap-mode">
          {task.kind === 'speaking' ? (ja ? '話す練習' : 'Speaking') :
           task.kind === 'reading' ? (ja ? '読む練習' : 'Reading') :
           (ja ? '書く練習' : 'Writing')}
        </span>
        <h2>{ja ? task.ja : task.en}</h2>
        <p className="ap-prompt">{ja ? task.promptJa : task.promptEn}</p>
        <div className="ap-example">
          <span>{task.kind==='reading' ? (ja ? '読む文章' : 'Read this passage') : (ja ? '使える表現' : 'Try this language')}</span>
          <p lang="en">{task.example}</p>
        </div>
        <h3>{ja ? '練習するときのポイント' : 'What to practise'}</h3>
        <ul className="ap-checklist">
          {steps.map(step => <li key={step}>{step}</li>)}
        </ul>
        <label className="ap-draft-label" htmlFor={'ap-draft-'+key}>
          {ja ? '自分の答え・話すときのメモ' : 'Your answer or speaking notes'}
        </label>
        <textarea id={'ap-draft-'+key} className="ap-draft"
          placeholder={ja ? 'ここに自分の言葉で書いてみましょう。声に出して練習するだけでも大丈夫です。' :
            'Try it in your own words. For speaking tasks, a short outline is enough.'}
          value={draft} onChange={e=>changes(e.target.value)} maxLength={1900} rows={5}/>
        <small className="ap-storage">
          {ja ? '入力した内容は、この端末に自動保存されます。' : 'Your notes are saved on this device as you type.'}
        </small>
      </section>
      <a href="#/courses?application" className="ap-back ap-back-bottom">
        ← {ja ? '別の目的を選ぶ' : 'Choose another goal'}
      </a>
    </div>
  )
}

function ApplicationBetaNotice({ classified, ja }) {
  const { outline } = classified
  return (
    <section className="ac-gate-stage">
      <div className="ac-gate-wrap">
        <div className="ac-gate-sheet">
          <header className="ac-gate-head">
            <p className="ac-gate-eyebrow">{outline.title} · Application Layer Beta</p>
            <h1 className="ac-gate-title">{classified.lessonTitle || outline.title}</h1>
          </header>
          <hr className="ac-gate-divider" />
          <div className="ac-gate-body">
            <h2 className="ac-gate-subhead">
              {ja ? 'Application Layer ベータアクセスが有効です' : 'Application Layer beta access is active'}
            </h2>
            <p className="ac-gate-copy">
              {ja
                ? 'このアカウントには Application Layer へのアクセス権が付与されています。有料パートの教材データは公開ビルドから分離されており、サーバー配信の準備が整い次第そのまま利用できます。'
                : 'Your account holds an active Application Layer entitlement. Paid Application exam and lesson banks are kept out of public static files on this preview while Social Fluency checkout and playback are verified.'}
            </p>
          </div>
        </div>
        <nav className="ac-gate-footer">
          <a className="ac-gate-foot-muted" href={classified.outlineHref}>
            <Glyph name="back" size={15} />
            <span>{ja ? 'コース概要' : 'Course hub'}</span>
          </a>
          {classified.freeHref && (
            <a className="ac-gate-foot-accent" href={classified.freeHref}>
              <span>{ja ? '無料レッスンを開く' : 'Open free sample'}</span>
              <Glyph name="arrow" size={15} />
            </a>
          )}
        </nav>
      </div>
    </section>
  )
}

function BusinessEnglishPreview({ activeLanguage }) {
  const copy = {
    en: {
      back: 'All application tracks',
      badge: 'In development',
      title: 'Business English',
      lead: 'Write crisp workplace messages, lead meetings calmly, and navigate negotiations across international teams.',
      items: [
        { code: '01', title: 'Clear emails & async updates', detail: 'Subject lines, executive summaries, follow-ups, and polite nudges that get replies.' },
        { code: '02', title: 'Meetings & alignment', detail: 'Opening agendas, interrupting politely, summarizing decisions, and assigning next steps.' },
        { code: '03', title: 'Proposals, feedback & negotiation', detail: 'Pushing back constructively, framing trade-offs, and agreeing on timelines.' },
        { code: '04', title: 'Cross-cultural workplace register', detail: 'Adjusting directness, small talk before business, and sounding natural with global colleagues.' },
      ],
      ctaPrimary: 'Practice Presentations',
      ctaSecondary: 'Explore TOEIC L&R',
    },
    ja: {
      back: '実践コース一覧に戻る',
      badge: '準備中',
      title: 'ビジネス英語',
      lead: '伝わるメール作成、落ち着いた会議の進行、国際チームでの調整や交渉を実践的に身につけます。',
      items: [
        { code: '01', title: '伝わるメール・チャット連絡', detail: '要点がすぐ伝わる件名、結論ファーストの報告、丁寧なリマインド表現。' },
        { code: '02', title: '会議の進行と合意づくり', detail: '議題の切り出し、丁寧な割り込み、決定事項の整理とネクストアクション確認。' },
        { code: '03', title: '提案・フィードバック・交渉', detail: '角を立てない異議の伝え方、条件のすり合わせ、スケジュール合意の表現。' },
        { code: '04', title: 'グローバル職場のトーン調整', detail: '相手に応じた直接さの調整、本題前のスモールトーク、自然な敬意の伝え方。' },
      ],
      ctaPrimary: 'プレゼンを練習する',
      ctaSecondary: 'TOEIC L&R を見る',
    },
    ne: {
      back: 'सबै व्यावहारिक पाठ्यक्रम',
      badge: 'तयारी हुँदैछ',
      title: 'व्यावसायिक अंग्रेजी',
      lead: 'स्पष्ट इमेल लेख्ने, बैठक सञ्चालन गर्ने र अन्तर्राष्ट्रिय टोलीसँग आत्मविश्वासका साथ संवाद गर्ने सीप।',
      items: [
        { code: '01', title: 'स्पष्ट इमेल र कार्यस्थल सन्देश', detail: 'संक्षिप्त विषय, मुख्य सारांश, फलो-अप र विनम्र रिमाइन्डर लेख्ने तरिका।' },
        { code: '02', title: 'बैठक र साझा सहमति', detail: 'एजेन्डा सुरु गर्ने, विनम्रतापूर्वक बीचमा बोल्ने र निर्णयहरू संक्षेपमा राख्ने।' },
        { code: '03', title: 'प्रस्ताव, सुझाव र वार्ता', detail: 'सकारात्मक असहमति राख्ने, विकल्प प्रस्तुत गर्ने र समयसीमामा सहमति जुटाउने।' },
        { code: '04', title: 'अन्तर्राष्ट्रिय कार्यस्थलको शैली', detail: 'सहकर्मीअनुसार विनम्रता र प्रत्यक्षपना मिलाउने र स्वाभाविक रूपमा बोल्ने।' },
      ],
      ctaPrimary: 'प्रस्तुति अभ्यास गर्नुहोस्',
      ctaSecondary: 'TOEIC L&R हेर्नुहोस्',
    },
    zh: {
      back: '返回全部实际应用',
      badge: '开发中',
      title: '商务英语',
      lead: '写出清晰高效的职场邮件，从容主持会议，在跨国团队协作与谈判中自信表达。',
      items: [
        { code: '01', title: '清晰邮件与异步沟通', detail: '精准标题、结论先行摘要、礼貌跟进与催办回复。' },
        { code: '02', title: '会议主持与共识对齐', detail: '开场议程、礼貌插话、总结决策并明确下一步行动。' },
        { code: '03', title: '提案、反馈与商务谈判', detail: '建设性表达异议、权衡方案利弊、高效敲定时间表。' },
        { code: '04', title: '跨文化职场语气拿捏', detail: '根据对象调整直接程度、会前寒暄与自然得体的专业表达。' },
      ],
      ctaPrimary: '去练演讲与报告',
      ctaSecondary: '查看 TOEIC L&R',
    },
    ko: {
      back: '전체 실전 활용으로 돌아가기',
      badge: '준비 중',
      title: '비즈니스 영어',
      lead: '명확한 업무 이메일 작성, 차분한 회의 진행, 글로벌 팀과의 협업 및 협상을 실전처럼 익혀요.',
      items: [
        { code: '01', title: '명확한 이메일과 업무 메시지', detail: '핵심이 보이는 제목, 두괄식 요약, 정중한 팔로업과 리마인드 표현.' },
        { code: '02', title: '회의 진행과 의견 조율', detail: '안건 열기, 정중하게 끼어들기, 결정 사항 요약과 다음 단계 정리.' },
        { code: '03', title: '제안, 피드백 및 협상', detail: '건설적인 반대 의견 전달, 조건 조율, 일정 합의 표현.' },
        { code: '04', title: '글로벌 업무 톤과 문화 감각', detail: '상대에 맞는 직설성 조절, 본론 전 스몰토크, 자연스러운 프로페셔널 어조.' },
      ],
      ctaPrimary: '발표 코스 보러 가기',
      ctaSecondary: 'TOEIC L&R 살펴보기',
    },
  }[activeLanguage] || null

  const c = copy || {
    back: 'All application tracks',
    badge: 'In development',
    title: 'Business English',
    lead: 'Write crisp workplace messages, lead meetings calmly, and navigate negotiations across international teams.',
    items: [],
    ctaPrimary: 'Practice Presentations',
    ctaSecondary: 'Explore TOEIC L&R',
  }

  return (
    <div className="aw-page ap-page ap-biz-page" lang={activeLanguage}>
      <a className="ap-back" href="#/courses?application">
        <Glyph name="back" size={14} />
        <span>{c.back}</span>
      </a>
      <section className="ap-biz-card" aria-label={c.title}>
        <header className="ap-biz-head">
          <span className="ap-biz-badge">{c.badge}</span>
          <h1>{c.title}</h1>
          <p>{c.lead}</p>
        </header>
        <div className="ap-biz-list" role="list">
          {c.items.map((item) => (
            <div key={item.code} role="listitem" className="ap-biz-row">
              <span className="ap-biz-code">{item.code}</span>
              <div className="ap-biz-row-copy">
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
              </div>
            </div>
          ))}
        </div>
        <div className="ap-biz-actions">
          <a className="ap-biz-primary" href="#/application/presentations">
            <span>{c.ctaPrimary}</span>
            <Glyph name="arrow" size={16} />
          </a>
          <a className="ap-biz-secondary" href="#/application/tests/toeic/home">
            <span>{c.ctaSecondary}</span>
          </a>
        </div>
      </section>
    </div>
  )
}

function ApplicationComingSoon({ track, activeLanguage, language, t }) {
  const copy = {
    en: {
      back: 'All application tracks',
      badge: 'Coming soon',
      lead: 'This course is currently in preparation and will open in an upcoming release.',
      ctaPrimary: 'Explore English Tests',
      ctaSecondary: 'Back to Application',
    },
    ja: {
      back: '実践コース一覧に戻る',
      badge: '準備中',
      lead: 'このコースは現在準備中です。今後のアップデートで公開されます。',
      ctaPrimary: '英語試験（IELTS・TOEIC）を見る',
      ctaSecondary: '実践コース一覧へ',
    },
    ne: {
      back: 'सबै व्यावहारिक पाठ्यक्रम',
      badge: 'चाँडै आउँदैछ',
      lead: 'यो पाठ्यक्रम हाल तयारी हुँदैछ र आगामी अपडेटमा उपलब्ध हुनेछ।',
      ctaPrimary: 'अंग्रेजी परीक्षा (IELTS र TOEIC) हेर्नुहोस्',
      ctaSecondary: 'व्यावहारिक पाठ्यक्रममा फर्कनुहोस्',
    },
    zh: {
      back: '返回全部实际应用',
      badge: '即将推出',
      lead: '该课程正在准备中，将在后续更新中开放。',
      ctaPrimary: '浏览英语考试（IELTS 与 TOEIC）',
      ctaSecondary: '返回实际应用',
    },
    ko: {
      back: '전체 실전 활용으로 돌아가기',
      badge: '준비 중',
      lead: '이 코스는 현재 준비 중이며 곧 공개될 예정입니다.',
      ctaPrimary: '영어 시험 (IELTS · TOEIC) 살펴보기',
      ctaSecondary: '실전 활용으로 돌아가기',
    },
  }[activeLanguage] || {
    back: 'All application tracks',
    badge: 'Coming soon',
    lead: 'This course is currently in preparation and will open in an upcoming release.',
    ctaPrimary: 'Explore English Tests',
    ctaSecondary: 'Back to Application',
  }

  const localizedTitle = language === 'ja' ? track.ja : t(track.en)
  const supportTitle = activeLanguage !== 'en' && localizedTitle && localizedTitle !== track.en ? localizedTitle : null

  return (
    <div className="aw-page ap-page ap-biz-page" lang={activeLanguage}>
      <a className="ap-back" href="#/courses?application">
        <Glyph name="back" size={14} />
        <span>{copy.back}</span>
      </a>
      <section className="ap-biz-card" aria-label={track.en}>
        <header className="ap-biz-head">
          <span className="ap-biz-badge">{copy.badge}</span>
          <h1 lang="en">{track.en}</h1>
          {supportTitle && <p className="ag-support" lang={activeLanguage}>{supportTitle}</p>}
          <p>{copy.lead}</p>
        </header>
        <div className="ap-biz-actions">
          <a className="ap-biz-primary" href="#/application/tests">
            <span>{copy.ctaPrimary}</span>
            <Glyph name="arrow" size={16} />
          </a>
          <a className="ap-biz-secondary" href="#/courses?application">
            <span>{copy.ctaSecondary}</span>
          </a>
        </div>
      </section>
    </div>
  )
}

export default function Application({ route, learning, update }) {
  const { language, activeLanguage, t } = useLanguage()
  const { canStudyApplication, isAdmin, loading: accountLoading } = useAccount()

  const track = applicationTrack(route.id)
  if (track && !isApplicationTrackReleased(track.id) && !isAdmin) {
    if (isProtectedMode() && accountLoading) {
      return <div className="aw-page" role="status">Loading…</div>
    }
    return <ApplicationComingSoon track={track} activeLanguage={activeLanguage} language={language} t={t} />
  }

  if (isProtectedMode()) {
    const gate = getApplicationGate(route, outlines)
    if (gate) {
      if (accountLoading) {
        return <div className="aw-page" role="status">Loading…</div>
      }
      if (!canStudyApplication && !isAdmin) {
        return (
          <CourseAccessGate
            courseId="application"
            eyebrow={`${gate.outline.title} · Application Layer`}
            title={gate.lessonTitle || gate.outline.title}
            returnTo={'#' + (route.path || '')}
            outlineHref={gate.outlineHref}
            freeHref={gate.freeHref}
          />
        )
      }
    }
  }

  if (route.id === 'other-half') {
    const safeRoute = isProtectedMode() && !canStudyApplication && !isAdmin && route.chapter === 'introduction'
      ? { ...route, chapter: null }
      : route
    return (
      <Suspense fallback={<div className="aw-page" role="status">Opening The Other Half of English…</div>}>
        <OtherHalfCourse route={safeRoute} />
      </Suspense>
    )
  }
  if (route.id === 'tests' && route.exam === 'toeic') return <Suspense fallback={<div className="aw-page" role="status">Loading TOEIC…</div>}><ToeicCourse route={route}/></Suspense>
  if (route.id === 'tests' && !route.exam) return <EnglishTestsDirectory />
  if (route.id === 'tests') return <Suspense fallback={<div className="aw-page" role="status">Loading English Tests…</div>}><IeltsCourse route={route}/></Suspense>
  if (route.id === 'ideas') return <Suspense fallback={<div className="aw-page" role="status">Loading Ideas &amp; Expression…</div>}><IdeasCourse route={route}/></Suspense>
  if (route.id === 'reading') return <Suspense fallback={<div className="aw-page ap-page" role="status">Opening reading library…</div>}><ReadingCourse route={route}/></Suspense>
  if (route.id === 'writing') return <Suspense fallback={<div className="aw-page" role="status">Loading Writing Studio...</div>}><WritingStudio route={route} /></Suspense>
  if (route.id === 'interviews') return <Suspense fallback={<div className="aw-page" role="status">Loading Interviews…</div>}><InterviewsCourse route={route} learning={learning} update={update} /></Suspense>
  if (route.id === 'academic') return <Suspense fallback={<div className="aw-page" role="status">Loading Academic &amp; Research Writing...</div>}><AcademicCourse route={route} learning={learning} update={update} /></Suspense>
  if (route.id === 'business') return <Suspense fallback={<div className="aw-page" role="status">Loading Business English...</div>}><BusinessCourse route={route} /></Suspense>
  if (route.id === 'presentations') return <Suspense fallback={<div className="aw-page" role="status">Loading Presentations…</div>}><PresentationCourse route={route} learning={learning} update={update} /></Suspense>
  if (!track) return null
  return <TrackExercise key={track.id} track={track} language={language}
    learning={learning} update={update}/>
}
