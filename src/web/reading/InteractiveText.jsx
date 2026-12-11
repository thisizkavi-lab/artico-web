import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { pronounceWord } from './readingAudio'

const WORD_PART_RX = /([\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*)/gu
const IS_WORD_RX = /^[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*$/u

const remoteDictionaryCache = new Map()

function normalizeKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[’]/g, "'")
    .trim()
}

function tokenizeNormalizedWords(str) {
  const matches = String(str || '').match(WORD_PART_RX)
  return matches ? matches.map(normalizeKey) : []
}

function wordMatchesToken(actual, target) {
  if (actual === target) return true
  if (actual.endsWith("'s") && actual.slice(0, -2) === target) return true
  if (actual.endsWith('s') && actual.slice(0, -1) === target) return true
  if (actual.endsWith('ed') && (actual.slice(0, -2) === target || actual.slice(0, -1) === target)) return true
  if (actual.endsWith('ing') && (actual.slice(0, -3) === target || actual.slice(0, -3) + 'e' === target)) return true
  return false
}

/**
 * Look up a tapped word or multi-word expression inside the passage's contextual glossary.
 * Supports exact match, lowercase match, possessive strip, simple inflections (-s, -ed, -ing),
 * and multi-word phrase membership around the clicked word index.
 */
function resolveGlossaryEntry(word, wordsAround, glossary = {}) {
  const entries = Object.entries(glossary || {})
  if (!entries.length) return null

  const norm = normalizeKey(word)

  // 1. Check multi-word phrase containing this word in local context first
  if (wordsAround) {
    const aroundTokens = tokenizeNormalizedWords(wordsAround)
    const multiMatches = entries
      .filter(([key]) => key.includes(' '))
      .sort((a, b) => b[0].length - a[0].length)
    for (const [key, val] of multiMatches) {
      const phraseTokens = tokenizeNormalizedWords(key)
      if (!phraseTokens.length) continue
      if (!phraseTokens.some((pt) => wordMatchesToken(norm, pt))) continue
      for (let start = 0; start <= aroundTokens.length - phraseTokens.length; start += 1) {
        let ok = true
        for (let k = 0; k < phraseTokens.length; k += 1) {
          if (!wordMatchesToken(aroundTokens[start + k], phraseTokens[k])) {
            ok = false
            break
          }
        }
        if (ok) return { term: key, data: val, isPhrase: true }
      }
    }
  }

  // 2. Direct single-word lookup
  for (const [key, val] of entries) {
    if (normalizeKey(key) === norm) return { term: key, data: val, isPhrase: false }
  }

  // 3. Light inflection stemming (s / es / ed / d / ing / ies → y)
  const stems = []
  if (norm.endsWith("'s")) stems.push(norm.slice(0, -2))
  if (norm.endsWith('ies') && norm.length > 4) stems.push(norm.slice(0, -3) + 'y')
  if (norm.endsWith('es') && norm.length > 3) stems.push(norm.slice(0, -2))
  if (norm.endsWith('s') && norm.length > 2) stems.push(norm.slice(0, -1))
  if (norm.endsWith('ied') && norm.length > 4) stems.push(norm.slice(0, -3) + 'y')
  if (norm.endsWith('ed') && norm.length > 3) {
    stems.push(norm.slice(0, -2))
    stems.push(norm.slice(0, -1))
  }
  if (norm.endsWith('ing') && norm.length > 4) {
    stems.push(norm.slice(0, -3))
    stems.push(norm.slice(0, -3) + 'e')
  }

  for (const stem of stems) {
    for (const [key, val] of entries) {
      if (normalizeKey(key) === stem) return { term: key, data: val, isPhrase: false }
    }
  }

  return null
}

/**
 * Normalize glossary item shape:
 * Accepts either [enDef, jaDef] or rich object { en, ja, pos, ipa, spoken, note, newWord }
 */
function unpackEntry(raw) {
  if (!raw) return null
  if (Array.isArray(raw)) {
    return { en: raw[0] || '', ja: raw[1] || '', pos: '', ipa: '', spoken: '', note: '', newWord: false }
  }
  return {
    en: raw.en || '',
    ja: raw.ja || '',
    pos: raw.pos || '',
    ipa: raw.ipa || '',
    spoken: raw.spoken || '',
    note: raw.note || '',
    newWord: Boolean(raw.newWord),
  }
}

/**
 * InteractiveText:
 * Renders natural reading typography where every word is tappable
 * with whisper-subtle gloss hairlines across both single words and multi-word phrases.
 */
