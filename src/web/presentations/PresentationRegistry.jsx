import { Fragment, useMemo, useState } from 'react'
import { useLanguage } from '../Language'
import {
  PRESENTATION_VIDEO_REGISTRY,
  PRESENTATION_SCHOLARLY_SOURCES,
  VIDEO_ROLE_LABELS,
  formatTimestamp,
  buildYouTubeWatchUrl,
} from './videoRegistry.js'
import YouTubeSegmentPlayer from './YouTubeSegmentPlayer.jsx'

const COURSE_GOAL_KEY = 'application-presentations-course-goal'

const MODULE_FILTERS = [
  { id: 'all', en: 'All', ja: 'すべて' },
  { id: 'm1', en: 'M1', ja: 'M1' },
  { id: 'm2', en: 'M2', ja: 'M2' },
  { id: 'm3', en: 'M3', ja: 'M3' },
  { id: 'm4', en: 'M4', ja: 'M4' },
  { id: 'm5', en: 'M5', ja: 'M5' },
  { id: 'm6', en: 'M6', ja: 'M6' },
]

const MODULE_SHORT_LABELS = {
  m1: 'M1',
  m2: 'M2',
  m3: 'M3',
  m4: 'M4',
  m5: 'M5',
  m6: 'M6',
}

const SOURCE_CATEGORY_META = {
  'Empirical Research & Consensus Reports': {
    jaTitle: '実証研究・学術コンセンサス報告',
    descEn: 'Peer-reviewed meta-analyses, controlled comprehension experiments, perceptual psychology, and consensus reports.',
    descJa: '査読付きメタ分析、統制理解度実験、知覚心理学、学術コンセンサス報告。',
  },
  'Foundational University Curricula & Original Course Credits': {
    jaTitle: '大学公開講義・原典カリキュラム',
    descEn: 'Open university lectures and scientific-communication curricula informing the course sequence.',
    descJa: 'カリキュラム構成の基盤となる大学公開講義および科学コミュニケーション教材。',
  },
  'Practitioner Frameworks (Explicitly Labeled as Design Models)': {
    jaTitle: '実務デザインモデル',
    descEn: 'Applied structural and visual design frameworks taught as practical heuristics matched to context.',
    descJa: '状況や目的に応じて使い分ける構成・視覚設計の実務フレームワーク。',
  },
}

const IBIOLOGY_CORE_LINKS = [
  {
    title: 'iBiology Educator Resource Page (Share Your Research)',
    jaTitle: 'iBiology 教育者向け公式リソースページ',
    url: 'https://www.ibiology.org/educators-resources/online-course/share-your-research/',
    note: 'Official course overview, license notice (CC BY-NC-ND 3.0), and educator materials.',
  },
  {
    title: 'Full Original Video Playlist (22 Core Videos)',
    jaTitle: '公式YouTube再生リスト (全22本)',
    url: 'https://www.youtube.com/playlist?list=PL5zi65Byv2hj3D0TYhy508qPwsTruwLUm',
    note: 'Complete Share Your Research video sequence hosted by iBiology.',
  },
  {
    title: 'Course Platform Orientation Video',
    jaTitle: 'オリエンテーション動画',
    url: 'https://www.youtube.com/watch?v=wf9QrrRzJys',
    note: 'Original orientation video introducing how the iBiology course is structured.',
  },
  {
    title: 'Orientation Transcript (Plain Text)',
    jaTitle: 'オリエンテーション公式トランスクリプト',
    url: 'https://www.ibiology.org/educator-resources/syr/resources_how-to-use-this-website-transcript-ibiov2_RPGWAnY.txt',
    note: 'Public text transcript published by iBiology.',
  },
  {
    title: 'Full Original Course Document',
    jaTitle: '公式コース全体ドキュメント',
    url: 'https://docs.google.com/document/d/1N6aAm6vKYgmgPfdokhO4yc3o-3evuTjz00X_eFwkcfA/export?format=txt',
    note: 'Complete original curriculum outline linked directly from iBiology.',
  },
]

