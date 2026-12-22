import { lazy, useEffect, useMemo, useState } from 'react'
import Glyph from './Glyph'
import { triggerIOSHaptic } from './iosCourseHost'
import { stopSpeech } from './social-fluency/lib/speech'
import organized from './vocabularyOrganized.json'
import { useLanguage } from './Language'
import { UI_STRINGS } from './social-fluency/lib/i18n'
import { vocabularyVisual } from './vocabularyVisual'
import VocabularyBodyArt from './VocabularyBodyArt'
import VocabularyColorSwatch from './VocabularyColorSwatch'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import VocabularyBodyMotion from './VocabularyBodyMotion'
import VocabVectorArt from './vocab-svg/VocabVectorArt'
import { vocabularyFirstOccurrence } from './vocabularyDedup'
import { vocabularyModeHref, vocabularyReviewAudioTopic } from './vocabularyStudyMode'
import { vocabularyReviewedAudio } from './vocabularyReviewedMedia'
import { vocabularyStudyPlan } from './vocabularyStudyInventory'
import { vocabularyEditorialNote, vocabularyStudyGloss, vocabularyStudyGroupTitle } from './vocabularyStudyLocale'
import { timeStudyDuration, timeStudyNote, timeStudySceneNote } from './vocabularyTimeSupport'
import { vocabularyOpinionNote } from './vocabularyOpinionSupport'
import { vocabularyStudyNote, vocabularyStudyObject, vocabularyStudyObjectCovers } from './vocabularyStudyGrouping'
import {
  getCachedLessonSpokenUsage,
  hasLessonSpokenUsage,
  loadLessonSpokenUsage,
  resolveSpokenUsageEntry,
  usageAudioKey,
} from './vocabularySpokenUsage'
import './vocabulary-topic.css'
import './vocabulary-study-cards.css'

const lessons = new Map(organized.lessons.map(lesson => [lesson.sourceLesson, lesson]))
const VocabularySharingStudy = lazy(() => import('./VocabularySharingStudy'))
const VocabularyHouseStudy = lazy(() => import('./VocabularyHouseStudy'))
const VocabularyNeighborhoodStudy = lazy(() => import('./VocabularyNeighborhoodStudy'))
const VocabularyFamilyStudy = lazy(() => import('./VocabularyFamilyStudy'))
const VocabularyBodyStudy = lazy(() => import('./VocabularyBodyStudy'))

const languages=['en','ja','ne','zh','ko']
const calendarLabels={
  short:['Short form','略語','छोटकरी रूप','缩写','줄임말'],
  month:['Month','月の名前','महिना','月份','월 이름'],
  span:['Unit or span','時間の単位','समयको एकाइ','时间单位','시간 단위'],
  duration:['How long?','長さ','कति समय?','时长','얼마나 길어요?'],
  weekNote:[
    'Calendars use these short forms. Say the full names when you speak. Tues. and Thurs. are also common.',
    'カレンダーでは略語を使います。話すときは正式名を使います。Tues. や Thurs. もよく見かけます。',
    'पात्रोमा छोटकरी रूप लेखिन्छ। बोल्दा पूरा नाम भन्नुस्। Tues. र Thurs. पनि प्रचलित छन्।',
    '日历上常用缩写，口语中用全称。Tues. 和 Thurs. 也很常见。',
    '달력에는 줄임말을 쓰지만 말할 때는 전체 이름을 쓰세요. Tues.와 Thurs.도 흔해요.',
  ],
  monthNote:[
    'May is usually written in full. You may also see Sept. for September or abbreviations without periods.',
    'May は通常そのまま書きます。September を Sept. と書いたり、略語のピリオドを省いたりすることもあります。',
    'May प्रायः पूरा लेखिन्छ। September लाई Sept. पनि लेखिन्छ, र छोटकरी रूपको थोप्लो कहिलेकाहीँ हटाइन्छ।',
    'May 通常不缩写。September 也可缩写为 Sept.，有时会省略缩写末尾的句点。',
    'May는 대개 그대로 써요. September는 Sept.로 줄이기도 하며, 줄임말 끝의 마침표를 빼기도 해요.',
  ],
  spanNote:[
    'A month has 28 to 31 days. In American English, “two weeks” is more common than “a fortnight.” “Millennia” is plural.',
    '月の日数は28〜31日です。アメリカ英語では a fortnight より two weeks が一般的です。millennia は複数形です。',
    'महिनामा २८ देखि ३१ दिन हुन्छन्। अमेरिकी अंग्रेजीमा a fortnight भन्दा two weeks बढी चल्छ। millennia बहुवचन हो।',
    '一个月有 28 到 31 天。美式英语更常说 two weeks，而不是 a fortnight。millennia 是复数。',
    '한 달은 28~31일이에요. 미국 영어에서는 a fortnight보다 two weeks를 더 많이 써요. millennia는 복수형이에요.',
  ],
}
const copy=(key,lang)=>calendarLabels[key][Math.max(0,languages.indexOf(lang))]

