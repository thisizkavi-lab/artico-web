import { useCallback, useId, useMemo, useState } from 'react'
import { useLanguage } from './Language'
import { countries } from './vocabularyLesson01'
import geometry from './vocabularyWorldMapData.json'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import VocabularyAtlasSpeak, { useAtlasSpeech } from './VocabularyAtlasSpeak'
import { atlasFlagCode, atlasSpokenName } from './vocabularyAtlasMedia'
import { vocabularyStudyGloss } from './vocabularyStudyLocale'
import { oceanExampleGloss, oceanNepaliNames } from './vocabularyOceanGlosses'
import useAtlasCamera, { ATLAS_MAX_ZOOM } from './useAtlasCamera'
import VocabularyGroupChooser from './VocabularyGroupChooser'
import './vocabulary-world-map.css'

const recorded = Object.fromEntries(countries.map(item => [item.code,item]))
const { width,height,land,grid } = geometry
const index = { ...geometry.countries,...geometry.waters }
const countryRows = Object.entries(geometry.countries)
const waterRows = Object.entries(geometry.waters).sort((a,b)=> {
  const weight = item => item[1].kind==='ocean' ? 0 : item[1].overview ? 1 : 2
  return weight(a)-weight(b)
})
const stateRows = countryRows.filter(([,r]) => r.kind==='member' || r.kind==='observer')
const otherRows = countryRows.filter(([,r]) => r.kind!=='member' && r.kind!=='observer')
const indexed = ['en','ja','ne','zh','ko']
const localeText = {
  title: ['World atlas','世界地図','विश्व एटलस','世界地图','세계 지도'],
  intro: ['Choose a country, ocean or sea to see how people talk about it.','国や海を選んで、会話でよく使う言い方を見てみましょう。','देश, महासागर वा समुद्र छानेर अंग्रेजी बोलचालमा कसरी भनिन्छ हेर्नुहोस्।','选一个国家、海洋或海域，看看日常英语怎么说。','나라나 바다를 선택해 일상에서 어떻게 말하는지 알아보세요.'],
  choose: ['Find a place','場所を探す','ठाउँ खोज्नुहोस्','查找地点','장소 찾기'],
  noPlaces: ['No matching places.','一致する場所がありません。','मिल्ने ठाउँ छैन।','没有匹配的地点。','일치하는 장소가 없어요.'],
  closeChoice: ['Close place search','場所検索を閉じる','ठाउँको खोजी बन्द गर्नुहोस्','关闭地点搜索','장소 검색 닫기'],
  countries: ['Countries · 195','国 · 195','देश · १९५','国家 · 195','나라 · 195'],
  countriesNote: ['195: 193 UN members and two observer states. Other map places are listed separately.','195か国：国連加盟国193か国とオブザーバー国2か国。その他の地域は別に掲載しています。','१९५: संयुक्त राष्ट्रका १९३ सदस्य र दुई पर्यवेक्षक राज्य। अन्य ठाउँ छुट्टै राखिएका छन्।','195：193个联合国会员国和2个观察员国。其他地理地点另列。','195: 유엔 회원국 193개와 옵서버 국가 2개. 그 밖의 지역은 따로 표시해요.'],
  others: ['Other places','その他の地域','अन्य ठाउँहरू','其他地区','그 밖의 지역'],
  waters: ['Oceans & seas','大洋・海','महासागर र समुद्र','海洋和海域','대양과 바다'],
  ocean: ['Ocean','大洋','महासागर','大洋','대양'],
  sea: ['Sea','海','समुद्र','海','바다'],
  water: ['Waterway','水域','जलक्षेत्र','水域','수역'],
  member: ['Country','国','देश','国家','나라'],
  observer: ['UN observer state','国連オブザーバー国','संयुक्त राष्ट्र पर्यवेक्षक राज्य','联合国观察员国','유엔 옵서버 국가'],
  associated: ['Self-governing in free association','自由連合の自治地域','स्वतन्त्र सम्बन्धमा स्वशासित','自由联系的自治地区','자유연합 자치 지역'],
  territory: ['Territory or special region','地域・特別行政区','क्षेत्र वा विशेष प्रशासनिक क्षेत्र','属地或特别地区','속령 또는 특별 지역'],
  other: ['Other map place','その他の地理的地域','अन्य भौगोलिक ठाउँ','其他地理地点','기타 지리적 지역'],
  map: ['Interactive geography map','操作できる世界地図','चलाउन मिल्ने विश्व नक्सा','互动地理地图','조작 가능한 세계 지도'],
  methods: ['Drag to pan. Click the map to scroll-zoom. Arrow keys move; + and − zoom.','ドラッグで移動、クリック後にスクロールで拡大。矢印キーで移動、＋と−で拡大・縮小。','तान्दा नक्सा सर्छ। क्लिक गरेर स्क्रोल गर्दा आकार बदलिन्छ। तीर, + र − कुञ्जी पनि चल्छन्।','拖动平移，点击地图后滚动缩放。方向键平移，+ 和 − 缩放。','끌어서 이동하고, 지도를 클릭한 뒤 스크롤해 확대하세요. 방향키와 +, −도 쓸 수 있어요.'],
  touchHint: ['To drag or pinch the map, turn on Pan & zoom.','ドラッグやピンチは「移動・拡大」をオンに。','तान्न वा दुई औँलाले आकार बदल्न नक्सा चलाउने मोड खोल्नुहोस्।','开启“移动与缩放”后，可拖动地图或双指缩放。','지도를 끌거나 손가락으로 확대하려면 이동·확대를 켜세요.'],
  touchActive: ['Drag with one finger. Pinch with two. Tap Done to scroll the page again.','指1本で移動、2本で拡大。ページをスクロールするには「完了」。','एक औँलाले तान्नुहोस्, दुई औँलाले आकार बदल्नुहोस्। पृष्ठ स्क्रोल गर्न ‘सकियो’ थिच्नुहोस्।','单指拖动，双指缩放。点按“完成”可恢复页面滚动。','한 손가락으로 이동하고 두 손가락으로 확대해요. 페이지를 스크롤하려면 ‘완료’를 누르세요.'],
  controls: ['Map controls','地図の操作','नक्साका नियन्त्रण','地图操作','지도 조작'],
  pan: ['Pan & zoom','移動・拡大','नक्सा चलाउनुहोस्','移动与缩放','이동·확대'],
  done: ['Done','完了','सकियो','完成','완료'],
  world: ['World view','世界全体','विश्व दृश्य','世界全览','세계 전체'],
  zoomIn: ['Zoom in','拡大','नजिकबाट हेर्नुहोस्','放大','확대'],
  zoomOut: ['Zoom out','縮小','टाढाबाट हेर्नुहोस्','缩小','축소'],
  close: ['Close place card','場所カードを閉じる','ठाउँको कार्ड बन्द गर्नुहोस्','关闭地点卡片','장소 카드 닫기'],
  nationality: ['Nationality','国籍の言い方','राष्ट्रियता','国籍','국적'],
  flag: ['Flag','国旗・地域旗','झण्डा','旗帜','깃발'],
  listenName: ['Hear name','名前を聞く','नाम सुन्नुहोस्','听地点名','이름 듣기'],
  listenExamples: ['Hear examples','例文を聞く','उदाहरण सुन्नुहोस्','听例句','예문 듣기'],
  stopAudio: ['Stop audio','音声を止める','आवाज रोक्नुहोस्','停止播放','재생 중지'],
  deviceAudio: ['Device voice','端末の音声','उपकरणको आवाज','设备语音','기기 음성'],
  recordingAudio: ['Course recording','コースの録音','पाठ्यक्रमको रेकर्डिङ','课程录音','코스 녹음'],
  unavailableAudio: ['No offline female US English voice is available in this browser.','このブラウザーでは米国英語の女性音声をオフラインで利用できません。','यस ब्राउजरमा इन्टरनेटबिना चल्ने अमेरिकी अंग्रेजीको महिला आवाज छैन।','此浏览器没有可离线使用的美式英语女声。','이 브라우저에서는 오프라인 미국 영어 여성 음성을 사용할 수 없어요.'],
  failedAudio: ['Couldn’t play the device voice. Tap to retry.','端末の音声を再生できませんでした。もう一度お試しください。','उपकरणको आवाज बजेन। फेरि प्रयास गर्नुहोस्।','无法播放设备语音，请重试。','기기 음성을 재생하지 못했어요. 다시 눌러 보세요.'],
  phrases: ['In everyday English','日常英語の例','दैनिक अंग्रेजीमा','日常英语','일상 영어 표현'],
  boundaries: ['Simplified geography, not a sovereignty or navigation reference.','学習用の地図です。主権や航行の参照資料ではありません。','सिकाइका लागि सरल नक्सा। सार्वभौमिकता वा मार्गनिर्देशनको आधिकारिक स्रोत होइन।','简化地理图，不作为主权或航行参考。','학습용 간략 지도입니다. 주권이나 항해의 참고 지도가 아닙니다.'],
  holy: ['The Holy See is the UN observer state.','国連のオブザーバー国はローマ教皇庁です。','संयुक्त राष्ट्रमा होली सी पर्यवेक्षक राज्य हो।','联合国观察员国是罗马教廷。','유엔 옵서버 국가는 교황청입니다.'],
}

