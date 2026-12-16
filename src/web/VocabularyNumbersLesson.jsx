import { useMemo, useState } from 'react'
import { numberGroups, numberLessonNotes } from './vocabularyLesson02'
import VocabularyNumberVisual, { VocabularyDecimalCue } from './VocabularyNumberVisual'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import VocabularyGroupChooser from './VocabularyGroupChooser'
import { useLanguage } from './Language'
import { vocabularyStudyGloss, vocabularyStudyGroupTitle } from './vocabularyStudyLocale'
import { numberGroupExplanation } from './vocabularyNumberSupport'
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
  close:['Close number themes','数字のテーマを閉じる','सङ्ख्याको विषयसूची बन्द गर्नुहोस्','关闭数字主题','숫자 주제 닫기'],
  all:['All themes','すべて','सबै विषय','所有主题','모든 주제'],
  sense:['Numbers','数字','सङ्ख्या','数字','숫자'],
  lead:['From counting and prices to fractions, percentages, and large figures.','数えるところから、値段・分数・割合・大きな数まで。','गन्ने र मूल्य भन्ने कुरादेखि भिन्न, प्रतिशत र ठूला सङ्ख्यासम्म।','从数数与价格到分数、百分比和大数。','수 세기와 가격부터 분수, 백분율, 큰 수까지 익혀 보세요.'],
  themes:['8 themes','8つのテーマ','८ विषय','8 个主题','8개 주제'],
  context:['Read numbers in context','場面に合わせて数字を読む','सन्दर्भअनुसार सङ्ख्या पढ्नुहोस्','结合语境读数字','상황에 맞게 숫자 읽기'],
  contextHelp:[numberLessonNotes.en,numberLessonNotes.ja,'लेखिएको सङ्ख्यालाई त्यसको बोलाइसँग जोड्नुहोस्। त्यसपछि गन्न, तुलना गर्न र अनुमान गर्न सजिलो हुन्छ।','把数字的写法和读法联系起来，再练习计数、比较和估算。','숫자의 표기와 읽는 법을 연결해서 세기, 비교하기, 어림하기에 써 보세요.'],
  figureToWord:['Figure → spoken English','数字 → 英語','सङ्ख्या → बोलिने अंग्रेजी','数字 → 英语读法','숫자 → 영어 읽기'],
  digits:['Read each digit after the decimal point.','小数点の後は一桁ずつ読む','दशमलवपछि प्रत्येक अङ्क छुट्टाछुट्टै पढ्नुहोस्।','小数点后逐位读。','소수점 뒤는 한 자리씩 읽어요.'],
  selectHelp:['Choose a theme to focus on the expressions you need.','テーマを選んで、必要な表現に集中できます。','चाहिएको अभिव्यक्ति भेट्न विषय छान्नुहोस्।','选择一个主题，专注于你需要的表达。','필요한 표현에 집중하려면 주제를 골라요.'],
  usage:['Usage note','使い方のポイント','प्रयोगको तरिका','用法提示','쓰는 법'],
  example:['Reading example','読み方の例','पढ्ने उदाहरण','读法示例','읽기 예'],
  fraction:['Blue shows the portion being described; pale shows the rest.','青い部分が表している量です。薄い部分は残りです。','नीलो भागले भनिएको मात्रा देखाउँछ। फिक्का भाग बाँकी मात्रा हो।','蓝色是所说的部分，浅色是剩下的部分。','파란색은 말하는 부분, 옅은색은 나머지예요.'],
  percent:['Each square represents 1%. On the number line, an open circle excludes 5; a filled circle includes it.','100マスの図では1マスが1％です。数直線では白丸は5を含まず、青丸は含みます。','एउटा कोठा १% हो। सङ्ख्या रेखामा खाली गोलोले ५ समेट्दैन, भरिएको गोलोले समेट्छ।','每个小方格是 1%。数轴上的空心圆不包含 5，实心圆包含 5。','한 칸은 1%예요. 수직선에서 빈 원은 5를 제외하고, 채운 원은 5를 포함해요.'],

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
                    {item.term==='decimal point'
                      ? <VocabularyDecimalCue cue={item.cue} className="vl02-cue-value" />
                      : <span className="vl02-cue-value">{item.cue}</span>}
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
        {copy(group.id==='fractions'?'fraction':'percent',lang)}
      </p>}
    </div>
  )
}