function StudyAudio({term,topic,lang,...props}) {
  const ui=UI_STRINGS[lang] || UI_STRINGS.en
  const original=vocabularyReviewedAudio(term,topic)
  const prior=topic===38 && term==='PIN'?undefined:vocabularyFirstOccurrence(term,topic)?.chapter
  const fallback=(original?.topic!==topic && original?.topic) || vocabularyReviewAudioTopic(topic,term) || (prior<topic ? prior : undefined)
  return <RecordedVocabularyButton text={original?.key||term} topic={topic} fallbackTopic={fallback} japanese={lang==='ja'}
    labels={{play:ui.hearWordLabel,pause:ui.stopAudio,pending:ui.audioUnavailable,failed:ui.audioUnavailable}}
    {...props}/>
}

function SentenceAudio({term,spokenText,topic,lang,...props}) {
  const ui=UI_STRINGS[lang] || UI_STRINGS.en
  const original=vocabularyReviewedAudio(term,topic)
  return <RecordedVocabularyButton
    text={spokenText}
    clipKey={usageAudioKey(term)}
    fallbackKey={original?.key||term}
    topic={topic}
    japanese={lang==='ja'}
    labels={{play:ui.hearSentenceLabel||ui.hearWordLabel,pause:ui.stopAudio,pending:ui.audioUnavailable,failed:ui.audioUnavailable}}
    {...props}/>
}

function Gloss({term,topic,lang,override,element:Tag='small'}) {
  if (lang==='en') return null
  const meaning=vocabularyStudyGloss(term,topic,lang,override?.[term])
  return meaning?<Tag lang={lang} className="vlt-meaning">{meaning}</Tag>:null
}

const weekDays = [
  { name: 'Monday', short: 'Mon' },
  { name: 'Tuesday', short: 'Tue' },
  { name: 'Wednesday', short: 'Wed' },
  { name: 'Thursday', short: 'Thu' },
  { name: 'Friday', short: 'Fri' },
  { name: 'Saturday', short: 'Sat' },
  { name: 'Sunday', short: 'Sun' },
]

function WeekDaysChart({ lang }) {
  const sections = [
    { term:'weekday', title:'weekday', days:weekDays.slice(0,5) },
    { term:'weekend', title:'weekend', days:weekDays.slice(5) },
  ]
  return <div className="vlt-week-chart" data-study-object="week">
    <div className="vlt-week-chart-body">
      {sections.map(({term,title,days})=><section key={term} className={'vlt-week-section is-'+term} aria-label={title}>
        <div className="vlt-week-section-label"><div>
          <strong lang="en" data-study-object-term={term}>{title}</strong><Gloss term={term} topic={3} lang={lang} />
        </div><StudyAudio term={term} topic={3} lang={lang}/></div>
        <ol className="vlt-week-days">
          {days.map(day=><li key={day.name} data-study-object-term={day.name}>
            <span className="vlt-week-day-name"><strong lang="en">{day.name}</strong><Gloss term={day.name} topic={3} lang={lang}/></span>
            <abbr className="vlt-week-day-short" title={day.name} lang="en">{day.short}</abbr>
            <StudyAudio term={day.name} topic={3} lang={lang}/>
          </li>)}
        </ol>
      </section>)}
    </div>
    <p className="vlt-week-chart-footnote" lang={lang}>{copy('weekNote',lang)}</p>
  </div>
}

