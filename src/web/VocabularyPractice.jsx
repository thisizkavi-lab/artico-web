import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from './Language'
import { UI_STRINGS } from './social-fluency/lib/i18n'
import Glyph from './Glyph'
import VocabularyGroupChooser from './VocabularyGroupChooser'
import VocabularyPracticeHomeArt, { vocabularyPracticeHomeScene } from './VocabularyPracticeHomeArt'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import VocabularyNumberVisual, { VocabularyDecimalCue } from './VocabularyNumberVisual'
import VocabularyPracticeAudio from './VocabularyPracticeAudio'
import { vocabularyStudyGloss, vocabularyStudyGroupTitle } from './vocabularyStudyLocale'
import { vocabularyStudyPlan } from './vocabularyStudyInventory'
import { VocabularyTermVisual } from './VocabularyTopicLesson'
import { vocabularyVisual } from './vocabularyVisual'
import { countryFlagClue, countryPracticeGroup, countryRegions, inCountryRegion } from './vocabularyCountryCue'
import { placesContext } from './vocabularyCountryContext'
import { practiceFold, restoreVocabularyPractice, vocabularyPracticeGroups, vocabularyPracticeStorageKey } from './vocabularyPracticeData'
import { vocabularyBookmarkId, vocabularyModeHref, vocabularyWordToken } from './vocabularyStudyMode'
import './social-fluency/components/practice/practice-clean.css'
import './vocabulary-practice-cards.css'

const LANGS = ['en', 'ja', 'ne', 'zh', 'ko']
const RATINGS = ['needs-work', 'practicing', 'comfortable']
const copy = {
  choose: ['Choose words to practice', '練習する単語を選ぶ', 'अभ्यास गर्ने शब्द छान्नुहोस्', '选择要练习的词汇', '연습할 단어 고르기'],
  search: ['Filter words…', '単語を検索…', 'शब्द खोज्नुहोस्…', '搜索词汇…', '단어 검색…'],
  group: ['Filter by group', 'グループで絞り込む', 'समूहअनुसार छान्नुहोस्', '按主题筛选', '그룹별로 필터링'],
  groupSearch: ['Find a group…', 'グループを検索…', 'समूह खोज्नुहोस्…', '搜索主题…', '그룹 검색…'],
  groupEmpty: ['No matching groups.', '一致するグループがありません。', 'मिल्ने समूह छैनन्।', '没有匹配的主题。', '일치하는 그룹이 없어요.'],
  all: ['All groups', 'すべてのグループ', 'सबै समूह', '所有主题', '모든 그룹'],
  dismiss: ['Close group filter', 'グループの絞り込みを閉じる', 'समूह छनोट बन्द गर्नुहोस्', '关闭主题筛选', '그룹 필터 닫기'],
  core: ['Core words', '基本単語', 'मुख्य शब्द', '核心词汇', '핵심 단어'],
  save: ['Save', '保存する', 'सेभ गर्नुहोस्', '收藏', '저장'],
  saved: ['Saved', '保存済み', 'सेभ गरिएका', '已收藏', '저장됨'],
  showMeaning: ['Show meaning', '意味を表示', 'अर्थ देखाउनुहोस्', '显示词义', '뜻 보기'],
  hideMeaning: ['Hide meaning', '意味を隠す', 'अर्थ लुकाउनुहोस्', '隐藏词义', '뜻 숨기기'],
  nextTopic: ['Next topic', '次のテーマ', 'अर्को विषय', '下一个主题', '다음 주제'],
  shown: ['Select shown', '表示中の単語を選ぶ', 'देखिएका शब्द छान्नुहोस्', '选择当前结果', '보이는 단어 선택'],
  none: ['No matching words.', '一致する単語がありません。', 'मिल्ने शब्द छैनन्।', '没有匹配的单词。', '일치하는 단어가 없어요.'],
  change: ['Change words', '単語を選び直す', 'शब्द फेरि छान्नुहोस्', '重新选词', '단어 다시 선택'],
  reveal: ['Show word', '答えを見る', 'उत्तर हेर्नुहोस्', '显示单词', '정답 보기'],
  hide: ['Hide word', '答えを隠す', 'उत्तर लुकाउनुहोस्', '隐藏单词', '정답 숨기기'],
  countryCue: ['Name the country', '国名を言う', 'देशको नाम भन्नुहोस्', '说出国名', '나라 이름 말하기'],
  nationalityCue: ['Say the nationality', '国籍を英語で言う', 'राष्ट्रियता जनाउने शब्द भन्नुहोस्', '说出表示国籍的词', '국적을 영어로 말하기'],
  cue: ['Say the word', '英語で言ってみよう', 'शब्द भन्नुहोस्', '说出这个词', '단어 말하기'],
  listen: ['Listen, then say it back.', '音声を聞いて、まねして言ってみよう。', 'सुनेर फेरि भन्नुहोस्।', '听一听，再跟读。', '듣고 따라 말해 보세요.'],
  englishNote: ['English note', '英語での補足', 'अङ्ग्रेजीमा थप जानकारी', '英语注释', '영어 설명'],
  pair: ['Country name, then nationality', '国名のあとに国籍', 'पहिले देश, त्यसपछि राष्ट्रियता', '先听国名，再听国籍', '국가 이름 뒤에 국적 발음'],
  finish: ['Finish', '終了', 'सक्नुहोस्', '完成', '끝내기'],
  done: ['Practice complete', '練習完了', 'अभ्यास पूरा', '练习完成', '연습 완료'],
  again: ['Practice these again', '同じ単語をもう一度', 'यिनै शब्द फेरि अभ्यास गर्नुहोस्', '再练这些词', '이 단어 다시 연습하기'],
  total: ['words in this deck', '語の練習セット', 'शब्दको अभ्यास समूह', '个词在本组', '개 단어를 연습했어요'],
}

