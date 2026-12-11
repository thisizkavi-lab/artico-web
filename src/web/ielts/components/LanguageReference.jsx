/**
 * Searchable Language & Criteria Reference Bank.
 * Resurfaces precision distinctions, collocations, Task 1 visual language,
 * Speaking discourse frames, grammar repairs, and register guidelines.
 */
import React, { useMemo, useState } from 'react'
import { LANGUAGE_BANK_TABS } from '../data/languageBank.js'

export function LanguageReference({ initialTab = 'concepts' }) {
  const validTab = LANGUAGE_BANK_TABS.some((t) => t.id === initialTab) ? initialTab : 'concepts'
  const [activeTab, setActiveTab] = useState(validTab)
  const [query, setQuery] = useState('')

  const currentTabObj = LANGUAGE_BANK_TABS.find((t) => t.id === activeTab) || LANGUAGE_BANK_TABS[0]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const source = q
      ? LANGUAGE_BANK_TABS.flatMap((t) => t.items)
      : currentTabObj.items
    if (!q) return source
    return source.filter(
      (item) =>
        item.headword.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
  }, [activeTab, currentTabObj, query])

  return (
    <div className="ie2-wrap">
      <header className="ie2-skill-head">
        <div>
          <h1>Language &amp; Criteria Reference</h1>
          <p>
            Searchable precision distinctions, natural collocations, Task 1 data frames, Speaking signposts, and Band 6 to 7+ grammar repairs.
          </p>
        </div>
      </header>

      <div className="ie2-search-bar">
        <input
          type="search"
          className="ie2-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Search 140+ entries (e.g. "compare", "passive", "peak", "however")...'
          aria-label="Search Language Reference"
        />
        {query && (
          <button type="button" className="ie2-btn-secondary" onClick={() => setQuery('')}>
            Clear
          </button>
        )}
      </div>

      {!query && (
        <div className="ie2-filter-row" role="tablist" aria-label="Language categories">
          {LANGUAGE_BANK_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`ie2-chip${activeTab === tab.id ? ' is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label} ({tab.items.length})
            </button>
          ))}
        </div>
      )}

      <div className="ie2-ref-list">
        {filtered.length === 0 ? (
          <div className="ie2-card">
            <p className="muted">No matching entries found for "{query}".</p>
          </div>
        ) : (
          filtered.map((item) => (
            <article key={item.id} className="ie2-ref-row">
              <strong>{item.headword}</strong>
              <p>{item.detail}</p>
            </article>
          ))
        )}
      </div>
    </div>
  )
}
