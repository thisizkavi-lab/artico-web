import { useMemo, useRef, useState } from 'react'
import { useLanguage } from './Language'
import { vocabularyStudyGloss } from './vocabularyStudyLocale'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import Glyph from './Glyph'
import VocabularyHouseArt from './VocabularyHouseArt'
import { entranceHouse, wholeHouse, exterior, levels, rooms, houseBoundary, locateHouseTerm, lessonHouseRecordingTopic } from './vocabularyHouseSpots'
import './vocabulary-house-study.css'

const locales = ['en','ja','ne','zh','ko']
const labels = {
  heading: ['Explore one house','一軒の家を見てみよう','एउटै घर नियाल्नुहोस्','看一看这栋房子','한 집 둘러보기'],
  intro: ['Pick a number or a word. Go inside to explore rooms and what goes in them.','番号か単語を選びましょう。「家の中」では部屋ごとに家具や設備を見られます。','नम्बर वा शब्द छान्नुहोस्। भित्र गएर कोठा र त्यहाँका सामान हेर्नुहोस्।','点编号或单词。切到室内，就能按房间看家具和设施。','번호나 단어를 고르세요. 실내로 들어가면 방마다 가구와 시설을 볼 수 있어요.'],
  outside: ['Outside','外から見る','बाहिरबाट','室外','외부'],
  inside: ['Inside','家の中','भित्र','室内','실내'],
  whole: ['Whole house','家全体','पूरै घर','整栋房子','집 전체'],
  place: ['Places in the house','家の場所','घरका ठाउँ','房间与楼层','방과 층'],
  around: ['Around the house','家のまわり','घरको वरिपरि','房子周围','집 주변'],
  things: ['Words in this room','この部屋の単語','यस कोठाका शब्द','这个房间的词','이 방의 단어'],
  outsideWords: ['Outside words','家の外の単語','बाहिरका शब्द','室外词汇','집 밖 단어'],
  insideWords: ['Rooms and levels','部屋と階','कोठा र तला','房间与楼层','방과 층'],
  explore: ['Explore by room','部屋ごとに見る','कोठाअनुसार हेर्नुहोस्','按房间看','방별로 보기'],
  practice: ['Practice all words','すべての単語を練習','सबै शब्द अभ्यास गर्नुहोस्','练习全部单词','모든 단어 연습하기'],
  practiceNote: ['Building types and general words are included in Practice.','建物の種類や家全体に関わる単語も練習できます。','भवनका प्रकार र साझा शब्द पनि अभ्यासमा छन्।','建筑类型和泛指的词也在练习中。','건물 유형과 집 전반을 가리키는 단어도 연습에 있어요.'],
}
const names = {
  attic: ['Attic','屋根裏','अटारी','阁楼','다락'],
  bedroom: ['Bedroom','寝室','सुत्ने कोठा','卧室','침실'],
  bathroom: ['Bathroom','浴室','स्नानघर','浴室','욕실'],
  study: ['Study','書斎','पढ्ने कोठा','书房','서재'],
  living: ['Living room','居間','बैठक कोठा','客厅','거실'],
  dining: ['Dining room','ダイニング','खाने कोठा','餐厅','식당'],
  kitchen: ['Kitchen','台所','भान्सा','厨房','주방'],
  basement: ['Basement','地下室','तल्लो भुइँमुनिको कोठा','地下室','지하실'],
  laundry: ['Laundry room','洗濯室','लुगा धुने कोठा','洗衣房','세탁실'],
}