function StoredAudio({ item, topic, japanese, ui }) {
  return <RecordedVocabularyButton text={item.audioKey} topic={topic} fallbackTopic={item.fallbackTopic}
    japanese={japanese} className="prac-tile-audio"
    labels={{ play: ui.hearWordLabel, pause: ui.stopAudio,
      pending: ui.audioUnavailable, failed: ui.audioUnavailable }} />
}

function useViewportArt(eager) {
  const frame = useRef(null)
  const [near, setNear] = useState(eager)
  useEffect(() => {
    if (near || !frame.current) return
    if (!window.IntersectionObserver) { setNear(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setNear(true); observer.disconnect() }
    }, { rootMargin: '125px' })
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [near])
  return [frame, near]
}

function hasArtwork(item, topic) {
  return Boolean(item.flag || item.cue || vocabularyPracticeHomeScene(topic, item.term) || vocabularyVisual(item.term, topic))
}

function CueArt({ item, topic, japanese, focus = false }) {
  const homeScene = vocabularyPracticeHomeScene(topic, item.term)
  if (homeScene) return <VocabularyPracticeHomeArt scene={homeScene} />
  if (item.flag) return <img className="vpr-flag" decoding="async" alt={focus ? countryFlagClue(item.flag) : ''} lang="en"
    src={`${import.meta.env.BASE_URL}assets/vocabulary/course-flags-native/${item.flag}.svg`} />
  if (item.numericGroup && item.term==='decimal point') return <VocabularyDecimalCue cue={item.cue} className="vpr-numeric" />
  if (item.numericGroup && item.cue) return ['fractions', 'percent'].includes(item.numericGroup) && focus
    ? <VocabularyNumberVisual groupId={item.numericGroup} term={item.term} cue={item.cue} />
    : <span className="vpr-numeric">{item.cue}</span>
  // Hold original moving artwork still in the picker; animate it only in focus.
  return <VocabularyTermVisual term={item.term} topic={topic} japanese={japanese} practice={focus} still={!focus} />
}