const yearMonths = [
  { name: 'January', short: 'Jan.', ja: '1月' },
  { name: 'February', short: 'Feb.', ja: '2月' },
  { name: 'March', short: 'Mar.', ja: '3月' },
  { name: 'April', short: 'Apr.', ja: '4月' },
  { name: 'May', short: 'May', ja: '5月' },
  { name: 'June', short: 'Jun.', ja: '6月' },
  { name: 'July', short: 'Jul.', ja: '7月' },
  { name: 'August', short: 'Aug.', ja: '8月' },
  { name: 'September', short: 'Sep.', ja: '9月' },
  { name: 'October', short: 'Oct.', ja: '10月' },
  { name: 'November', short: 'Nov.', ja: '11月' },
  { name: 'December', short: 'Dec.', ja: '12月' },
]

function MonthsOfYearChart({ lang }) {
  return <div className="vlt-month-chart" data-study-object="months">
    <table className="vlt-month-table">
      <colgroup><col className="vlt-month-number-column"/><col className="vlt-month-name-column"/><col className="vlt-month-short-column"/></colgroup>
      <thead><tr><th scope="col">#</th><th scope="col">{copy('month',lang)}</th><th scope="col">{copy('short',lang)}</th></tr></thead>
      <tbody>{yearMonths.map((month,index)=><tr key={month.name} data-study-object-term={month.name}>
        <td className="vlt-month-number">{index+1}</td>
        <th scope="row" className="vlt-month-name"><strong lang="en">{month.name}</strong>
          <StudyAudio term={month.name} topic={3} lang={lang}/>
          <Gloss term={month.name} topic={3} lang={lang} override={{[month.name]:month.ja}}/>
        </th>
        <td className="vlt-month-abbreviation"><abbr title={month.name} lang="en">{month.short}</abbr></td>
      </tr>)}</tbody>
    </table>
    <p className="vlt-month-chart-footnote" lang={lang}>{copy('monthNote',lang)}</p>
  </div>
}


function TimeSpansTable({ items, lang }) {
  return <div className="vlt-span-chart" data-study-object="time-spans">
    <table className="vlt-span-table">
      <thead><tr><th scope="col">{copy('span',lang)}</th><th scope="col">{copy('duration',lang)}</th></tr></thead>
      <tbody>{items.map(([term])=><tr key={term} data-study-object-term={term}>
        <th scope="row" className="vlt-span-name"><strong lang="en">{term}</strong>
          <StudyAudio term={term} topic={3} lang={lang}/>
          <Gloss term={term} topic={3} lang={lang}/>
        </th>
        <td className="vlt-span-equivalent" lang={lang}>{timeStudyDuration(term,lang)}</td>
      </tr>)}</tbody>
    </table>
    <p className="vlt-span-footnote" lang={lang}>{copy('spanNote',lang)}</p>
  </div>
}

