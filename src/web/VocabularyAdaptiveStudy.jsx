import { lazy, useId, useMemo, useState } from 'react'
import { useLanguage } from './Language'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import { vocabularyReviewedAudio } from './vocabularyReviewedMedia'
import { vocabularyReviewAudioTopic } from './vocabularyStudyMode'
import { vocabularyStudyGloss, vocabularyStudyGroupTitle } from './vocabularyStudyLocale'
import './vocabulary-adaptive-study.css'

const VocabularyActionExample = lazy(()=>import('./VocabularyActionExample'))
const languages=['en','ja','ne','zh','ko']
const copy={
  sections:['Sections','セクション','खण्डहरू','小节','섹션'],
  section:['Section','セクション','खण्ड','小节','섹션'],
  reference:['All words in this section','このセクションの単語','यस खण्डका सबै शब्द','本节词语','이 섹션의 단어'],
  japanese:['Japanese meaning','日本語の意味','जापानी अर्थ','日语释义','일본어 뜻'],
  examples:['Words in this example','例文に出てくる単語','उदाहरणका शब्दहरू','例句中的词语','예문에 나오는 단어'],
}
const t=(key,lang)=>copy[key][Math.max(0,languages.indexOf(lang))]
const clean=(term)=>term.split(/\s*\/\s*/)[0].replace(/\s*\([^)]*\)/g,'').trim()
const uniq=items=>[...new Set(items)]
const isRealNote = raw => raw && !/^source[- ](?:form:|extraction)/i.test(raw) ? raw : null
const allActions={
  '4:3':{terms:['feed the cat','feed the dog'], preferred:'feed the cat'},
  '11:4':{terms:['feed the pets'], preferred:'feed the pets'},
  '15:4':{terms:['fit'], preferred:'fit'},
  '73:1':{terms:['try on','fit'], preferred:'try on'},
}

function meaning(term,plan,topic,lang) {
  return (lang==='ja' ? plan.jaGloss?.[term] : null) || vocabularyStudyGloss(term,topic,lang)
}
function Audio({term,topic,lang}) {
  const clip=vocabularyReviewedAudio(term,topic)
  return <RecordedVocabularyButton text={clip?.key || term} topic={clip?.topic || topic}
    fallbackTopic={vocabularyReviewAudioTopic(topic,term)} japanese={lang==='ja'} className="vas-listen" />
}
function findWords(sentence, terms) {
  const parts=[]
  const seed=sentence.toLowerCase()
  for(const term of terms) {
    const plain=clean(term)
    if (plain.length<3) continue
    const word=plain.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
    const matches=new RegExp('(^|[^a-z])('+word+'(?:s|es)?)(?=$|[^a-z])','ig')
    for(const found of seed.matchAll(matches)) {
      const start=found.index+found[1].length,end=start+found[2].length
      if(!parts.some(part=>part.start<end && start<part.end)){ parts.push({start,end,term}); break }
    }
  }
  return parts.sort((a,b)=>a.start-b.start)
}
function Example({text, terms, active, select}) {
  const output=[]
  let cursor=0
  for(const {start,end,term} of findWords(text,terms)) {
    if(start>cursor) output.push(text.slice(cursor,start))
    output.push(<button key={start} type="button" className="vas-inline-word" aria-pressed={active===term}
      onClick={()=>select(term)}>{text.slice(start,end)}</button>)
    cursor=end
  }
  if(cursor<text.length) output.push(text.slice(cursor))
  return <p className="vas-context" lang="en">{output}</p>
}
function TermMeaning({term,topic,lang,plan,group,data}) {
  if (!term) return null
  const gloss=meaning(term,plan,topic,lang)
  const note=isRealNote(data.get(term))
  const ja=lang==='en' ? meaning(term,plan,topic,'ja') : null
  return <div className="vas-term-details" data-active-term={term} aria-live="polite">
    <div>
      <h3 lang="en">{term}</h3>
      {gloss && <p lang={lang}>{gloss}</p>}
      {group.meanings?.[term] && <p lang="en">{group.meanings[term]}</p>}
      {note && <p lang="en">{note}</p>}
      {ja && <details className="vas-reference"><summary>{t('japanese',lang)}</summary><p lang="ja">{ja}</p></details>}
    </div>
    <Audio key={term} term={term} topic={topic} lang={lang}/>
  </div>
}
function Picture({term,render,select,picked}) {
  return <button type="button" className="vas-picture" aria-pressed={picked===term}
    onClick={()=>select(term)} lang="en" data-term={term}>
    <span className="vas-art">{render(term)}</span>
    <span>{clean(term)}</span>
  </button>
}
function PictureStudy({pattern,ordered,art,picked,select,render}) {
  if (!art.length) return null
  if (pattern==='scene'&&art.length>1) {
    const active=art.includes(picked) ? picked : art[0]
    return <div className="vas-scene">
      <Picture term={active} index={art.indexOf(active)} picked={picked} select={select} render={render}/>
      {art.length>1 && <div className="vas-picture-index">
        {art.map(term=><button type="button" key={term} lang="en" aria-pressed={active===term}
          onClick={()=>select(term)}>{clean(term)}</button>)}
      </div>}
    </div>
  }
  const withOrder=ordered && art.length>1
  return <div className={'vas-pictures is-'+pattern} data-editorial-order={withOrder||undefined}>
    {art.slice(0,withOrder ? 4 : 3).map((term,index)=><div key={term} className="vas-picture-item">
      <Picture term={term} picked={picked} select={select} render={render}/>
      {withOrder&&index<art.length-1&&index<3&&<span className="vas-natural-arrow" aria-hidden="true">→</span>}
    </div>)}
  </div>
}

