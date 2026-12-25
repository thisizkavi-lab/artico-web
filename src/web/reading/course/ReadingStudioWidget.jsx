import { useMemo, useState } from 'react'
import {
  SUPPORTED_GLOSS_LOCALES,
  UNIT_BY_ID,
  computeReadingProgress,
  getCachedGlossPack,
  lookupGlossEntry,
} from './readingCourseData'
import { speakReadingText } from './readingSpeech'
import { ReadingIcon } from './ReadingIcons'

const STUDIO_TABS = [
  { id: 'look', label: 'Look', icon: 'sliders' },
  { id: 'nav', label: 'Find', icon: 'list' },
  { id: 'annotate', label: 'Ink', icon: 'pen' },
  { id: 'words', label: 'Words', icon: 'globe' },
  { id: 'library', label: 'Export', icon: 'download' },
]

const COLLECTION_TAGS = [
  { id: 'favorites', label: 'Favorites' },
  { id: 'reread', label: 'Want to Reread' },
  { id: 'inspiring', label: 'Inspiring' },
  { id: 'studied', label: 'Studied' },
]

function extractUnitSections(unit) {
  if (!unit) return []
  if (unit.kind === 'storybook') {
    return (unit.spreads || []).map((sp, i) => ({
      index: i,
      label: `Spread ${sp.spread || i + 1}`,
      preview: String(sp.plain || '').slice(0, 68),
      text: sp.plain || '',
    }))
  }
  if (unit.kind === 'inter-p1') {
    return (unit.blocks || []).map((b, i) => ({
      index: i,
      label: b.speaker || b.label || `Part ${i + 1}`,
      preview: String(b.plain || '').slice(0, 68),
      text: `${b.speaker || ''} ${b.plain || ''}`,
    }))
  }
  return (unit.paragraphs || []).map((p, i) => ({
    index: i,
    label: p.heading || `Paragraph ${i + 1}`,
    preview: String(p.plain || '').slice(0, 68),
    text: p.plain || '',
  }))
}