export function InteractiveText({
  text,
  glossary = {},
  activeWordIndex = -1,
  wordOffset = 0,
  selectedWordKey = null,
  highlightGlossed = true,
  onSelectWord,
}) {
  const instanceId = useId()
  const glossaryIndex = useMemo(() => {
    const singleSet = new Set()
    const newWordSet = new Set()
    const phraseWords = new Set()
    const phraseSequences = []
    for (const [k, raw] of Object.entries(glossary || {})) {
      const norm = normalizeKey(k)
      const info = unpackEntry(raw)
      if (norm.includes(' ')) {
        const seq = tokenizeNormalizedWords(k)
        if (seq.length > 0) {
          seq.forEach((w) => phraseWords.add(w))
          phraseSequences.push(seq)
        }
      } else {
        singleSet.add(norm)
        if (info?.newWord) newWordSet.add(norm)
      }
    }
    return { singleSet, newWordSet, phraseWords, phraseSequences }
  }, [glossary])

  const { parts, wordNorms, matchedPhraseIndices } = useMemo(() => {
    const rawParts = String(text || '').split(WORD_PART_RX)
    const norms = []
    let wIdx = 0
    const builtParts = rawParts.map((part) => {
      if (part && IS_WORD_RX.test(part)) {
        const current = wIdx
        wIdx += 1
        norms.push(normalizeKey(part))
        return { isWord: true, text: part, localIdx: current, globalIdx: wordOffset + current }
      }
      return { isWord: false, text: part }
    })

    const phraseHits = new Set()
    if (glossaryIndex.phraseSequences.length > 0 && norms.length > 1) {
      for (const seq of glossaryIndex.phraseSequences) {
        if (seq.length > norms.length) continue
        for (let start = 0; start <= norms.length - seq.length; start += 1) {
          let matchesAll = true
          for (let k = 0; k < seq.length; k += 1) {
            if (!wordMatchesToken(norms[start + k], seq[k])) {
              matchesAll = false
              break
            }
          }
          if (matchesAll) {
            for (let k = 0; k < seq.length; k += 1) phraseHits.add(start + k)
          }
        }
      }
    }

    return { parts: builtParts, wordNorms: norms, matchedPhraseIndices: phraseHits }
  }, [text, wordOffset, glossaryIndex])

  return (
    <>
      {parts.map((seg, i) => {
        if (!seg.isWord) return <span key={i}>{seg.text}</span>

        const norm = wordNorms[seg.localIdx]
        const stemNoS = norm.endsWith('s') ? norm.slice(0, -1) : ''
        const stemNoEd = norm.endsWith('ed') ? norm.slice(0, -2) : ''
        const inPhraseWords =
          glossaryIndex.phraseWords.has(norm) ||
          (stemNoS && glossaryIndex.phraseWords.has(stemNoS)) ||
          (stemNoEd && glossaryIndex.phraseWords.has(stemNoEd))

        const isSpokenNow = activeWordIndex >= 0 && seg.globalIdx === activeWordIndex
        const isGlossed =
          highlightGlossed &&
          (glossaryIndex.singleSet.has(norm) ||
            (inPhraseWords && matchedPhraseIndices.has(seg.localIdx)) ||
            (stemNoS && glossaryIndex.singleSet.has(stemNoS)) ||
            (stemNoEd && glossaryIndex.singleSet.has(stemNoEd)))
        const isNew = highlightGlossed && glossaryIndex.newWordSet.has(norm)
        const selectionKey = `${instanceId}:${seg.localIdx}`
        const isSelected = selectedWordKey === selectionKey

        let cls = 'rd2-w'
        if (isGlossed) cls += ' is-glossed'
        if (isNew) cls += ' is-new'
        if (isSelected) cls += ' is-selected'
        if (isSpokenNow) cls += ' is-speaking'

        return (
          <span
            key={i}
            role="button"
            tabIndex={0}
            className={cls}
            onClick={(e) => {
              e.stopPropagation()
              const winStart = Math.max(0, seg.localIdx - 5)
              const winEnd = Math.min(wordNorms.length, seg.localIdx + 6)
              const localWindow = wordNorms.slice(winStart, winEnd).join(' ')
              const entry = resolveGlossaryEntry(seg.text, localWindow, glossary)
              const unpacked = entry ? unpackEntry(entry.data) : null
              pronounceWord(entry?.isPhrase ? entry.term : seg.text, {
                spokenHint: unpacked?.spoken || undefined,
              })
              onSelectWord?.({
                word: seg.text,
                term: entry?.term || seg.text,
                entry: unpacked,
                isPhrase: Boolean(entry?.isPhrase),
                key: selectionKey,
                rect: e.currentTarget.getBoundingClientRect(),
              })
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                e.currentTarget.click()
              }
            }}
          >
            {seg.text}
          </span>
        )
      })}
    </>
  )
}

