import { useState } from 'react'
import { countries, placePhrases, placeWords, regions } from './vocabularyLesson01'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import { useLanguage } from './Language'
import VocabularyWorldMap from './VocabularyWorldMap'
import { vocabularyStudyGloss } from './vocabularyStudyLocale'
import { placesContext } from './vocabularyCountryContext'
import { UI_STRINGS } from './social-fluency/lib/i18n'

const modes = {
  en: ['Study', 'Practice', 'Vocabulary mode'],
  ja: ['学ぶ', '練習', '語彙の学習モード'],
  ne: ['अध्ययन', 'अभ्यास', 'शब्दकोश सिक्ने तरिका'],
  zh: ['学习', '练习', '词汇学习模式'],
  ko: ['학습', '연습', '어휘 학습 모드'],
}

const prompts = {
  en: ['Country and nationality', 'Use the place name after “from.” To describe nationality, you can use a word like Japanese after “I’m.”', 'Where are you from?', 'Say “I’m from,” then name your country or city of origin.'],
  ja: ['国名と国籍の言い方', 'from のあとには地名を置きます。国籍を言うときは I’m のあとに Japanese などを続けます。', '出身地について話す', '「I’m from」のあとに出身の国や町の名前を続けます。'],
  ne: ['देश र राष्ट्रियता', '“from” पछि ठाउँको नाम राख्नुस्। राष्ट्रियता बताउँदा “I’m” पछि Nepali वा Japanese जस्तो शब्द राख्न सकिन्छ।', 'तपाईं कहाँबाट हुनुहुन्छ?', '“I’m from” पछि आफू आएको देश वा सहरको नाम भन्नुस्।'],
  zh: ['国名与国籍', 'from 后面接地名。说国籍时，可以在 I’m 后面接 Japanese 这样的词。', '你是哪里人？', '介绍自己的出身地时，先说 “I’m from”，再接国家或城市的名称。'],
  ko: ['나라 이름과 국적', 'from 뒤에는 지명을 붙여요. 국적을 말할 때는 I’m 뒤에 Japanese 같은 단어를 붙일 수 있어요.', '어디 출신이세요?', '“I’m from” 뒤에 출신 국가나 도시 이름을 붙여 말해 보세요.'],
}

function VocabularyMode({ practice, lang }) {
  const [studyLabel, practiceLabel, groupLabel] = modes[lang] || modes.en
  const href = '#/lesson/146/study/01'
  return <nav className="vl01-mode" aria-label={groupLabel}>
    <a href={href} aria-current={!practice ? 'page' : undefined}>{studyLabel}</a>
    <a href={href+'?mode=practice'} aria-current={practice ? 'page' : undefined}>{practiceLabel}</a>
  </nav>
}

const asset = (path) => `${import.meta.env.BASE_URL}assets/vocabulary/${path}`

function CountryCard({ item, revealed, onToggle, japanese }) {
  const description = revealed
    ? (japanese ? `${item.nationality}、${item.nationalityJa}。タップして隠す` : `${item.nationality}. Click to hide`)
    : (japanese ? '国籍の言い方を表示' : 'Show nationality')

  return (
    <li className="vl01-card-item">
      <button className="vl01-country-card" type="button" onClick={onToggle}
        aria-expanded={revealed} aria-controls={`vl01-nationality-${item.code}`}
        aria-label={`${item.country}、${item.ja}。${description}`}>
        <span className="vl01-card-top">
          <img className="vl01-flag" src={asset(`course-flags-native/${item.code}.svg`)} alt="" loading="lazy" />
          <span className="vl01-country-name">
            <strong lang="en">{item.country}</strong>
            <small lang="ja">{item.ja}</small>
          </span>
        </span>
        <span className="vl01-card-bottom">
          <span className="vl01-card-label">NATIONALITY <span lang="ja">· 国籍</span></span>
          <span id={`vl01-nationality-${item.code}`} className="vl01-nationality" hidden={!revealed}>
            <strong lang="en">{item.nationality}</strong>
            <small lang="ja">{item.nationalityJa}</small>
          </span>
          {!revealed && <span className="vl01-reveal">{japanese ? 'タップして確認' : 'Tap to reveal'} <span aria-hidden="true">↗</span></span>}
        </span>
      </button>
      <RecordedVocabularyButton
        text={revealed ? item.country + '. ' + item.nationality : item.country}
        japanese={japanese}
        className="vl01-country-audio"
      />
    </li>
  )
}

