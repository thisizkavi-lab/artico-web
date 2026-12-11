import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import IdeasVideoPlayer from './IdeasVideoPlayer'
import {
  IDEAS_VIDEO_REGISTRY,
  formatTimestamp,
  getIdeasVideo,
} from './videoRegistry'

const ARCHIVE_PARTS = [
  { id: 'part-1', num: 'I', title: 'The Nature of Ideas and Expression', titleJa: 'アイデアと言語表現の本質' },
  { id: 'part-2', num: 'II', title: 'Learning to Think Clearly', titleJa: '明晰に考えるための思考法' },
  { id: 'part-3', num: 'III', title: 'Developing Ideas', titleJa: 'アイデアを発展させ検証する' },
  { id: 'part-4', num: 'IV', title: 'Translating Thought into Language', titleJa: '思考を言語へと翻訳する' },
  { id: 'part-5', num: 'V', title: 'Precision, Concision & Clarity', titleJa: '精確さ・簡潔さ・明快さ' },
  { id: 'part-6', num: 'VI', title: 'The Art of Explanation', titleJa: 'わかりやすく説明する技術' },
  { id: 'part-7', num: 'VII', title: 'Rhetoric & Memorable Expression', titleJa: 'レトリックと記憶に残る表現' },
  { id: 'part-8', num: 'VIII', title: 'Argumentation & Intellectual Integrity', titleJa: '論証と知的誠実さ' },
  { id: 'part-9', num: 'IX', title: 'Thinking and Expressing in Real Time', titleJa: 'リアルタイムの思考と対話力' },
  { id: 'part-10', num: 'X', title: 'Developing an Individual Intellectual Voice', titleJa: '独自の知的ボイスを育てる' },
]

const VALID_VIDEO_IDS = new Set(IDEAS_VIDEO_REGISTRY.map((segment) => segment.id))
const VALID_PART_IDS = new Set(ARCHIVE_PARTS.map((part) => part.id))
const VALID_VERIFY_MODES = new Set(['all', 'verbatim', 'summary', 'studied'])

const TOTAL_SEGMENTS = IDEAS_VIDEO_REGISTRY.length
const VERBATIM_COUNT = IDEAS_VIDEO_REGISTRY.filter((segment) => !segment.summaryOnly).length
const SUMMARY_COUNT = IDEAS_VIDEO_REGISTRY.filter((segment) => Boolean(segment.summaryOnly)).length

const PART_COUNTS = IDEAS_VIDEO_REGISTRY.reduce((acc, segment) => {
  acc[segment.partId] = (acc[segment.partId] || 0) + 1
  return acc
}, {})

const SHOW_COUNTS = IDEAS_VIDEO_REGISTRY.reduce((acc, segment) => {
  acc[segment.sourceShow] = (acc[segment.sourceShow] || 0) + 1
  return acc
}, {})

const UNIQUE_SHOWS = Object.keys(SHOW_COUNTS).sort((a, b) => a.localeCompare(b))
const VALID_SHOWS = new Set(UNIQUE_SHOWS)

function getCurrentHashBase() {
  if (typeof window === 'undefined' || !window.location) return ''
  const rawHash = window.location.hash || ''
  const qIndex = rawHash.indexOf('?')
  return qIndex === -1 ? rawHash : rawHash.slice(0, qIndex)
}

function readArchiveParamsFromHash() {
  if (typeof window === 'undefined' || !window.location) {
    return { video: null, q: '', part: 'all', show: 'all', verify: 'all' }
  }
  const rawHash = window.location.hash || ''
  const qIndex = rawHash.indexOf('?')
  if (qIndex === -1) {
    return { video: null, q: '', part: 'all', show: 'all', verify: 'all' }
  }
  const params = new URLSearchParams(rawHash.slice(qIndex + 1))

  const rawVideo = (params.get('video') || '').trim()
  const video = rawVideo && getIdeasVideo(rawVideo) ? rawVideo : null

  const q = (params.get('q') || '').slice(0, 120)

  const rawPart = (params.get('part') || '').trim()
  const part = VALID_PART_IDS.has(rawPart) ? rawPart : 'all'

  const rawShow = (params.get('show') || '').trim()
  const show = VALID_SHOWS.has(rawShow) ? rawShow : 'all'

  const rawVerify = (params.get('verify') || '').trim()
  const verify = VALID_VERIFY_MODES.has(rawVerify) ? rawVerify : 'all'

  return { video, q, part, show, verify }
}

