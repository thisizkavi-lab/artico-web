import { ApplicationCourseHeader, CourseLinks } from '../ApplicationCourseHeader'
import { useState } from 'react'
import {
  ELEMENTARY_BANDS,
  ELEMENTARY_CULTURES,
  ELEMENTARY_STORIES,
} from './data/elementaryIndex'
import { INTERMEDIATE_ITEMS, INTERMEDIATE_TIERS } from './data/intermediateData'
import { ADVANCED_SHELVES, ADVANCED_WORKS } from './data/advancedData'
import { pronounceWord } from './readingAudio'

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/'
const assetUrl = (rel) => `${BASE_URL}${String(rel || '').replace(/^\/+/, '')}`

const TIER_JA_LABELS = {
  1: '日常の読み取り',
  2: '連絡・移動・デジタル',
  3: '仕事・医療・SNS',
  4: 'ミーム・ニュース・グラフ',
}

export function ReadingShelfNav({ active, lang, savedCount = 0 }) {
  const ja = lang === 'ja'
  const tabs = [
    { id: 'overview', href: '#/application/reading', label: ja ? '概要' : 'Overview' },
    { id: 'elementary', href: '#/application/reading/elementary', label: ja ? '絵本と物語' : 'Picture Books' },
    { id: 'intermediate', href: '#/application/reading/intermediate', label: ja ? '暮らしの英語' : 'Everyday English' },
    { id: 'advanced', href: '#/application/reading/advanced', label: ja ? '文学と思想' : 'Literature & Ideas' },
    { id: 'saved', href: '#/application/reading/saved/study', label: ja ? '保存した語句' : 'Saved Words', count: savedCount },
  ]

  return (
    <nav className="rd2-shelf-nav" aria-label={ja ? 'リーディングの書棚' : 'Reading shelves'}>
      {tabs.map((tab) => {
        const isCurrent = active === tab.id
        return (
          <a
            key={tab.id}
            href={tab.href}
            className={`rd2-shelf-link ${isCurrent ? 'is-active' : ''}`}
            aria-current={isCurrent ? 'page' : undefined}
          >
            <span>{tab.label}</span>
            {tab.count > 0 && <span className="rd2-shelf-count">({tab.count})</span>}
          </a>
        )
      })}
    </nav>
  )
}