export default function ReadingStudioWidget({
  unit,
  state,
  resolvedLocale,
  curPage = 0,
  bookBar = null,
  searchQuery = '',
  onSearchQueryChange,
  sketchActive = false,
  sketchTool = 'pen',
  sketchColor = '#1d3245',
  sketchWidth = 2.4,
  sketchCount = 0,
  onToggleSketchActive,
  onChangeSketchTool,
  onChangeSketchColor,
  onChangeSketchWidth,
  onUndoSketch,
  onClearSketch,
  onUpdateState,
  onJumpLocation,
  onPlayAudio,
  onRemoveHighlight,
  onAddBookmark,
  onRemoveBookmark,
  onToggleCollection,
  onOpenUnit,
  onToggleSaveWord,
  onExportNotes,
  open,
  onOpenChange,
}) {
  const [activeTab, setActiveTab] = useState('look')
  const [bookmarkName, setBookmarkName] = useState('')
  const [dictQuery, setDictQuery] = useState('')

  const sections = useMemo(() => extractUnitSections(unit), [unit])
  const unitHighlights = state.highlights?.[unit?.id] || []
  const unitBookmarks = useMemo(
    () => (state.bookmarks || []).filter((b) => b.unitId === unit?.id),
    [state.bookmarks, unit?.id],
  )
  const unitTags = state.collections?.[unit?.id] || []
  const progress = useMemo(() => computeReadingProgress(state.completedUnits), [state.completedUnits])

  // Search hits across prose sections, craft notes, and highlights
  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (q.length < 2) return []
    const hits = []
    sections.forEach((sec) => {
      if (sec.text.toLowerCase().includes(q)) {
        hits.push({ kind: 'Text', index: sec.index, label: sec.label, snippet: sec.preview })
      }
    })
    ;(unit?.craftNotes || []).forEach((cn, i) => {
      const hay = `${cn.label || ''} ${cn.quote || ''} ${cn.insight || ''}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({ kind: 'Craft Note', index: i, label: cn.label, snippet: (cn.insight || '').slice(0, 68) })
      }
    })
    unitHighlights.forEach((hl, i) => {
      if (hl.word.toLowerCase().includes(q)) {
        hits.push({ kind: 'Highlight', index: i, label: hl.word, snippet: `Saved ${hl.style || 'highlight'}` })
      }
    })
    return hits
  }, [searchQuery, sections, unit?.craftNotes, unitHighlights])

  // Dictionary & Translation entries (unit glosses + live lookup across 1,444-term pack)
  const dictResults = useMemo(() => {
    const q = dictQuery.trim().toLowerCase()
    const unitKeys = Object.keys(unit?.gloss || {})
    if (!q) {
      return unitKeys.slice(0, 14).map((k) => lookupGlossEntry(k, unit, resolvedLocale)).filter(Boolean)
    }
    const pack = getCachedGlossPack()
    const matches = []
    const seen = new Set()
    for (const k of unitKeys) {
      if (k.toLowerCase().includes(q)) {
        const e = lookupGlossEntry(k, unit, resolvedLocale)
        if (e) {
          matches.push(e)
          seen.add(e.key)
        }
      }
    }
    for (const k of Object.keys(pack)) {
      if (matches.length >= 16) break
      if (!seen.has(k) && (k.includes(q) || (pack[k]?.en || '').toLowerCase().includes(q))) {
        const e = lookupGlossEntry(k, unit, resolvedLocale)
        if (e) {
          matches.push(e)
          seen.add(e.key)
        }
      }
    }
    return matches
  }, [dictQuery, unit, resolvedLocale])

  const hasActiveBadge = sketchActive || searchQuery.trim().length >= 2 || Boolean(bookBar?.speaking)

  return (
    <div
      className={`rc-studio-dock ${open ? 'is-open' : ''}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Collapsed Quiet Floating Icon Pinned at Middle-Right Edge */}
      <button
        type="button"
        className={`rc-studio-fab ${open ? 'is-open' : ''} ${hasActiveBadge ? 'has-dot' : ''}`}
        aria-label={open ? 'Close Reading Studio' : 'Open Reading Studio'}
        aria-expanded={open}
        title="Reading Studio (Typography, Layout, Ink, Dictionary, Audio & Export)"
        onClick={() => onOpenChange(!open)}
      >
        <ReadingIcon name={open ? 'close' : 'sliders'} size={17} />
      </button>

      {/* Expanded 13-Feature Reading Studio Drawer */}
      {open && (
        <aside className="rc-studio-panel rc-anim-pop" aria-label="Reading Studio">
          <div className="rc-studio-head">
            <div>
              <div className="rc-studio-title">Reading Studio</div>
              <div className="rc-studio-sub">{unit?.title}</div>
            </div>
            <button
              type="button"
              className="rc-icon-btn"
              aria-label="Close Reading Studio"
              onClick={() => onOpenChange(false)}
            >
              <ReadingIcon name="close" size={15} />
            </button>
          </div>

          <nav className="rc-studio-tabs" role="tablist" aria-label="Reading Studio sections">
            {STUDIO_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`rc-studio-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <ReadingIcon name={tab.icon} size={14} />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="rc-studio-body">
            {/* TAB 1: TYPOGRAPHY + READING LAYOUT + APPEARANCE */}
            {activeTab === 'look' && (
              <div className="rc-studio-section-stack">
                <div className="rc-studio-group">
                  <div className="rc-studio-label">Appearance</div>
                  <div className="rc-studio-themes">
                    {[
                      { k: 'light', l: 'Light', bg: '#ffffff', ink: '#1a2430' },
                      { k: 'paper', l: 'Paper', bg: '#f8f5ec', ink: '#25312c' },
                      { k: 'sepia', l: 'Sepia', bg: '#f3e7d1', ink: '#3d2c1c' },
                      { k: 'dark', l: 'Dark', bg: '#181c22', ink: '#e6ecf2' },
                    ].map((th) => (
                      <button
                        key={th.k}
                        type="button"
                        className={`rc-theme-swatch ${state.theme === th.k ? 'is-active' : ''}`}
                        style={{ background: th.bg, color: th.ink }}
                        onClick={() => onUpdateState({ theme: th.k })}
                      >
                        {th.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Reading Layout</div>
                  <div className="rc-seg-track rc-studio-grid-2">
                    {[
                      { k: 'double', l: 'Double Page' },
                      { k: 'single', l: 'Single Page' },
                      { k: 'scroll', l: 'Scroll' },
                      { k: 'reflow', l: 'Reflowable' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`rc-seg-btn ${state.readLayout === opt.k ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ readLayout: opt.k })}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Typeface &amp; Weight</div>
                  <div className="rc-seg-track rc-studio-grid-2">
                    {[
                      { k: 'serif', l: 'Book Serif' },
                      { k: 'sans', l: 'Clean Sans' },
                      { k: 'charter', l: 'Literary' },
                      { k: 'dyslexic', l: 'Open Easy' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`rc-seg-btn ${state.readFont === opt.k ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ readFont: opt.k })}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                  <div className="rc-seg-track rc-studio-grid-2" style={{ marginTop: 6 }}>
                    {[
                      { k: 'normal', l: 'Regular' },
                      { k: 'medium', l: 'Medium' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`rc-seg-btn ${state.readWeight === opt.k ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ readWeight: opt.k })}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Font Size</div>
                  <div className="rc-seg-track rc-studio-grid-5">
                    {[
                      { k: 'xs', l: 'XS' },
                      { k: 'sm', l: 'S' },
                      { k: 'md', l: 'M' },
                      { k: 'lg', l: 'L' },
                      { k: 'xl', l: 'XL' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`rc-seg-btn ${state.readSize === opt.k ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ readSize: opt.k })}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Line &amp; Paragraph Spacing</div>
                  <div className="rc-seg-track rc-studio-grid-3">
                    {[
                      { k: 'tight', l: 'Tight' },
                      { k: 'normal', l: 'Balanced' },
                      { k: 'airy', l: 'Airy' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`rc-seg-btn ${state.lineHeight === opt.k ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ lineHeight: opt.k })}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                  <div className="rc-seg-track rc-studio-grid-3" style={{ marginTop: 6 }}>
                    {[
                      { k: 'compact', l: 'Close' },
                      { k: 'normal', l: 'Normal' },
                      { k: 'wide', l: 'Roomy' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`rc-seg-btn ${state.paraSpacing === opt.k ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ paraSpacing: opt.k })}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Margins</div>
                  <div className="rc-seg-track rc-studio-grid-3">
                    {[
                      { k: 'narrow', l: 'Narrow' },
                      { k: 'standard', l: 'Standard' },
                      { k: 'wide', l: 'Wide' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`rc-seg-btn ${state.readMargins === opt.k ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ readMargins: opt.k })}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-aa-toggle-row">
                  <div>
                    <div className="rc-aa-toggle-title">Focus guide</div>
                    <div className="rc-aa-toggle-sub">Softly dim surrounding paragraphs</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={state.focusGuide}
                    className={`rc-switch ${state.focusGuide ? 'is-on' : ''}`}
                    onClick={() => onUpdateState({ focusGuide: !state.focusGuide })}
                  >
                    <span className="rc-switch-knob" />
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: NAVIGATION + SEARCH + BOOKMARKS */}
            {activeTab === 'nav' && (
              <div className="rc-studio-section-stack">
                <div className="rc-studio-group">
                  <div className="rc-studio-label">Search Inside Reading</div>
                  <label className="rc-studio-input-wrap">
                    <ReadingIcon name="search" size={13} />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => onSearchQueryChange(e.target.value)}
                      placeholder="Find word, phrase, or note..."
                    />
                    {searchQuery && (
                      <button type="button" className="rc-search-clear" onClick={() => onSearchQueryChange('')}>
                        <ReadingIcon name="close" size={11} />
                      </button>
                    )}
                  </label>
                  {searchQuery.trim().length >= 2 && (
                    <div className="rc-studio-hits">
                      <div className="rc-studio-mini-meta">
                        {searchHits.length} {searchHits.length === 1 ? 'match' : 'matches'}
                      </div>
                      {searchHits.map((h, i) => (
                        <button
                          key={i}
                          type="button"
                          className="rc-studio-list-btn"
                          onClick={() => onJumpLocation(h.index)}
                        >
                          <span className="rc-studio-hit-kind">{h.kind}</span>
                          <strong>{h.label}</strong>
                          <span>{h.snippet}...</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Named Bookmarks</div>
                  <form
                    className="rc-studio-bm-form"
                    onSubmit={(e) => {
                      e.preventDefault()
                      const locLabel =
                        unit?.kind === 'storybook'
                          ? `Spread ${curPage + 1}`
                          : `Section ${curPage + 1}`
                      onAddBookmark(bookmarkName.trim() || locLabel, curPage, locLabel)
                      setBookmarkName('')
                    }}
                  >
                    <input
                      type="text"
                      value={bookmarkName}
                      onChange={(e) => setBookmarkName(e.target.value)}
                      placeholder="Name this spot (optional)..."
                    />
                    <button type="submit" className="rc-btn-outline rc-studio-sm-btn">
                      Save
                    </button>
                  </form>
                  {unitBookmarks.length > 0 ? (
                    <div className="rc-studio-list">
                      {unitBookmarks.map((bm) => (
                        <div key={bm.id} className="rc-studio-bm-row">
                          <button
                            type="button"
                            className="rc-studio-bm-jump"
                            onClick={() => onJumpLocation(bm.locationIndex)}
                          >
                            <ReadingIcon name="bookmark" size={12} />
                            <span>{bm.name}</span>
                            <small>{bm.locationLabel}</small>
                          </button>
                          <button
                            type="button"
                            className="rc-icon-btn"
                            aria-label="Delete bookmark"
                            onClick={() => onRemoveBookmark(bm.id)}
                          >
                            <ReadingIcon name="trash" size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rc-studio-empty-note">
                      Reading position auto-saves as you turn pages. Add named bookmarks for favorite moments.
                    </p>
                  )}
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">
                    {unit?.kind === 'storybook' ? 'Page Thumbnails & Jump' : 'Interactive Contents'}
                  </div>
                  <div className="rc-studio-toc">
                    {sections.map((sec) => (
                      <button
                        key={sec.index}
                        type="button"
                        className={`rc-studio-toc-item ${sec.index === curPage ? 'is-current' : ''}`}
                        onClick={() => onJumpLocation(sec.index)}
                      >
                        <span className="rc-studio-toc-num">{sec.index + 1}</span>
                        <div style={{ minWidth: 0 }}>
                          <div className="rc-studio-toc-label">{sec.label}</div>
                          <div className="rc-studio-toc-prev">{sec.preview}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: HIGHLIGHTING + HANDWRITING / APPLE PENCIL SKETCHES */}
            {activeTab === 'annotate' && (
              <div className="rc-studio-section-stack">
                <div className="rc-studio-group">
                  <div className="rc-aa-toggle-row">
                    <div>
                      <div className="rc-aa-toggle-title">Handwriting &amp; Margin Notes</div>
                      <div className="rc-aa-toggle-sub">Apple Pencil, stylus, or pointer sketching</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={sketchActive}
                      className={`rc-switch ${sketchActive ? 'is-on' : ''}`}
                      onClick={onToggleSketchActive}
                    >
                      <span className="rc-switch-knob" />
                    </button>
                  </div>

                  <div className="rc-seg-track rc-studio-grid-3" style={{ marginTop: 10 }}>
                    {[
                      { k: 'pen', l: 'Pen' },
                      { k: 'highlighter', l: 'Marker' },
                      { k: 'eraser', l: 'Eraser' },
                    ].map((t) => (
                      <button
                        key={t.k}
                        type="button"
                        className={`rc-seg-btn ${sketchTool === t.k ? 'is-active' : ''}`}
                        onClick={() => {
                          if (!sketchActive) onToggleSketchActive()
                          onChangeSketchTool(t.k)
                        }}
                      >
                        {t.l}
                      </button>
                    ))}
                  </div>

                  <div className="rc-studio-ink-row">
                    <div className="rc-studio-ink-dots">
                      {[
                        { c: '#1d3245', n: 'Ink' },
                        { c: '#c84b31', n: 'Terracotta' },
                        { c: '#258163', n: 'Sage' },
                        { c: '#e5a43b', n: 'Amber' },
                        { c: '#2563eb', n: 'Cobalt' },
                      ].map((sw) => (
                        <button
                          key={sw.c}
                          type="button"
                          className={`rc-ink-dot ${sketchColor === sw.c ? 'is-active' : ''}`}
                          style={{ background: sw.c }}
                          title={sw.n}
                          aria-label={sw.n}
                          onClick={() => {
                            if (!sketchActive) onToggleSketchActive()
                            onChangeSketchColor(sw.c)
                          }}
                        />
                      ))}
                    </div>
                    <div className="rc-studio-ink-actions">
                      <button
                        type="button"
                        className="rc-icon-btn"
                        disabled={sketchCount === 0}
                        title="Undo stroke"
                        onClick={onUndoSketch}
                      >
                        <ReadingIcon name="undo" size={14} />
                      </button>
                      <button
                        type="button"
                        className="rc-icon-btn"
                        disabled={sketchCount === 0}
                        title="Clear page sketches"
                        onClick={onClearSketch}
                      >
                        <ReadingIcon name="trash" size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="rc-seg-track rc-studio-grid-3" style={{ marginTop: 6 }}>
                    {[
                      { k: 1.6, l: 'Fine' },
                      { k: 2.6, l: 'Medium' },
                      { k: 4.2, l: 'Bold' },
                    ].map((w) => (
                      <button
                        key={w.k}
                        type="button"
                        className={`rc-seg-btn ${sketchWidth === w.k ? 'is-active' : ''}`}
                        onClick={() => onChangeSketchWidth(w.k)}
                      >
                        {w.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">
                    Text Highlights &amp; Marks ({unitHighlights.length})
                  </div>
                  <p className="rc-studio-empty-note" style={{ marginBottom: 8 }}>
                    Select or double-click any word in the text to highlight (4 colors), underline, or strike through.
                  </p>
                  {unitHighlights.length > 0 && (
                    <div className="rc-studio-list">
                      {unitHighlights.map((hl, i) => (
                        <div key={`${hl.word}-${i}`} className="rc-studio-hl-row">
                          <span className={`rc-studio-hl-chip is-${hl.color || 'amber'} is-style-${hl.style || 'highlight'}`}>
                            {hl.word}
                          </span>
                          <button
                            type="button"
                            className="rc-icon-btn"
                            aria-label={`Remove ${hl.word}`}
                            onClick={() => onRemoveHighlight(hl.word)}
                          >
                            <ReadingIcon name="close" size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: DICTIONARY + TRANSLATION + AUDIO */}
            {activeTab === 'words' && (
              <div className="rc-studio-section-stack">
                <div className="rc-studio-group">
                  <div className="rc-studio-label">Audio Narration</div>
                  <div className="rc-studio-audio-bar">
                    <button
                      type="button"
                      className={`rc-btn-primary rc-studio-sm-btn ${bookBar?.speaking ? 'is-speaking' : ''}`}
                      onClick={() => onPlayAudio(null)}
                    >
                      <ReadingIcon name={bookBar?.speaking ? 'stop' : 'speaker'} size={13} />
                      <span>{bookBar?.speaking ? 'Stop' : 'Play Narration'}</span>
                    </button>
                    <div className="rc-seg-track rc-studio-grid-4">
                      {[0.75, 0.85, 1, 1.15].map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          className={`rc-seg-btn ${state.speed === sp ? 'is-active' : ''}`}
                          onClick={() => {
                            onUpdateState({ speed: sp })
                            if (bookBar?.speaking) onPlayAudio(sp)
                          }}
                        >
                          {sp}x
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rc-aa-toggle-row" style={{ marginTop: 10 }}>
                    <div>
                      <div className="rc-aa-toggle-title">Synced word highlight</div>
                      <div className="rc-aa-toggle-sub">Follow narration word by word</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={state.wordHighlight}
                      className={`rc-switch ${state.wordHighlight ? 'is-on' : ''}`}
                      onClick={() => onUpdateState({ wordHighlight: !state.wordHighlight })}
                    >
                      <span className="rc-switch-knob" />
                    </button>
                  </div>
                  <div className="rc-aa-toggle-row" style={{ marginTop: 8 }}>
                    <div>
                      <div className="rc-aa-toggle-title">Paper turn sound</div>
                      <div className="rc-aa-toggle-sub">Tactile audio while turning pages</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={state.sfxOn}
                      className={`rc-switch ${state.sfxOn ? 'is-on' : ''}`}
                      onClick={() => onUpdateState({ sfxOn: !state.sfxOn })}
                    >
                      <span className="rc-switch-knob" />
                    </button>
                  </div>
                </div>

                {unit?.levelId !== 'advanced' && (
                  <div className="rc-studio-group">
                    <div className="rc-studio-label">Inline Word Hints</div>
                    <div className="rc-seg-track rc-studio-grid-3">
                      {[
                        { k: 'guided', l: 'Guided' },
                        { k: 'on-demand', l: 'Subtle' },
                        { k: 'independent', l: 'Off' },
                      ].map((opt) => (
                        <button
                          key={opt.k}
                          type="button"
                          className={`rc-seg-btn ${state.support === opt.k ? 'is-active' : ''}`}
                          onClick={() => onUpdateState({ support: opt.k })}
                        >
                          {opt.l}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Translation Language</div>
                  <div className="rc-seg-track rc-studio-grid-3">
                    <button
                      type="button"
                      className={`rc-seg-btn ${state.glossLocale === 'auto' ? 'is-active' : ''}`}
                      onClick={() => onUpdateState({ glossLocale: 'auto' })}
                    >
                      Auto
                    </button>
                    {SUPPORTED_GLOSS_LOCALES.map((loc) => (
                      <button
                        key={loc.code}
                        type="button"
                        className={`rc-seg-btn ${state.glossLocale === loc.code ? 'is-active' : ''}`}
                        onClick={() => onUpdateState({ glossLocale: loc.code })}
                      >
                        {loc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Context Dictionary (1,444 Terms)</div>
                  <label className="rc-studio-input-wrap">
                    <ReadingIcon name="search" size={13} />
                    <input
                      type="search"
                      value={dictQuery}
                      onChange={(e) => setDictQuery(e.target.value)}
                      placeholder="Look up any word or phrase..."
                    />
                  </label>
                  <div className="rc-studio-dict-list">
                    {dictResults.length === 0 ? (
                      <p className="rc-studio-empty-note">No matching entry in the curated lexicon.</p>
                    ) : (
                      dictResults.map((entry) => {
                        const isSaved = state.savedWords.includes(entry.key)
                        return (
                          <div key={entry.key} className="rc-studio-dict-card">
                            <div className="rc-studio-dict-top">
                              <strong>{entry.word}</strong>
                              <div style={{ display: 'flex', gap: 4 }}>
                                <button
                                  type="button"
                                  className="rc-icon-btn"
                                  title="Pronounce"
                                  onClick={() => speakReadingText(entry.word, { rate: state.speed, wordHighlight: false })}
                                >
                                  <ReadingIcon name="speaker" size={12} />
                                </button>
                                <button
                                  type="button"
                                  className={`rc-icon-btn ${isSaved ? 'is-active' : ''}`}
                                  title={isSaved ? 'Saved' : 'Bookmark word'}
                                  onClick={() => onToggleSaveWord(entry.key)}
                                >
                                  <ReadingIcon name="bookmark" size={12} />
                                </button>
                              </div>
                            </div>
                            <p className="rc-studio-dict-en">{entry.en}</p>
                            {entry.localized && <p className="rc-studio-dict-loc">{entry.localized}</p>}
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: LIBRARY, COLLECTIONS, HISTORY & PORTABILITY EXPORT */}
            {activeTab === 'library' && (
              <div className="rc-studio-section-stack">
                <div className="rc-studio-group">
                  <div className="rc-studio-label">Reading Progress</div>
                  <div className="rc-studio-stats-card">
                    <div>
                      <strong>{progress.wordsRead.toLocaleString()}</strong>
                      <span>Words read</span>
                    </div>
                    <div>
                      <strong>~{progress.everydayCoveragePct}%</strong>
                      <span>Everyday English</span>
                    </div>
                    <div>
                      <strong>
                        {progress.completedCount}/{progress.totalUnits}
                      </strong>
                      <span>Done</span>
                    </div>
                  </div>
                </div>

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Collections &amp; Tags</div>
                  <div className="rc-studio-tag-row">
                    {COLLECTION_TAGS.map((tag) => {
                      const active = unitTags.includes(tag.id)
                      return (
                        <button
                          key={tag.id}
                          type="button"
                          className={`rc-studio-tag-chip ${active ? 'is-active' : ''}`}
                          onClick={() => onToggleCollection(unit.id, tag.id)}
                        >
                          <ReadingIcon name="tag" size={11} />
                          <span>{tag.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {(state.readingHistory || []).length > 0 && (
                  <div className="rc-studio-group">
                    <div className="rc-studio-label">Recent Reading History</div>
                    <div className="rc-studio-list">
                      {(state.readingHistory || []).slice(0, 6).map((item) => {
                        const target = UNIT_BY_ID[item.unitId]
                        if (!target) return null
                        return (
                          <button
                            key={item.unitId}
                            type="button"
                            className="rc-studio-list-btn"
                            onClick={() => onOpenUnit(target.id)}
                          >
                            <strong>{target.title}</strong>
                            <span>{target.levelTitle}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div className="rc-studio-group">
                  <div className="rc-studio-label">Portability &amp; Offline</div>
                  <p className="rc-studio-empty-note" style={{ marginBottom: 10 }}>
                    All 200 readings and your highlights, sketches, and bookmarks stay saved locally offline on this device.
                  </p>
                  <div className="rc-studio-export-row">
                    <button
                      type="button"
                      className="rc-btn-outline rc-studio-sm-btn"
                      onClick={() => onExportNotes('md')}
                    >
                      <ReadingIcon name="download" size={13} />
                      <span>Export Markdown</span>
                    </button>
                    <button
                      type="button"
                      className="rc-btn-outline rc-studio-sm-btn"
                      onClick={() => onExportNotes('json')}
                    >
                      <ReadingIcon name="download" size={13} />
                      <span>Export JSON</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  )
}
