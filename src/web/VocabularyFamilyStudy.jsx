import { useId, useRef, useState } from 'react'
import { useLanguage } from './Language'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import { familyConnections, familyCouples, familyFieldNotes, familyHouseholds, familyMembers, familyTerms } from './vocabularyFamilyTree'
import { Family20Inset } from './vocab-svg/lessons/Family20Context'
import './vocabulary-family-study.css'

const languages = ['en','ja','ne','zh','ko']
const copy = {
  title: ['Mira’s family','ミラの家族','मिराको परिवार','米拉的一家','미라의 가족'],
  pov: ['See how each person is related to Mira. Choose a name to hear the English relationship words.','ミラから見た家族のつながりです。名前を選ぶと、関係を表す英語が聞けます。','हरेक व्यक्ति मिराको के नाता पर्छ, हेर्नुहोस्। नाम छान्नुहोस् र नाता जनाउने अंग्रेजी शब्द सुन्नुहोस्।','家族关系以米拉为中心。选一个名字，听英语里的亲属称呼。','미라를 기준으로 본 가족 관계예요. 이름을 골라 관계를 나타내는 영어 표현을 들어 보세요.'],
  example: ['One example family','家族の一例','एउटा उदाहरण परिवार','一个家庭示例','가족의 한 예'],
  me: ['Me','私','म','我','나'],
  choose: ['Choose a person','人を選ぶ','व्यक्ति छान्नुहोस्','选择一个人','사람 선택'],
  tree: ['Family tree','家系図','वंशवृक्ष','家谱','가계도'],
  generation0:['Grandparent’s generation','祖父母の世代','हजुरबा–हजुरआमाको पुस्ता','祖父母一代','조부모 세대'],
  generation1:['Parents’ generation','親の世代','आमा–बुबाको पुस्ता','父母一代','부모 세대'],
  generation2:['Mira’s generation','ミラの世代','मिराको पुस्ता','米拉一代','미라의 세대'],
  generation3:['Children’s generation','子どもの世代','सन्तानको पुस्ता','孩子一代','자녀 세대'],
  parentLine:['Parent to child','親子','आमा–बुबा र सन्तान','亲子','부모와 자녀'],
  partnerLine:['Partners in this family','この家族でのパートナー','यस परिवारका जीवनसाथीहरू','此家谱中的伴侣','이 가족의 부부·파트너'],
  selected:['Mira says','ミラのことば','मिराको भनाइ','米拉说','미라의 말'],
  parent:['Parents shown','図にいる親','देखाइएका आमा–बुबा','图中的父母','그림에 나온 부모'],
  children:['Children shown','図にいる子ども','देखाइएका सन्तान','图中的孩子','그림에 나온 자녀'],
  partner:['Partner','パートナー','जीवनसाथी','伴侣','파트너'],
  context:['A few words in context','使い方のヒント','प्रसङ्गसहित केही शब्द','这些词怎么用','맥락 속 표현'],
  perspective:['Whose point of view?','誰から見た関係？','कसको दृष्टिकोण?','从谁的角度看？','누구를 기준으로?'],
  age:['Ages and birth groups','年齢や生まれ方','उमेर र सँगै जन्मिएका सन्तान','年龄与同胎', '나이와 다태 출생'],
  partnership:['Partner or spouse?','partner と spouse の違い','partner कि spouse?','伴侣还是配偶？','파트너와 배우자의 차이'],
  inLaw:['Related by marriage','婚姻でつながる親族','विवाहबाट जोडिएका नाता','因婚姻产生的亲属关系','결혼으로 이어진 친척'],
  people:['Age and people words','年齢と人を表すことば','उमेर र व्यक्ति जनाउने शब्द','年龄和人物称呼','나이와 사람을 나타내는 말'],
  note:['This fictional tree shows one family, not a template for every family.','これは架空の家族の一例です。家族のかたちはさまざまです。','यो काल्पनिक परिवार एउटा उदाहरण मात्र हो। सबै परिवारको बनोट एउटै हुँदैन।','这是一个虚构的家庭示例，家庭的样子各不相同。','이 가상의 가계도는 한 가지 예일 뿐이에요. 가족의 모습은 다양해요.'],
}

const known = Object.fromEntries(familyMembers.map(person=>[person.id,person]))
const yRows = [30,126,222,320]
const getY = person => yRows[person.row]
const nodeLabel=person=>person.term==='stepmother'?'stepmother':familyTerms[person.term]?.[1]
const width = 850, height = 355, center = 12
const generations = yRows.map((_,row)=>familyMembers.filter(person=>person.row===row))

function FamilyLines({ active }) {
  return <svg className="vft-lines" aria-hidden="true" viewBox={'0 0 '+width+' '+height} preserveAspectRatio="none">
    {familyHouseholds.map(({parents,children,track=0})=>{
      const above=parents.map(id=>known[id])
      const below=children.map(id=>known[id])
      const top=getY(above[0])
      const bottom=getY(below[0])
      const join=(top+bottom)/2 + 3 + track
      const xs=[...above,...below].map(person=>person.x)
      const path='M'+Math.min(...xs)+' '+join+'H'+Math.max(...xs)
        +above.map(person=>'M'+person.x+' '+(top+center)+'V'+join).join('')
        +below.map(person=>'M'+person.x+' '+join+'V'+(bottom-center)).join('')
      return <path key={parents.join('-')} className="vft-parent-line" d={path}
        data-active={parents.includes(active)||children.includes(active)||undefined} />
    })}
    {familyCouples.map(([a,b])=>{
      const left=known[a],right=known[b]
      return <path key={a+'-'+b} className="vft-partner-line" d={'M'+left.x+' '+getY(left)+'H'+right.x}
        data-active={active===a||active===b||undefined} />
    })}
  </svg>
}

