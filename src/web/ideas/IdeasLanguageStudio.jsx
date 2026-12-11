import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import {
  CLEAR_THOUGHT_FUNCTIONS,
  CONCEPTUAL_DISTINCTIONS,
  LANGUAGE_FRICTION_DRILLS,
  getClearThoughtFunction,
  getConceptualDistinction,
} from './languageData'

const STUDIO_TABS = [
  {
    id: 'functions',
    en: 'Discourse Functions',
    ja: '思考・表現機能',
    count: CLEAR_THOUGHT_FUNCTIONS.length,
  },
  {
    id: 'distinctions',
    en: 'Conceptual Distinctions',
    ja: '概念的区別',
    count: CONCEPTUAL_DISTINCTIONS.length,
  },
  {
    id: 'simulator',
    en: 'Friction Simulator',
    ja: '実践シミュレーター',
    count: LANGUAGE_FRICTION_DRILLS.length,
  },
]

const VALID_TABS = new Set(STUDIO_TABS.map((t) => t.id))

const REGISTER_META = [
  {
    key: 'conversational',
    en: 'Conversational',
    ja: '会話・口語',
    hintEn: 'Live discussion & reviews',
    hintJa: '会議・対話・口頭議論',
  },
  {
    key: 'analytical',
    en: 'Analytical',
    ja: '分析・論考',
    hintEn: 'Essays & written memos',
    hintJa: '論考・メモ・批評',
  },
  {
    key: 'crisp',
    en: 'Crisp (Executive)',
    ja: '簡潔 (要点)',
    hintEn: 'Decisions & concise summaries',
    hintJa: '意思決定・短い要点提示',
  },
]

const REGISTER_BY_KEY = Object.fromEntries(REGISTER_META.map((item) => [item.key, item]))

const DOMAIN_JA_LABELS = {
  'Clarity & Explanation': '明晰さと説明',
  'Decision & Ethics': '意思決定と倫理',
  'Epistemology & Forecasting': '認識論と予測',
  'Accountability & Causation': '責任と因果',
  'Epistemic Stance': '認識上の姿勢',
  'Ethics & Society': '倫理と社会',
  'Epistemology & Science': '認識論と科学',
  'Systems & Strategy': 'システムと戦略',
  'Epistemology & Learning': '認識論と学び',
  'Inference & Evidence': '推論と根拠',
  'Political Philosophy': '政治哲学',
  'Decision & Economics': '意思決定と経済',
  'Economics & Judgment': '経済と判断',
  'Motivation & Voice': '動機と自分の声',
  'Civic & Moral Reasoning': '市民・道徳的推論',
  'Independent Thinking': '独立した思考',
}

const DRILL_OPTION_ORDERS = [
  [1, 0, 2],
  [2, 1, 0],
  [0, 2, 1],
  [1, 2, 0],
  [2, 0, 1],
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
]

const OPTION_LETTERS = ['A', 'B', 'C']

const padTwo = (num) => String(num).padStart(2, '0')

function scrollBehavior() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'auto'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

function readHashBase() {
  if (typeof window === 'undefined' || !window.location) return ''
  const rawHash = window.location.hash || ''
  const queryStart = rawHash.indexOf('?')
  return (queryStart === -1 ? rawHash : rawHash.slice(0, queryStart)).replace(/\/+$/, '')
}

function readHashQuery() {
  if (typeof window === 'undefined' || !window.location) return new URLSearchParams()
  const rawHash = window.location.hash || ''
  const queryStart = rawHash.indexOf('?')
  if (queryStart === -1) return new URLSearchParams()
  return new URLSearchParams(rawHash.slice(queryStart + 1))
}