export default function VocabularyHouseStudy({ groups, japanese, practiceHref }) {
  const {activeLanguage} = useLanguage()
  const languageIndex = Math.max(0,locales.indexOf(activeLanguage))
  const copy = key => labels[key][languageIndex]
  const all = useMemo(() => new Map(groups.flatMap(group => group.items.map(([term,note]) => [term,{term,note}]))),[groups])
  const [view,setView] = useState('outside')
  const [room,setRoom] = useState(null)
  const [selected,setSelected] = useState('house')
  const picture = useRef(null)
  const currentRoom = room && rooms[room]
  const active = all.get(selected)
  const gloss = active && vocabularyStudyGloss(active.term,9,activeLanguage)
  const box = view === 'outside' ? entranceHouse : currentRoom?.bounds || wholeHouse
  const positions = view === 'outside' ? exterior
    : currentRoom
      ? Object.keys(currentRoom.points).length ? currentRoom.points : { [currentRoom.room]:currentRoom.location }
      : { ...Object.fromEntries(Object.values(rooms).map(entry => [entry.room,entry.location])), ...levels }
  const pins = Object.entries(positions).filter(([term])=>all.has(term))
  const boundary = houseBoundary[view][selected]

  function goToView(next) {
    setView(next)
    setRoom(null)
    setSelected(next === 'outside' ? 'house' : 'living room')
  }
  function goToRoom(zone,keyboard=false) {
    setView('inside')
    setRoom(zone)
    setSelected(zone ? rooms[zone].room : 'living room')
    if(keyboard) requestAnimationFrame(()=>picture.current?.focus({preventScroll:true}))
  }
  function choose(term, event) {
    const where = locateHouseTerm(term)
    if (view==='inside' && !currentRoom && where?.zone) {
      goToRoom(where.zone,event?.detail===0)
      return
    }
    setSelected(term)
  }

  return (
    <section className="vhs" aria-labelledby="vhs-title">
      <header className="vhs-heading">
        <div><h2 id="vhs-title">{copy('heading')}</h2><p>{copy('intro')}</p></div>
        <div className="vhs-views" role="group" aria-label={copy('heading')}>
          <button type="button" data-view="outside" aria-pressed={view==='outside'} onClick={()=>goToView('outside')}>{copy('outside')}</button>
          <button type="button" data-view="inside" aria-pressed={view==='inside'} onClick={()=>goToView('inside')}>{copy('inside')}</button>
        </div>
      </header>
      <div className="vhs-layout">
        <div className="vhs-field">
          {view==='inside' && room && (
            <div className="vhs-room-strip" role="group" aria-label={copy('explore')}>
              <button type="button" onClick={()=>goToRoom(null)}><Glyph name="back" size={15} />{copy('whole')}</button>
              <select aria-label={copy('explore')} value={room} onChange={e=>goToRoom(e.target.value)}>
                {Object.keys(rooms).map(zone=><option value={zone} key={zone}>{names[zone][languageIndex]}</option>)}
              </select>
            </div>
          )}
          <div className="vhs-figure" role="group" aria-label={view==='outside' ? copy('around') : room ? names[room][languageIndex] : copy('insideWords')} ref={picture} tabIndex={-1}>
            <div className="vhs-surface" style={{aspectRatio:`${box[2]} / ${box[3]}`}} data-view={view} data-room={room ?? undefined}>
              <VocabularyHouseArt view={view} box={box} />
              <svg className="vhs-leaders" aria-hidden="true" viewBox={box.join(' ')}>
                {boundary && <path className="vhs-boundary" data-boundary={selected} d={boundary} />}
                {pins.map(([term,{x,y,tx,ty}])=>x!==tx||y!==ty
                  ? <g key={term} data-selected={selected===term||undefined}><line x1={x} y1={y} x2={tx} y2={ty}/><circle cx={tx} cy={ty} r="2.4"/></g>
                  : null)}
              </svg>
              {pins.map(([term,spot],index)=>(
                <button key={term} className="vhs-pin" type="button" lang="en" data-term={term} aria-label={term}
                  aria-pressed={selected===term} title={term}
                  style={{left:`${100*(spot.x-box[0])/box[2]}%`,top:`${100*(spot.y-box[1])/box[3]}%`}}
                  onClick={e=>choose(term,e)}>
                  <span aria-hidden="true">{index+1}</span>
                </button>
              ))}
            </div>
          </div>
          {active && (
            <div className="vhs-current">
              <div aria-live="polite" aria-atomic="true" data-active-term={active.term}>
                <strong lang="en">{active.term}</strong>
                {gloss && <span lang={activeLanguage}>{gloss}</span>}
                {active.note && <p lang="en">{active.note}</p>}
              </div>
              <RecordedVocabularyButton key={active.term} text={active.term} japanese={japanese} topic={lessonHouseRecordingTopic(active.term)} />
            </div>
          )}
        </div>
        <div className="vhs-pins-list">
          <p className="vhs-list-title">{view==='outside'?copy('outsideWords'):currentRoom?copy('things'):copy('insideWords')}</p>
          <ol>
            {pins.map(([term],index)=>(
              <li key={term}>
                <button type="button" data-list-term={term} lang="en" aria-pressed={selected===term} onClick={e=>choose(term,e)}>
                  <span className="vhs-marker-number" aria-hidden="true">{index+1}</span>
                  <span>{term}</span>
                  {view==='inside'&&!currentRoom&&locateHouseTerm(term)?.zone&&<Glyph name="chevronRight" size={15} />}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="vhs-practice">
        <p>{copy('practiceNote')}</p>
        <a href={practiceHref}>{copy('practice')} <Glyph name="arrow" size={17} /></a>
      </div>
    </section>
  )
}