function LessonNote({ note, label }) {
  if (!note) return null
  return (
    <aside className="vl02-note">
      <span className="vl02-note-mark" aria-hidden="true">i</span>
      <div>
        <strong>{label}</strong>
        <p lang={note.lang}>{note.text}</p>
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
    <div className="vl02-lesson" lang={lang}>
      <section className="vl02-hero" aria-labelledby="vl02-hero-title">
        <div className="vl02-hero-copy">
          <p className="vl01-kicker">{copy('sense',lang)}</p>
          <h2 id="vl02-hero-title">{copy('title',lang)}</h2>
          <p>{copy('lead',lang)}</p>
          <div className="vl02-hero-meta"><strong>{totalItems}</strong> {copy('count',lang)} <span aria-hidden="true">•</span> {copy('themes',lang)}</div>
        </div>
        <div className="vl02-hero-visual" aria-label={copy('example',lang)}>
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

      <aside className="vl02-intro-note" aria-label={copy('context',lang)}>
        <span className="vl02-note-mark" aria-hidden="true">✦</span>
        <div>
          <strong>{copy('context',lang)}</strong>
          <p>{copy('contextHelp',lang)}</p>
        </div>
        <div className="vl02-note-example">
          <span>{copy('figureToWord',lang)}</span>
          <strong lang="en">1.25 <span aria-hidden="true">→</span> one point two five</strong>
          <small>{copy('digits',lang)}</small>
        </div>
      </aside>

      <section className="vl02-study" aria-labelledby="vl02-study-heading">
        <div className="vl01-section-heading vl02-section-heading">
          <div>
            <h2 id="vl02-study-heading">{copy('theme',lang)}</h2>
            <p>{copy('selectHelp',lang)}</p>
          </div>
          {showInlinePractice && <button type="button" className={`vl02-practice-toggle${practice ? ' is-active' : ''}`} onClick={togglePractice}
            aria-pressed={practice}>
            <span aria-hidden="true">{practice ? '✓' : '↗'}</span>
            {practice
              ? (japanese ? '練習を終了' : 'Exit practice')
              : (japanese ? '英語を思い出す練習' : 'Practice recall')}
          </button>}
        </div>

        <VocabularyGroupChooser className="vl02-theme-chooser"
          groups={[{id:'all',title:copy('all',lang),count:totalItems},
            ...numberGroups.map(group=>({id:group.id,title:groupTitle(group,lang),count:group.items.length}))]}
          value={activeGroup} onChange={setActiveGroup} searchable={false}
          label={copy('choose',lang)} dismissLabel={copy('close',lang)}
          fmt={count=>new Intl.NumberFormat(lang).format(count)} />

        {practice && <p className="vl02-practice-hint" role="status">{japanese
          ? '数字や日本語の意味を見て英語を思い出し、「答えを見る」を押して確認しましょう。'
          : 'Recall the English from the figure and Japanese meaning, then select Reveal English to check.'}</p>}

        <div className="vl02-groups">
          {visibleGroups.map((group) => {
            const intro=numberGroupExplanation(group,'intro',lang)
            return (
            <section className="vl02-group" key={group.id} aria-labelledby={`vl02-group-${group.id}`}>
              <div className="vl02-group-heading">
                <span className="vl02-group-number">{String(numberGroups.indexOf(group) + 1).padStart(2, '0')}</span>
                <div>
                  <div className="vl02-group-title-row">
                    <h3 id={`vl02-group-${group.id}`}>{groupTitle(group,lang)}</h3>
                    <RecordedVocabularyButton text={group.en} japanese={japanese} className="vl02-group-audio" />
                  </div>
                  <p lang={intro.lang}>{intro.text}</p>
                </div>
                <span className="vl02-group-count">{group.items.length}</span>
              </div>

              <NumberTable group={group} japanese={japanese} lang={lang} practice={practice}
                revealed={revealed} onReveal={revealTerm} />

              {(group.note || group.example) && <div className="vl02-group-notes">
                <LessonNote note={numberGroupExplanation(group,'note',lang)} label={copy('usage',lang)} />
                <LessonNote note={numberGroupExplanation(group,'example',lang)} label={copy('example',lang)} />
              </div>}
            </section>
            )
          })}
        </div>
      </section>
    </div>
  )
}