function replaceHashQuery(paramsObj) {
  if (typeof window === 'undefined' || !window.location || !window.history?.replaceState) return
  const rawHash = window.location.hash || '#/application/ideas/language'
  const queryStart = rawHash.indexOf('?')
  const baseHash = queryStart === -1 ? rawHash : rawHash.slice(0, queryStart)
  const nextParams = new URLSearchParams()
  for (const [key, value] of Object.entries(paramsObj)) {
    if (typeof value === 'string' && value.trim()) {
      nextParams.set(key, value.trim())
    }
  }
  const serialized = nextParams.toString()
  const nextHash = serialized ? `${baseHash}?${serialized}` : baseHash
  const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`
  try {
    window.history.replaceState(window.history.state, '', nextUrl)
  } catch {
    // Ignore history API restrictions in sandboxed browsing contexts.
  }
}

function resolveInitialState({ initialTab, initialFnId, initialDistId } = {}) {
  const query = readHashQuery()
  const rawTab = query.get('tab')
  const rawFn = query.get('fn') || initialFnId || ''
  const rawDist = query.get('dist') || initialDistId || ''
  const rawDrill = query.get('drill') || ''

  const validFn = getClearThoughtFunction(rawFn)
  const validDist = getConceptualDistinction(rawDist)
  const validDrill = LANGUAGE_FRICTION_DRILLS.find((d) => d.id === rawDrill) || null

  let tab = 'functions'
  if (validDist && rawTab !== 'functions' && rawTab !== 'simulator') {
    tab = 'distinctions'
  } else if (validFn && rawTab !== 'distinctions' && rawTab !== 'simulator') {
    tab = 'functions'
  } else if (validDrill && rawTab !== 'functions' && rawTab !== 'distinctions') {
    tab = 'simulator'
  } else if (VALID_TABS.has(rawTab)) {
    tab = rawTab
  } else if (VALID_TABS.has(initialTab)) {
    tab = initialTab
  }

  return {
    tab,
    fnId: validFn ? validFn.id : CLEAR_THOUGHT_FUNCTIONS[0].id,
    distId: validDist ? validDist.id : null,
    drillId: validDrill ? validDrill.id : LANGUAGE_FRICTION_DRILLS[0].id,
  }
}

async function copyTextToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy textarea copy.
    }
  }
  if (typeof document === 'undefined') return false
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    area.style.pointerEvents = 'none'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return Boolean(ok)
  } catch {
    return false
  }
}

function orderedDrillOptions(drill, drillIndex) {
  const opts = Array.isArray(drill?.options) ? drill.options : []
  if (opts.length !== 3) {
    return opts.map((opt, idx) => ({
      ...opt,
      originalIndex: idx,
      displayLetter: OPTION_LETTERS[idx] || String(idx + 1),
    }))
  }
  const order = DRILL_OPTION_ORDERS[drillIndex % DRILL_OPTION_ORDERS.length]
  return order.map((origIdx, slotIdx) => ({
    ...opts[origIdx],
    originalIndex: origIdx,
    displayLetter: OPTION_LETTERS[slotIdx],
  }))
}

export default function IdeasLanguageStudio({
  initialTab,
  initialFnId,
  initialDistId,
} = {}) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const tx = useCallback((en, ja) => (isJa ? ja : en), [isJa])

  const initial = useMemo(
    () => resolveInitialState({ initialTab, initialFnId, initialDistId }),
    [initialTab, initialFnId, initialDistId],
  )

  const [activeTab, setActiveTab] = useState(initial.tab)
  const [activeFnId, setActiveFnId] = useState(initial.fnId)
  const [focusedDistId, setFocusedDistId] = useState(initial.distId)
  const [activeDrillId, setActiveDrillId] = useState(initial.drillId)

  const [fnQuery, setFnQuery] = useState('')
  const [copiedKey, setCopiedKey] = useState('')
  const [copyStatusAnnouncement, setCopyStatusAnnouncement] = useState('')
  const copyTimerRef = useRef(null)
  const studioTopRef = useRef(null)
  const fnDetailRef = useRef(null)

  const [distQuery, setDistQuery] = useState('')
  const [selectedDomain, setSelectedDomain] = useState('ALL')
  const [expandedTraps, setExpandedTraps] = useState(() =>
    initial.distId ? { [initial.distId]: true } : {},
  )
  const distCardRefs = useRef({})
  const pendingDistScrollRef = useRef(initial.distId)

  const [revealedFlaws, setRevealedFlaws] = useState({})
  const [exploredChoices, setExploredChoices] = useState({})
  const [compareAllOptions, setCompareAllOptions] = useState({})

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const mountedBase = readHashBase()
    const onHashChange = () => {
      const currentBase = readHashBase()
      const isLanguageBase =
        currentBase === '#/application/ideas/language' ||
        currentBase.startsWith('#/application/ideas/language/') ||
        (mountedBase && currentBase === mountedBase)
      if (!isLanguageBase) return

      const q = readHashQuery()
      if (!q.has('tab') && !q.has('fn') && !q.has('dist') && !q.has('drill')) {
        setActiveTab('functions')
        setActiveFnId(CLEAR_THOUGHT_FUNCTIONS[0].id)
        setFocusedDistId(null)
        setFnQuery('')
        pendingDistScrollRef.current = null
        return
      }

      const next = resolveInitialState()
      setActiveTab(next.tab)
      if (q.has('fn')) {
        setActiveFnId(next.fnId)
        setFnQuery('')
      }
      if (q.has('dist') && next.distId) {
        setFocusedDistId(next.distId)
        setDistQuery('')
        setSelectedDomain('ALL')
        setExpandedTraps((prev) => ({ ...prev, [next.distId]: true }))
        pendingDistScrollRef.current = next.distId
      }
      if (q.has('drill')) {
        setActiveDrillId(next.drillId)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (activeTab !== 'distinctions') return
    const targetId = pendingDistScrollRef.current
    if (!targetId) return
    const node = distCardRefs.current[targetId]
    if (node && typeof node.scrollIntoView === 'function') {
      node.scrollIntoView({ behavior: scrollBehavior(), block: 'center' })
      pendingDistScrollRef.current = null
    }
  }, [activeTab, focusedDistId, selectedDomain, distQuery])

  const handleSelectTab = useCallback(
    (tabId) => {
      if (!VALID_TABS.has(tabId)) return
      setActiveTab(tabId)
      if (tabId === 'functions') {
        replaceHashQuery({ tab: 'functions', fn: activeFnId })
      } else if (tabId === 'distinctions') {
        replaceHashQuery(
          focusedDistId
            ? { tab: 'distinctions', dist: focusedDistId }
            : { tab: 'distinctions' },
        )
      } else {
        replaceHashQuery({ tab: 'simulator', drill: activeDrillId })
      }
    },
    [activeFnId, focusedDistId, activeDrillId],
  )

  const handleTabKeyDown = useCallback(
    (event, index) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      event.preventDefault()
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const nextIndex = (index + delta + STUDIO_TABS.length) % STUDIO_TABS.length
      const nextTab = STUDIO_TABS[nextIndex]
      handleSelectTab(nextTab.id)
      const nextBtn = document.getElementById(`id2-lang-tab-${nextTab.id}`)
      if (nextBtn) nextBtn.focus()
    },
    [handleSelectTab],
  )

  const handleSelectFunction = useCallback((fnId, { scrollToDetail = false } = {}) => {
    const found = getClearThoughtFunction(fnId)
    if (!found) return
    setActiveTab('functions')
    setActiveFnId(found.id)
    replaceHashQuery({ tab: 'functions', fn: found.id })
    if (scrollToDetail) {
      window.requestAnimationFrame(() => {
        const target = fnDetailRef.current || studioTopRef.current
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
        }
      })
    }
  }, [])

  const handleJumpToFunctionFromDrill = useCallback(
    (fnId) => {
      setFnQuery('')
      handleSelectFunction(fnId, { scrollToDetail: true })
    },
    [handleSelectFunction],
  )

  const handleSelectDrill = useCallback((drillId) => {
    const found = LANGUAGE_FRICTION_DRILLS.find((d) => d.id === drillId)
    if (!found) return
    setActiveTab('simulator')
    setActiveDrillId(found.id)
    replaceHashQuery({ tab: 'simulator', drill: found.id })
  }, [])

  const handleCopyPhrase = useCallback(
    async (key, text) => {
      const ok = await copyTextToClipboard(text)
      if (!ok) return
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      setCopiedKey(key)
      setCopyStatusAnnouncement(
        isJa ? 'フレーズをコピーしました。' : 'Copied phrase to clipboard.',
      )
      copyTimerRef.current = setTimeout(() => {
        setCopiedKey('')
      }, 2200)
    },
    [isJa],
  )

  const handleToggleTrap = useCallback((distId) => {
    setExpandedTraps((prev) => ({
      ...prev,
      [distId]: !prev[distId],
    }))
    setFocusedDistId(distId)
    replaceHashQuery({ tab: 'distinctions', dist: distId })
  }, [])

  const filteredFunctions = useMemo(() => {
    const q = fnQuery.trim().toLowerCase()
    if (!q) return CLEAR_THOUGHT_FUNCTIONS
    return CLEAR_THOUGHT_FUNCTIONS.filter((fn) => {
      const haystack = [
        padTwo(fn.num),
        fn.title,
        fn.titleJa,
        fn.cognitiveJob,
        fn.cognitiveJobJa,
        ...fn.registers.conversational,
        ...fn.registers.analytical,
        ...fn.registers.crisp,
        fn.misuseTrap.name,
        fn.misuseTrap.whyItFails,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [fnQuery])

  const activeFn = useMemo(
    () => getClearThoughtFunction(activeFnId) || CLEAR_THOUGHT_FUNCTIONS[0],
    [activeFnId],
  )

  const activeFnIndex = useMemo(
    () => CLEAR_THOUGHT_FUNCTIONS.findIndex((fn) => fn.id === activeFn.id),
    [activeFn.id],
  )

  const relatedDrillForActiveFn = useMemo(
    () => LANGUAGE_FRICTION_DRILLS.find((d) => d.targetFunctionId === activeFn.id) || null,
    [activeFn.id],
  )

  const uniqueDomains = useMemo(() => {
    const seen = new Set()
    const list = []
    for (const d of CONCEPTUAL_DISTINCTIONS) {
      if (d.domain && !seen.has(d.domain)) {
        seen.add(d.domain)
        list.push(d.domain)
      }
    }
    return list
  }, [])

  const filteredDistinctions = useMemo(() => {
    const q = distQuery.trim().toLowerCase()
    return CONCEPTUAL_DISTINCTIONS.filter((d) => {
      if (selectedDomain !== 'ALL' && d.domain !== selectedDomain) return false
      if (!q) return true
      const domainJa = DOMAIN_JA_LABELS[d.domain] || ''
      const haystack = [
        padTwo(d.num),
        d.left,
        d.right,
        d.leftJa,
        d.rightJa,
        d.domain,
        domainJa,
        d.criterion,
        d.scholarlyAnchor,
        d.contrastInAction,
        d.confusionTrap,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [distQuery, selectedDomain])

  const allVisibleTrapsExpanded = useMemo(() => {
    if (filteredDistinctions.length === 0) return false
    return filteredDistinctions.every((d) => Boolean(expandedTraps[d.id]))
  }, [filteredDistinctions, expandedTraps])

  const handleToggleAllVisibleTraps = useCallback(() => {
    const nextVal = !allVisibleTrapsExpanded
    setExpandedTraps((prev) => {
      const updated = { ...prev }
      for (const d of filteredDistinctions) {
        updated[d.id] = nextVal
      }
      return updated
    })
  }, [allVisibleTrapsExpanded, filteredDistinctions])

  const activeDrillIndex = useMemo(() => {
    const idx = LANGUAGE_FRICTION_DRILLS.findIndex((d) => d.id === activeDrillId)
    return idx >= 0 ? idx : 0
  }, [activeDrillId])

  const activeDrill = LANGUAGE_FRICTION_DRILLS[activeDrillIndex]
  const activeDrillTargetFn = useMemo(
    () => getClearThoughtFunction(activeDrill.targetFunctionId),
    [activeDrill.targetFunctionId],
  )
  const displayOptions = useMemo(
    () => orderedDrillOptions(activeDrill, activeDrillIndex),
    [activeDrill, activeDrillIndex],
  )

  const drillChoiceList = exploredChoices[activeDrill.id] || []
  const isFlawRevealed = Boolean(revealedFlaws[activeDrill.id])
  const isComparingAll = Boolean(compareAllOptions[activeDrill.id])

  const handlePickDrillOption = useCallback((drillId, originalIndex) => {
    setExploredChoices((prev) => {
      const current = prev[drillId] || []
      if (current.includes(originalIndex)) return prev
      return { ...prev, [drillId]: [...current, originalIndex] }
    })
  }, [])

  const handleToggleFlaw = useCallback((drillId) => {
    setRevealedFlaws((prev) => ({
      ...prev,
      [drillId]: !prev[drillId],
    }))
  }, [])

  const handleToggleCompareAll = useCallback((drillId) => {
    setCompareAllOptions((prev) => ({
      ...prev,
      [drillId]: !prev[drillId],
    }))
  }, [])

  const handleResetDrill = useCallback((drillId) => {
    setRevealedFlaws((prev) => ({ ...prev, [drillId]: false }))
    setExploredChoices((prev) => ({ ...prev, [drillId]: [] }))
    setCompareAllOptions((prev) => ({ ...prev, [drillId]: false }))
  }, [])

  return (
    <div ref={studioTopRef} className="id2-stack">
      <span className="id2-sr-only" aria-live="polite">
        {copyStatusAnnouncement}
      </span>

      {/* Clean Studio Header & 3-Tab Switcher */}
      <header className="id2-studio-header">
        <div className="id2-studio-header-top">
          <h1>
            {tx(
              'Language of Clear Thought',
              '思考を伝える英語表現 (Language of Clear Thought)',
            )}
          </h1>

          <div
            className="id2-nav-pills"
            role="tablist"
            aria-label={tx('Language Studio sections', '言語スタジオのセクション')}
          >
            {STUDIO_TABS.map((tab, index) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  id={`id2-lang-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`id2-lang-panel-${tab.id}`}
                  tabIndex={active ? 0 : -1}
                  className={`id2-nav-pill${active ? ' is-active' : ''}`}
                  onClick={() => handleSelectTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span>{tx(tab.en, tab.ja)}</span>
                  <span className="id2-mono">({tab.count})</span>
                </button>
              )
            })}
          </div>
        </div>

        <p className="id2-muted">
          {tx(
            'Choose phrasing by cognitive move and room register across 12 discourse functions, 16 conceptual distinctions, and 8 friction drills.',
            '12の談話機能、16の概念的区別、8つの実践フリクション演習から、思考の動きと場に合う自然な英語を探します。',
          )}
        </p>
      </header>

      {/* =====================================================================
          TAB 1: 12 DISCOURSE FUNCTIONS
         ===================================================================== */}
      {activeTab === 'functions' && (
        <section
          id="id2-lang-panel-functions"
          role="tabpanel"
          aria-labelledby="id2-lang-tab-functions"
          className="id2-fn-layout"
        >
          {/* Left Column: Search + 12-Function Rail */}
          <aside
            aria-label={tx('12 Discourse Functions index', '12の思考・表現機能一覧')}
            className="id2-stack-sm"
          >
            <div className="id2-search-row">
              <label htmlFor="id2-fn-search" className="id2-sr-only">
                {tx('Filter discourse functions', '思考・表現機能を検索')}
              </label>
              <input
                id="id2-fn-search"
                type="search"
                className="id2-search-input"
                value={fnQuery}
                onChange={(e) => setFnQuery(e.target.value)}
                placeholder={tx('Search functions or phrases...', '機能名・フレーズを検索...')}
              />
              {fnQuery && (
                <button
                  type="button"
                  className="id2-btn id2-btn-xs id2-btn-ghost"
                  onClick={() => setFnQuery('')}
                >
                  {tx('Clear', '解除')}
                </button>
              )}
            </div>

            {filteredFunctions.length === 0 ? (
              <div className="id2-empty-state">
                <p>
                  {tx(
                    'No discourse functions match that filter.',
                    '条件に一致する機能が見つかりませんでした。',
                  )}
                </p>
                <button
                  type="button"
                  className="id2-btn id2-btn-sm id2-btn-secondary"
                  onClick={() => setFnQuery('')}
                >
                  {tx('Show all 12 functions', '12機能をすべて表示')}
                </button>
              </div>
            ) : (
              <div
                className="id2-fn-rail"
                role="group"
                aria-label={tx('Select a discourse function', '思考・表現機能を選択')}
              >
                {filteredFunctions.map((fn) => {
                  const isSelected = fn.id === activeFn.id
                  return (
                    <button
                      key={fn.id}
                      type="button"
                      aria-pressed={isSelected}
                      className={`id2-fn-btn${isSelected ? ' is-active' : ''}`}
                      onClick={() => handleSelectFunction(fn.id)}
                    >
                      <span className="id2-lesson-num">{padTwo(fn.num)}</span>
                      <span className="id2-rail-text">
                        <span className="id2-rail-title" lang={isJa ? 'ja' : 'en'}>
                          {isJa ? fn.titleJa : fn.title}
                        </span>
                        <span className="id2-rail-sub" lang={isJa ? 'en' : 'ja'}>
                          {isJa ? fn.title : fn.titleJa}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </aside>

          {/* Right Column: Active Function Detail Surface */}
          <article
            ref={fnDetailRef}
            className="id2-card id2-stack"
            aria-label={activeFn.title}
          >
            <div className="id2-row-between">
              <span className="id2-kicker">
                {tx(
                  `Function ${padTwo(activeFn.num)} of ${CLEAR_THOUGHT_FUNCTIONS.length}`,
                  `機能 ${padTwo(activeFn.num)} / ${CLEAR_THOUGHT_FUNCTIONS.length}`,
                )}
              </span>

              <div className="id2-btn-row">
                <button
                  type="button"
                  className="id2-btn id2-btn-xs"
                  disabled={activeFnIndex <= 0}
                  onClick={() => {
                    const prevFn = CLEAR_THOUGHT_FUNCTIONS[activeFnIndex - 1]
                    if (prevFn) handleSelectFunction(prevFn.id)
                  }}
                >
                  {tx('← Prev', '← 前へ')}
                </button>
                <button
                  type="button"
                  className="id2-btn id2-btn-xs"
                  disabled={activeFnIndex >= CLEAR_THOUGHT_FUNCTIONS.length - 1}
                  onClick={() => {
                    const nextFn = CLEAR_THOUGHT_FUNCTIONS[activeFnIndex + 1]
                    if (nextFn) handleSelectFunction(nextFn.id)
                  }}
                >
                  {tx('Next →', '次へ →')}
                </button>
              </div>
            </div>

            <div className="id2-stack-xs">
              <h2 className="id2-task-title" lang="en">
                {activeFn.title}
              </h2>
              <p className="id2-jp" lang="ja">
                {activeFn.titleJa}
              </p>
              <p className="id2-prose-text" lang="en">
                {activeFn.cognitiveJob}
              </p>
              {isJa && (
                <p className="id2-jp" lang="ja">
                  {activeFn.cognitiveJobJa}
                </p>
              )}
            </div>

            {/* Flattened 3-Register Columns with Clean Hairline Phrase Rows & Inline Copy */}
            <div className="id2-stack-xs">
              <div className="id2-row-between">
                <span className="id2-label">
                  {tx('Register Comparison', '場に応じた3レジスター表現')}
                </span>
                <span className="id2-muted">
                  {tx('General American phrasing', '現代アメリカ英語')}
                </span>
              </div>

              <div className="id2-register-grid">
                {REGISTER_META.map((reg) => {
                  const phrases = activeFn.registers[reg.key] || []
                  return (
                    <div key={reg.key} className="id2-register-col">
                      <div className="id2-register-col-head">
                        <h4>{tx(reg.en, reg.ja)}</h4>
                        <span>{tx(reg.hintEn, reg.hintJa)}</span>
                      </div>

                      <ul className="id2-phrase-list">
                        {phrases.map((phrase, idx) => {
                          const key = `${activeFn.id}-${reg.key}-${idx}`
                          const isCopied = copiedKey === key
                          return (
                            <li key={key} className="id2-phrase-row">
                              <p lang="en" className="id2-phrase-text">
                                {phrase}
                              </p>
                              <button
                                type="button"
                                className={`id2-btn id2-btn-xs${
                                  isCopied ? ' id2-btn-copied' : ''
                                }`}
                                onClick={() => handleCopyPhrase(key, phrase)}
                                aria-label={tx(
                                  `Copy ${reg.en} phrase ${idx + 1}`,
                                  `${reg.ja}の表現例 ${idx + 1} をコピー`,
                                )}
                              >
                                {isCopied ? tx('Copied', '済') : tx('Copy', 'コピー')}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Contextual Examples: Spoken vs Written */}
            <div className="id2-hairline-section id2-stack-xs">
              <span className="id2-label">
                {tx('In Context: Spoken vs. Written', '実場面での使用例')}
              </span>
              <div className="id2-worked-grid">
                <div className="id2-worked-card">
                  <strong>
                    {tx('Spoken', '口頭')} · <span lang="en">{activeFn.examples.spoken.context}</span>
                  </strong>
                  <p lang="en">&ldquo;{activeFn.examples.spoken.text}&rdquo;</p>
                </div>

                <div className="id2-worked-card">
                  <strong>
                    {tx('Written', '文章')} · <span lang="en">{activeFn.examples.written.context}</span>
                  </strong>
                  <p lang="en">{activeFn.examples.written.text}</p>
                </div>
              </div>
            </div>

            {/* Misuse Trap & Natural Fix */}
            <div className="id2-hairline-section id2-stack-xs">
              <span className="id2-kicker">
                {tx('Misuse Trap & Repair', '不自然な誤用と自然な修正')}
              </span>
              <h3 className="id2-subhead" lang="en">
                {activeFn.misuseTrap.name}
              </h3>
              <p className="id2-muted" lang="en">
                <em>&ldquo;{activeFn.misuseTrap.example}&rdquo;</em>
              </p>
              <p className="id2-prose-text">
                <strong>{tx('Why it stalls: ', '問題点: ')}</strong>
                <span lang="en">{activeFn.misuseTrap.whyItFails}</span>
              </p>
              <p className="id2-prose-text">
                <strong>{tx('Natural fix: ', '自然な修正: ')}</strong>
                <span lang="en">{activeFn.misuseTrap.naturalFix}</span>
              </p>
            </div>

            {/* Collapsible Grammar & Prosody Notes + Simulator Link */}
            <details className="id2-drawer">
              <summary>
                {tx('Grammar & prosody notes', '文法と抑揚・間のポイント')}
              </summary>
              <div className="id2-drawer-body">
                <ul className="id2-clean-list">
                  {activeFn.grammarAndProsody.map((note, idx) => (
                    <li key={idx} lang="en">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </details>

            {relatedDrillForActiveFn && (
              <div className="id2-hairline-section id2-row-between">
                <span className="id2-muted">
                  {tx('Practice scenario:', '実践シナリオ:')}{' '}
                  <strong lang="en">{relatedDrillForActiveFn.context}</strong>
                </span>
                <button
                  type="button"
                  className="id2-btn id2-btn-secondary id2-btn-sm"
                  onClick={() => handleSelectDrill(relatedDrillForActiveFn.id)}
                >
                  {tx('Test in Friction Simulator →', 'シミュレーターで試す →')}
                </button>
              </div>
            )}
          </article>
        </section>
      )}

      {/* =====================================================================
          TAB 2: 16 CONCEPTUAL DISTINCTIONS
         ===================================================================== */}
      {activeTab === 'distinctions' && (
        <section
          id="id2-lang-panel-distinctions"
          role="tabpanel"
          aria-labelledby="id2-lang-tab-distinctions"
          className="id2-stack"
        >
          {/* Compact Search & Domain Filter Bar */}
          <div className="id2-card id2-stack-sm">
            <div className="id2-row-between">
              <div className="id2-search-row">
                <label htmlFor="id2-dist-search" className="id2-sr-only">
                  {tx('Search conceptual distinctions', '概念的区別を検索')}
                </label>
                <input
                  id="id2-dist-search"
                  type="search"
                  className="id2-search-input"
                  value={distQuery}
                  onChange={(e) => setDistQuery(e.target.value)}
                  placeholder={tx(
                    'Search pairs, criteria, or examples...',
                    '語句・基準・具体例を検索...',
                  )}
                />
                {(distQuery || selectedDomain !== 'ALL') && (
                  <button
                    type="button"
                    className="id2-btn id2-btn-sm id2-btn-ghost"
                    onClick={() => {
                      setDistQuery('')
                      setSelectedDomain('ALL')
                    }}
                  >
                    {tx('Reset', 'リセット')}
                  </button>
                )}
              </div>

              <div className="id2-row-inline">
                <span className="id2-muted id2-mono">
                  {filteredDistinctions.length} / {CONCEPTUAL_DISTINCTIONS.length}
                </span>
                <button
                  type="button"
                  className="id2-btn id2-btn-sm"
                  onClick={handleToggleAllVisibleTraps}
                  disabled={filteredDistinctions.length === 0}
                >
                  {allVisibleTrapsExpanded
                    ? tx('Collapse traps', '落とし穴を閉じる')
                    : tx('Expand traps', '落とし穴を開く')}
                </button>
              </div>
            </div>

            <div
              className="id2-chip-row"
              role="group"
              aria-label={tx('Filter distinctions by domain', '分野別フィルター')}
            >
              <button
                type="button"
                className={`id2-chip${selectedDomain === 'ALL' ? ' is-selected' : ''}`}
                aria-pressed={selectedDomain === 'ALL'}
                onClick={() => setSelectedDomain('ALL')}
              >
                {tx(`All (${CONCEPTUAL_DISTINCTIONS.length})`, `すべて (${CONCEPTUAL_DISTINCTIONS.length})`)}
              </button>
              {uniqueDomains.map((domain) => {
                const active = selectedDomain === domain
                return (
                  <button
                    key={domain}
                    type="button"
                    className={`id2-chip${active ? ' is-selected' : ''}`}
                    aria-pressed={active}
                    onClick={() => setSelectedDomain(active ? 'ALL' : domain)}
                  >
                    {isJa ? DOMAIN_JA_LABELS[domain] || domain : domain}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Distinction Cards Grid (Flattened with Clean Hairlines) */}
          {filteredDistinctions.length === 0 ? (
            <div className="id2-empty-state">
              <h3>
                {tx(
                  'No conceptual distinctions match your filter',
                  '一致する概念的区別が見つかりません',
                )}
              </h3>
              <button
                type="button"
                className="id2-btn id2-btn-secondary"
                onClick={() => {
                  setDistQuery('')
                  setSelectedDomain('ALL')
                }}
              >
                {tx('Show all 16 distinctions', '16組すべてを表示')}
              </button>
            </div>
          ) : (
            <div className="id2-distinction-grid">
              {filteredDistinctions.map((d) => {
                const isTrapOpen = Boolean(expandedTraps[d.id])
                const isFocused = focusedDistId === d.id
                const trapPanelId = `id2-dist-trap-${d.id}`
                return (
                  <article
                    key={d.id}
                    ref={(el) => {
                      if (el) distCardRefs.current[d.id] = el
                    }}
                    className={`id2-distinction-card${isFocused ? ' is-focused' : ''}`}
                  >
                    <div className="id2-meta-line">
                      <span className="id2-mono">{padTwo(d.num)}</span>
                      <span className="id2-meta-dot" aria-hidden="true">·</span>
                      <span className="id2-kicker">
                        {isJa ? DOMAIN_JA_LABELS[d.domain] || d.domain : d.domain}
                      </span>
                    </div>

                    <div>
                      <h3 className="id2-distinction-pair" lang="en">
                        <span>{d.left}</span>
                        <span className="id2-distinction-vs">vs.</span>
                        <span>{d.right}</span>
                      </h3>
                      <p className="id2-jp" lang="ja">
                        {d.leftJa} / {d.rightJa}
                      </p>
                    </div>

                    <p className="id2-prose-text" lang="en">
                      {d.criterion}
                    </p>

                    <div className="id2-distinction-sub">
                      <strong>{tx('In practice: ', '具体例: ')}</strong>
                      <span lang="en">{d.contrastInAction}</span>
                    </div>

                    <div className="id2-distinction-sub">
                      <strong>{tx('Anchor: ', '出典・背景: ')}</strong>
                      <span lang="en">{d.scholarlyAnchor}</span>
                    </div>

                    <div className="id2-distinction-sub">
                      <button
                        type="button"
                        className="id2-btn id2-btn-ghost id2-btn-xs"
                        aria-expanded={isTrapOpen}
                        aria-controls={trapPanelId}
                        onClick={() => handleToggleTrap(d.id)}
                      >
                        {isTrapOpen
                          ? tx('Hide confusion trap', '混同の罠を閉じる')
                          : tx('Confusion trap', '混同の落とし穴を見る')}
                      </button>

                      {isTrapOpen && (
                        <p id={trapPanelId} className="id2-prose-text" lang="en">
                          {d.confusionTrap}
                        </p>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          TAB 3: LIVE FRICTION SIMULATOR
         ===================================================================== */}
      {activeTab === 'simulator' && (
        <section
          id="id2-lang-panel-simulator"
          role="tabpanel"
          aria-labelledby="id2-lang-tab-simulator"
          className="id2-fn-layout"
        >
          {/* Left Column: 8-Scenario Rail (No Raw fn-XX IDs) */}
          <aside aria-label={tx('8 Friction Scenarios', '8つの実践シナリオ')}>
            <div
              className="id2-fn-rail"
              role="group"
              aria-label={tx('Select a friction scenario', 'シナリオを選択')}
            >
              {LANGUAGE_FRICTION_DRILLS.map((drill, idx) => {
                const selected = drill.id === activeDrill.id
                const explored = (exploredChoices[drill.id] || []).length > 0
                const targetFn = getClearThoughtFunction(drill.targetFunctionId)
                return (
                  <button
                    key={drill.id}
                    type="button"
                    aria-pressed={selected}
                    className={`id2-fn-btn${selected ? ' is-active' : ''}${
                      explored && !selected ? ' is-explored' : ''
                    }`}
                    onClick={() => handleSelectDrill(drill.id)}
                  >
                    <span className="id2-lesson-num">{padTwo(idx + 1)}</span>
                    <span className="id2-rail-text">
                      <span className="id2-rail-title" lang="en">
                        {drill.context}
                      </span>
                      {targetFn && (
                        <span className="id2-rail-sub">
                          {isJa ? targetFn.titleJa : targetFn.title}
                        </span>
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          </aside>

          {/* Right Column: Active Scenario Workspace */}
          <article className="id2-card id2-stack" aria-label={activeDrill.context}>
            <div className="id2-row-between">
              <div className="id2-meta-line">
                <span className="id2-kicker">
                  {tx(
                    `Scenario ${padTwo(activeDrillIndex + 1)} of ${padTwo(LANGUAGE_FRICTION_DRILLS.length)}`,
                    `シナリオ ${padTwo(activeDrillIndex + 1)} / ${padTwo(LANGUAGE_FRICTION_DRILLS.length)}`,
                  )}
                </span>
                <span className="id2-meta-dot" aria-hidden="true">·</span>
                <span lang="en">{activeDrill.context}</span>
              </div>

              {activeDrillTargetFn && (
                <button
                  type="button"
                  className="id2-btn id2-btn-secondary id2-btn-xs id2-btn-wrap"
                  onClick={() => handleJumpToFunctionFromDrill(activeDrillTargetFn.id)}
                >
                  {tx(
                    `Function ${padTwo(activeDrillTargetFn.num)}: ${activeDrillTargetFn.title} →`,
                    `機能 ${padTwo(activeDrillTargetFn.num)}: ${activeDrillTargetFn.titleJa} →`,
                  )}
                </button>
              )}
            </div>

            <div className="id2-stack-xs">
              <span className="id2-label">{tx('Situation', '状況')}</span>
              <p className="id2-lead" lang="en">
                {activeDrill.situation}
              </p>
            </div>

            {/* Step 1: Spot the Misuse Trap */}
            <div className="id2-hairline-section id2-stack-sm">
              <div className="id2-row-between">
                <span className="id2-label">
                  {tx('1. Wooden or Evasive Draft', '1. 不自然・回避的な返答例')}
                </span>
                <button
                  type="button"
                  className="id2-btn id2-btn-ghost id2-btn-xs"
                  aria-expanded={isFlawRevealed}
                  aria-controls={`id2-flaw-${activeDrill.id}`}
                  onClick={() => handleToggleFlaw(activeDrill.id)}
                >
                  {isFlawRevealed
                    ? tx('Hide diagnosis', '診断を閉じる')
                    : tx('Why this stalls', '問題点を見る')}
                </button>
              </div>

              <div className="id2-panel">
                <p className="id2-quote-excerpt" lang="en">
                  &ldquo;{activeDrill.artificialResponse}&rdquo;
                </p>
              </div>

              {isFlawRevealed && (
                <div id={`id2-flaw-${activeDrill.id}`} className="id2-trap-box">
                  <h4>{tx('Why it fails in this room', 'この場で空回りする理由')}</h4>
                  <p lang="en">{activeDrill.artificialFlaw}</p>
                </div>
              )}
            </div>

            {/* Step 2: 3 Register Options */}
            <div className="id2-hairline-section id2-stack-sm">
              <div className="id2-row-between">
                <span className="id2-label">
                  {tx('2. Compare Natural Responses', '2. 自然な返答候補を比較する')}
                </span>

                <div className="id2-btn-row">
                  <button
                    type="button"
                    className="id2-btn id2-btn-xs"
                    onClick={() => handleToggleCompareAll(activeDrill.id)}
                  >
                    {isComparingAll
                      ? tx('Hide unselected', '未選択を隠す')
                      : tx('Compare all 3', '3つすべて比較')}
                  </button>
                  {(drillChoiceList.length > 0 || isFlawRevealed || isComparingAll) && (
                    <button
                      type="button"
                      className="id2-btn id2-btn-xs id2-btn-ghost"
                      onClick={() => handleResetDrill(activeDrill.id)}
                    >
                      {tx('Reset', 'リセット')}
                    </button>
                  )}
                </div>
              </div>

              <div className="id2-stack-sm">
                {displayOptions.map((opt) => {
                  const isPicked = drillChoiceList.includes(opt.originalIndex)
                  const showFeedback = isPicked || isComparingAll
                  const regMeta = REGISTER_BY_KEY[opt.register] || REGISTER_META[0]
                  const stateClass = showFeedback
                    ? opt.isNatural
                      ? ' is-natural'
                      : ' is-friction'
                    : ''

                  return (
                    <div
                      key={`${activeDrill.id}-${opt.originalIndex}`}
                      className="id2-stack-xs"
                    >
                      <button
                        type="button"
                        aria-pressed={isPicked}
                        className={`id2-drill-option${stateClass}`}
                        onClick={() =>
                          handlePickDrillOption(activeDrill.id, opt.originalIndex)
                        }
                      >
                        <div className="id2-row-between">
                          <div className="id2-meta-line">
                            <span className="id2-mono">
                              {tx(`Option ${opt.displayLetter}`, `選択肢 ${opt.displayLetter}`)}
                            </span>
                            <span className="id2-meta-dot" aria-hidden="true">·</span>
                            <span>{tx(regMeta.en, regMeta.ja)}</span>
                          </div>

                          {showFeedback && (
                            <span
                              className={`id2-tag ${
                                opt.isNatural ? 'is-accent' : 'is-crimson'
                              }`}
                            >
                              {opt.isNatural
                                ? tx('Strong fit', '場に合う表現')
                                : tx('Creates friction', '摩擦が生じる点')}
                            </span>
                          )}
                        </div>

                        <p lang="en" className="id2-drill-option-text">
                          &ldquo;{opt.text}&rdquo;
                        </p>
                      </button>

                      {showFeedback && (
                        <p className="id2-muted">
                          <strong>
                            {opt.isNatural
                              ? tx('Why it works: ', '機能する理由: ')
                              : tx('Trade-off: ', '注意点: ')}
                          </strong>
                          <span lang="en">{opt.feedback}</span>
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <footer className="id2-lesson-footer">
              <div className="id2-btn-row">
                <button
                  type="button"
                  className="id2-btn id2-btn-sm"
                  disabled={activeDrillIndex <= 0}
                  onClick={() => {
                    const prev = LANGUAGE_FRICTION_DRILLS[activeDrillIndex - 1]
                    if (prev) handleSelectDrill(prev.id)
                  }}
                >
                  {tx('← Previous Scenario', '← 前のシナリオ')}
                </button>
                <button
                  type="button"
                  className="id2-btn id2-btn-sm"
                  disabled={activeDrillIndex >= LANGUAGE_FRICTION_DRILLS.length - 1}
                  onClick={() => {
                    const next = LANGUAGE_FRICTION_DRILLS[activeDrillIndex + 1]
                    if (next) handleSelectDrill(next.id)
                  }}
                >
                  {tx('Next Scenario →', '次のシナリオ →')}
                </button>
              </div>

              {activeDrillTargetFn && (
                <button
                  type="button"
                  className="id2-btn id2-btn-primary id2-btn-sm"
                  onClick={() => handleJumpToFunctionFromDrill(activeDrillTargetFn.id)}
                >
                  {tx(
                    `Study Function ${padTwo(activeDrillTargetFn.num)} →`,
                    `機能 ${padTwo(activeDrillTargetFn.num)} を詳しく見る →`,
                  )}
                </button>
              )}
            </footer>
          </article>
        </section>
      )}
    </div>
  )
}