const IBIOLOGY_WORKSHEETS = [
  {
    title: 'Distilling Your Message',
    role: 'Module 1 · Message discovery',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/worksheet-distill-your-core-message.pdf',
  },
  {
    title: 'Narrative Elements of Your Talk',
    role: 'Module 2 · Research narrative',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/handout-narrative-elements-of-your-talk.pdf',
  },
  {
    title: 'Storytelling Techniques',
    role: 'Module 2 · Optional story vignettes',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/handout-storytelling-techniques.pdf',
  },
  {
    title: "Do's and Don'ts of Slide Design",
    role: 'Module 2 · Slide design',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/handout-dos-and-donts-of-slide-design.pdf',
  },
  {
    title: 'Strategies to Connect with Your Audience',
    role: 'Module 4 · Audience connection',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/handout-strategies-to-connect-with-your-audience.pdf',
  },
  {
    title: 'AGU Watch Your Words Toolkit',
    role: 'Module 4 · Jargon and plain language',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/AGU-toolkit-watch-your-words-jargon.pdf',
  },
  {
    title: 'Getting Feedback Checklist',
    role: 'Module 4 · Rehearsal and feedback',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/worksheet-checklist-for-getting-feedback.pdf',
  },
  {
    title: 'My Talk Plan Worksheet',
    role: 'Cumulative planning worksheet',
    url: 'https://ibio-v2.s3-us-west-1.amazonaws.com/media/course/SYR/2020/worksheet-my-talk-plan.pdf',
  },
]