function Visual({visual, practice, japanese, still}) {
  if (visual?.type === 'color-swatch') return <VocabularyColorSwatch color={visual.color} variant={visual.variant} />
  if (visual?.type === 'body-motion') return <VocabularyBodyMotion term={visual.term} practice={practice} japanese={japanese} still={still} />
  if (visual?.type === 'vector-svg') return <VocabVectorArt lesson={visual.lesson} term={visual.term} still={still} />
  if (visual?.type === 'body-sprite') {
    const col = visual.index % 8
    const row = Math.floor(visual.index / 8)
    return <span className="vlt-body-sprite" aria-hidden="true" style={{
      backgroundImage: 'url("' + visual.src + '")',
      backgroundPosition: (col * 100 / 7) + '% ' + (row * 100 / 3) + '%',
    }} />
  }
  if (visual?.type === 'body-art') return <VocabularyBodyArt term={visual.term} />
  if (!visual || (visual.type !== 'png' && visual.type !== 'library-png')) return null
  return <img className={'vlt-png' + (visual.type === 'library-png' ? ' vlt-library-png' : '')}
    src={visual.src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
}


export function VocabularyTermVisual({term,topic,practice,japanese,still}) {
  const visual=vocabularyVisual(term,topic)
  return visual ? <span className="vlt-visual"><Visual visual={visual} practice={practice} japanese={japanese} still={still}/></span> : null
}


const FLIP_COPY = {
  en: { eyebrow: 'In conversation', flipToBack: 'Show spoken example', flipToFront: 'Back to word card' },
  ja: { eyebrow: '話し言葉で', flipToBack: '会話での使い方を見る', flipToFront: '単語カードに戻る' },
  ne: { eyebrow: 'बोलचालमा', flipToBack: 'बोलचालको उदाहरण हेर्नुहोस्', flipToFront: 'शब्द कार्डमा फर्कनुहोस्' },
  zh: { eyebrow: '日常口语', flipToBack: '查看口语用法', flipToFront: '返回单词卡片' },
  ko: { eyebrow: '일상 회화', flipToBack: '회화 예문 보기', flipToFront: '단어 카드로 돌아가기' },
}

function FlipGlyph() {
  return <Glyph name="repeat" size={14} />
}

function SpokenHighlight({ sentence, highlight }) {
  if (!highlight) return sentence
  const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = sentence.match(new RegExp(`(${escaped})`, 'i'))
  if (!match || match.index == null) return sentence
  const start = match.index
  const end = start + match[0].length
  return (
    <>
      {sentence.slice(0, start)}
      <mark className="vsc-spoken-mark">{sentence.slice(start, end)}</mark>
      {sentence.slice(end)}
    </>
  )
}

function VocabCard({ entry, topic, lang, override, usageTable }) {
  const [term,sourceNote]=entry
  const [flipped,setFlipped]=useState(false)
  const localizedNote=(topic===3 ? timeStudySceneNote(term,lang) || timeStudyNote(term,lang) : topic===6 ? vocabularyOpinionNote(term,lang) : null) || vocabularyEditorialNote(term,topic,lang)
  const note=localizedNote || (lang==='en' ? vocabularyStudyNote(sourceNote) : null)
  const visual=vocabularyVisual(term,topic)
  const hasArt=visual
  const ja=lang==='ja'
  const resolvedUsage=resolveSpokenUsageEntry(usageTable,term)
  const usage=resolvedUsage?.entry??null
  const usageKey=resolvedUsage?.key??term

  if (!usage) {
    return <article className={'vlt-card vsc-card '+(hasArt?'vlt-image-card':'vlt-text-card')} data-study-term={term}>
      {visual && <span className="vlt-visual"><Visual visual={visual} japanese={ja}/></span>}
      <div className="vlt-card-copy">
        <strong className="vlt-term" lang="en">{term}</strong>
        <Gloss term={term} topic={topic} lang={lang} override={override} element="span"/>
        {note && <span className="vlt-source-note" lang={localizedNote?lang:'en'}>{note}</span>}
      </div>
      <StudyAudio term={term} topic={topic} lang={lang}/>
    </article>
  }

  const flipCopy = FLIP_COPY[lang] || FLIP_COPY.en
  const translation = lang !== 'en' ? usage[lang] : null
  const handleToggle = (event) => {
    if (event.target instanceof Element && event.target.closest('button, a')) return
    stopSpeech()
    triggerIOSHaptic('light')
    setFlipped((value) => !value)
  }
  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      stopSpeech()
      setFlipped((value) => !value)
    }
  }

  return <article
    className={'vlt-card vsc-card vsc-flippable '+(hasArt?'vlt-image-card':'vlt-text-card')+(flipped?' is-flipped':'')}
    data-study-term={term}
    role="button"
    tabIndex={0}
    aria-pressed={flipped}
    aria-label={`${term} · ${flipped ? flipCopy.flipToFront : flipCopy.flipToBack}`}
    onClick={handleToggle}
    onKeyDown={handleKeyDown}
  >
    <div className="vsc-flip-inner">
      <div className="vsc-face vsc-face-front" aria-hidden={flipped || undefined}>
        {visual && <span className="vlt-visual"><Visual visual={visual} japanese={ja}/></span>}
        <div className="vlt-card-copy">
          <strong className="vlt-term" lang="en">{term}</strong>
          <Gloss term={term} topic={topic} lang={lang} override={override} element="span"/>
          {note && <span className="vlt-source-note" lang={localizedNote?lang:'en'}>{note}</span>}
        </div>
        <span className="vsc-flip-hint" aria-hidden="true"><FlipGlyph /></span>
        <StudyAudio term={term} topic={topic} lang={lang}/>
      </div>
      <div className="vsc-face vsc-face-back" aria-hidden={!flipped || undefined}>
        <div className="vsc-back-head">
          <span className="vsc-back-eyebrow">{flipCopy.eyebrow}</span>
          <span className="vsc-back-return" aria-hidden="true"><FlipGlyph /></span>
        </div>
        <div className="vsc-back-body">
          <p className="vsc-spoken-line" lang="en">
            “<SpokenHighlight sentence={usage.spoken} highlight={usage.highlight} />”
          </p>
          {translation && <p className="vsc-spoken-translation" lang={lang}>{translation}</p>}
        </div>
        <div className="vsc-back-foot">
          {usage.cue && <span className="vsc-spoken-cue" lang="en">{usage.cue}</span>}
        </div>
        <SentenceAudio term={usageKey} spokenText={usage.spoken} topic={topic} lang={lang}/>
      </div>
    </div>
  </article>
}

