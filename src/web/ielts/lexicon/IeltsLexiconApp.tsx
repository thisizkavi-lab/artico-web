import React, { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../../Language'
import { IELTS_LEXICON_PACKS, type IeltsLexiconPack } from './ieltsLexiconData'
import './ielts-lexicon.css'

const SAVED_KEY = 'artico.ielts.lexicon.saved.v1'

const UI_COPY: Record<string, {
  backToVocab: string
  backToPacks: string
  title: string
  subtitle: string
  searchPlaceholder: string
  allPacks: string
  savedTab: (n: number) => string
  cardsTab: string
  checkTab: string
  collocations: string
  upgrade: string
  saveWord: string
  savedWord: string
  noSaved: string
  openCore: string
  nextPack: string
}> = {
  en: {
    backToVocab: 'Vocabulary',
    backToPacks: 'IELTS Academic Lexicon',
    title: 'IELTS Academic Lexicon',
    subtitle: 'Ten curated packs (100 Band 7.5-8.5 collocations, paraphrase pairs, and natural spoken idioms) built for IELTS.',
    searchPlaceholder: 'Search any term, meaning, or collocation...',
    allPacks: 'All 10 packs',
    savedTab: (n) => `Saved (${n})`,
    cardsTab: 'Study cards',
    checkTab: 'Paraphrase check',
    collocations: 'Natural collocations',
    upgrade: 'Band 8 upgrade',
    saveWord: 'Save',
    savedWord: 'Saved',
    noSaved: 'Save tricky words or collocations inside any pack to build your personal revision sheet.',
    openCore: 'Review Core Vocabulary (78 chapters)',
    nextPack: 'Next pack',
  },
  ja: {
    backToVocab: '語彙',
    backToPacks: 'IELTS アカデミック語彙',
    title: 'IELTS アカデミック語彙',
    subtitle: 'IELTS 高得点に直結する10パック・100語（コロケーション・言い換え・自然な口語表現）を体系的に収録。',
    searchPlaceholder: '語句・意味・コロケーションを検索...',
    allPacks: '全10パック',
    savedTab: (n) => `保存済み (${n})`,
    cardsTab: '学習カード',
    checkTab: '言い換えチェック',
    collocations: '自然なコロケーション',
    upgrade: 'Band 8 アップグレード',
    saveWord: '保存',
    savedWord: '保存済み',
    noSaved: '各パックで気になる語句やコロケーションを保存すると、ここに復習リストが作られます。',
    openCore: '基本語彙 (78章) を見る',
    nextPack: '次のパック',
  },
  ne: {
    backToVocab: 'शब्दभण्डार',
    backToPacks: 'IELTS शैक्षिक शब्दकोश',
    title: 'IELTS शैक्षिक शब्दकोश',
    subtitle: 'IELTS का लागि तयार १० प्याक (१०० Band 7.5-8.5 कोलोकेसन, प्याराफ्रेज र स्वाभाविक अभिव्यक्ति)।',
    searchPlaceholder: 'शब्द, अर्थ वा कोलोकेसन खोज्नुहोस्...',
    allPacks: 'सबै १० प्याक',
    savedTab: (n) => `सङ्ग्रहित (${n})`,
    cardsTab: 'अध्ययन कार्ड',
    checkTab: 'प्याराफ्रेज जाँच',
    collocations: 'स्वाभाविक कोलोकेसन',
    upgrade: 'Band 8 सुधार',
    saveWord: 'सङ्ग्रह',
    savedWord: 'सङ्ग्रहित',
    noSaved: 'व्यक्तिगत पुनरावलोकन सूची बनाउन कुनै पनि प्याकबाट शब्दहरू सङ्ग्रह गर्नुहोस्।',
    openCore: 'मूल शब्दभण्डार (७८ अध्याय) खोल्नुहोस्',
    nextPack: 'अर्को प्याक',
  },
  zh: {
    backToVocab: '词汇',
    backToPacks: 'IELTS 学术词汇库',
    title: 'IELTS 学术词汇库',
    subtitle: '专为 IELTS 打造的 10 大主题包（100 个 Band 7.5-8.5 核心搭配、同义改写与地道口语表达）。',
    searchPlaceholder: '搜索词条、释义或搭配...',
    allPacks: '全部 10 个主题包',
    savedTab: (n) => `已收藏 (${n})`,
    cardsTab: '词卡学习',
    checkTab: '同义改写测验',
    collocations: '高频自然搭配',
    upgrade: 'Band 8 升级对比',
    saveWord: '收藏',
    savedWord: '已收藏',
    noSaved: '在任意主题包中收藏重点词汇，即可在此集中复习。',
    openCore: '查看核心基础词汇 (78章)',
    nextPack: '下一主题包',
  },
  ko: {
    backToVocab: '어휘',
    backToPacks: 'IELTS 아카데믹 어휘',
    title: 'IELTS 아카데믹 어휘',
    subtitle: 'IELTS 고득점을 위한 10개 테마 팩(Band 7.5-8.5 핵심 연어·패러프레이징·구어 표현 100개)입니다.',
    searchPlaceholder: '단어, 뜻 또는 연어 검색...',
    allPacks: '전체 10개 팩',
    savedTab: (n) => `저장됨 (${n})`,
    cardsTab: '학습 카드',
    checkTab: '패러프레이징 체크',
    collocations: '자연스러운 연어',
    upgrade: 'Band 8 업그레이드',
    saveWord: '저장',
    savedWord: '저장됨',
    noSaved: '어려운 단어나 연어를 저장해 나만의 복습 노트를 만들어 보세요.',
    openCore: '기초 어휘 (78챕터) 보기',
    nextPack: '다음 팩',
  },
}

function loadSaved(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

function saveSaved(ids: string[]) {
  try {
    window.localStorage.setItem(SAVED_KEY, JSON.stringify(ids))
  } catch {
    /* ignore blocked storage */
  }
}

function parsePackFromHash(): string | null {
  if (typeof window === 'undefined') return null
  const hash = window.location.hash || ''
  const qIdx = hash.indexOf('?')
  if (qIdx < 0) return null
  const params = new URLSearchParams(hash.slice(qIdx + 1))
  const pk = params.get('pack')
  return pk && IELTS_LEXICON_PACKS.some((p) => p.id === pk) ? pk : null
}

export default function IeltsLexiconApp({
  backHref,
  coreHref,
}: {
  backHref: string
  coreHref: string
}) {
  const { activeLanguage } = useLanguage()
  const ui = UI_COPY[activeLanguage] || UI_COPY.en
  const [activePackId, setActivePackId] = useState<string | null>(parsePackFromHash)
  const [hubView, setHubView] = useState<'packs' | 'saved'>('packs')
  const [query, setQuery] = useState('')
  const [savedIds, setSavedIds] = useState<string[]>(loadSaved)
  const [packMode, setPackMode] = useState<'cards' | 'check'>('cards')
  const [quizPicks, setQuizPicks] = useState<Record<string, number>>({})

  useEffect(() => {
    const onHash = () => setActivePackId(parsePackFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const openPack = (id: string | null) => {
    setActivePackId(id)
    setPackMode('cards')
    setQuizPicks({})
    if (typeof window !== 'undefined') {
      const base = '#/lesson/146/study?from=ielts&tab=lexicon'
      window.location.hash = id ? `${base}&pack=${id}` : base
      const vp = document.getElementById('aw-content')
      if (vp) vp.scrollTop = 0
      else window.scrollTo(0, 0)
    }
  }

  const toggleSave = (entryId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(entryId) ? prev.filter((x) => x !== entryId) : [...prev, entryId]
      saveSaved(next)
      return next
    })
  }

  const allEntries = useMemo(
    () =>
      IELTS_LEXICON_PACKS.flatMap((pack) =>
        pack.entries.map((entry) => ({ ...entry, packCode: pack.code, packTitle: pack.title, packId: pack.id }))
      ),
    []
  )

  const searchMatches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return allEntries.filter(
      (e) =>
        e.term.toLowerCase().includes(q) ||
        e.meaning.toLowerCase().includes(q) ||
        e.collocations.some((c) => c.toLowerCase().includes(q))
    )
  }, [allEntries, query])

  const savedEntries = useMemo(
    () => allEntries.filter((e) => savedIds.includes(e.id)),
    [allEntries, savedIds]
  )

  const activePack: IeltsLexiconPack | null = activePackId
    ? IELTS_LEXICON_PACKS.find((p) => p.id === activePackId) || null
    : null

  if (!activePack) {
    return (
      <div className="ilx-page">
        <a className="vl-back" href={backHref}>
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{ui.backToVocab}</span>
        </a>

        <header className="ilx-head">
          <h1>{ui.title}</h1>
          <p>{ui.subtitle}</p>
        </header>

        <div className="ilx-toolbar">
          <input
            type="search"
            className="ilx-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            aria-label={ui.searchPlaceholder}
          />
          <div className="ilx-view-tabs" role="tablist">
            <button type="button" role="tab" aria-selected={hubView === 'packs'} onClick={() => setHubView('packs')}>
              {ui.allPacks}
            </button>
            <button type="button" role="tab" aria-selected={hubView === 'saved'} onClick={() => setHubView('saved')}>
              {ui.savedTab(savedIds.length)}
            </button>
          </div>
        </div>

        {query.trim() ? (
          <div className="ilx-entry-list">
            {searchMatches.length === 0 ? (
              <p className="ilx-empty">No matching entries found for "{query.trim()}".</p>
            ) : (
              searchMatches.map((entry) => (
                <article key={entry.id} className="ilx-entry-card">
                  <div className="ilx-entry-top">
                    <div>
                      <strong>{entry.term}</strong>
                      <span className="ilx-pos">{entry.pos}</span>
                      <span className="ilx-pack-ref">{entry.packCode} · {entry.packTitle}</span>
                    </div>
                    <button
                      type="button"
                      className={`ilx-save-btn${savedIds.includes(entry.id) ? ' is-saved' : ''}`}
                      onClick={() => toggleSave(entry.id)}
                    >
                      {savedIds.includes(entry.id) ? ui.savedWord : ui.saveWord}
                    </button>
                  </div>
                  <p className="ilx-meaning">{entry.meaning}</p>
                  <p className="ilx-example">{entry.example}</p>
                </article>
              ))
            )}
          </div>
        ) : hubView === 'saved' ? (
          <div className="ilx-entry-list">
            {savedEntries.length === 0 ? (
              <p className="ilx-empty">{ui.noSaved}</p>
            ) : (
              savedEntries.map((entry) => (
                <article key={entry.id} className="ilx-entry-card">
                  <div className="ilx-entry-top">
                    <div>
                      <strong>{entry.term}</strong>
                      <span className="ilx-pos">{entry.pos}</span>
                      <span className="ilx-pack-ref">{entry.packCode} · {entry.packTitle}</span>
                    </div>
                    <button
                      type="button"
                      className="ilx-save-btn is-saved"
                      onClick={() => toggleSave(entry.id)}
                    >
                      {ui.savedWord}
                    </button>
                  </div>
                  <p className="ilx-meaning">{entry.meaning}</p>
                  <div className="ilx-colloc-row">
                    {entry.collocations.map((c) => (
                      <span key={c} className="ilx-colloc-pill">{c}</span>
                    ))}
                  </div>
                  <p className="ilx-example">{entry.example}</p>
                </article>
              ))
            )}
          </div>
        ) : (
          <div className="ilx-pack-grid" role="list">
            {IELTS_LEXICON_PACKS.map((pack) => (
              <button
                key={pack.id}
                type="button"
                role="listitem"
                className="ilx-pack-card"
                onClick={() => openPack(pack.id)}
              >
                <div className="ilx-pack-top">
                  <span className="ilx-code">{pack.code}</span>
                  <span className="ilx-skill">{pack.skillFocus}</span>
                </div>
                <h2>{pack.title}</h2>
                <p>{pack.summary}</p>
                <span className="ilx-pack-meta">{pack.entries.length} entries · {pack.quizzes.length} checks</span>
              </button>
            ))}
          </div>
        )}

        <div className="ilx-foot-link">
          <a href={coreHref}>{ui.openCore}</a>
        </div>
      </div>
    )
  }

  const pIdx = IELTS_LEXICON_PACKS.findIndex((p) => p.id === activePack.id)
  const nextPack = IELTS_LEXICON_PACKS[pIdx + 1] || null

  return (
    <div className="ilx-page is-detail">
      <div className="ilx-sticky-bar">
        <button type="button" className="ilx-back-btn" onClick={() => openPack(null)}>
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{ui.backToPacks}</span>
        </button>

        <div className="ilx-view-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={packMode === 'cards'} onClick={() => setPackMode('cards')}>
            {ui.cardsTab} ({activePack.entries.length})
          </button>
          <button type="button" role="tab" aria-selected={packMode === 'check'} onClick={() => setPackMode('check')}>
            {ui.checkTab} ({activePack.quizzes.length})
          </button>
        </div>
      </div>

      <header className="ilx-detail-head">
        <span className="ilx-code">{activePack.code} · {activePack.skillFocus}</span>
        <h1>{activePack.title}</h1>
        <p>{activePack.summary}</p>
      </header>

      {packMode === 'cards' ? (
        <div className="ilx-entry-list">
          {activePack.entries.map((entry) => {
            const isSaved = savedIds.includes(entry.id)
            return (
              <article key={entry.id} className="ilx-entry-card">
                <div className="ilx-entry-top">
                  <div>
                    <strong>{entry.term}</strong>
                    <span className="ilx-pos">{entry.pos}</span>
                  </div>
                  <button
                    type="button"
                    className={`ilx-save-btn${isSaved ? ' is-saved' : ''}`}
                    onClick={() => toggleSave(entry.id)}
                  >
                    {isSaved ? ui.savedWord : ui.saveWord}
                  </button>
                </div>
                <p className="ilx-meaning">{entry.meaning}</p>
                <div className="ilx-colloc-row" aria-label={ui.collocations}>
                  {entry.collocations.map((c) => (
                    <span key={c} className="ilx-colloc-pill">{c}</span>
                  ))}
                </div>
                <p className="ilx-upgrade">
                  <strong>{ui.upgrade}:</strong> {entry.band6Upgrade}
                </p>
                <p className="ilx-example">{entry.example}</p>
              </article>
            )
          })}

          <div className="ilx-actions-row">
            <button type="button" className="ilx-btn-primary" onClick={() => setPackMode('check')}>
              {ui.checkTab} ({activePack.quizzes.length})
            </button>
          </div>
        </div>
      ) : (
        <div className="ilx-quiz-list">
          {activePack.quizzes.map((q, qIdx) => {
            const picked = quizPicks[q.id]
            const answered = picked !== undefined
            return (
              <section key={q.id} className="ilx-entry-card">
                <p className="ilx-quiz-prompt">
                  <span className="ilx-quiz-num">{qIdx + 1}</span>
                  {q.prompt}
                </p>
                <div className="ilx-quiz-opts">
                  {q.options.map((opt, oIdx) => {
                    const isRight = answered && oIdx === q.answer
                    const isWrong = answered && picked === oIdx && oIdx !== q.answer
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={answered}
                        className={`ilx-quiz-opt${isRight ? ' is-right' : ''}${isWrong ? ' is-wrong' : ''}`}
                        onClick={() => setQuizPicks((prev) => ({ ...prev, [q.id]: oIdx }))}
                      >
                        <span className="ilx-code">{'ABC'[oIdx]}</span>
                        <span>{opt}</span>
                      </button>
                    )
                  })}
                </div>
                {answered && (
                  <p className={`ilx-quiz-fb ${picked === q.answer ? 'is-right' : 'is-wrong'}`}>
                    {q.explanation}
                  </p>
                )}
              </section>
            )
          })}

          <div className="ilx-actions-row">
            <button type="button" className="ilx-btn-secondary" onClick={() => setPackMode('cards')}>
              {ui.cardsTab}
            </button>
            {nextPack ? (
              <button type="button" className="ilx-btn-primary" onClick={() => openPack(nextPack.id)}>
                {ui.nextPack}: {nextPack.code} {nextPack.title}
              </button>
            ) : (
              <button type="button" className="ilx-btn-primary" onClick={() => openPack(null)}>
                {ui.backToPacks}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