function PickerTile({ item, topic, japanese, ui, checked, rating, onChange, eager, meaning, lang }) {
  const meaningId = useId()
  const [frame, near] = useViewportArt(eager)
  const image = hasArtwork(item, topic)
  const ratingText = [ui.needsWork, ui.practicing, ui.comfortable][RATINGS.indexOf(rating)]
  return (
    <li className={`prac-phrase-tile vpr-choice${checked ? ' is-selected' : ''}${image ? '' : ' is-type-only'}`}
      data-practice-term={item.term} data-selected={checked || undefined}>
      <div className="prac-tile-media" ref={frame} aria-hidden="true">
        {image && near && <div className="prac-art-wrap"><CueArt item={item} topic={topic} japanese={japanese} /></div>}
        {rating && <span className={`prac-tile-status-dot is-${rating}`} title={ratingText} />}
        <span className="prac-tile-check">{checked && <Glyph name="check" size={14} />}</span>
      </div>
      <label className="vpr-card-hit">
        <input type="checkbox" checked={checked} onChange={onChange}
          aria-label={ratingText ? `${item.term} · ${ratingText}` : item.term} aria-describedby={meaning ? meaningId : undefined} />
      </label>
      <div className="prac-tile-body">
        <span className="vpr-picker-copy"><span className="prac-tile-phrase" lang="en">{item.term}</span>
          {meaning && <span id={meaningId} className="vpr-picker-meaning" lang={lang}>{meaning}</span>}</span>
        <div className="vpr-tile-audio"><StoredAudio item={item} topic={topic} japanese={japanese} ui={ui} /></div>
      </div>
    </li>
  )
}

const read = (topic, items) => {
  try { return restoreVocabularyPractice(JSON.parse(window.localStorage.getItem(vocabularyPracticeStorageKey(topic))), items) }
  catch { return restoreVocabularyPractice({}, items) }
}
const routeTo = (topic, phase) => {
  const next = vocabularyModeHref(topic, 'practice', phase)
  if (location.hash !== next) location.hash = next
}