function cleanName(id, place, lang) {
  if (lang==='en') return place.name
  if (lang==='ne' && oceanNepaliNames[id]) return oceanNepaliNames[id]
  if (id==='tw') return { ja:'台湾', zh:'台湾',ko:'대만',ne:'ताइवान' }[lang] ?? place.name
  if (lang==='ja' && recorded[id]) return recorded[id].ja
  if (lang==='ne' && id.length===2 && id!=='xk') {
    try { return new Intl.DisplayNames(['ne'],{type:'region',fallback:'none'}).of(id.toUpperCase()) || place.name } catch {}
  }
  return place.names[lang] || place.name
}
function markerStyle([x,y], offset=[0,0]) {
  return {'--atlas-marker-x':x+'px','--atlas-marker-y':y+'px','--atlas-marker-dx':offset[0]+'px','--atlas-marker-dy':offset[1]+'px'}
}
function CountryPoints({ current }) {
  return countryRows.filter(([,r])=>r.offset || r.tiny).map(([id,r])=>(
    <g key={id} className={'vl-atlas-point' + (r.offset ? ' is-prominent':'')} data-atlas-feature={id}
      data-picked={id===current || undefined} style={markerStyle(r.pin,r.offset)}>
      <title>{r.name}</title>
      {r.offset && <path className="vl-atlas-leader" d={'M0,0L'+(-r.offset[0])+','+(-r.offset[1])} />}
      <circle className="vl-atlas-hit" r="12.8" />
      <circle className="vl-atlas-dot" r={r.offset ? '4.1' : '3.3'} />
    </g>
  ))
}
function WaterLabels({ current }) {
  return waterRows.flatMap(([id,r])=>r.pins.map((point,k) => {
    const label=r.name === 'Sea of Japan / East Sea' ? 'Sea of Japan / East Sea' : r.name
    const span=r.overview ? Math.min(90,label.length * (r.kind==='ocean' ? 8.1 : 5.7)) : 31
    return <g key={id+'-'+k}
      className={'vl-atlas-water-label' + (r.kind==='ocean'?' is-ocean':'') + (r.overview?' is-prominent':'') + (['channel','strait'].includes(r.kind)?' is-local':'')}
      style={markerStyle(point)} data-atlas-feature={id} data-atlas-point={point.join(',')}
      data-picked={current===id || undefined}>
      <rect className="vl-atlas-water-hit" x={-span/2-6} y="-12" width={span+12} height="25" rx="7" />
      <text textAnchor="middle" dominantBaseline="central" lang="en">{label}</text>
    </g>
  }))
}