export default function VocabularyCountriesLesson({ japanese, topicMode='study', showMode=true }) {
  const { activeLanguage: lang } = useLanguage()
  const practice = topicMode === 'practice'
  return (
    <div className="vl01-lesson" data-topic-mode={practice ? 'practice' : 'study'}>
      {showMode && <VocabularyMode practice={practice} lang={lang} />}
      {practice ? <CountryPractice japanese={japanese} /> : (
        <>
          <VocabularyWorldMap japanese={japanese} />
          <CountryUseInContext lang={lang} />
        </>
      )}
    </div>
  )
}

const placeLabels={
  en:'Places and origins',ja:'場所と出身地',ne:'ठाउँ र मूलथलो',zh:'地点与出身',ko:'장소와 출신지',
}

function CountryStudyTerm({ item,lang,dialogue=false }) {
  const ui=UI_STRINGS[lang] || UI_STRINGS.en
  const meaning=lang==='en'?null:vocabularyStudyGloss(item.en,1,lang) || (lang==='ja'?item.ja:null)
  const example=placesContext[item.en].example
  return <li className="vl01-study-term" data-country-study-term={item.en}>
    <div>
      <strong lang="en">{dialogue?example:item.en}</strong>
      {dialogue && item.en!==example && <small lang="en">{item.en}</small>}
      {meaning && <small lang={lang}>{meaning}</small>}
      {!dialogue && <p lang="en">{example}</p>}
    </div>
    <RecordedVocabularyButton text={item.en} topic={1} japanese={lang==='ja'}
      className="vl01-study-audio"
      labels={{play:ui.hearWordLabel,pause:ui.stopAudio,pending:ui.audioUnavailable,failed:ui.audioUnavailable}} />
  </li>
}

function CountryUseInContext({ lang }) {
  const [concept, conceptDescription, conversation, conversationDescription] = prompts[lang] || prompts.en
  return <div className="vl01-context-sections" lang={lang}>
    <section className="vl01-context-item" aria-labelledby="vl01-concept-title">
      <h2 id="vl01-concept-title">{concept}</h2><p>{conceptDescription}</p>
      <p className="vl01-context-english" lang="en">“I’m from Japan.” <span aria-hidden="true">·</span> “I’m Japanese.”</p>
    </section>
    <section className="vl01-context-item" aria-labelledby="vl01-places-title">
      <h2 id="vl01-places-title">{placeLabels[lang] || placeLabels.en}</h2>
      <ul className="vl01-study-terms" role="list">
        {placeWords.map(item=><CountryStudyTerm key={item.en} item={item} lang={lang} />)}
      </ul>
    </section>
    <section className="vl01-context-item" aria-labelledby="vl01-conversation-title">
      <h2 id="vl01-conversation-title">{conversation}</h2><p>{conversationDescription}</p>
      <ol className="vl01-study-terms vl01-study-dialogue" role="list">
        {placePhrases.map(item=><CountryStudyTerm key={item.en} item={item} lang={lang} dialogue />)}
      </ol>
    </section>
  </div>
}