export default function VocabularyPractice({ topic, phase, bookmarkWord, japanese, savedIds, onSave }) {
  const number = topic.sourceLesson
  const { activeLanguage } = useLanguage()
  const lang = LANGS.includes(activeLanguage) ? activeLanguage : 'en'
  const label = key => copy[key][LANGS.indexOf(lang)]
  const ui = UI_STRINGS[lang]
  const groups = useMemo(() => vocabularyPracticeGroups(number), [number])
  const items = useMemo(() => groups.flatMap(group => group.items), [groups])
  const byId = useMemo(() => new Map(items.map(item => [item.id, item])), [items])
  const [state, setState] = useState(() => read(number, items))
  const [group, setGroup] = useState('all')
  const [region, setRegion] = useState('all')
  const {control:regionControl,options:regionOptions} = countryRegions(lang)
  const [scope, setScope] = useState('all')
  const [search, setSearch] = useState('')
  const [meaningShown, setMeaningShown] = useState(true)
  const [direct, setDirect] = useState({word:null, revealed:false, finished:false})
  const heading = useRef(null)
  const listenControl = useRef(null)
  const selection = new Set(state.selected)
  const bookmarkItem = bookmarkWord ? items.find(word => vocabularyWordToken(word.id) === bookmarkWord) : null
  const deck = bookmarkItem ? [bookmarkItem.id] : state.deck
  const index = bookmarkItem ? 0 : state.index
  const directView = direct.word === bookmarkWord ? direct : {word:bookmarkWord, revealed:false, finished:false}
  const review = phase === 'review' && (bookmarkWord ? Boolean(bookmarkItem) : deck.length > 0)
  const item = review ? byId.get(deck[index]) : null
  const revealed = Boolean(item && (bookmarkItem ? directView.revealed : state.revealed === item.id))
  const finished = bookmarkItem ? directView.finished : state.finished
  const bookmarkFor = word => vocabularyBookmarkId(number, word.id)
  const saved = word => Boolean(savedIds?.includes(bookmarkFor(word)))
  const savedCount = items.filter(saved).length
  const coreCount = items.filter(word=>word.core).length
  const needsWork = deck.filter(id=>state.ratings[id]==='needs-work')
  const fmt = count => new Intl.NumberFormat(lang).format(count)
  const query = practiceFold(search.trim())
  const localGroup = group => group.titles?.[lang]
    || vocabularyStudyGroupTitle(number, group.id, lang) || (japanese && group.ja ? group.ja : group.title)
  const japaneseCorrections = lang === 'ja' ? vocabularyStudyPlan(number)?.jaGloss : null
  const localMeaning = word => vocabularyStudyGloss(word.term, number, lang, japaneseCorrections?.[word.term])
    || word.meanings?.[lang] || (japanese ? word.ja : null)
  const ratingText = [ui.needsWork, ui.practicing, ui.comfortable]
  const ratingCounts = Object.fromEntries(RATINGS.map(rating => [rating, items.filter(word => state.ratings[word.id] === rating).length]))
  const filtered = groups.map(g => ({ ...g, items: g.items.filter(word =>
    (group === 'all' || group === g.id) && inCountryRegion(word, number===1 ? region : 'all') &&
    (scope === 'all' || (scope === 'core' ? word.core : scope === 'saved' ? saved(word) : state.ratings[word.id] === scope)) &&
    (!query || practiceFold([word.term, localMeaning(word), word.cue, g.title, localGroup(g)].filter(Boolean).join(' ')).includes(query))
  ) })).filter(g => g.items.length)
  const shown = filtered.flatMap(g => g.items)
  const canSelectShown = shown.some(word => !selection.has(word.id))

  function chooseGroup(next) {
    if (number===1 && !countryPracticeGroup(next)) setRegion('all')
    setGroup(next)
  }
  function chooseRegion(next) {
    if (next!=='all' && !countryPracticeGroup(group)) setGroup('all')
    setRegion(next)
  }

  function write(next) {
    setState(next)
    try { window.localStorage.setItem(vocabularyPracticeStorageKey(number), JSON.stringify(next)) } catch { /* optional on this device */ }
  }
  function updateSelection(set) {
    write({ ...state, selected: items.filter(word => set.has(word.id)).map(word => word.id) })
  }
  function selectWord(id) {
    if (selection.has(id)) selection.delete(id)
    else selection.add(id)
    updateSelection(selection)
  }
  function start() {
    if (!state.selected.length) return
    write({ ...state, deck: state.selected.slice(), index: 0, revealed: null, finished: false })
    routeTo(number, 'review')
  }
  function toggleReveal() {
    if (!item) return
    if (bookmarkItem) setDirect({...directView, revealed:!revealed})
    else write({ ...state, revealed: revealed ? null : item.id })
  }
  function restart(retry = deck) {
    if (bookmarkItem) setDirect({...directView,revealed:false,finished:false})
    else if (retry.length) write({...state,deck:retry.slice(),index:0,revealed:null,finished:false})
  }
  function toggleSave() {
    if (item) onSave?.({id:bookmarkFor(item), en:item.term, ja:vocabularyStudyGloss(item.term,number,'ja',vocabularyStudyPlan(number)?.jaGloss?.[item.term]) || item.ja || '', chapter:String(number).padStart(2,'0')})
  }
  function rate(value) {
    if (!item || !revealed) return
    const next = { ...state.ratings }
    if (next[item.id] === value) delete next[item.id]
    else next[item.id] = value
    write({ ...state, ratings: next })
  }
  function next() {
    if (bookmarkItem) setDirect({...directView,finished:true})
    else if (index >= deck.length - 1) write({ ...state, finished: true })
    else write({ ...state, index: index + 1, revealed: null })
  }
  function previous() {
    if (index > 0) write({ ...state, index: index - 1, revealed: null })
  }

  useEffect(() => {
    const node=heading.current
    if(!review || !node) return
    node.focus({preventScroll:true})
    if(!item?.countryRole || finished) return
    // Next can be at the bottom of a phone-sized card. Keep its new prompt
    // in view instead of leaving it behind the sticky Study/Practice tabs.
    const pane=node.closest('#aw-content')
    const tabs=node.closest('.vl-detail-page')?.querySelector('.vl-mode-bar')
    if(!pane || !tabs) return
    const top=node.getBoundingClientRect().top
    const clear=tabs.getBoundingClientRect().bottom+6
    if(top<clear) pane.scrollTop-=clear-top
  }, [review, item?.id, item?.countryRole, finished])

  function keys(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable) return
    if (event.key === 'ArrowRight') { event.preventDefault(); next() }
    if (event.key === 'ArrowLeft' && index > 0) { event.preventDefault(); previous() }
    if (event.key.toLowerCase() === 'h') { event.preventDefault(); toggleReveal() }
    if (event.key === ' ' && !event.target.closest('button,a')) {
      event.preventDefault()
      listenControl.current?.querySelector('button')?.click()
    }
    if (revealed && /^[123]$/.test(event.key)) { event.preventDefault(); rate(RATINGS[Number(event.key) - 1]) }
  }

  const pickerLink = vocabularyModeHref(number, 'practice')
  if (review && item && finished) return (
    <div className="vpr vpr-session ip-session prac-focus-wrap" lang={lang}>
      <section className="ip-complete" aria-labelledby="vpr-title">
        <div className="ip-complete-icon" aria-hidden="true"><Glyph name="check" size={28} /></div>
        <h2 tabIndex={-1} ref={heading} id="vpr-title">{label('done')}</h2>
        <p>{fmt(deck.length)} {label('total')}</p>
        <div className="ip-complete-actions">
          <button type="button" className="ip-primary vpr-primary" onClick={() => restart()}>{label('again')}</button>
          {!bookmarkItem && needsWork.length > 0 && <button type="button" className="ip-secondary vpr-secondary"
            onClick={() => restart(needsWork)}>{ui.needsWork} · {fmt(needsWork.length)}</button>}
          <a className="ip-secondary vpr-secondary" href={pickerLink}>{label('change')}</a>
        </div>
        <a className="vpr-back" href={number < 78 ? vocabularyModeHref(number + 1,'practice') : '#/lesson/146/study'}>
          {number < 78 ? label('nextTopic') : ui.practiceFilterAll} →
        </a>
      </section>
    </div>
  )
  if (review && item) {
    const artwork = hasArtwork(item, number)
    const meaning = localMeaning(item)
    const countryCue=item.countryRole ? label(item.countryRole+'Cue') : null
    const countryTextCue=number===1 ? placesContext[item.term]?.hint : null
    const recallCue=countryCue || (artwork || meaning || countryTextCue ? label('cue') : label('listen'))
    // A note in the source is contextual English, not a translated answer.
    // Don't give it as a hint before revealing the word.
    const englishNote = revealed && !item.countryPrompt && !meaning && item.note && !/^source[- ](?:form:|extraction|index)/i.test(item.note)
      ? item.note : null
    return (
      <section className="vpr vpr-session ip-session prac-focus-wrap" lang={lang} aria-label={ui.practice} onKeyDown={keys}>
        <div className="ip-session-top">
          <a className="ip-text-button vpr-back" href={pickerLink}>← {label('change')}</a>
          <span className="prac-focus-counter">{fmt(index + 1)} / {fmt(deck.length)}</span>
        </div>
        <div className="ip-session-position" aria-hidden="true"><span style={{ width: `${100 * (index + 1) / deck.length}%` }} /></div>
        <div className="ip-focus-card prac-focus-card vpr-recall" data-deck-term={item.term}
          data-home-art={vocabularyPracticeHomeScene(number, item.term) || undefined}>
          <div className="prac-focus-top-row">
            <h2 className={'vpr-session-cue '+(countryCue?'vpr-country-prompt':'vpr-screen-reader')}
              ref={heading} tabIndex={-1}>{recallCue}
              {item.countryPrompt && <span className="vpr-screen-reader" lang="en">: {item.countryPrompt}</span>}
            </h2>
            <div className="vpr-focus-options">
              {meaning && revealed && <button className="vpr-meaning-toggle" type="button" aria-controls="vpr-meaning" aria-expanded={meaningShown}
                onClick={() => setMeaningShown(shown => !shown)}>{label(meaningShown ? 'hideMeaning' : 'showMeaning')}</button>}
              {onSave && <button className="ip-save vpr-save" type="button" aria-pressed={saved(item)} onClick={toggleSave}>
                <Glyph name="save" size={15} /><span>{label(saved(item) ? 'saved' : 'save')}</span>
              </button>}
            </div>
          </div>
          {artwork && <div className="prac-focus-artwork vpr-recall-art">
            <CueArt key={item.id} item={item} topic={number} japanese={japanese} focus />
          </div>}
          {item.countryPrompt && <p className="vpr-country-reference" lang="en" aria-hidden="true">{item.countryPrompt}</p>}
          <div className="prac-phrase-body vpr-answer">
            {countryTextCue && <p className="vpr-country-text-cue" lang="en">{countryTextCue}</p>}
            {!artwork && !countryTextCue && !revealed && <p className="vpr-focus-meaning">{label('listen')}</p>}
            <button className="vpr-word-target" type="button" aria-expanded={revealed} aria-controls="vpr-answer"
              aria-keyshortcuts="H" aria-label={label(revealed ? 'hide' : 'reveal')} onClick={toggleReveal}>
              <strong className="ip-focus-phrase prac-focus-phrase is-vocab-word" lang="en" aria-hidden={!revealed || undefined}>{item.term}</strong>
              <svg className="vpr-word-eye" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"
                fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
                {revealed ? <path d="M3 12s3.3-5 9-5 9 5 9 5-3.3 5-9 5-9-5-9-5Zm11 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
                  : <path d="M3 12s3.3 5 9 5 9-5 9-5M6.1 15.2l-1.8 2.5m7.7-.7v2.8m5.9-4.6 1.8 2.5"/>}
              </svg>
            </button>
            <div id="vpr-answer">
              <span className="vpr-screen-reader" role="status" lang="en">{revealed ? item.term : ''}</span>
              {meaning && <p id="vpr-meaning" className="vpr-focus-meaning" lang={lang} hidden={!revealed || !meaningShown}>{meaning}</p>}
              {englishNote && <p className="vpr-focus-meaning"><span>{label('englishNote')}: </span><span lang="en">{englishNote}</span></p>}
            </div>
          </div>
          <VocabularyPracticeAudio key={item.id} item={item} topic={number} ui={ui}
            listenControl={listenControl} paired={item.audioPaired ? label('pair') : null} />
          <div className="prac-rating-bar vpr-ratings" role="group" aria-label={ui.rateHowItFelt}>
            {RATINGS.map((rating, i) => <button type="button" key={rating}
              className={`prac-rate-pill is-${rating}`} disabled={!revealed} aria-keyshortcuts={String(i + 1)}
              aria-pressed={state.ratings[item.id] === rating} data-rating={rating} onClick={() => rate(rating)}>
              <span className="ip-rating-dot" aria-hidden="true" /><span>{ratingText[i]}</span>
            </button>)}
          </div>
        </div>
        <div className="ip-session-nav prac-session-nav vpr-session-nav">
          <button type="button" className="ip-secondary vpr-secondary" onClick={previous} disabled={index === 0}>← {ui.prevCard}</button>
          <button type="button" className="ip-primary vpr-primary" onClick={next}>{index + 1 === deck.length ? label('finish') : ui.nextCard} →</button>
        </div>
      </section>
    )
  }

  return (
    <div className="vpr prac-clean-root" lang={lang}>
      <section className="prac-picker-card vpr-picker" data-vocabulary-topic={number} aria-labelledby="vpr-title">
        <header className="prac-picker-header vpr-picker-header">
          <div className="prac-picker-title-wrap"><h2 id="vpr-title">{label('choose')}</h2></div>
          <button type="button" className="ip-primary prac-start-btn vpr-start" onClick={start} disabled={!state.selected.length}>
            <span>{ui.practiceSelected}</span><span className="ip-button-count vpr-count">{fmt(state.selected.length)}</span>
            <span aria-hidden="true">→</span>
          </button>
        </header>
        <div className="prac-toolbar vpr-filters">
          <div className="prac-scope-pills">
            <button type="button" className={`prac-pill${scope === 'all' ? ' is-active' : ''}`} aria-pressed={scope === 'all'} onClick={() => setScope('all')}>
              {ui.practiceFilterAll}<span>{fmt(items.length)}</span>
            </button>
            {[[ 'core', coreCount ], [ 'saved', savedCount ]].map(([name,count]) => count>0 && (name!=='core'||count<items.length) &&
              <button type="button" key={name} className={`prac-pill${scope===name?' is-active':''}`}
                aria-pressed={scope===name} onClick={() => setScope(name)}>{label(name)}<span>{fmt(count)}</span></button>)}
            {RATINGS.map((rating, i) => (ratingCounts[rating] > 0 || scope === rating) && <button type="button" key={rating}
              className={`prac-pill${scope === rating ? ' is-active' : ''}`} aria-pressed={scope === rating} onClick={() => setScope(rating)}>
              {ratingText[i]}<span>{fmt(ratingCounts[rating])}</span>
            </button>)}
            {groups.length > 1 && <VocabularyGroupChooser value={group} onChange={chooseGroup} fmt={fmt}
              label={label('group')} searchLabel={label('groupSearch')} noResults={label('groupEmpty')} dismissLabel={label('dismiss')}
              groups={[{id:'all', title:label('all'), count:items.length}, ...groups.map(g=>({
                id:g.id, title:localGroup(g), original:g.title, count:g.items.length,
              }))]} />}
            {number===1 && <VocabularyGroupChooser value={region} onChange={chooseRegion}
              className="vpr-country-region" label={regionControl[0]} dismissLabel={regionControl[1]}
              groups={regionOptions} searchable={false} preferWidth={250} />}
          </div>
          <div className="prac-toolbar-right">
            <label className="prac-search vpr-search"><Glyph name="search" size={16} />
              <input type="search" aria-label={label('search')} placeholder={label('search')} value={search} onChange={e => setSearch(e.target.value)} />
            </label>
            <div className="prac-quick-links">
              <button type="button" disabled={!canSelectShown}
                onClick={() => updateSelection(new Set([...selection, ...shown.map(word => word.id)]))}>
                {group === 'all' && region === 'all' && scope === 'all' && !query ? ui.selectAll : label('shown')}
              </button>
              <button type="button" disabled={!selection.size} onClick={() => updateSelection(new Set())}>{ui.clearSelection}</button>
            </div>
          </div>
        </div>
        {!shown.length && <p role="status" className="vpr-no-matches">{label('none')}</p>}
        {filtered.map((g, i) => (
          <section className="vpr-group" key={g.id} aria-labelledby={groups.length > 1 ? `vpr-heading-${g.id}` : undefined}>
            {groups.length > 1 && <h3 id={`vpr-heading-${g.id}`}>{localGroup(g)}</h3>}
            <ul className="prac-visual-grid">{g.items.map((word, index) => (
              <PickerTile key={word.id} item={word} topic={number} japanese={japanese} ui={ui} eager={i < 3 && index < 6} meaning={lang==='en'?null:localMeaning(word)} lang={lang}
                checked={selection.has(word.id)} rating={state.ratings[word.id]} onChange={() => selectWord(word.id)} />
            ))}</ul>
          </section>
        ))}
      </section>
    </div>
  )
}
