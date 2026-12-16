import { useMemo, useState } from 'react'
import { numberGroups, numberLessonNotes } from './vocabularyLesson02'
import VocabularyNumberVisual from './VocabularyNumberVisual'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import { useLanguage } from './Language'
import { vocabularyStudyGloss, vocabularyStudyGroupTitle } from './vocabularyStudyLocale'
import './vocabulary-numbers-table.css'

const languages=['en','ja','ne','zh','ko']
const labels={
  figure:['Figure','数字・記号','सङ्ख्या वा चिह्न','数字或符号','숫자·기호'],
  english:['English','英語','अंग्रेजी','英语','영어'],
  meaning:['Meaning','意味','अर्थ','含义','뜻'],
  title:['Numbers you use every day.','数字を、日常で使う英語に。','दैनिक जीवनका सङ्ख्याहरू','日常使用的数字','매일 쓰는 숫자'],
  count:['number words and expressions','の表現','सङ्ख्यासम्बन्धी शब्द र अभिव्यक्ति','个数字词语和表达','개의 숫자 단어와 표현'],
  theme:['Study numbers by theme','テーマ別に数字を学ぶ','विषयअनुसार सङ्ख्या सिक्नुहोस्','按主题学习数字','주제별로 숫자 배우기'],
  choose:['Choose a number theme','数字のテーマを選択','सङ्ख्याको विषय छान्नुहोस्','选择数字主题','숫자 주제 선택'],
  all:['All themes','すべて','सबै विषय','所有主题','모든 주제'],
}
const copy=(key,lang)=>labels[key][Math.max(0,languages.indexOf(lang))]
const groupTitle=(group,lang)=>vocabularyStudyGroupTitle(2,group.id,lang) || group.en

function NumberTable({ group, japanese, lang, practice, revealed, onReveal }) {
  const illustrated = group.id === 'fractions' || group.id === 'percent'
  const showMeaning=lang!=='en'
  return (
    <div className="vl02-table-wrap">
      <table className={'vl02-vocab-table' + (illustrated ? ' has-art' : '')}>
        <thead>
          <tr>
            <th scope="col">{copy('figure',lang)}</th>
            <th scope="col">{copy('english',lang)}</th>
            {showMeaning && <th scope="col" className="vl02-meaning-header">{copy('meaning',lang)}</th>}
          </tr>
        </thead>
        <tbody>
          {group.items.map((item, index) => {
            const id = group.id + '-' + index
            const visible = revealed.has(id)
            const gloss=lang==='ja' ? item.ja : vocabularyStudyGloss(item.term,2,lang)
            return (
              <tr key={id}>
                <td className="vl02-cue-cell">
                  <span className={illustrated ? 'vl02-cue-with-art' : ''}>
                    {illustrated && <VocabularyNumberVisual groupId={group.id} term={item.term} cue={item.cue} />}
                    <span className="vl02-cue-value">{item.cue}</span>
                  </span>
                </td>
                <td>
                  {practice
                    ? <button className={'vl02-recall-answer' + (visible ? ' is-revealed' : '')}
                        type="button" aria-expanded={visible} onClick={() => onReveal(id)}
                        aria-label={visible
                          ? (japanese ? '英語の答えを隠す：' : 'Hide English answer: ') + item.term
                          : (japanese ? '英語の答えを見る：' : 'Reveal English for ') + item.cue + ', ' + item.ja}>
                        {visible ? item.term : (japanese ? '答えを見る' : 'Reveal English')}
                      </button>
                    : <strong className="vl02-en-value" lang="en">{item.term}</strong>}
                  <RecordedVocabularyButton text={item.term} japanese={japanese} className="vl02-table-audio" />
                  {showMeaning && gloss && <span className="vl02-mobile-ja" lang={lang}>{gloss}</span>}
                </td>
                {showMeaning && <td className="vl02-ja-cell" lang={lang}>{gloss || ''}</td>}
              </tr>
            )
          })}
        </tbody>
      </table>
      {illustrated && <p className="vl02-visual-key">
        {group.id === 'fractions'
          ? (japanese
            ? '青い部分が表している量です。薄い部分は残りです。'
            : 'Blue shows the portion being described; pale shows the rest.')
          : (japanese
            ? '100マスの図では1マスが1％です。数直線では白丸はその数を含まず、青丸は含みます。5は例です。'
            : 'Each square represents 1%. On number lines, an open circle excludes the example value 5; a filled circle includes it.')}
      </p>}
    </div>
  )
}

function LessonNote({ note, japanese, label }) {
  if (!note) return null
  return (
    <aside className="vl02-note">
      <span className="vl02-note-mark" aria-hidden="true">i</span>
      <div>
        <strong>{label}</strong>
        <p>{japanese ? note.ja : note.en}</p>
      </div>
    </aside>
  )
}