export default function VocabularyWorldMap({ japanese }) {
  const { activeLanguage:lang } = useLanguage()
  const i=Math.max(0,indexed.indexOf(lang))
  const t=(key)=>localeText[key][i]
  const id = useId()
  const [active,setActive] = useState(null)
  const speech = useAtlasSpeech()
  const current=active?.id ?? ''
  const place=index[current]
  const existing=recorded[current]
  const choice = useMemo(() => {
    const sections=[['countries',stateRows],['others',otherRows],['waters',waterRows]]
    return [{id:'', title:localeText.world[i]}, ...sections.flatMap(([section,rows])=>
      rows.map(([key,place])=>({
        id:key, title:cleanName(key,place,lang), groupLabel:localeText[section][i],
        original:[place.name,recorded[key]?.country].filter(Boolean).join(' '),
      })).sort((a,b)=>a.title.localeCompare(b.title,lang)))]
  },[lang,i])
  const close = () => {
    speech.stop()
    setActive(null)
  }
  function choose(key,point) {
    const item = Object.hasOwn(index,key) ? index[key] : null
    if (!item) {
      close()
      compass.focus(null)
      return
    }
    const at=point || item.pin
    if (key !== current) speech.stop()
    setActive({ id:key,point:at })
    compass.focus(item,at)
  }
  const compass = useAtlasCamera({ width,height,select:choose,dismiss:close,anchor:active?.point })
  const mount = useCallback(node => {
    compass.root.current = node
    speech.section.current = node
  }, [compass.root, speech.section])
  const flag = atlasFlagCode(current, place?.kind)
  const selectedName = place && cleanName(current, place, lang)
  const nationality = existing && vocabularyStudyGloss(existing.nationality,1,lang)
  const shortWater = place && ['bay','gulf','channel','strait'].includes(place.kind)
  const regionLabel=place ? t(shortWater ? 'water' : place.kind) : ''
  const originalPlace=existing && existing.country !== place?.name ? existing.country : ''
  const selectionLabel='atlas-'+id.replace(/:/g,'')+'-place'
  return (
    <section ref={mount} className="vl-world vl-atlas" aria-labelledby={id+'-title'}
      data-country={current} data-zoom={compass.zoom.toFixed(2)} data-touch-pan={compass.touchMode || undefined}>
      <header className="vl-world-heading">
        <div><h2 id={id+'-title'}>{t('title')}</h2><p>{t('intro')}</p></div>
        <VocabularyGroupChooser className="vl-world-picker" triggerClassName="vl-world-picker-trigger" icon="search"
          groups={choice} value={current} onChange={choose} label={t('choose')} placeholder={t('choose')}
          searchLabel={t('choose')} noResults={t('noPlaces')} dismissLabel={t('closeChoice')} preferWidth={340} />
      </header>

      <div className="vl-world-frame">
        <div className="vl-atlas-stage">
          <svg ref={compass.map} className="vl-world-map" viewBox={'0 0 '+width+' '+height}
            tabIndex={0} role="group" aria-label={t('map')} aria-describedby={id+'-hint'} {...compass.handlers}>
            <g className="vl-atlas-canvas" aria-hidden="true">
              <path className="vl-world-grid" d={grid} />
              {waterRows.map(([key,r])=><path className="vl-atlas-water" d={r.d} key={key}
                data-atlas-feature={key} data-picked={current===key || undefined} fillRule="evenodd" />)}
              <path className="vl-world-land" d={land} fillRule="evenodd" />
              {countryRows.filter(([,r])=>r.d).map(([key,r])=>(
                <path key={key} className="vl-world-country" d={r.d} fillRule="evenodd"
                  data-atlas-feature={key} data-lesson={key in recorded || undefined}
                  data-picked={current===key || undefined}><title>{r.name}</title></path>
              ))}
            </g>
            <g className="vl-atlas-labels" aria-hidden="true"><WaterLabels current={current} /><CountryPoints current={current} /></g>
            {active && <g className="vl-atlas-selected-pin" style={markerStyle(active.point)} aria-hidden="true">
              <circle r="13" /><circle r="4.5" />
            </g>}
          </svg>
          {place && (
            <aside ref={compass.card} className="vl-atlas-popup" aria-labelledby={selectionLabel}>
              <div className="vl-atlas-popup-heading">
                {flag && <img className="vl-world-flag"
                  src={import.meta.env.BASE_URL+'assets/vocabulary/'+(existing ? 'course-flags-native/' : 'atlas-flags/')+flag+'.svg'}
                  alt={selectedName+' · '+t('flag')} decoding="async" />}
                <div className="vl-atlas-popup-title">
                  <small>{regionLabel}</small>
                  <h3 id={selectionLabel} lang="en">{place.name}</h3>
                  {lang !== 'en' && selectedName !== place.name && <small lang={lang}>{selectedName}</small>}
                </div>
                <button type="button" className="vl-atlas-close" aria-label={t('close')} onClick={close}>×</button>
              </div>
              {current==='va' && <p className="vl-atlas-context">{t('holy')}</p>}
              <div className="vl-atlas-known">
                <div>
                  {originalPlace && <p className="vl-atlas-context" lang="en">{originalPlace}</p>}
                  {existing && <><span>{t('nationality')}</span> <strong lang="en">{existing.nationality}</strong>
                    {nationality && <small lang={lang}>{nationality}</small>}</>}
                  <small className="vl-atlas-audio-source">{t(existing ? 'recordingAudio' : 'deviceAudio')}</small>
                </div>
                {existing ? <RecordedVocabularyButton key={current} text={existing.country+'. '+existing.nationality}
                    japanese={japanese} className="vl-world-audio vl-world-recorded-audio" />
                  : <VocabularyAtlasSpeak playing={speech.playing==='name'}
                    label={t(speech.playing==='name' ? 'stopAudio' : 'listenName')+': '+place.name}
                    onClick={()=>speech.toggle('name', atlasSpokenName(place))} />}
              </div>
              <div className="vl-atlas-language">
                <div>
                  <h4>{t('phrases')}</h4>
                  {place.examples.map(example=>{
                    const support=oceanExampleGloss(example,lang)
                    return <p key={example}><span lang="en">{example}</span>
                      {support && <small className="vl-atlas-example-meaning" lang={lang}>{support}</small>}</p>
                  })}
                </div>
                <VocabularyAtlasSpeak playing={speech.playing==='examples'}
                  label={t(speech.playing==='examples' ? 'stopAudio' : 'listenExamples')+' · '+t('deviceAudio')}
                  onClick={()=>speech.toggle('examples', place.examples.join(' '))} />
              </div>
              {speech.message && <p className="vl-atlas-audio-status" role="status">{t(speech.message)}</p>}
            </aside>
          )}
        </div>
        <div className="vl-world-controls" role="group" aria-label={t('controls')}>
          <div className="vl-atlas-hints" id={id+'-hint'}>
            <span className="vl-atlas-mouse-hint">{t('methods')}</span>
            <span className="vl-atlas-touch-hint">{t(compass.touchMode ? 'touchActive' : 'touchHint')}</span>
          </div>
          <div className="vl-world-actions">
            <button type="button" className="vl-atlas-pan" aria-pressed={compass.touchMode}
              onClick={()=>compass.setTouchMode(!compass.touchMode)}>{t(compass.touchMode ? 'done' : 'pan')}</button>
            <button type="button" className="vl-world-reset" onClick={()=>choose('')}>{t('world')}</button>
            <button type="button" className="vl-world-zoom" aria-label={t('zoomOut')} disabled={compass.zoom<=1}
              onClick={()=>compass.zoomBy(1/1.5)}><span aria-hidden="true">−</span></button>
            <button type="button" className="vl-world-zoom" aria-label={t('zoomIn')} disabled={compass.zoom>=ATLAS_MAX_ZOOM}
              onClick={()=>compass.zoomBy(1.5)}><span aria-hidden="true">+</span></button>
          </div>
        </div>
      </div>
      <p className="vl-world-credit"><span>{t('countriesNote')} {t('boundaries')}</span>
        <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noreferrer">Natural Earth</a>
      </p>
      <div className="vl-atlas-announcement" role="status" aria-live="polite">
        {place ? place.name+(existing ? ': '+existing.nationality : '') : ''}
      </div>
    </section>
  )
}
