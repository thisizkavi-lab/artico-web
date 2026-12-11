import { useEffect, useId, useMemo, useState } from 'react'
import { useLanguage } from '../Language'
import {
  ACADEMIC_DISCIPLINE_GROUPS,
  ACADEMIC_PUBLISHING_STANDARDS,
  ACADEMIC_SCHOLARLY_BIBLIOGRAPHY,
  ACADEMIC_VERIFIED_PAPERS,
  ACADEMIC_VIDEO_REGISTRY,
} from './sourceRegistry.js'
import AcademicVideoPlayer from './AcademicVideoPlayer.jsx'

function normalizeTab(tab) {
  if (tab === 'videos' || tab === 'standards' || tab === 'papers') return tab
  return 'papers'
}

function normalizeArrows(str) {
  if (typeof str !== 'string') return str
  return str
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
}

export default function AcademicSourceRegistry({ initialTab }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const [activeTab, setActiveTab] = useState(() => normalizeTab(initialTab))
  const [disciplineFilter, setDisciplineFilter] = useState('all')
  const [paperQuery, setPaperQuery] = useState('')
  const [bibCategory, setBibCategory] = useState('all')
  const [bibQuery, setBibQuery] = useState('')

  const paperSearchId = useId()
  const bibSearchId = useId()

  useEffect(() => {
    setActiveTab(normalizeTab(initialTab))
  }, [initialTab])

  const normalizedPaperQuery = paperQuery.trim().toLowerCase()

  const disciplineCounts = useMemo(() => {
    const counts = {}
    for (const p of ACADEMIC_VERIFIED_PAPERS) {
      counts[p.disciplineGroup] = (counts[p.disciplineGroup] || 0) + 1
    }
    return counts
  }, [])

  const filteredPapers = useMemo(
    () =>
      ACADEMIC_VERIFIED_PAPERS.filter((paper) => {
        if (disciplineFilter !== 'all' && paper.disciplineGroup !== disciplineFilter) return false
        if (!normalizedPaperQuery) return true
        const haystack = `${paper.title} ${paper.authors} ${paper.venue} ${paper.doi} ${paper.disciplineLabel} ${paper.teachingPurpose} ${paper.structure}`.toLowerCase()
        return haystack.includes(normalizedPaperQuery)
      }),
    [disciplineFilter, normalizedPaperQuery],
  )

  const bibCategories = useMemo(
    () => [...new Set(ACADEMIC_SCHOLARLY_BIBLIOGRAPHY.map((b) => b.category))],
    [],
  )

  const normalizedBibQuery = bibQuery.trim().toLowerCase()

  const filteredBib = useMemo(
    () =>
      ACADEMIC_SCHOLARLY_BIBLIOGRAPHY.filter((entry) => {
        if (bibCategory !== 'all' && entry.category !== bibCategory) return false
        if (!normalizedBibQuery) return true
        return `${entry.authors} ${entry.title} ${entry.venue} ${entry.category} ${entry.note}`
          .toLowerCase()
          .includes(normalizedBibQuery)
      }),
    [bibCategory, normalizedBibQuery],
  )

  const { reportingGuidelines, ethics, aiPolicies, elsevierDeclarationTemplate, aiConsensusRules, equatorHubUrl } =
    ACADEMIC_PUBLISHING_STANDARDS

  return (
    <div className="aw2-page aw2-wide aw2-stack" style={{ gap: '1.45rem' }}>
      {/* Clean Open Masthead */}
      <header className="aw2-hero">
        <p className="aw2-eyebrow">
          {isJa ? 'オープンアクセス論文・講義・出版規程' : 'Open Scholarship & Publishing Standards'}
        </p>
        <h1 lang={isJa ? 'ja' : 'en'}>
          {isJa ? '検証済み論文・講義・出版基準レジストリ' : 'Verified Source, Papers & Video Registry'}
        </h1>
        {isJa && (
          <p lang="en" style={{ fontSize: '0.88rem', color: 'var(--aw2-muted)', marginBottom: '0.35rem' }}>
            Verified Source, Papers &amp; Video Registry
          </p>
        )}
        <p>
          {isJa
            ? '本コースで扱う CC BY 4.0 オープンアクセス査読論文、タイムスタンプ付き大学講義セグメント、国際報告ガイドライン・AI利用規程・基本文献を参照できます。'
            : 'Browse open-access CC BY 4.0 research exemplars with verified DOIs, timestamped university lectures, and current reporting, ethics, and publisher AI guidelines.'}
        </p>
      </header>

      {/* Primary Registry Tabs (Keeps 'CC BY 4.0' visible on initial papers tab) */}
      <div className="aw2-tabs" role="tablist" aria-label={isJa ? 'レジストリのカテゴリ' : 'Registry Tabs'} style={{ marginBottom: 0 }}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'papers'}
          className={`aw2-tab${activeTab === 'papers' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('papers')}
        >
          {isJa
            ? `公開論文 · CC BY 4.0 (${ACADEMIC_VERIFIED_PAPERS.length})`
            : `Authentic CC BY 4.0 Papers (${ACADEMIC_VERIFIED_PAPERS.length})`}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'videos'}
          className={`aw2-tab${activeTab === 'videos' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('videos')}
        >
          {isJa
            ? `大学講義動画 (${ACADEMIC_VIDEO_REGISTRY.length})`
            : `University Video Lectures (${ACADEMIC_VIDEO_REGISTRY.length})`}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'standards'}
          className={`aw2-tab${activeTab === 'standards' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('standards')}
        >
          {isJa ? '出版基準・倫理・基本文献' : 'Publishing Standards & Bibliography'}
        </button>
      </div>

      {/* TAB 1: Authentic CC BY 4.0 Papers */}
      {activeTab === 'papers' && (
        <section className="aw2-stack" style={{ gap: '1.25rem' }} aria-label={isJa ? '検証済み CC BY 4.0 論文一覧' : 'Authentic CC BY 4.0 Papers'}>
          <div className="aw2-filter-bar">
            <div className="aw2-search-toolbar">
              <div>
                <label htmlFor={paperSearchId} className="aw2-sr-only">
                  {isJa ? '論文タイトル・著者・分野・DOIを検索' : 'Search papers by title, author, journal, or DOI'}
                </label>
                <input
                  id={paperSearchId}
                  type="search"
                  className="aw2-input"
                  value={paperQuery}
                  onChange={(e) => setPaperQuery(e.target.value)}
                  placeholder={
                    isJa
                      ? '論文を検索 (例: AlphaFold, CONSORT, LLaMA, CRISPR, Philosophy, 10.1038)...'
                      : 'Search papers by title, author, venue, method, or DOI (e.g., AlphaFold, CRISPR, LLaMA, Philosophy)...'
                  }
                />
              </div>
              <div className="aw2-flex-row" style={{ gap: '0.5rem' }}>
                <span className="aw2-meta-line">
                  {filteredPapers.length} / {ACADEMIC_VERIFIED_PAPERS.length} {isJa ? '本' : 'papers'}
                </span>
                {(paperQuery || disciplineFilter !== 'all') && (
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    onClick={() => {
                      setPaperQuery('')
                      setDisciplineFilter('all')
                    }}
                  >
                    {isJa ? 'リセット' : 'Reset'}
                  </button>
                )}
              </div>
            </div>

            <div className="aw2-flex-row" role="group" aria-label={isJa ? '分野で絞り込み' : 'Filter by discipline group'}>
              <button
                type="button"
                aria-pressed={disciplineFilter === 'all'}
                className={`aw2-pill${disciplineFilter === 'all' ? ' is-active' : ''}`}
                onClick={() => setDisciplineFilter('all')}
              >
                {isJa ? `全分野 (${ACADEMIC_VERIFIED_PAPERS.length})` : `All (${ACADEMIC_VERIFIED_PAPERS.length})`}
              </button>
              {ACADEMIC_DISCIPLINE_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={disciplineFilter === group.id}
                  className={`aw2-pill${disciplineFilter === group.id ? ' is-active' : ''}`}
                  onClick={() => setDisciplineFilter(group.id)}
                >
                  {isJa ? group.jaLabel : group.label} ({disciplineCounts[group.id] || 0})
                </button>
              ))}
            </div>
          </div>

          {filteredPapers.length === 0 ? (
            <p className="aw2-muted" style={{ margin: 0 }}>
              {isJa ? '条件に一致する論文が見つかりませんでした。' : 'No verified papers match the current filter.'}
            </p>
          ) : (
            <div className="aw2-paper-list">
              {filteredPapers.map((paper) => (
                <article key={paper.id} className="aw2-paper-row">
                  <div className="aw2-meta-line">
                    <strong style={{ color: 'var(--aw2-accent)' }}>{paper.disciplineLabel}</strong>
                    <span>·</span>
                    <span>{paper.year}</span>
                    <span>·</span>
                    <a
                      href={paper.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--aw2-sage)', fontWeight: 650, textDecoration: 'none' }}
                    >
                      {paper.license}
                    </a>
                    <span>·</span>
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aw2-mono"
                      style={{ color: 'var(--aw2-accent)', fontWeight: 600, textDecoration: 'none' }}
                    >
                      DOI: {paper.doi}
                    </a>
                    {paper.pmcid && (
                      <>
                        <span>·</span>
                        <span className="aw2-mono">{paper.pmcid}</span>
                      </>
                    )}
                  </div>

                  <div>
                    <h2 className="aw2-heading-display" style={{ margin: '0 0 0.25rem', fontSize: '1.16rem' }}>
                      {paper.title}
                    </h2>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.88rem', color: 'var(--aw2-ink-soft)' }}>
                      {paper.authors} ({paper.year}) · <strong>{paper.venue}</strong>
                    </p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--aw2-muted)' }}>
                      <strong>{isJa ? '構成:' : 'Structure:'}</strong> {normalizeArrows(paper.structure)}
                    </p>
                  </div>

                  <div className="aw2-callout aw2-callout-blue">
                    <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink-soft)' }}>
                      <strong style={{ color: 'var(--aw2-ink)' }}>
                        {isJa ? '教育的着眼点:' : 'Teaching focus:'}
                      </strong>{' '}
                      {normalizeArrows(isJa && paper.jaTeachingPurpose ? paper.jaTeachingPurpose : paper.teachingPurpose)}
                    </p>
                  </div>

                  {Array.isArray(paper.excerpts) && paper.excerpts.length > 0 && (
                    <details className="aw2-flat-details">
                      <summary>
                        {isJa
                          ? `原文抜粋と修辞分析を開く (${paper.excerpts.length}件)`
                          : `Read verbatim excerpts & rhetorical analysis (${paper.excerpts.length})`}
                      </summary>
                      <div className="aw2-stack" style={{ gap: '1rem' }}>
                        {paper.excerpts.map((ex, idx) => (
                          <div
                            key={idx}
                            style={{
                              paddingTop: idx > 0 ? '0.9rem' : 0,
                              borderTop: idx > 0 ? '1px solid var(--aw2-hairline)' : 'none',
                            }}
                          >
                            <div className="aw2-meta-line" style={{ marginBottom: '0.35rem' }}>
                              <strong style={{ color: 'var(--aw2-accent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.74rem' }}>
                                {ex.section}
                              </strong>
                              {Array.isArray(ex.moveLabels) && ex.moveLabels.length > 0 && (
                                <>
                                  <span>·</span>
                                  <span>{normalizeArrows(ex.moveLabels.join(' · '))}</span>
                                </>
                              )}
                            </div>
                            <blockquote className="aw2-excerpt-quote" lang="en">
                              &ldquo;{ex.text}&rdquo;
                            </blockquote>
                            <p style={{ margin: '0.35rem 0 0', fontSize: '0.87rem', color: 'var(--aw2-ink-soft)' }}>
                              <strong>{isJa ? '修辞分析:' : 'Rhetorical analysis:'}</strong> {normalizeArrows(ex.rhetoricalAnalysis)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: Curated Video Lectures */}
      {activeTab === 'videos' && (
        <section className="aw2-stack" style={{ gap: '1.15rem' }} aria-label={isJa ? '厳選大学講義動画一覧' : 'Curated Video Lectures'}>
          <p className="aw2-muted" style={{ margin: 0, fontSize: '0.9rem', maxWidth: '68ch' }}>
            {isJa
              ? 'チャプター境界と英語字幕を確認済みの大学ライティング講義セグメントです。再生ボタンを押した時点でのみプライバシー強化プレーヤーを読み込みます。'
              : 'Timestamped university writing lecture segments with verified captions and on-demand privacy-enhanced playback.'}
          </p>

          <div className="aw2-stack" style={{ gap: '1.1rem' }}>
            {ACADEMIC_VIDEO_REGISTRY.map((seg) => (
              <AcademicVideoPlayer key={seg.id} video={seg} isJa={isJa} />
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: Publishing Standards, AI Policies & Bibliography */}
      {activeTab === 'standards' && (
        <section className="aw2-stack" style={{ gap: '1.85rem' }} aria-label={isJa ? '出版基準・倫理・AI規程・参考文献' : 'Publishing Standards, AI Policies and Bibliography'}>
          {/* 3A: EQUATOR Reporting Guidelines */}
          <article className="aw2-stack" style={{ gap: '0.75rem' }}>
            <div className="aw2-flex-row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <p className="aw2-kicker" style={{ marginBottom: '0.15rem' }}>
                  {isJa ? '国際報告ガイドライン (EQUATOR Network)' : 'EQUATOR Network Reporting Guidelines'}
                </p>
                <h2 className="aw2-section-heading" style={{ borderBottom: 0, paddingBottom: 0, marginBottom: 0 }}>
                  {isJa ? '研究デザイン別チェックリスト' : 'Study-Design Reporting Checklists'}
                </h2>
              </div>
              <a
                href={equatorHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="aw2-btn aw2-btn-sm"
              >
                EQUATOR Network →
              </a>
            </div>

            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? '基準名' : 'Standard'}</th>
                    <th>{isJa ? '対象研究デザイン' : 'Target Study Design'}</th>
                    <th>{isJa ? '構成規模' : 'Scope'}</th>
                    <th>{isJa ? '主要要件・改訂点' : 'Key Requirements & Updates'}</th>
                    <th>{isJa ? '公式リンク / DOI' : 'Link / DOI'}</th>
                  </tr>
                </thead>
                <tbody>
                  {reportingGuidelines.map((g) => (
                    <tr key={g.id}>
                      <td><strong>{g.name}</strong></td>
                      <td>{g.targetDesign}</td>
                      <td>{g.items}</td>
                      <td>
                        <p style={{ margin: '0 0 0.25rem' }}>{normalizeArrows(g.keyUpdates)}</p>
                        <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--aw2-muted)' }}>{g.citation}</p>
                      </td>
                      <td>
                        <div className="aw2-stack" style={{ gap: '0.25rem' }}>
                          <a href={g.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--aw2-accent)', fontWeight: 600 }}>
                            {isJa ? '公式サイト →' : 'Official Site →'}
                          </a>
                          <a href={`https://doi.org/${g.doi}`} target="_blank" rel="noopener noreferrer" className="aw2-mono" style={{ color: 'var(--aw2-muted)', fontSize: '0.78rem' }}>
                            {g.doi}
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* 3B: Flattened Authorship, Contributorship & Publication Ethics */}
          <article className="aw2-stack" style={{ gap: '0.9rem' }}>
            <h2 className="aw2-section-heading" style={{ marginBottom: 0 }}>
              {isJa ? '著者資格・貢献役割・出版倫理フレームワーク' : 'Authorship, Contributorship & Publication Ethics'}
            </h2>

            <div className="aw2-ethics-grid">
              {/* ICMJE */}
              <div className="aw2-ethics-cell">
                <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
                  <span className="aw2-kicker" style={{ margin: 0 }}>ICMJE</span>
                  <a href={ethics.icmjeAuthorship.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.81rem', color: 'var(--aw2-accent)', fontWeight: 600 }}>
                    {isJa ? '公式規程 →' : 'Official Guidance →'}
                  </a>
                </div>
                <h3 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.05rem' }}>
                  {ethics.icmjeAuthorship.name}
                </h3>
                <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 600, color: 'var(--aw2-ink)' }}>
                  {ethics.icmjeAuthorship.rule}
                </p>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.28rem', fontSize: '0.85rem', color: 'var(--aw2-ink-soft)' }}>
                  {ethics.icmjeAuthorship.criteria.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ol>
                <p style={{ margin: 0, paddingTop: '0.45rem', borderTop: '1px solid var(--aw2-hairline)', fontSize: '0.81rem', color: 'var(--aw2-muted)' }}>
                  <strong>{isJa ? '非著者貢献:' : 'Non-author contributions:'}</strong> {ethics.icmjeAuthorship.nonAuthorContributions}{' '}
                  <strong>{isJa ? '公正条項:' : 'Equity:'}</strong> {ethics.icmjeAuthorship.equityProvision}
                </p>
              </div>

              {/* WMA Declaration of Helsinki Oct 2024 */}
              <div className="aw2-ethics-cell">
                <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
                  <span className="aw2-kicker" style={{ margin: 0 }}>WMA Oct 2024</span>
                  <a href={ethics.declarationOfHelsinki2024.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.81rem', color: 'var(--aw2-accent)', fontWeight: 600 }}>
                    {isJa ? '2024年改訂版 →' : 'Oct 2024 Text →'}
                  </a>
                </div>
                <h3 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.05rem' }}>
                  {ethics.declarationOfHelsinki2024.name}
                </h3>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--aw2-muted)' }}>
                  {ethics.declarationOfHelsinki2024.citation}{' '}
                  <a href={`https://doi.org/${ethics.declarationOfHelsinki2024.doi}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--aw2-accent)' }}>
                    DOI: {ethics.declarationOfHelsinki2024.doi}
                  </a>
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.28rem', fontSize: '0.85rem', color: 'var(--aw2-ink-soft)' }}>
                  {ethics.declarationOfHelsinki2024.keyUpdates.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* COPE Core Practices */}
              <div className="aw2-ethics-cell">
                <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
                  <span className="aw2-kicker" style={{ margin: 0 }}>COPE</span>
                  <a href={ethics.copeCorePractices.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.81rem', color: 'var(--aw2-accent)', fontWeight: 600 }}>
                    {isJa ? '公式ページ →' : 'Core Practices →'}
                  </a>
                </div>
                <h3 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.05rem' }}>
                  {ethics.copeCorePractices.name}
                </h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--aw2-ink-soft)', lineHeight: 1.6 }}>
                  {ethics.copeCorePractices.practices.map((p, idx) => `${idx + 1}. ${p}`).join(' · ')}
                </p>
              </div>

              {/* US ORI (FFP) */}
              <div className="aw2-ethics-cell">
                <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
                  <span className="aw2-kicker" style={{ margin: 0 }}>US ORI · 42 CFR Part 93</span>
                  <a href={ethics.oriMisconduct.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.81rem', color: 'var(--aw2-accent)', fontWeight: 600 }}>
                    42 CFR Part 93 →
                  </a>
                </div>
                <h3 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.05rem' }}>
                  {ethics.oriMisconduct.name}
                </h3>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--aw2-ink-soft)' }}>
                  {ethics.oriMisconduct.categories.map((cat) => (
                    <li key={cat.term}>
                      <strong>{cat.term}:</strong> {cat.definition}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Flattened CRediT 14 Contributor Roles */}
            <div className="aw2-stack" style={{ gap: '0.65rem', paddingTop: '0.35rem' }}>
              <div className="aw2-flex-row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <h3 className="aw2-heading-display" style={{ margin: '0 0 0.15rem', fontSize: '1.08rem' }}>
                    {ethics.creditRoles.name} (14 Roles)
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--aw2-muted)' }}>
                    {ethics.creditRoles.note}
                  </p>
                </div>
                <div className="aw2-flex-row" style={{ gap: '0.45rem' }}>
                  <a href={ethics.creditRoles.url} target="_blank" rel="noopener noreferrer" className="aw2-btn aw2-btn-sm">
                    CRediT Portal →
                  </a>
                  <a href={ethics.creditRoles.standardUrl} target="_blank" rel="noopener noreferrer" className="aw2-btn aw2-btn-sm">
                    ANSI/NISO Z39.104 →
                  </a>
                </div>
              </div>

              <div className="aw2-credit-grid">
                {ethics.creditRoles.roles.map((role, idx) => (
                  <div key={role.name} className="aw2-credit-cell">
                    <strong style={{ display: 'block', color: 'var(--aw2-ink)', marginBottom: '0.12rem' }}>
                      {String(idx + 1).padStart(2, '0')}. {role.name}
                    </strong>
                    <span style={{ color: 'var(--aw2-ink-soft)' }}>{role.scope}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 3C: Publisher & Funder Generative AI Policies */}
          <article className="aw2-stack" style={{ gap: '0.85rem' }}>
            <div>
              <p className="aw2-kicker" style={{ marginBottom: '0.15rem' }}>
                {isJa ? '主要出版社・助成機関の生成AIポリシー (2024-2026)' : 'Publisher & Funder Generative AI Policies (2024-2026)'}
              </p>
              <h2 className="aw2-section-heading" style={{ borderBottom: 0, paddingBottom: 0, marginBottom: 0 }}>
                {isJa ? '国際AIガバナンス比較表' : 'Cross-Publisher AI Governance Matrix'}
              </h2>
            </div>

            <div className="aw2-callout aw2-callout-blue">
              <strong className="aw2-callout-title">
                {isJa ? '4つの共通原則' : 'Four Cross-Publisher Consensus Rules'}
              </strong>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.28rem', fontSize: '0.87rem', color: 'var(--aw2-ink)' }}>
                {aiConsensusRules.map((rule, idx) => (
                  <li key={idx}>{normalizeArrows(rule)}</li>
                ))}
              </ul>
            </div>

            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? '機関' : 'Organization'}</th>
                    <th>{isJa ? 'AI著者資格' : 'AI Authorship'}</th>
                    <th>{isJa ? '開示義務・適用範囲' : 'Disclosure & Scope'}</th>
                    <th>{isJa ? '画像・コード' : 'Images & Code'}</th>
                    <th>{isJa ? '査読機密ルール' : 'Peer Review Rule'}</th>
                  </tr>
                </thead>
                <tbody>
                  {aiPolicies.map((pol) => (
                    <tr key={pol.id}>
                      <td>
                        <strong>{pol.organization}</strong>
                        <div style={{ marginTop: '0.2rem' }}>
                          <a href={pol.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.79rem', color: 'var(--aw2-accent)', fontWeight: 600 }}>
                            {isJa ? '公式規程 →' : 'Policy →'}
                          </a>
                        </div>
                      </td>
                      <td>{pol.authorship}</td>
                      <td>{pol.disclosure}</td>
                      <td>{pol.imagesAndCode}</td>
                      <td>{pol.peerReviewRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {elsevierDeclarationTemplate && (
              <div className="aw2-callout aw2-callout-sage">
                <strong className="aw2-callout-title">
                  {isJa ? 'Elsevier 公式AI開示テンプレート:' : 'Elsevier Verbatim AI Disclosure Template:'}{' '}
                  {elsevierDeclarationTemplate.sectionTitle}
                </strong>
                <pre className="aw2-code-block" style={{ marginTop: '0.45rem' }} lang="en">
                  {elsevierDeclarationTemplate.verbatimStatement}
                </pre>
              </div>
            )}
          </article>

          {/* 3D: Scholarly Bibliography */}
          <article className="aw2-stack" style={{ gap: '0.85rem' }}>
            <div>
              <p className="aw2-kicker" style={{ marginBottom: '0.15rem' }}>
                {isJa ? '理論的基盤となる基本文献' : 'Foundational Scholarship'}
              </p>
              <h2 className="aw2-section-heading" style={{ borderBottom: 0, paddingBottom: 0, marginBottom: 0 }}>
                {isJa ? `基本文献リスト (${ACADEMIC_SCHOLARLY_BIBLIOGRAPHY.length}件)` : `Core Scholarly Bibliography (${ACADEMIC_SCHOLARLY_BIBLIOGRAPHY.length})`}
              </h2>
            </div>

            <div className="aw2-filter-bar">
              <div className="aw2-search-toolbar">
                <div>
                  <label htmlFor={bibSearchId} className="aw2-sr-only">
                    {isJa ? '文献を検索' : 'Search bibliography'}
                  </label>
                  <input
                    id={bibSearchId}
                    type="search"
                    className="aw2-input"
                    value={bibQuery}
                    onChange={(e) => setBibQuery(e.target.value)}
                    placeholder={
                      isJa
                        ? '著者・書名・キーワードで検索 (例: Swales, Gopen, Hyland, Sainani, Kobak)...'
                        : 'Search bibliography by author, title, or framework (e.g., Swales, Gopen, Hyland, Kobak)...'
                    }
                  />
                </div>
                {(bibQuery || bibCategory !== 'all') && (
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    onClick={() => {
                      setBibQuery('')
                      setBibCategory('all')
                    }}
                  >
                    {isJa ? 'リセット' : 'Reset'}
                  </button>
                )}
              </div>

              <div className="aw2-flex-row" role="group" aria-label={isJa ? '文献カテゴリで絞り込み' : 'Filter bibliography by category'}>
                <button
                  type="button"
                  aria-pressed={bibCategory === 'all'}
                  className={`aw2-pill${bibCategory === 'all' ? ' is-active' : ''}`}
                  onClick={() => setBibCategory('all')}
                >
                  {isJa ? `すべて (${ACADEMIC_SCHOLARLY_BIBLIOGRAPHY.length})` : `All (${ACADEMIC_SCHOLARLY_BIBLIOGRAPHY.length})`}
                </button>
                {bibCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={bibCategory === cat}
                    className={`aw2-pill${bibCategory === cat ? ' is-active' : ''}`}
                    onClick={() => setBibCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? '領域' : 'Category'}</th>
                    <th>{isJa ? '著者・年' : 'Authors & Year'}</th>
                    <th>{isJa ? '書誌・リンク' : 'Work & Link'}</th>
                    <th>{isJa ? '位置づけ' : 'Course Contribution'}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBib.map((entry) => (
                    <tr key={entry.id}>
                      <td style={{ color: 'var(--aw2-muted)', fontWeight: 600 }}>{entry.category}</td>
                      <td>
                        <strong>{entry.authors}</strong> ({entry.year})
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--aw2-ink)' }}>{entry.title}</div>
                        <div style={{ fontSize: '0.81rem', color: 'var(--aw2-muted)', marginTop: '0.12rem' }}>
                          {entry.venue}
                          {entry.url && (
                            <>
                              {' · '}
                              <a href={entry.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--aw2-accent)', fontWeight: 600 }}>
                                {entry.doi ? `DOI: ${entry.doi}` : 'Source'}
                              </a>
                            </>
                          )}
                        </div>
                      </td>
                      <td>{normalizeArrows(entry.note)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </section>
      )}
    </div>
  )
}