export default function VocabularyNumbersLesson({ japanese, showInlinePractice=true }) {
  const {activeLanguage:lang}=useLanguage()
  const [activeGroup, setActiveGroup] = useState('all')
  const [practice, setPractice] = useState(false)
  const [revealed, setRevealed] = useState(() => new Set())
  const visibleGroups = useMemo(
    () => activeGroup === 'all' ? numberGroups : numberGroups.filter((group) => group.id === activeGroup),
    [activeGroup],
  )
  const totalItems = numberGroups.reduce((total, group) => total + group.items.length, 0)

  function togglePractice() {
    setPractice((enabled) => !enabled)
    setRevealed(new Set())
  }

  function revealTerm(id) {
    setRevealed((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="vl02-lesson">
      <section className="vl02-hero" aria-labelledby="vl02-hero-title">
        <div className="vl02-hero-copy">
          <p className="vl01-kicker">NUMBER SENSE <span aria-hidden="true">✦</span></p>
          <h2 id="vl02-hero-title">{copy('title',lang)}</h2>
          <p>{japanese
            ? '数えるところから、値段・割合・大きな数字の読み方まで。数字を実際の場面と結び付けて学びます。'
            : 'From counting to prices, portions, percentages, and big figures—learn numbers through the ways people use them.'}</p>
          <div className="vl02-hero-meta"><strong>{totalItems}</strong> {copy('count',lang)} <span aria-hidden="true">•</span> {japanese ? '8つのテーマ' : '8 everyday themes'}</div>
        </div>
        <div className="vl02-hero-visual" aria-label={japanese ? '数字の読み方の例' : 'Examples of number readings'}>
          <div className="vl02-visual-orbit" aria-hidden="true" />
          <div className="vl02-visual-example vl02-example-count">
            <span className="vl02-visual-cue">21</span>
            <span className="vl02-visual-word" lang="en">twenty-one</span>
          </div>
          <div className="vl02-visual-example vl02-example-decimal">
            <span className="vl02-visual-cue">1.25</span>
            <span className="vl02-visual-word" lang="en">one point two five</span>
          </div>
          <div className="vl02-visual-example vl02-example-percent">
            <span className="vl02-visual-cue">50%</span>
            <span className="vl02-visual-word" lang="en">fifty percent</span>
          </div>
          <span className="vl02-visual-dot vl02-dot-one" aria-hidden="true">1</span>
          <span className="vl02-visual-dot vl02-dot-zero" aria-hidden="true">0</span>
          <span className="vl02-visual-dot vl02-dot-point" aria-hidden="true">.</span>
        </div>
      </section>

      <aside className="vl02-intro-note" aria-label={japanese ? '学習のポイント' : 'Learning note'}>
        <span className="vl02-note-mark" aria-hidden="true">✦</span>
        <div>
          <strong>{japanese ? '数字は「読み方」と「使う場面」をセットで' : 'Learn the reading and the context together'}</strong>
          <p>{japanese ? numberLessonNotes.ja : numberLessonNotes.en}</p>
        </div>
        <div className="vl02-note-example">
          <span>{japanese ? '数字 → 英語' : 'FIGURE → SPOKEN ENGLISH'}</span>
          <strong>1.25 <span aria-hidden="true">→</span> one point two five</strong>
          {japanese && <small lang="ja">小数点の後は一桁ずつ読む</small>}
        </div>
      </aside>

      <section className="vl02-study" aria-labelledby="vl02-study-heading">
        <div className="vl01-section-heading vl02-section-heading">
          <div>
            <p className="vl01-kicker">01 · NUMBER VOCABULARY</p>
            <h2 id="vl02-study-heading">{copy('theme',lang)}</h2>
            <p>{japanese ? 'テーマを選んで、必要な表現に集中できます。' : 'Choose a theme to focus on the expressions you need.'}</p>
          </div>
          {showInlinePractice && <button type="button" className={`vl02-practice-toggle${practice ? ' is-active' : ''}`} onClick={togglePractice}
            aria-pressed={practice}>
            <span aria-hidden="true">{practice ? '✓' : '↗'}</span>
            {practice
              ? (japanese ? '練習を終了' : 'Exit practice')
              : (japanese ? '英語を思い出す練習' : 'Practice recall')}
          </button>}
        </div>

        <div className="vl02-filters" role="group" aria-label={copy('choose',lang)}>
          <button type="button" aria-pressed={activeGroup === 'all'} onClick={() => setActiveGroup('all')}>
            {copy('all',lang)} <span>{totalItems}</span>
          </button>
          {numberGroups.map((group) => (
            <button key={group.id} type="button" aria-pressed={activeGroup === group.id} onClick={() => setActiveGroup(group.id)}>
              {groupTitle(group,lang)} <span>{group.items.length}</span>
            </button>
          ))}
        </div>

        {practice && <p className="vl02-practice-hint" role="status">{japanese
          ? '数字や日本語の意味を見て英語を思い出し、「答えを見る」を押して確認しましょう。'
          : 'Recall the English from the figure and Japanese meaning, then select Reveal English to check.'}</p>}

        <div className="vl02-groups">
          {visibleGroups.map((group) => (
            <section className="vl02-group" key={group.id} aria-labelledby={`vl02-group-${group.id}`}>
              <div className="vl02-group-heading">
                <span className="vl02-group-number">{String(numberGroups.indexOf(group) + 1).padStart(2, '0')}</span>
                <div>
                  <div className="vl02-group-title-row">
                    <h3 id={`vl02-group-${group.id}`}>{groupTitle(group,lang)}</h3>
                    <RecordedVocabularyButton text={group.en} japanese={japanese} className="vl02-group-audio" />
                  </div>
                  <p>{japanese ? group.intro.ja : group.intro.en}</p>
                </div>
                <span className="vl02-group-count">{group.items.length}</span>
              </div>

              <NumberTable group={group} japanese={japanese} lang={lang} practice={practice}
                revealed={revealed} onReveal={revealTerm} />

              {(group.note || group.example) && <div className="vl02-group-notes">
                <LessonNote note={group.note} japanese={japanese} label={japanese ? '使い方のポイント' : 'Usage note'} />
                <LessonNote note={group.example} japanese={japanese} label={japanese ? '読み方の例' : 'Reading example'} />
              </div>}
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}