export default function VocabularyAdaptiveStudy({topic,groups,plan,render,renderSpecial}) {
  const {activeLanguage:lang}=useLanguage()
  const [selected,setSelected]=useState(0)
  const [chosen,setChosen]=useState('')
  const uid=useId()
  const number=topic.sourceLesson
  const group=plan.groups.find(item=>item.index===selected) || plan.groups[0]
  const source=groups[group.index]
  const action=allActions[number+':'+group.index]
  const planned=group.pattern || plan.pattern
  const pattern=planned==='scale'&&!group.ordered?'compare':planned
  const data=useMemo(()=>new Map(source.items.map(([term,note])=>[term,note])),[source])
  const words=[...data.keys()]
  const focus=uniq([...(action?.terms||[]),...group.focus]).filter(term=>data.has(term))
  const art=uniq(group.visual || []).filter(term=>data.has(term))
  const picked=chosen && data.has(chosen) ? chosen : ''
  const actionTerm=action?.terms.includes(picked) ? picked : action?.preferred
  const specialized=renderSpecial?.(group.index,source.items)
  const illustration = (term)=>render(term,{still:!['route','workflow','scene'].includes(pattern)})
  const actualExample=group.example || group.context
  const actualJapanese=group.exampleJa || group.contextJa
  const hasNamedExample=findWords(actualExample,focus)
  const wordsUnpictured=focus.filter(term=>!art.includes(term)&&!hasNamedExample.some(part=>part.term===term))
  function sectionTitle(index) {
    const human=plan.groups.find(item=>item.index===index)
    return (lang==='en' && human?.label) || (lang==='ja' && human?.labelJa) ||
      vocabularyStudyGroupTitle(number,index,lang) || human?.label || groups[index].title
  }
  function choose(index) { setSelected(index);setChosen('') }

  return <section className="vas-study" aria-labelledby={uid+'-title'} data-study-topic={number}>
    <div className="vas-layout">
      <nav className="vas-sections" aria-label={t('sections',lang)}>
        <h2>{t('sections',lang)}</h2>
        {plan.groups.map(item=><button type="button" key={item.index}
          aria-current={selected===item.index?'true':undefined}
          aria-controls={uid+'-section'} onClick={()=>choose(item.index)}>{sectionTitle(item.index)}</button>)}
      </nav>
      <label className="vas-picker">
        <span>{t('section',lang)}</span>
        <select value={selected} onChange={event=>choose(Number(event.target.value))}>
          {plan.groups.map(item=><option key={item.index} value={item.index}>{sectionTitle(item.index)}</option>)}
        </select>
      </label>
      <article key={group.index} className="vas-page" id={uid+'-section'} data-section={group.index} data-pattern={pattern}>
        <header className="vas-page-header"><h2 id={uid+'-title'}>{sectionTitle(group.index)}</h2></header>
        <Example text={actualExample} terms={focus} active={picked} select={setChosen}/>
        {lang==='ja'&&actualJapanese&&<p className="vas-explanation" lang="ja">{actualJapanese}</p>}
        {specialized || (action ? <VocabularyActionExample key={number+':'+group.index}
          active={actionTerm} options={action.terms} onSelect={setChosen} topic={number}/>
          : pattern==='palette'
            ? <div className="vas-palette">
                {words.map(term=><button type="button" className="vas-color" key={term} lang="en" aria-pressed={term===picked} onClick={()=>setChosen(term)}>
                  <span className="vas-color-swatch">{illustration(term)}</span><span>{clean(term)}</span>
                </button>)}
              </div>
            : pattern!=='language'&&<PictureStudy pattern={pattern} ordered={group.ordered} art={art}
                picked={picked} select={setChosen} render={illustration}/>)}
        {!action && !specialized && pattern!=='palette' && wordsUnpictured.length>0 && (
          <div className="vas-words" aria-label={t('examples',lang)}>
            {wordsUnpictured.map(term=><button key={term} className="vas-inline-word" lang="en" type="button"
              aria-pressed={picked===term} onClick={()=>setChosen(term)}>{clean(term)}</button>)}
          </div>
        )}
        {(!action || !action.terms.includes(picked)) &&
          <TermMeaning term={picked} topic={number} lang={lang} plan={plan} group={group} data={data}/>}
        <details className="vas-list">
          <summary>{t('reference',lang)}</summary>
          <ul>{words.map(term=>{
            const gloss=meaning(term,plan,number,lang)
            return <li key={term}>
              <div><strong lang="en">{term}</strong>{gloss && <small lang={lang}>{gloss}</small>}</div>
              <Audio term={term} topic={number} lang={lang} />
            </li>
          })}</ul>
        </details>
      </article>
    </div>
  </section>
}