function syncArchiveParamsToHash(expectedBaseHash, { video, q, part, show, verify }) {
  if (
    typeof window === 'undefined' ||
    !window.location ||
    !window.history ||
    typeof window.history.replaceState !== 'function'
  ) {
    return
  }

  const rawHash = window.location.hash || ''
  const qIndex = rawHash.indexOf('?')
  const baseHash = qIndex === -1 ? rawHash : rawHash.slice(0, qIndex)

  if (expectedBaseHash && baseHash !== expectedBaseHash) {
    return
  }

  const params = new URLSearchParams(qIndex === -1 ? '' : rawHash.slice(qIndex + 1))

  const setOrDelete = (key, value, defaultValue = '') => {
    const cleaned = typeof value === 'string' ? value.trim() : ''
    if (cleaned && cleaned !== defaultValue) {
      params.set(key, cleaned)
    } else {
      params.delete(key)
    }
  }

  setOrDelete('video', video || '')
  setOrDelete('q', q || '')
  setOrDelete('part', part || 'all', 'all')
  setOrDelete('show', show || 'all', 'all')
  setOrDelete('verify', verify || 'all', 'all')

  const queryString = params.toString()
  const nextHash = queryString ? `${baseHash}?${queryString}` : baseHash
  const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`

  if (nextUrl !== currentUrl) {
    window.history.replaceState(window.history.state, '', nextUrl)
  }
}

function formatCompactDuration(startSec, endSec, isJa) {
  const totalSec = Math.max(1, Math.floor((Number(endSec) || 0) - (Number(startSec) || 0)))
  const mins = Math.floor(totalSec / 60)
  const secs = totalSec % 60
  if (isJa) {
    return mins > 0 ? `${mins}分${String(secs).padStart(2, '0')}秒` : `${secs}秒`
  }
  return mins > 0 ? `${mins}m ${String(secs).padStart(2, '0')}s` : `${secs}s`
}

function matchesQuery(segment, normalizedTokens) {
  if (normalizedTokens.length === 0) return true
  const haystack = [
    segment.speaker,
    segment.title,
    segment.speakerDomain,
    segment.sourceShow,
    segment.intellectualMove,
    segment.lessonMapping,
    segment.partLabel,
    segment.accentBackground,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  return normalizedTokens.every((token) => haystack.includes(token))
}

export default function IdeasThinkersArchive({ store }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const tx = (en, ja) => (isJa ? ja : en)

  const mountBaseHashRef = useRef(getCurrentHashBase())
  const spotlightRef = useRef(null)

  const initialParams = useMemo(() => readArchiveParamsFromHash(), [])
  const [selectedVideoId, setSelectedVideoId] = useState(initialParams.video)
  const [searchQuery, setSearchQuery] = useState(initialParams.q)
  const [partFilter, setPartFilter] = useState(initialParams.part)
  const [showFilter, setShowFilter] = useState(initialParams.show)
  const [verificationFilter, setVerificationFilter] = useState(initialParams.verify)

  const watchedVideos = useMemo(() => {
    const raw = store?.state?.watchedVideos
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  }, [store?.state?.watchedVideos])

  const studiedCount = useMemo(
    () =>
      Object.keys(watchedVideos).filter(
        (id) => watchedVideos[id] === true && VALID_VIDEO_IDS.has(id),
      ).length,
    [watchedVideos],
  )

  // Sync URL query params cleanly without remounting IdeasCourse.
  useEffect(() => {
    syncArchiveParamsToHash(mountBaseHashRef.current, {
      video: selectedVideoId,
      q: searchQuery,
      part: partFilter,
      show: showFilter,
      verify: verificationFilter,
    })
  }, [selectedVideoId, searchQuery, partFilter, showFilter, verificationFilter])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const handleHashChange = () => {
      if (mountBaseHashRef.current && getCurrentHashBase() !== mountBaseHashRef.current) {
        return
      }
      const next = readArchiveParamsFromHash()
      setSelectedVideoId(next.video)
      setSearchQuery(next.q)
      setPartFilter(next.part)
      setShowFilter(next.show)
      setVerificationFilter(next.verify)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const scrollToSpotlight = useCallback(() => {
    if (typeof window === 'undefined') return
    window.requestAnimationFrame(() => {
      const target = spotlightRef.current
      if (!target || typeof target.scrollIntoView !== 'function') return
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'nearest',
      })
    })
  }, [])

  const handleSelectVideo = useCallback(
    (videoId, { shouldScroll = true } = {}) => {
      if (!getIdeasVideo(videoId)) return
      setSelectedVideoId(videoId)
      if (shouldScroll) {
        scrollToSpotlight()
      }
    },
    [scrollToSpotlight],
  )

  const handleToggleWatched = useCallback(
    (videoId) => {
      if (!store?.change || !videoId) return
      store.change((prev) => {
        const current =
          prev?.watchedVideos && typeof prev.watchedVideos === 'object'
            ? prev.watchedVideos
            : {}
        const nextWatched = { ...current }
        if (nextWatched[videoId]) {
          delete nextWatched[videoId]
        } else {
          nextWatched[videoId] = true
        }
        return { ...prev, watchedVideos: nextWatched }
      })
    },
    [store],
  )

  const normalizedTokens = useMemo(
    () =>
      searchQuery
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
    [searchQuery],
  )

  const filteredVideos = useMemo(() => {
    return IDEAS_VIDEO_REGISTRY.filter((segment) => {
      if (partFilter !== 'all' && segment.partId !== partFilter) return false
      if (showFilter !== 'all' && segment.sourceShow !== showFilter) return false
      if (verificationFilter === 'verbatim' && segment.summaryOnly) return false
      if (verificationFilter === 'summary' && !segment.summaryOnly) return false
      if (verificationFilter === 'studied' && !watchedVideos[segment.id]) return false
      if (!matchesQuery(segment, normalizedTokens)) return false
      return true
    })
  }, [partFilter, showFilter, verificationFilter, watchedVideos, normalizedTokens])

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    partFilter !== 'all' ||
    showFilter !== 'all' ||
    verificationFilter !== 'all'

  const handleClearFilters = useCallback(() => {
    setSearchQuery('')
    setPartFilter('all')
    setShowFilter('all')
    setVerificationFilter('all')
  }, [])

  const selectedVideo = useMemo(
    () => (selectedVideoId ? getIdeasVideo(selectedVideoId) : null),
    [selectedVideoId],
  )

  const activeFilteredIndex = useMemo(() => {
    if (!selectedVideo) return -1
    return filteredVideos.findIndex((segment) => segment.id === selectedVideo.id)
  }, [filteredVideos, selectedVideo])

  const prevVideo =
    activeFilteredIndex > 0 ? filteredVideos[activeFilteredIndex - 1] : null
  const nextVideo =
    activeFilteredIndex >= 0 && activeFilteredIndex < filteredVideos.length - 1
      ? filteredVideos[activeFilteredIndex + 1]
      : null

  const verificationPills = [
    {
      id: 'all',
      label: tx(`All (${TOTAL_SEGMENTS})`, `すべて (${TOTAL_SEGMENTS})`),
    },
    {
      id: 'verbatim',
      label: tx(`Transcript (${VERBATIM_COUNT})`, `トランスクリプト (${VERBATIM_COUNT})`),
    },
    {
      id: 'summary',
      label: tx(`Chapter Summary (${SUMMARY_COUNT})`, `チャプター要約 (${SUMMARY_COUNT})`),
    },
    {
      id: 'studied',
      label: tx(`Studied (${studiedCount})`, `学習済み (${studiedCount})`),
    },
  ]

  return (
    <div className="id2-stack">
      {/* Compact Header + 1-Line Epistemic Neutrality Note */}
      <header className="id2-studio-header">
        <div className="id2-studio-header-top">
          <h1>
            {tx(
              'Thinkers & Interviews Archive',
              '思想家・対談アーカイブ (Thinkers)',
            )}
          </h1>
          <span className="id2-muted id2-mono">
            {tx(
              `${studiedCount} / ${TOTAL_SEGMENTS} studied`,
              `${studiedCount} / ${TOTAL_SEGMENTS} 学習済み`,
            )}
          </span>
        </div>

        <p className="id2-muted">
          {tx(
            '36 timestamped interview and lecture segments examining intellectual moves, spoken structure, and boundary limits.',
            '全36件のタイムスタンプ付き対談・講義クリップから、思考の組み立て方と表現技術を分析します。',
          )}
        </p>

        <p className="id2-charter-note" role="note">
          {tx(
            'Neutrality note: Clips are curated to examine reasoning craft rather than endorse a speaker’s views; every segment includes a critical soundness audit.',
            '中立性について: 収録は立場の支持ではなく表現・推論技術の分析を目的とし、全区間に妥当性検証を併記しています。',
          )}
        </p>
      </header>

      {/* Active Spotlight Player (Hidden until a segment is selected so all 36 cards sit above the fold) */}
      {selectedVideo && (
        <section
          ref={spotlightRef}
          className="id2-stack-xs"
          aria-label={tx('Active video spotlight', 'スポットライト再生')}
        >
          <div className="id2-spotlight-bar">
            <div className="id2-meta-line">
              <span className="id2-kicker">
                {tx('Active Spotlight', '再生中')}
              </span>
              <span className="id2-meta-dot" aria-hidden="true">·</span>
              <strong lang="en">{selectedVideo.speaker}</strong>
              {activeFilteredIndex >= 0 && (
                <>
                  <span className="id2-meta-dot" aria-hidden="true">·</span>
                  <span>
                    {tx(
                      `${activeFilteredIndex + 1} of ${filteredVideos.length}`,
                      `${activeFilteredIndex + 1} / ${filteredVideos.length}`,
                    )}
                  </span>
                </>
              )}
            </div>

            <div className="id2-btn-row">
              <button
                type="button"
                className="id2-btn id2-btn-xs"
                disabled={!prevVideo}
                onClick={() =>
                  prevVideo && handleSelectVideo(prevVideo.id, { shouldScroll: false })
                }
              >
                {tx('← Prev', '← 前へ')}
              </button>

              <button
                type="button"
                className="id2-btn id2-btn-xs"
                disabled={!nextVideo}
                onClick={() =>
                  nextVideo && handleSelectVideo(nextVideo.id, { shouldScroll: false })
                }
              >
                {tx('Next →', '次へ →')}
              </button>

              <button
                type="button"
                className="id2-btn id2-btn-ghost id2-btn-xs"
                onClick={() => setSelectedVideoId(null)}
              >
                {tx('Close', '閉じる')}
              </button>
            </div>
          </div>

          <IdeasVideoPlayer
            video={selectedVideo}
            isWatched={Boolean(watchedVideos[selectedVideo.id])}
            onMarkWatched={handleToggleWatched}
          />
        </section>
      )}

      {/* Multi-Facet Filter Bar */}
      <section aria-label={tx('Archive filters', 'アーカイブ絞り込み')}>
        <div className="id2-filter-bar">
          <div className="id2-field">
            <label className="id2-sr-only" htmlFor="id2-archive-search">
              {tx('Search archive', 'アーカイブ検索')}
            </label>
            <input
              id="id2-archive-search"
              type="search"
              className="id2-search-input"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={tx(
                'Search speaker, topic, show, or intellectual move...',
                '話し手・テーマ・番組・思考ムーブで検索...',
              )}
            />
          </div>

          <div className="id2-field">
            <label className="id2-sr-only" htmlFor="id2-archive-part">
              {tx('Curriculum Part', 'カリキュラム Part')}
            </label>
            <select
              id="id2-archive-part"
              className="id2-select"
              value={partFilter}
              onChange={(event) => setPartFilter(event.target.value)}
            >
              <option value="all">
                {tx(`All Parts (${TOTAL_SEGMENTS})`, `すべての Part (${TOTAL_SEGMENTS})`)}
              </option>
              {ARCHIVE_PARTS.map((part) => (
                <option key={part.id} value={part.id}>
                  {isJa
                    ? `Part ${part.num}: ${part.titleJa} (${PART_COUNTS[part.id] || 0})`
                    : `Part ${part.num}: ${part.title} (${PART_COUNTS[part.id] || 0})`}
                </option>
              ))}
            </select>
          </div>

          <div className="id2-field">
            <label className="id2-sr-only" htmlFor="id2-archive-show">
              {tx('Show or source', '番組・出典')}
            </label>
            <select
              id="id2-archive-show"
              className="id2-select"
              value={showFilter}
              onChange={(event) => setShowFilter(event.target.value)}
            >
              <option value="all">
                {tx(
                  `All Shows (${UNIQUE_SHOWS.length})`,
                  `すべての番組 (${UNIQUE_SHOWS.length})`,
                )}
              </option>
              {UNIQUE_SHOWS.map((show) => (
                <option key={show} value={show}>
                  {`${show} (${SHOW_COUNTS[show]})`}
                </option>
              ))}
            </select>
          </div>

          <div className="id2-btn-row">
            <span className="id2-muted id2-mono" role="status" aria-live="polite">
              {filteredVideos.length} / {TOTAL_SEGMENTS}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                className="id2-btn id2-btn-ghost id2-btn-sm"
                onClick={handleClearFilters}
              >
                {tx('Clear', '解除')}
              </button>
            )}
          </div>

          <div className="id2-filter-pills-row">
            <div
              className="id2-chip-row"
              role="group"
              aria-label={tx('Filter by transcript tier or study status', '区分で絞り込む')}
            >
              {verificationPills.map((pill) => {
                const isSelected = verificationFilter === pill.id
                return (
                  <button
                    key={pill.id}
                    type="button"
                    className={`id2-chip${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => setVerificationFilter(pill.id)}
                  >
                    {pill.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 36 Thinker Segments Grid */}
      <section aria-label={tx('Thinkers segments directory', '思想家セグメント一覧')}>
        {filteredVideos.length === 0 ? (
          <div className="id2-empty-state">
            <h3>
              {tx(
                'No segments match your current filters',
                '条件に一致する区間が見つかりません',
              )}
            </h3>
            <p>
              {verificationFilter === 'studied' && studiedCount === 0
                ? tx(
                    'Open any segment below and click "Mark as Studied" once you have reviewed it.',
                    '任意のクリップを開き、「学習済みにする」を押すとここに表示されます。',
                  )
                : tx(
                    'Clear filters or broaden your search query to browse all 36 segments.',
                    '検索語を変えるか絞り込みを解除して全36件を表示してください。',
                  )}
            </p>
            <button
              type="button"
              className="id2-btn id2-btn-primary"
              onClick={handleClearFilters}
            >
              {tx('Clear filters', '絞り込みを解除')}
            </button>
          </div>
        ) : (
          <div className="id2-archive-grid">
            {filteredVideos.map((segment) => {
              const isSelected = selectedVideo?.id === segment.id
              const isStudied = Boolean(watchedVideos[segment.id])
              const isVerbatim = !segment.summaryOnly
              const windowRange = `${formatTimestamp(segment.startSec)} - ${formatTimestamp(segment.endSec)}`
              const compactDuration = formatCompactDuration(
                segment.startSec,
                segment.endSec,
                isJa,
              )

              return (
                <article
                  key={segment.id}
                  className={`id2-archive-card${isSelected ? ' is-selected' : ''}`}
                  onClick={(event) => {
                    if (event.target.closest('button, a')) return
                    handleSelectVideo(segment.id)
                  }}
                >
                  <div className="id2-stack-xs">
                    <div className="id2-row-between">
                      <div className="id2-meta-line">
                        <span className="id2-kicker" lang="en">
                          {segment.partLabel}
                        </span>
                        <span className="id2-meta-dot" aria-hidden="true">·</span>
                        <span className="id2-mono">
                          {windowRange} ({compactDuration})
                        </span>
                      </div>

                      {isStudied && (
                        <span className="id2-tag is-sage">
                          {tx('Studied', '学習済み')}
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="id2-archive-speaker" lang="en">
                        {segment.speaker}
                      </div>
                      <div className="id2-archive-domain" lang="en">
                        {segment.speakerDomain} · {segment.sourceShow}
                      </div>
                    </div>

                    <h3 lang="en">{segment.title}</h3>

                    <p className="id2-archive-move">
                      <strong>{tx('Move:', 'ムーブ:')}</strong>{' '}
                      <span lang="en">{segment.intellectualMove}</span>
                    </p>
                  </div>

                  <div className="id2-archive-footer">
                    <span className="id2-muted">
                      {isVerbatim
                        ? tx('Transcript excerpt', 'トランスクリプト抜粋')
                        : tx('Chapter summary', 'チャプター要約')}
                    </span>

                    <button
                      type="button"
                      className={`id2-btn id2-btn-sm ${
                        isSelected ? 'id2-btn-primary' : 'id2-btn-secondary'
                      }`}
                      aria-pressed={isSelected}
                      aria-label={tx(
                        `Open ${segment.speaker}: ${segment.title}`,
                        `${segment.speaker}: ${segment.title} を開く`,
                      )}
                      onClick={() => handleSelectVideo(segment.id)}
                    >
                      {isSelected
                        ? tx('Playing ↑', '再生中 ↑')
                        : tx('Watch & Decode →', '視聴して分析 →')}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      <p
        className={`id2-save-status${store?.status === 'unavailable' ? ' is-warning' : ''}`}
        role="status"
      >
        {store?.status === 'unavailable'
          ? tx(
              'Browser storage is unavailable; studied checkmarks will reset when you close this tab.',
              'ローカル保存が利用できないため、「学習済み」マークはタブを閉じると消去されます。',
            )
          : tx(
              'Studied checkmarks save locally in this browser.',
              '「学習済み」の記録はお使いのブラウザ内にのみ保存されます。',
            )}
      </p>
    </div>
  )
}
