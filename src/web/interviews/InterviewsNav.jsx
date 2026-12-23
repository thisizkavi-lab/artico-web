// Interviews Landing, Courses / My Space segmented slider tabs, and "The big picture" editorial view.

import Glyph from '../Glyph'
import { useLanguage } from '../Language'
import { INTERVIEW_CARD_ASSETS } from './interviewsAssetManifest'
import { cardArtPlayers, InterviewCardArt, InterviewHero } from './interviewsArtwork'
import { interviewsHref } from './interviewsNavigation'
import { InterviewFollowUpIllustration } from './InterviewQuestionLens'
import UnifiedCourseView from './UnifiedCourseView'

export function InterviewsTabs({ selected, pathway, ja }) {
  const inSpace = selected === 'space' || selected === 'studio'
  const destinations = [
    { name: ja ? 'コース' : 'Courses', link: interviewsHref('home'), active: !inSpace, icon: 'book', target: 'courses' },
    { name: ja ? 'マイスペース' : 'My Space', link: interviewsHref('space', pathway), active: inSpace, icon: 'workspace', target: 'space' },
  ]
  return (
    <nav
      className="ac-plan-switch iar-tabs artico-nav-tabs"
      lang={ja ? 'ja' : 'en'}
      aria-label={ja ? '面接のメニュー' : 'Interview areas'}
      data-active={inSpace ? 'space' : 'courses'}
    >
      <span className="artico-nav-slider" aria-hidden="true" />
      {destinations.map((item) => (
        <a
          key={item.icon}
          href={item.link}
          data-nav-target={item.target}
          aria-current={item.active ? 'page' : undefined}
        >
          {item.icon === 'workspace' ? (
            <svg
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <rect x={3} y={3} width={7} height={7} rx={1.4} />
              <rect x={14} y={3} width={7} height={7} rx={1.4} />
              <rect x={3} y={14} width={7} height={7} rx={1.4} />
              <rect x={14} y={14} width={7} height={7} rx={1.4} />
            </svg>
          ) : (
            <Glyph name={item.icon} size={20} />
          )}
          <span>{item.name}</span>
        </a>
      ))}
    </nav>
  )
}