export default function VocabularyTopicLesson({ topic, japanese }) {
  const {activeLanguage:lang}=useLanguage()
  const number=topic.sourceLesson
  const lesson=lessons.get(number)
  const [usageTable,setUsageTable]=useState(()=>getCachedLessonSpokenUsage(number))
  useEffect(()=>{
    let cancelled=false
    if (!hasLessonSpokenUsage(number)) {
      setUsageTable(null)
      return undefined
    }
    const cached=getCachedLessonSpokenUsage(number)
    if (cached) {
      setUsageTable(cached)
      return undefined
    }
    loadLessonSpokenUsage(number).then((table)=>{
      if (!cancelled) setUsageTable(table)
    })
    return ()=>{cancelled=true}
  },[number])
  const groups=useMemo(()=>(lesson?.groups || []).map((group,index)=>
    number===5 && index===0
      ? {...group,items:group.items.filter(([term])=>term!=='colors')}
      : number===14 && index===0
        ? {...group,items:group.items.filter(([term])=>term!=='body, parts of').flatMap(entry=>
            entry[0]==='eyelashes'?[entry,['eyelid'],['pupil'],['iris']]:[entry])}
        : group),[lesson,number])
  const practiceHref=vocabularyModeHref(number,'practice')
  const override=lang==='ja'?vocabularyStudyPlan(number)?.jaGloss:null
  if(!lesson) return null
  if(number===20) return <div className="vlt-lesson"><VocabularyFamilyStudy/></div>
  if(number===9) return <div className="vlt-lesson"><VocabularyHouseStudy groups={groups} japanese={japanese} practiceHref={practiceHref}/></div>
  if(number===14) return <div className="vlt-lesson">
    <VocabularyBodyStudy groups={groups} japanese={japanese} practiceHref={practiceHref}
      renderVisual={entry=><Visual visual={vocabularyVisual(entry[0],14)} japanese={japanese}/>}/>
  </div>
  return <div className="vlt-lesson vsc-study" data-vocabulary-card-study={number} lang={lang}>
    {groups.map((group,index)=>{
      const title=vocabularyStudyGroupTitle(number,index,lang)||group.title
      const id='vlt-group-'+number+'-'+index
      const object=vocabularyStudyObject(number,index)
      const cards=group.items.filter(([term])=>!vocabularyStudyObjectCovers(number,index,term))
      return <section className="vlt-group vsc-group" key={index} aria-labelledby={id} data-study-group={index}>
        <h2 id={id} lang={title===group.title?'en':lang}>{title}</h2>
        {object==='week'?<WeekDaysChart lang={lang}/>
          : object==='months'?<MonthsOfYearChart lang={lang}/>
          : object==='time-spans'?<TimeSpansTable items={group.items} lang={lang}/>
          : object==='business-card'||object==='email'
            ? <div data-study-object={object}><VocabularySharingStudy group={index} items={group.items} relatedItems={groups[0]?.items} japanese={japanese}/></div>
            : object==='street-map'
              ? <div data-study-object={object}><VocabularyNeighborhoodStudy japanese={japanese}/></div>
              : null}
        {!!cards.length&&<div className="vlt-grid vsc-grid">
          {cards.map((entry,at)=><VocabCard key={entry[0]+':'+at} entry={entry} topic={number} lang={lang} override={override} usageTable={usageTable}/>)}
        </div>}
      </section>
    })}
  </div>
}