/**
 * Calm, unobtrusive contextual Word Popover with mobile bottom clearance.
 */
export function WordPopover({ selection, lang = 'en', savedMap = {}, onToggleSave, onClose }) {
  const [remote, setRemote] = useState(null)
  const [loading, setLoading] = useState(false)
  const popoverRef = useRef(null)

  const term = selection?.term || selection?.word || ''
  const norm = normalizeKey(term)
  const local = selection?.entry || null
  const isSaved = Boolean(savedMap[norm])

  useEffect(() => {
    setRemote(null)
    setLoading(false)
    if (!selection || local?.en) return
    const lookupWord = normalizeKey(selection.word).replace(/'s$/, '')
    if (!/^[a-z]+(?:-[a-z]+)*$/.test(lookupWord)) return

    if (remoteDictionaryCache.has(lookupWord)) {
      setRemote(remoteDictionaryCache.get(lookupWord))
      return
    }

    const controller = new AbortController()
    setLoading(true)
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lookupWord)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json) => {
        const first = json?.[0]
        const phonetic = first?.phonetic || first?.phonetics?.find((p) => p.text)?.text || ''
        const meaningObj = first?.meanings?.[0]
        const def = meaningObj?.definitions?.[0]?.definition || ''
        const pos = meaningObj?.partOfSpeech || ''
        if (!def) return
        const payload = { en: def, pos, ipa: phonetic }
        remoteDictionaryCache.set(lookupWord, payload)
        setRemote(payload)
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [selection, local])

  useEffect(() => {
    if (!selection) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selection, onClose])

  if (!selection) return null

  const meaningEn = local?.en || remote?.en || ''
  const pos = local?.pos || remote?.pos || ''
  const ipa = local?.ipa || remote?.ipa || ''
  const ja = local?.ja || ''
  const note = local?.note || ''
  const spokenHint = local?.spoken || undefined

  return (
    <div
      className="rd2-popover"
      ref={popoverRef}
      role="dialog"
      aria-label={`Word note for ${term}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="rd2-popover-top">
        <div className="rd2-popover-head">
          <strong className="rd2-popover-term" lang="en">{term}</strong>
          {pos && <span className="rd2-popover-pos">{pos}</span>}
          {ipa && <span className="rd2-popover-ipa">{ipa}</span>}
        </div>
        <div className="rd2-popover-controls">
          <button
            type="button"
            className="rd2-chip-btn"
            onClick={() => pronounceWord(term, { rate: 0.94, spokenHint })}
            aria-label={`Pronounce ${term}`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
            <span>{lang === 'ja' ? '発音' : 'Listen'}</span>
          </button>
          <button
            type="button"
            className="rd2-chip-btn"
            onClick={() => pronounceWord(term, { rate: 0.68, spokenHint })}
            aria-label={`Pronounce ${term} slowly`}
          >
            <span>0.7x</span>
          </button>
          {meaningEn && (
            <button
              type="button"
              className={`rd2-chip-btn ${isSaved ? 'is-saved' : ''}`}
              onClick={() => onToggleSave?.(norm, { word: term, meaning: meaningEn, ja })}
            >
              {isSaved ? (lang === 'ja' ? '保存済み' : 'Saved') : (lang === 'ja' ? '保存' : 'Save')}
            </button>
          )}
          <button
            type="button"
            className="rd2-popover-close"
            onClick={onClose}
            aria-label="Close word note"
          >
            ×
          </button>
        </div>
      </div>

      <div className="rd2-popover-body">
        {meaningEn ? (
          <>
            <p className="rd2-popover-def">{meaningEn}</p>
            {lang === 'ja' && ja && <p className="rd2-popover-ja" lang="ja">{ja}</p>}
            {note && <p className="rd2-popover-note">{note}</p>}
            {!local && remote && (
              <p className="rd2-popover-meta">
                {lang === 'ja' ? '一般辞書からの定義 (文脈により異なる場合があります)' : 'General dictionary definition; meaning may vary slightly in context.'}
              </p>
            )}
          </>
        ) : loading ? (
          <p className="rd2-popover-meta">
            {lang === 'ja' ? '意味を確認しています…' : 'Looking up definition…'}
          </p>
        ) : (
          <p className="rd2-popover-meta">
            {lang === 'ja' ? '発音ボタンでこの語の音声を確認できます。' : 'Tap Listen to hear this word spoken aloud.'}
          </p>
        )}
      </div>
    </div>
  )
}