function CountryPractice({ japanese }) {
  const [region, setRegion] = useState('all')
  const [hiddenCountries, setHiddenCountries] = useState(() => new Set(countries.map(item=>item.code)))
  const [revealedTerms, setRevealedTerms] = useState(() => new Set())
  function toggleTerm(term) {
    setRevealedTerms(previous=>{
      const next = new Set(previous)
      if (next.has(term)) next.delete(term)
      else next.add(term)
      return next
    })
  }
  const visible = region === 'all' ? countries : countries.filter((item) => item.regions.includes(region))
  const someHidden = hiddenCountries.size > 0

  function toggleCountry(code) {
    setHiddenCountries((current) => {
      const next = new Set(current)
      if (next.has(code)) next.delete(code)
      else next.add(code)
      return next
    })
  }

  function toggleAll() {
    setHiddenCountries(someHidden ? new Set() : new Set(countries.map((item) => item.code)))
  }

  return (
    <>

      <section className="vl01-countries" aria-labelledby="vl01-countries-heading">
        <div className="vl01-section-heading">
          <div>
            <p className="vl01-kicker">01 · COUNTRIES &amp; NATIONALITIES</p>
            <div className="vl01-topic-title-row">
              <h2 id="vl01-countries-heading">{japanese ? '国と国籍' : 'Countries & nationalities'}</h2>
              <RecordedVocabularyButton text="Countries and nationalities" japanese={japanese} />
            </div>
            <p>{japanese ? 'カードをタップして、国籍の言い方を隠したり、確認したりできます。' : 'Select a card to hide or reveal the nationality.'}</p>
          </div>
          <button type="button" className="vl01-hide-button" onClick={toggleAll}>
            {someHidden ? (japanese ? 'すべて表示' : 'Show all') : (japanese ? '国籍をすべて隠す' : 'Hide nationalities')}
          </button>
        </div>
        <div className="vl01-filters" role="group" aria-label={japanese ? '地域で絞り込む' : 'Filter by region'}>
          {regions.map((option) => (
            <button type="button" key={option.id} aria-pressed={region === option.id}
              onClick={() => setRegion(option.id)}>{japanese ? option.ja : option.en}</button>
          ))}
        </div>
        <p className="vl01-results" role="status" aria-live="polite">
          {japanese ? `${visible.length}か国を表示` : `Showing ${visible.length} ${visible.length === 1 ? 'country' : 'countries'}`}
        </p>
        <ul className="vl01-cards">
          {visible.map((item) => <CountryCard key={item.code} item={item} revealed={!hiddenCountries.has(item.code)}
            onToggle={() => toggleCountry(item.code)} japanese={japanese} />)}
        </ul>
        <p className="vl01-region-note">{japanese
          ? 'ロシアとトルコは、ヨーロッパとアジアの両方に表示されます。'
          : 'Russia and Turkey appear in both Europe and Asia.'}</p>
      </section>

      <section className="vl01-words" aria-labelledby="vl01-words-heading">
        <div className="vl01-section-heading">
          <div>
            <p className="vl01-kicker">02 · TALKING ABOUT WHERE YOU ARE FROM</p>
            <div className="vl01-topic-title-row">
              <h2 id="vl01-words-heading">{japanese ? '出身地について話す' : 'Talking about where you are from'}</h2>
              <RecordedVocabularyButton text="Talking about where you are from" japanese={japanese} />
            </div>
            <p>{japanese ? '場所や出身を伝えるときに使う言葉です。' : 'Words and phrases for talking about places and where you are from.'}</p>
          </div>
        </div>
        {[placeWords,placePhrases].map((entries,index)=><ul key={index} className={index ? 'vl01-phrase-grid' : 'vl01-word-grid'}>
          {entries.map(item=><li key={item.en} className="vl01-place-recall">
            <button type="button" className="vl01-place-reveal" aria-expanded={revealedTerms.has(item.en)}
              onClick={()=>toggleTerm(item.en)}>
              <span lang="ja">{item.ja}</span>
              {revealedTerms.has(item.en) ? <strong lang="en">{item.en}</strong>
                : <small>{japanese ? 'タップして確認' : 'Tap to reveal'}</small>}
            </button>
            <RecordedVocabularyButton text={item.en} japanese={japanese} />
          </li>)}
        </ul>)}
      </section>
    </>
  )
}