export function ReadingHome({ lang, store }) {
  const ja = lang === 'ja'
  const last = store.last && typeof store.last === 'object' ? store.last : null
  const canResume = Boolean(last?.stage && last?.id)
  const savedCount = Object.keys(store.saved || {}).length
  const featuredStories = ELEMENTARY_STORIES.slice(0, 4)

  return (
    <div className="ac-home ac-reading rd2-home">
      <ApplicationCourseHeader
        trackId="reading"
        primary={canResume
          ? { href: `#/application/reading/${last.stage}/${last.id}`, label: ja ? '続きを読む' : 'Continue reading' }
          : { href: '#/application/reading/elementary/lion-and-mouse', label: ja ? '最初の絵本を開く' : 'Read the first picture book' }}
        secondary={{ href: '#/application/reading/saved/study', label: ja ? `保存した語句 (${savedCount})` : `Saved words (${savedCount})` }}
        detail={canResume && [last.title, last.totalPages > 1 && (ja
          ? `${(last.page || 0) + 1} / ${last.totalPages}ページ`
          : `Page ${(last.page || 0) + 1} of ${last.totalPages}`)].filter(Boolean).join(' · ')}
      />

      <CourseLinks title={ja ? '書棚を選ぶ' : 'Reading shelves'} items={[
        {
          href: '#/application/reading/elementary',
          title: ja ? '絵本と世界の昔話' : 'Picture Books',
          description: ja
            ? '1ページ1文の絵本から章仕立ての物語まで、挿絵を手がかりに読み進めます。'
            : 'Illustrated folktales from five traditions, growing from single sentences to chapter stories.',
          detail: ja ? `${ELEMENTARY_STORIES.length}冊` : `${ELEMENTARY_STORIES.length} books`,
        },
        {
          href: '#/application/reading/intermediate',
          title: ja ? '暮らしの英語' : 'Everyday English',
          description: ja
            ? 'メニュー、標識、グループチャット、求人票、ニュースを実際の画面形式で読みます。'
            : 'Menus, street signs, group chats, job listings, memes, and news in their native formats.',
          detail: ja ? `${INTERMEDIATE_ITEMS.length}編` : `${INTERMEDIATE_ITEMS.length} readings`,
        },
        {
          href: '#/application/reading/advanced',
          title: ja ? '文学と思想' : 'Literature & Ideas',
          description: ja
            ? '短編小説、詩、哲学、科学論文、技術仕様書を静かな紙面でじっくり読み解きます。'
            : 'Short fiction, verse, philosophy, research papers, and essays on a calm monograph page.',
          detail: ja ? `${ADVANCED_WORKS.length}作品` : `${ADVANCED_WORKS.length} works`,
        },
      ]} />

      <section className="rd2-home-spotlight" aria-label={ja ? 'おすすめの絵本' : 'Featured picture books'}>
        <div className="rd2-section-bar">
          <h2>{ja ? '挿絵つきの物語から始める' : 'Start with an illustrated story'}</h2>
          <a className="rd2-inline-link" href="#/application/reading/elementary">
            {ja ? `全${ELEMENTARY_STORIES.length}冊を見る →` : `Browse all ${ELEMENTARY_STORIES.length} books →`}
          </a>
        </div>
        <div className="rd2-book-grid">
          {featuredStories.map((story) => {
            const isDone = Boolean(store.done?.[story.id])
            return (
              <a className="rd2-book-card" key={story.id} href={`#/application/reading/elementary/${story.id}`}>
                <div className="rd2-book-cover">
                  <img src={assetUrl(story.cover)} alt={story.title} loading="lazy" />
                </div>
                <div className="rd2-book-info">
                  <span className="rd2-book-origin">{ja ? story.jaCultureLabel : story.cultureLabel}</span>
                  <h3 lang="en">{story.title}</h3>
                  {ja && story.jaTitle && <p className="rd2-book-ja-title" lang="ja">{story.jaTitle}</p>}
                  <p>{ja ? story.jaSubtitle : story.subtitle}</p>
                  <div className="rd2-book-meta">
                    <span>{ja ? `挿絵 ${story.pages.length}ページ` : `${story.pages.length} illustrated pages`}</span>
                    <span>·</span>
                    <span>{ja ? `約${story.readingMinutes}分` : `${story.readingMinutes} min`}</span>
                    {isDone && <span className="rd2-book-done">✓ {ja ? '読了' : 'Read'}</span>}
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export function ElementaryLibrary({ lang, store }) {
  const ja = lang === 'ja'
  const [culture, setCulture] = useState('all')
  const [bandFilter, setBandFilter] = useState('all')
  const savedCount = Object.keys(store.saved || {}).length

  const filteredStories = ELEMENTARY_STORIES.filter((s) => {
    if (culture !== 'all' && s.culture !== culture) return false
    if (bandFilter !== 'all' && s.band !== Number(bandFilter)) return false
    return true
  })

  const visibleBands = ELEMENTARY_BANDS.filter((b) =>
    filteredStories.some((s) => s.band === b.band),
  )

  return (
    <div className="rd2-shell">
      <ReadingShelfNav active="elementary" lang={lang} savedCount={savedCount} />

      <header className="rd2-stage-header">
        <h1 lang={ja ? 'ja' : 'en'}>{ja ? '絵本と世界の昔話' : 'Picture Books & Folktales'}</h1>
        <p>
          {ja
            ? '絵が意味を支える基礎100語の絵本から始まり、5,000語レベルの挿絵つき物語へと無理なく読み進められる書棚です。'
            : 'Illustrated stories from five cultural traditions, arranged from first 100-word picture books up to 5,000-word chapter tales.'}
        </p>
      </header>

      <div className="rd2-filter-bar">
        <div className="rd2-filter-pills" role="group" aria-label={ja ? '地域・文化で絞り込む' : 'Filter by cultural tradition'}>
          {ELEMENTARY_CULTURES.map((c) => (
            <button
              key={c.id}
              type="button"
              className="rd2-pill"
              aria-pressed={culture === c.id}
              onClick={() => setCulture(c.id)}
            >
              {ja ? c.ja : c.label}
            </button>
          ))}
        </div>

        <div className="rd2-level-select-wrap">
          <select
            className={`rd2-level-select ${bandFilter !== 'all' ? 'is-filtered' : ''}`}
            value={bandFilter}
            onChange={(e) => setBandFilter(e.target.value)}
            aria-label={ja ? '語彙レベルで絞り込む' : 'Filter by vocabulary level'}
          >
            <option value="all">
              {ja ? '全レベル (100 - 5,000語)' : 'All levels (100 - 5,000 words)'}
            </option>
            {ELEMENTARY_BANDS.map((b) => (
              <option key={b.band} value={String(b.band)}>
                {ja ? `${b.jaTitle} (${b.band.toLocaleString()}語)` : `${b.title} (${b.band.toLocaleString()}w)`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visibleBands.map((bandObj) => {
        const stories = filteredStories.filter((s) => s.band === bandObj.band)
        return (
          <section className="rd2-band-group" key={bandObj.band}>
            <div className="rd2-band-head">
              <h2>{ja ? bandObj.jaTitle : bandObj.title}</h2>
              <span>{ja ? bandObj.jaFormat : bandObj.format}</span>
            </div>
            <div className="rd2-book-grid">
              {stories.map((story) => {
                const isDone = Boolean(store.done?.[story.id])
                const pos = store.positions?.[story.id]
                const unitLabel = story.layoutMode === 'chapter-book'
                  ? (ja ? `全${story.pages.length}章` : `${story.pages.length} parts`)
                  : (ja ? `全${story.pages.length}ページ` : `${story.pages.length} pages`)
                return (
                  <a
                    className="rd2-book-card"
                    key={story.id}
                    href={`#/application/reading/elementary/${story.id}`}
                  >
                    <div className="rd2-book-cover">
                      <img src={assetUrl(story.cover)} alt={story.title} loading="lazy" />
                    </div>
                    <div className="rd2-book-info">
                      <span className="rd2-book-origin">{ja ? story.jaCultureLabel : story.cultureLabel}</span>
                      <h3 lang="en">{story.title}</h3>
                      {ja && story.jaTitle && <p className="rd2-book-ja-title" lang="ja">{story.jaTitle}</p>}
                      <p>{ja ? story.jaSubtitle : story.subtitle}</p>
                      <div className="rd2-book-meta">
                        <span>{unitLabel}</span>
                        <span>·</span>
                        <span>{ja ? `約${story.readingMinutes}分` : `${story.readingMinutes} min`}</span>
                        {isDone ? (
                          <span className="rd2-book-done">✓ {ja ? '読了' : 'Read'}</span>
                        ) : pos && pos.page > 0 ? (
                          <span>{ja ? `· ${pos.page + 1}ページ目` : `· p.${pos.page + 1}`}</span>
                        ) : null}
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function IntermediateLibrary({ lang, store }) {
  const ja = lang === 'ja'
  const [tier, setTier] = useState('all')
  const savedCount = Object.keys(store.saved || {}).length

  const items = tier === 'all'
    ? INTERMEDIATE_ITEMS
    : INTERMEDIATE_ITEMS.filter((i) => i.tier === tier)

  return (
    <div className="rd2-shell">
      <ReadingShelfNav active="intermediate" lang={lang} savedCount={savedCount} />

      <header className="rd2-stage-header">
        <h1 lang={ja ? 'ja' : 'en'}>{ja ? '暮らしの英語' : 'Everyday English'}</h1>
        <p>
          {ja
            ? '英語圏の生活や仕事で実際に出会うメニュー、標識、チャット、求人票、ミーム、ニュースを本物さながらの形式で読み解きます。'
            : 'Practical English in its native formats: diner menus, transit notices, group chats, fine print, forums, memes, and news.'}
        </p>
      </header>

      <div className="rd2-filter-bar">
        <div className="rd2-filter-pills" role="group" aria-label={ja ? '分野で絞り込む' : 'Filter by category'}>
          {INTERMEDIATE_TIERS.map((t) => (
            <button
              key={String(t.id)}
              type="button"
              className="rd2-pill"
              aria-pressed={tier === t.id}
              onClick={() => setTier(t.id)}
            >
              {ja ? t.ja : t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rd2-world-grid">
        {items.map((item) => {
          const isDone = Boolean(store.done?.[item.id])
          return (
            <a
              className="rd2-world-card"
              key={item.id}
              href={`#/application/reading/intermediate/${item.id}`}
            >
              <div>
                <div className="rd2-world-top">
                  <span className="rd2-world-domain">{ja ? item.jaDomain : item.domain}</span>
                  <span className="rd2-world-tier">{ja ? (TIER_JA_LABELS[item.tier] || item.jaDomain) : item.tierLabel}</span>
                </div>
                <h3 lang="en">{item.title}</h3>
                {ja && item.jaTitle && <p className="rd2-world-ja-title" lang="ja">{item.jaTitle}</p>}
                <p>{ja ? item.jaSubtitle : item.subtitle}</p>
              </div>
              <div className="rd2-world-foot">
                <span>{ja ? `約${item.readingMinutes}分` : `${item.readingMinutes} min read`}</span>
                <span className={`rd2-world-cta ${isDone ? 'is-done' : ''}`}>
                  {isDone ? (ja ? '✓ 読了' : '✓ Read') : (ja ? '読む →' : 'Read →')}
                </span>
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}

export function AdvancedLibrary({ lang, store }) {
  const ja = lang === 'ja'
  const savedCount = Object.keys(store.saved || {}).length

  return (
    <div className="rd2-shell is-literary">
      <ReadingShelfNav active="advanced" lang={lang} savedCount={savedCount} />

      <header className="rd2-stage-header">
        <h1 lang={ja ? 'ja' : 'en'}>{ja ? '文学と思想' : 'Literature & Ideas'}</h1>
        <p>
          {ja
            ? '短編小説、詩、哲学、科学論文、技術ドキュメント、歴史的エッセイを静かな紙面でじっくり味わう書棚です。'
            : 'Short fiction, verse, philosophy, empirical research papers, technical specifications, and classic essays.'}
        </p>
      </header>

      <div className="rd2-adv-shelf">
        {ADVANCED_SHELVES.map((shelf) => {
          const works = ADVANCED_WORKS.filter((w) => w.shelf === shelf.id)
          return (
            <section className="rd2-adv-group" key={shelf.id}>
              <h2>{ja ? shelf.ja : shelf.title}</h2>
              <div className="rd2-adv-list">
                {works.map((work) => {
                  const isDone = Boolean(store.done?.[work.id])
                  return (
                    <a
                      className="rd2-adv-row"
                      key={work.id}
                      href={`#/application/reading/advanced/${work.id}`}
                    >
                      <div>
                        <span className="rd2-adv-author">{work.author}</span>
                        <h3 lang="en">{work.title}</h3>
                        {ja && work.jaTitle && <p className="rd2-adv-ja-title" lang="ja">{work.jaTitle}</p>}
                        <p>{ja ? work.jaSummary : work.summary}</p>
                      </div>
                      <span className={`rd2-adv-tag ${isDone ? 'is-done' : ''}`}>
                        {isDone ? '✓ ' : ''}{ja ? `約${work.readingMinutes}分` : `${work.readingMinutes} min`}
                      </span>
                    </a>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export function SavedWordsView({ lang, store, onRemoveWord }) {
  const ja = lang === 'ja'
  const entries = Object.entries(store.saved || {})

  return (
    <div className="rd2-shell is-literary">
      <ReadingShelfNav active="saved" lang={lang} savedCount={entries.length} />

      <header className="rd2-stage-header">
        <h1 lang={ja ? 'ja' : 'en'}>{ja ? '保存した語句' : 'Saved Words'}</h1>
        <p>
          {ja
            ? '読書中にタップして保存した単語や表現を、いつでもアメリカ英語の発音とともに見直せます。'
            : 'Words and phrases you save while reading stay here for calm review with American English audio.'}
        </p>
      </header>

      {entries.length === 0 ? (
        <div className="rd2-empty-state">
          <p>
            {ja
              ? 'まだ保存した語句はありません。物語や記事の中で気になる単語をタップすると、発音の確認と保存ができます。'
              : 'No saved words yet. Tap any word inside a story, everyday document, or essay to hear it spoken and save it here.'}
          </p>
          <div className="rd2-empty-links">
            <a className="rd2-quiet-btn" href="#/application/reading/elementary">
              {ja ? '絵本を開く →' : 'Browse Picture Books →'}
            </a>
            <a className="rd2-quiet-btn" href="#/application/reading/intermediate">
              {ja ? '暮らしの英語を見る →' : 'Browse Everyday English →'}
            </a>
          </div>
        </div>
      ) : (
        <div className="rd2-saved-list">
          {entries.map(([key, entry]) => (
            <div className="rd2-saved-row" key={key}>
              <div className="rd2-saved-head">
                <strong className="rd2-saved-word" lang="en">
                  {entry.word}
                </strong>
                <button
                  type="button"
                  className="rd2-chip-btn"
                  onClick={() => pronounceWord(entry.word)}
                  aria-label={ja ? `${entry.word} の発音を聞く` : `Pronounce ${entry.word}`}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  <span>{ja ? '発音' : 'Listen'}</span>
                </button>
              </div>
              <div>
                <div className="rd2-saved-def">{entry.meaning}</div>
                {ja && entry.ja && (
                  <div className="rd2-saved-ja" lang="ja">
                    {entry.ja}
                  </div>
                )}
              </div>
              <button
                type="button"
                className="rd2-quiet-btn"
                onClick={() => onRemoveWord?.(key)}
              >
                {ja ? '削除' : 'Remove'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