export function InterviewsHome({ panel, tabs, focusRef }) {
  const { language } = useLanguage()
  const ja = language === 'ja'
  const text = (en, jp) => (ja ? jp : en)
  const panelHref = (p) => interviewsHref('home', undefined, undefined, p)
  const groupName = (g) =>
    g === 'jobs' ? text('Job Interviews', '就職面接') : text('Admissions & Scholarships', '進学・奨学金の面接')

  const HeadingTag = panel ? 'h1' : 'h2'
  const back = (
    <a className="artico-nav-back" href={interviewsHref('home')}>
      <Glyph name="back" size={16} />
      {text('All courses', 'コース一覧')}
    </a>
  )

  const renderGroupCard = (group) => (
    <li key={group}>
      <a href={panelHref(group)} className="iar-course-card artico-nav-card" data-iar-art-trigger="true">
        <InterviewCardArt artKey={group} />
        <span className="artico-nav-caption">
          <strong>{groupName(group)}</strong>
          <small>
            {group === 'jobs'
              ? text('Show what you can do and how you work.', '何ができるか、どう働くかを伝える。')
              : text(
                  'Explain what you want to study and why support matters.',
                  '何を学びたいか、支援で何ができるかを話す。',
                )}
          </small>
        </span>
        <Glyph name="arrow" size={19} />
      </a>
    </li>
  )

  const aboutRow = (
    <a className="artico-nav-about" href={panelHref('about')}>
      <span className="artico-nav-chip" aria-hidden="true">
        <svg
          width={28}
          height={28}
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 10V5h5m8 0h5v5m0 8v5h-5m-8 0H5v-5" />
          <circle cx={14} cy={14} r={5.5} />
          <path d="m11.7 16.3 1.4-4.1 4.1-1.4-1.4 4.1z" fill="#f0c77d" />
        </svg>
      </span>
      <strong>{text('The big picture', '面接の全体像')}</strong>
      <Glyph name="arrow" size={17} />
    </a>
  )

  const accent = (sentence, phrases) => {
    const nodes = []
    let rest = sentence
    for (const phrase of phrases) {
      const i = rest.indexOf(phrase)
      if (i < 0) continue
      if (i > 0) nodes.push(rest.slice(0, i))
      nodes.push(
        <strong key={phrase} className="aov-emphasis">
          {phrase}
        </strong>,
      )
      rest = rest.slice(i + phrase.length)
    }
    if (rest) nodes.push(rest)
    return nodes
  }

  const renderOverviewFigure = (key) => {
    const asset = INTERVIEW_CARD_ASSETS[key]
    if (!asset) return null
    const replay = ja ? 'イラストの動きをもう一度見る' : 'Replay illustration'
    const replayAria =
      replay +
      (key === 'dialogue'
        ? ja ? '：面接の対話' : ': interview conversation'
        : ja ? '：リハーサル' : ': rehearsal')
    return (
      <figure className="aov-figure">
        <InterviewCardArt artKey={key} />
        {asset.videoSrc && (
          <button
            type="button"
            className="aov-replay"
            title={replay}
            aria-label={replayAria}
            onClick={(ev) => {
              const card = ev.currentTarget.closest('figure')?.querySelector('.aic-card-art')
              if (card) cardArtPlayers.get(card)?.replay()
            }}
          >
            <svg
              width={15}
              height={15}
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 8.8a6.2 6.2 0 1 1 .8 4.6M4 4.5v4.6h4.6" />
            </svg>
          </button>
        )}
      </figure>
    )
  }

  let content
  if (panel === 'jobs' || panel === 'academia') {
    content = (
      <UnifiedCourseView
        group={panel}
        ja={ja}
        title={groupName(panel)}
        focusRef={focusRef}
        back={back}
      />
    )
  } else if (panel === 'about') {
    content = (
      <article
        aria-labelledby="iar-about-title"
        className="artico-nav-inset artico-nav-reading artico-big-picture aov-lesson"
      >
        {back}
        <HeadingTag id="iar-about-title" tabIndex={-1} ref={focusRef} className="artico-nav-heading">
          {text('The big picture', '面接の全体像')}
        </HeadingTag>
        <div className="aov-opening">
          <p className="artico-nav-lede">
            {accent(
              text(
                'An interview is essentially a conversation to determine whether you are the right person for an opportunity and whether that opportunity is right for you.',
                '面接とは、ある機会に対して自分がふさわしいか、そしてその機会が自分に合っているかを確かめるための対話です。',
              ),
              ja ? ['自分がふさわしいか', 'その機会が自分に合っているか'] : ['the right person', 'right for you'],
            )}
          </p>
          {renderOverviewFigure('dialogue')}
        </div>
        <div className="aov-middle">
          <p>
            {text(
              'The circumstances vary. You might be applying for a job, a university place, or a scholarship. What people want to understand about you will differ, but much of the underlying communication remains the same.',
              '面接の状況はさまざまです。就職、大学への進学、あるいは奨学金への応募かもしれません。相手があなたについて知りたいことは異なりますが、コミュニケーションの基本は多くの場面で共通しています。',
            )}
          </p>
          <p>
            {accent(
              text(
                'They may ask about your experience, motivation, knowledge, or how you approach a problem. Some questions are predictable. Others arise naturally from something you have just said.',
                '経験や志望動機、知識、問題への取り組み方について聞かれることがあります。予想できる質問もあれば、今あなたが話した内容から自然に生まれる質問もあります。',
              ),
              ja ? ['今あなたが話した内容'] : ['something you have just said'],
            )}
          </p>
        </div>
        <InterviewFollowUpIllustration ja={ja} />
        <p className="aov-pivot">
          {text(
            'You don’t need to have a perfect answer to everything. Nor do you need to present an idealised version of yourself. What matters is understanding the question and being able to express your thoughts clearly, honestly and naturally.',
            'すべての質問に完璧な答えを用意する必要はありません。理想化した自分を演じる必要もありません。大切なのは、質問を理解し、自分の考えを明確に、正直に、自然に伝えられることです。',
          )}
        </p>
        <div className="aov-practice">
          <div className="aov-practice-copy">
            <p>
              {text(
                'Preparation helps you do that. You can reflect on your experiences, develop your own answers, find the words you need, and practise saying them aloud.',
                '準備はそのためにあります。これまでの経験を振り返り、自分の答えを練り、必要な表現を見つけて、声に出して練習することができます。',
              )}
            </p>
            <p className="aov-last">
              {accent(
                text(
                  'Over time, the aim is to become less dependent on prepared answers and more comfortable responding in the moment.',
                  '少しずつ、用意した答えに頼らず、その場で落ち着いて応答できるようになることを目指しましょう。',
                ),
                ja ? ['その場で落ち着いて応答'] : ['responding in the moment'],
              )}
            </p>
          </div>
          {renderOverviewFigure('rehearse')}
        </div>
        <div className="artico-nav-endlinks">
          {['jobs', 'academia'].map((g) => (
            <a key={g} href={panelHref(g)}>
              {groupName(g)}
              <Glyph name="arrow" size={17} />
            </a>
          ))}
        </div>
      </article>
    )
  } else {
    content = (
      <div className="iar-paths artico-nav-index">
        {aboutRow}
        <section aria-labelledby="iar-path-title">
          <HeadingTag id="iar-path-title" tabIndex={-1} ref={focusRef} className="artico-nav-heading">
            {text('Choose a course', 'コースを選ぶ')}
          </HeadingTag>
          <ul className="iar-gallery artico-nav-grid">
            {renderGroupCard('jobs')}
            {renderGroupCard('academia')}
          </ul>
        </section>
      </div>
    )
  }

  return (
    <div className="jc2-page ac-home iar-page" lang={ja ? 'ja' : 'en'}>
      {panel ? null : <InterviewHero ja={ja} />}
      {tabs}
      {content}
    </div>
  )
}