function FamilyNode({person, active, select, me, id, diagram=false}) {
  const term=nodeLabel(person)
  const aria=term ? person.name + ', ' + term : person.name+', '+me
  const coords={'--vft-x':person.x/width*100+'%', '--vft-y':getY(person)/height*100+'%'}
  return <button type="button" className="vft-member"
    aria-pressed={active===person.id} aria-controls={id}
    aria-label={aria} data-person={person.id} data-generation={person.row}
    data-focal={person.id==='mira'||undefined} style={diagram ? coords : undefined} onClick={event=>select(person.id, event.detail>0)}>
    <strong lang="en">{person.name}</strong>
    <span lang={term ? 'en' : undefined}>{term || me}</span>
  </button>
}

function Terms({ ids, index, japanese }) {
  return <ul className="vft-terms">
    {ids.map(key=>{
      const term=familyTerms[key]
      return <li key={key}>
        <div><strong lang="en">{term[1]}</strong>{index>0 && <span lang={languages[index]}>{term[index+1]}</span>}</div>
        <RecordedVocabularyButton text={term[0]} topic={20} japanese={japanese} className="vft-listen" />
      </li>
    })}
  </ul>
}

export default function VocabularyFamilyStudy() {
  const { activeLanguage } = useLanguage()
  const index=Math.max(0,languages.indexOf(activeLanguage))
  const japanese=activeLanguage==='ja'
  const t=key=>copy[key][index]
  const uid=useId()
  const [active,setActive]=useState('mira')
  const inspector=useRef(null)
  const heading=useRef(null)
  const diagram=useRef(null)
  function followPerson(key) {
    setActive(key)
    requestAnimationFrame(()=>heading.current?.focus({preventScroll:true}))
  }
  function selectPerson(key, byPointer=false) {
    setActive(key)
    if (!byPointer) return
    requestAnimationFrame(()=>{
      const target=inspector.current
      if (!target || !diagram.current || getComputedStyle(diagram.current).display !== 'none') return
      const bounds=target.getBoundingClientRect()
      if (bounds.bottom>window.innerHeight-68) target.scrollIntoView({ block:'nearest', behavior:'instant' })
    })
  }
  const person=known[active]
  const links=familyConnections(active)
  const groupLabels=yRows.map((_,row)=>t('generation'+row))
  const selection=uid+'-selection'
  const memberProps={active,select:selectPerson,me:t('me'),id:selection}
  return <section className="vft-study" aria-labelledby={uid+'-title'}>
    <header className="vft-header">
      <div><p className="vft-overline">{t('example')}</p><h2 id={uid+'-title'}>{t('title')}</h2><p>{t('pov')}</p></div>
      <label className="vft-picker">
        <span>{t('choose')}</span>
        <select value={active} onChange={event=>setActive(event.target.value)}>
          {generations.map((generation,row)=><optgroup key={row} label={groupLabels[row]}>
            {generation.map(member=><option key={member.id} value={member.id}>{member.name+' · '+(nodeLabel(member) || t('me'))}</option>)}
          </optgroup>)}
        </select>
      </label>
    </header>
    <figure className="vft-figure">
      <div ref={diagram} className="vft-diagram" role="group" aria-label={t('tree')}>
        <FamilyLines active={active} />
        {familyMembers.map(member=><FamilyNode key={member.id} person={member} {...memberProps} diagram />)}
      </div>
      <div className="vft-generation-list" role="group" aria-label={t('tree')}>
        {generations.map((generation,row)=><section key={row} aria-labelledby={uid+'-g'+row}>
          <h3 id={uid+'-g'+row}>{groupLabels[row]}</h3>
          <div>{generation.map(member=><FamilyNode key={member.id} person={member} {...memberProps} />)}</div>
        </section>)}
      </div>
      <figcaption className="vft-legend">
        <span><i aria-hidden="true" />{t('parentLine')}</span>
        <span><i aria-hidden="true" />{t('partnerLine')}</span>
      </figcaption>
    </figure>

    <section ref={inspector} className="vft-inspector" id={selection} aria-labelledby={uid+'-person'} data-selection={active}>
      <div>
        <p className="vft-overline">{t('selected')}</p>
        <h3 ref={heading} id={uid+'-person'} tabIndex={-1}><span lang="en">{person.name}</span><span className="vft-role" lang={person.term?'en':undefined}>{familyTerms[person.term]?.[1] || t('me')}</span></h3>
        <p className="vft-quote" lang="en">“{person.example}”</p>
        <dl className="vft-links">
          {[['parent',links.parents],['partner',links.partner?[links.partner]:[]],['children',links.children]].map(([key,list])=>list.length>0 &&
            <div key={key}><dt>{t(key)}</dt><dd>
              {list.map(id=><button key={id} type="button" onClick={()=>followPerson(id)} lang="en">{known[id].name}</button>)}
            </dd></div>)}
        </dl>
      </div>
      <Terms key={active} ids={person.terms} index={index} japanese={japanese} />
    </section>
    <p className="vft-sr" role="status">{person.name+': '+(familyTerms[person.term]?.[1] || t('me'))}</p>

    <section className="vft-notes" aria-labelledby={uid+'-notes'}>
      <h3 id={uid+'-notes'}>{t('context')}</h3>
      {familyFieldNotes.map(note=><details key={note.id}>
        <summary>{t(note.id)}</summary>
        <div className="vft-note-context">
          <Family20Inset kind={note.id}/>
          <p lang="en">{note.example}</p>
        </div>
        <Terms ids={note.terms} index={index} japanese={japanese} />
      </details>)}
      <p className="vft-footnote">{t('note')}</p>
    </section>
  </section>
}