export default function PresentationRegistry({ learning, update }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const [roleFilter, setRoleFilter] = useState('all')
  const [moduleFilter, setModuleFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [previewId, setPreviewId] = useState(null)

  const courseGoal = learning?.responses?.[COURSE_GOAL_KEY] || ''

  const handleGoalChange = (event) => {
    if (typeof update !== 'function') return
    const nextValue = event.target.value.slice(0, 4900)
    update((prev) => ({
      ...prev,
      responses: {
        ...(prev?.responses || {}),
        [COURSE_GOAL_KEY]: nextValue,
      },
    }))
  }

  const roleCounts = useMemo(() => {
    const counts = { all: PRESENTATION_VIDEO_REGISTRY.length, principle: 0, demonstration: 0, contrast: 0 }
    for (const seg of PRESENTATION_VIDEO_REGISTRY) {
      if (counts[seg.role] !== undefined) counts[seg.role] += 1
    }
    return counts
  }, [])

  const uniqueVideoCount = useMemo(
    () => new Set(PRESENTATION_VIDEO_REGISTRY.map((seg) => seg.videoId)).size,
    [],
  )

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return PRESENTATION_VIDEO_REGISTRY.filter((seg) => {
      if (roleFilter !== 'all' && seg.role !== roleFilter) return false
      if (moduleFilter !== 'all' && seg.moduleId !== moduleFilter) return false
      if (!q) return true
      const haystack = [
        seg.title,
        seg.speaker,
        seg.source,
        seg.videoId,
        seg.lessonId,
        seg.moduleId,
        seg.accentVariety,
        seg.teachingObjective,
        seg.jaTeachingObjective || '',
        seg.verifiedExcerpt || '',
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [roleFilter, moduleFilter, searchQuery])

  const groupedSources = useMemo(() => {
    const map = new Map()
    for (const src of PRESENTATION_SCHOLARLY_SOURCES) {
      if (!map.has(src.category)) map.set(src.category, [])
      map.get(src.category).push(src)
    }
    return [...map.entries()]
  }, [])

  const hasActiveFilters = roleFilter !== 'all' || moduleFilter !== 'all' || searchQuery.trim().length > 0

  const resetFilters = () => {
    setRoleFilter('all')
    setModuleFilter('all')
    setSearchQuery('')
  }

  const togglePreview = (id) => {
    setPreviewId((current) => (current === id ? null : id))
  }

  return (
    <div className="pr2-stack">
      <header className="pr2-page-head">
        <p className="pr2-kicker">
          {isJa ? 'コースガイド・動画と研究文献' : 'Course Guide & Source Library'}
        </p>
        <h1>
          {isJa
            ? '学習目標・動画レジストリ・研究文献 (Verified Video Registry)'
            : 'Course Guide & Verified Video Registry'}
        </h1>
        <p>
          {isJa
            ? 'コース全体の個人目標を記録し、全レッスンで使用している実演クリップの検索・試聴および参考文献を確認できます。'
            : 'Record your development focus for the course, preview curated video segments across Modules 1 through 6, and browse the research literature.'}
        </p>
      </header>

      {/* Section 1: Course Learning Goal */}
      <section className="pr2-panel" aria-labelledby="pr2-course-goal-heading">
        <h2 id="pr2-course-goal-heading" className="pr2-panel-title" style={{ marginBottom: '0.35rem' }}>
          {isJa
            ? 'What do you want to get better at? (このコースで伸ばしたい力)'
            : 'What do you want to get better at?'}
        </h2>
        <p className="pr2-panel-sub" style={{ marginBottom: '0.9rem' }}>
          {isJa
            ? '控えている発表の場と、そこで伸ばしたい具体的なスキルを1つ書き出しましょう。'
            : 'Name one speaking situation ahead and one specific skill you want to strengthen across this course.'}
        </p>
        <div className="pr2-field" style={{ marginBottom: 0 }}>
          <label htmlFor="pr2-course-goal">
            {isJa ? 'My goal for this course (コース受講の目標)' : 'My goal for this course'}
          </label>
          <textarea
            id="pr2-course-goal"
            className="pr2-textarea"
            rows={3}
            maxLength={4900}
            value={courseGoal}
            onChange={handleGoalChange}
            placeholder={
              isJa
                ? '例: 10分の研究室ミーティングでデータ図を明快に案内し、Q&Aでも証拠の境界を落ち着いて英語で答える...'
                : 'For example: explain my figures clearly in a ten-minute lab meeting, slow down on key numbers, and handle Q&A calmly...'
            }
          />
          <small style={{ fontSize: '0.79rem', color: 'var(--p-muted)' }}>
            {isJa
              ? 'このブラウザ内にローカル保存されます。'
              : 'Saved locally in this browser as you type.'}
          </small>
        </div>
      </section>

      {/* Section 2: Verified Video Registry */}
      <section className="pr2-panel" aria-labelledby="pr2-video-registry-heading">
        <div className="pr2-panel-head">
          <div>
            <h2 id="pr2-video-registry-heading" className="pr2-panel-title">
              {isJa ? '動画ライブラリ (Verified Video Registry)' : 'Verified Video Registry'}
            </h2>
            <p className="pr2-panel-sub">
              {isJa
                ? `全${PRESENTATION_VIDEO_REGISTRY.length}区間 (${uniqueVideoCount}本の講演・講義動画) を収録。各行の Preview から指定区間を試聴できます。`
                : `${PRESENTATION_VIDEO_REGISTRY.length} curated timestamped clips across ${uniqueVideoCount} talks and lectures. Select Preview on any row to watch inline.`}
            </p>
          </div>
        </div>

        {/* Compact Filter Bar (No Nested Box) */}
        <div
          style={{
            display: 'grid',
            gap: '0.65rem',
            paddingBottom: '1rem',
            marginBottom: '1rem',
            borderBottom: '1px solid var(--p-hairline)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 260px', maxWidth: '440px' }}>
              <label htmlFor="pr2-registry-search" className="pr2-sr-only">
                {isJa ? '登壇者・タイトル・トピックで検索' : 'Search by speaker, title, or topic'}
              </label>
              <input
                id="pr2-registry-search"
                type="search"
                className="pr2-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isJa
                    ? '登壇者・タイトル・トピックで検索 (例: Alley, Rosling, Bayes, Q&A)...'
                    : 'Search speaker, title, or topic (e.g., Alley, Rosling, Bayes, Q&A)...'
                }
              />
            </div>

            <div className="pr2-segmented" role="group" aria-label={isJa ? 'モジュール絞り込み' : 'Filter by module'}>
              {MODULE_FILTERS.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  className={moduleFilter === mod.id ? 'is-active' : ''}
                  aria-pressed={moduleFilter === mod.id}
                  onClick={() => setModuleFilter(mod.id)}
                >
                  {isJa ? mod.ja : mod.en}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', alignItems: 'center' }} role="group" aria-label={isJa ? '役割フィルタ' : 'Filter by role'}>
              <button
                type="button"
                className={`pr2-pill ${roleFilter === 'all' ? 'is-active' : ''}`}
                aria-pressed={roleFilter === 'all'}
                onClick={() => setRoleFilter('all')}
              >
                {isJa ? 'すべて' : 'All'} ({roleCounts.all})
              </button>
              {Object.entries(VIDEO_ROLE_LABELS).map(([roleKey, meta]) => (
                <button
                  key={roleKey}
                  type="button"
                  className={`pr2-pill ${roleFilter === roleKey ? 'is-active' : ''}`}
                  aria-pressed={roleFilter === roleKey}
                  onClick={() => setRoleFilter(roleKey)}
                >
                  {isJa ? meta.ja : meta.en} ({roleCounts[roleKey] || 0})
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--p-muted)' }}>
              <span role="status">
                {isJa
                  ? `${filteredVideos.length} / ${PRESENTATION_VIDEO_REGISTRY.length} 件`
                  : `${filteredVideos.length} of ${PRESENTATION_VIDEO_REGISTRY.length} clips`}
              </span>
              {hasActiveFilters && (
                <button type="button" className="pr2-btn pr2-btn-sm" onClick={resetFilters}>
                  {isJa ? 'クリア' : 'Reset'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Clean Scannable 4-Column Registry Table */}
        {filteredVideos.length === 0 ? (
          <div className="pr2-note">
            <strong className="pr2-note-title">
              {isJa ? '一致するクリップが見つかりません' : 'No clips match those filters'}
            </strong>
            <button type="button" className="pr2-btn pr2-btn-sm" style={{ marginTop: '0.4rem' }} onClick={resetFilters}>
              {isJa ? '全件表示に戻す' : 'Show all clips'}
            </button>
          </div>
        ) : (
          <div className="pr2-table-wrap">
            <table className="pr2-table">
              <thead>
                <tr>
                  <th scope="col">{isJa ? 'クリップ・登壇者・学習ポイント' : 'Clip, Speaker & Focus'}</th>
                  <th scope="col">{isJa ? 'レッスン' : 'Lesson'}</th>
                  <th scope="col">{isJa ? '再生区間' : 'Window'}</th>
                  <th scope="col">{isJa ? '操作' : 'Watch'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredVideos.map((seg) => {
                  const roleMeta = VIDEO_ROLE_LABELS[seg.role] || VIDEO_ROLE_LABELS.principle
                  const isExpanded = previewId === seg.id
                  const durationSec = Math.max(1, seg.endSec - seg.startSec)
                  const watchHref = buildYouTubeWatchUrl(seg)
                  const modTag = MODULE_SHORT_LABELS[seg.moduleId] || seg.moduleId.toUpperCase()

                  return (
                    <Fragment key={seg.id}>
                      <tr style={isExpanded ? { background: 'var(--p-brand-soft)' } : undefined}>
                        <td style={{ minWidth: '280px' }}>
                          <div style={{ fontWeight: 680, color: 'var(--p-heading)', lineHeight: 1.35, marginBottom: '0.18rem' }}>
                            {seg.title}
                          </div>
                          <div style={{ fontSize: '0.81rem', color: 'var(--p-ink-soft)', marginBottom: '0.28rem' }}>
                            <strong>{seg.speaker}</strong> · {seg.source} ·{' '}
                            <span style={{ color: 'var(--p-brand)' }}>{isJa ? roleMeta.ja : roleMeta.en}</span>
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--p-muted)', lineHeight: 1.5 }}>
                            {isJa && seg.jaTeachingObjective ? seg.jaTeachingObjective : seg.teachingObjective}
                          </div>
                        </td>

                        <td style={{ whiteSpace: 'nowrap' }}>
                          <a
                            href={`#/application/presentations/${seg.lessonId}/study`}
                            style={{
                              color: 'var(--p-brand)',
                              fontWeight: 650,
                              fontSize: '0.84rem',
                              textDecoration: 'none',
                            }}
                          >
                            {modTag} · L{seg.lessonId} →
                          </a>
                        </td>

                        <td style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                          <div style={{ fontWeight: 650, fontSize: '0.85rem', color: 'var(--p-heading)' }}>
                            {formatTimestamp(seg.startSec)} - {formatTimestamp(seg.endSec)}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--p-muted)' }}>
                            {durationSec}s · {seg.captionStatus === 'manual-en' ? 'EN CC' : 'Auto CC'}
                          </div>
                        </td>

                        <td style={{ whiteSpace: 'nowrap' }}>
                          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                            <button
                              type="button"
                              className={`pr2-btn pr2-btn-sm ${isExpanded ? 'pr2-btn-primary' : 'pr2-btn-soft'}`}
                              aria-expanded={isExpanded}
                              onClick={() => togglePreview(seg.id)}
                            >
                              {isExpanded
                                ? isJa ? '閉じる' : 'Close'
                                : isJa ? '▶ 試聴' : '▶ Preview'}
                            </button>
                            <a
                              href={watchHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pr2-btn pr2-btn-sm"
                              aria-label={`Open ${seg.title} on YouTube`}
                            >
                              ↗
                            </a>
                          </div>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr>
                          <td colSpan={4} style={{ background: 'var(--p-canvas)', padding: '1rem 1.15rem' }}>
                            <YouTubeSegmentPlayer segment={seg} />
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Section 3: Scholarly Literature Register (Flattened Single Panel) */}
      <section className="pr2-panel" aria-labelledby="pr2-scholarly-heading">
        <h2 id="pr2-scholarly-heading" className="pr2-panel-title" style={{ marginBottom: '0.3rem' }}>
          {isJa ? '研究文献・カリキュラム参照一覧' : 'Scholarly & Pedagogical References'}
        </h2>
        <p className="pr2-panel-sub" style={{ marginBottom: '1rem' }}>
          {isJa
            ? '本コースの設計原則が依拠する実証研究・大学公開講義・実務フレームワークの一次文献リンクです。'
            : 'Primary empirical studies, open university lectures, and design models referenced across the curriculum.'}
        </p>

        <div className="pr2-hairline-list">
          {groupedSources.map(([category, items]) => {
            const meta = SOURCE_CATEGORY_META[category] || {
              jaTitle: category,
              descEn: '',
              descJa: '',
            }
            return (
              <div key={category} className="pr2-hairline-row">
                <h3 style={{ margin: '0 0 0.2rem', fontSize: '1rem', color: 'var(--p-heading)' }}>
                  {isJa ? meta.jaTitle : category}
                </h3>
                {(meta.descEn || meta.descJa) && (
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.85rem', color: 'var(--p-muted)' }}>
                    {isJa ? meta.descJa : meta.descEn}
                  </p>
                )}

                <div className="pr2-hairline-list">
                  {items.map((src) => (
                    <div
                      key={src.title}
                      style={{
                        padding: '0.65rem 0',
                        borderTop: '1px solid var(--p-hairline)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '0.45rem 1rem',
                      }}
                    >
                      <div style={{ flex: '1 1 320px' }}>
                        <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--p-heading)', marginBottom: '0.18rem' }}>
                          {src.title}
                        </strong>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--p-body)', lineHeight: 1.55 }}>
                          {src.summary}
                        </p>
                      </div>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pr2-btn pr2-btn-sm"
                      >
                        {isJa ? '出典 ↗' : 'Source ↗'}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 4: Original iBiology Attribution Drawer */}
      <details className="pr2-drawer">
        <summary>
          <span>
            {isJa
              ? 'iBiology "Share Your Research" 原典クレジットと公式ワークシート (CC BY-NC-ND 3.0)'
              : 'iBiology "Share Your Research" Attribution & Direct Links (CC BY-NC-ND 3.0)'}
          </span>
          <span className="pr2-jumper-chevron" aria-hidden="true" />
        </summary>

        <div className="pr2-drawer-body pr2-stack" style={{ gap: '1.1rem' }}>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--p-body)', lineHeight: 1.58 }}>
            {isJa
              ? '本コースの解説・スライドスタジオ・ケースは独自執筆です。iBiologyの公式教材 (CC BY-NC-ND 3.0) は改変せず、以下の一次リンクから直接参照できます。'
              : 'Written lessons, interactive slide studios, and worked cases are original works. Official iBiology "Share Your Research" resources (CC BY-NC-ND 3.0) are linked directly below without modification.'}
          </p>

          <div className="pr2-hairline-grid" style={{ marginTop: 0 }}>
            {IBIOLOGY_CORE_LINKS.map((item) => (
              <div key={item.url} className="pr2-hairline-cell">
                <strong style={{ display: 'block', fontSize: '0.89rem', color: 'var(--p-heading)', marginBottom: '0.2rem' }}>
                  {isJa ? item.jaTitle : item.title}
                </strong>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--p-muted)', lineHeight: 1.5 }}>
                  {item.note}
                </p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pr2-btn pr2-btn-sm"
                >
                  {isJa ? '公式リンク ↗' : 'Open Link ↗'}
                </a>
              </div>
            ))}
          </div>

          <div className="pr2-table-wrap">
            <table className="pr2-table">
              <thead>
                <tr>
                  <th scope="col">{isJa ? 'ワークシート名' : 'Worksheet Title'}</th>
                  <th scope="col">{isJa ? '対応モジュール' : 'Original Module & Role'}</th>
                  <th scope="col">{isJa ? 'PDF' : 'Direct PDF'}</th>
                </tr>
              </thead>
              <tbody>
                {IBIOLOGY_WORKSHEETS.map((ws) => (
                  <tr key={ws.url}>
                    <th scope="row" style={{ color: 'var(--p-heading)' }}>{ws.title}</th>
                    <td style={{ color: 'var(--p-ink-soft)' }}>{ws.role}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <a
                        href={ws.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pr2-btn pr2-btn-sm"
                      >
                        PDF ↗
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pr2-fineprint">
            "Share Your Research: How to Give a Good Talk" by iBiology is licensed under CC BY-NC-ND 3.0. External videos remain hosted on YouTube by their original creators and institutions.
          </p>
        </div>
      </details>
    </div>
  )
}
