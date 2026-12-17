import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import Glyph from '../Glyph'
import { guideLabel, topicHint, topics } from './guide'
import { OTHER_HALF_PATH, OTHER_HALF_STAGES, otherHalfLessonHref } from './pathCurriculum'
import './oh-path.css'

const ROOT = '#/other-half'
const LIBRARY = ROOT + '?view=worlds'
const KEY = 'artico.other-half.path.v1'
const legacyKey = 'artico.other-half.prefs.v2'
const ids = new Set(OTHER_HALF_PATH.map(item => item.id))
const locales = ['en', 'ja', 'ne', 'zh', 'ko']
const copy = {
  optional: ['Optional course', '選択コース', 'वैकल्पिक पाठ्यक्रम', '选修课', '선택 코스'],
  count: ['6 lessons', '全6レッスン', '६ पाठ', '6 课', '6개 레슨'],
  outcome: [
    'Get better at reading what people mean, choosing a reply, and checking when you’re not sure.',
    '相手の意図を読み、返事を選び、確信がなければ聞き返す練習です。',
    'मान्छेले भन्न खोजेको बुझ्ने, जवाफ छान्ने र नबुझेको कुरा सोध्ने अभ्यास गर्नुहोस्।',
    '练习听懂对方的意思、选出合适的回应，并在不确定时自然确认。',
    '상대의 뜻을 읽고, 답을 고르고, 확신이 없을 때 자연스럽게 확인하는 연습입니다.',
  ],
  start: ['Start lesson 1', 'レッスン1を始める', 'पाठ १ सुरु गर्नुहोस्', '开始第 1 课', '1과 시작'],
  resume: ['Continue learning', '続きから', 'जारी राख्नुहोस्', '继续学习', '이어서 학습'],
  review: ['Review the course', 'コースを復習する', 'पाठ्यक्रम दोहोर्‍याउनुहोस्', '复习课程', '코스 복습'],
  route: ['Learning path', '学ぶ順番', 'सिकाइको क्रम', '学习路线', '학습 순서'],
  reference: ['Reference library', '参考資料', 'सन्दर्भ पुस्तकालय', '参考资料库', '참고 자료실'],
  refIntro: ['Look something up when you need it. The original chapters and exercises are all here.', '必要なときに調べられます。元の章と練習はすべてここにあります。', 'पर्दा हेर्नुहोस्। पहिलेका सबै अध्याय र अभ्यास यहाँ छन्।', '需要时再查。原有章节和练习都保留在这里。', '필요할 때 찾아보세요. 원래 챕터와 연습이 모두 여기에 있습니다.'],
  refPreviously: ['Continue a reference chapter', '前の参考章の続き', 'अघिल्लो सन्दर्भ अध्याय जारी राख्नुहोस्', '继续之前的参考章节', '이전 참고 챕터 이어서 보기'],
  original: ['Opening scenarios and conversation habits', '最初の会話例と会話のコツ', 'पहिलेका संवाद र कुराकानीका बानी', '开篇情境与对话习惯', '기존 도입 상황과 대화 습관'],
  topicDetails: ['Original chapters', '元の章', 'पहिलेका अध्याय', '原有章节', '원래 챕터'],
  archives: ['Dictionaries and source material', '辞典・出典資料', 'शब्दकोश र स्रोत सामग्री', '词典与原始资料', '사전과 원본 자료'],
  earlier: ['Original opening activity', '元の導入アクティビティ', 'पहिलेको सुरुवाती अभ्यास', '原导入练习', '기존 도입 활동'],
  example: ['See an example', '例を比べる', 'उदाहरण हेर्नुहोस्', '看例子', '예시 보기'],
  predict: ['What do they mean?', '意味を考える', 'अर्थ अनुमान गर्नुहोस्', '判断意思', '뜻 짐작하기'],
  transfer: ['Try a new situation', '別の場面で試す', 'नयाँ अवस्थामा प्रयोग गर्नुहोस्', '换个场景试试', '새 상황에 적용하기'],
  caseA: ['Situation A', '場面 A', 'अवस्था A', '场景 A', '상황 A'],
  caseB: ['Situation B', '場面 B', 'अवस्था B', '场景 B', '상황 B'],
  sameLine: ['Same words', '同じ言葉', 'उही शब्द', '同一句话', '같은 말'],
  clue: ['What to notice', '注目する点', 'ध्यान दिनुपर्ने कुरा', '留意的地方', '살펴볼 점'],
  writtenCue: ['This example describes delivery in words. It isn’t an audio comparison.', 'この例では言い方を文章で示します。音声の比較ではありません。', 'यस उदाहरणमा स्वर शब्दमै वर्णन गरिएको छ, अडियोमा होइन।', '这个例子用文字描述说法，不是音频对比。', '이 예시는 말하는 방식을 글로 설명합니다. 음성 비교가 아닙니다.'],
  check: ['Check my answer', '答えを確認する', 'मेरो उत्तर जाँच्नुहोस्', '检查我的答案', '답 확인하기'],
  fits: ['That fits', '場面に合っています', 'यो मिल्छ', '这个合适', '상황에 맞아요'],
  reconsider: ['Look at the clue again', '手がかりをもう一度', 'सङ्केत फेरि हेर्नुहोस्', '再看看线索', '단서를 다시 보세요'],
  change: ['Try another answer', '別の答えを試す', 'अर्को जवाफ छान्नुहोस्', '试另一个答案', '다른 답 시도하기'],
  then: ['Next lesson', '次のレッスン', 'अर्को पाठ', '下一课', '다음 레슨'],
  complete: ['Completed', '完了', 'पूरा भयो', '已完成', '완료'],
  back: ['All lessons', 'レッスン一覧', 'सबै पाठ', '全部课程', '전체 레슨'],
  practiceSay: ['Say it in your own words', '自分の言葉で言ってみる', 'आफ्नै शब्दमा भन्नुहोस्', '用自己的话说一遍', '내 말로 해 보기'],
  sayIntro: ['Try one reply out loud. There’s more than one good wording.', '声に出して一つ返事を考えてください。言い方は一つではありません。', 'एउटा जवाफ ठूलो स्वरमा भन्नुहोस्। राम्रो जवाफ धेरै हुन सक्छन्।', '说出一句回应。合适的说法不止一个。', '답을 직접 소리 내어 말해 보세요. 좋은 표현은 하나만 있지 않아요.'],
  model: ['Show one possible reply', '返事の例を見る', 'एउटा सम्भावित जवाफ हेर्नुहोस्', '看看一种回应', '가능한 답변 하나 보기'],
  finish: ['Back to the course', 'コースに戻る', 'पाठ्यक्रममा फर्कनुहोस्', '返回课程', '코스로 돌아가기'],
  further: ['Read more on this topic', 'このテーマをもっと読む', 'यस विषयबारे थप पढ्नुहोस्', '阅读这个主题的更多内容', '이 주제 더 읽기'],
}
const local = (lang, text) => text[locales.indexOf(lang)] || text[0]
const fresh = () => ({ last: null, marks: {}, finished: [] })

function loadProgress() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY))
    const marks = {}
    for (const id of ids) {
      for (const stage of ['predict', 'transfer']) {
        const k = id + ':' + stage
        const v = raw?.marks?.[k]
        if (Number.isInteger(v) && v >= 0 && v < 3) marks[k] = v
      }
    }
    return {
      last: ids.has(raw?.last?.id) && OTHER_HALF_STAGES.includes(raw?.last?.stage) ? raw.last : null,
      marks,
      finished: Array.isArray(raw?.finished) ? [...new Set(raw.finished.filter(id => ids.has(id)))] : [],
    }
  } catch { return fresh() }
}

function readLegacyLink() {
  try {
    const prior = JSON.parse(window.localStorage.getItem(legacyKey))
    if (prior?.last === 'unspoken' || prior?.last === 'habits') return { href: ROOT + '?view=' + prior.last, label: prior.last }
    const chapter = topics.find(item => item.id === prior?.last)
    if (chapter) return {
      href: chapter.href + (prior.mode === 'practice' ? '/practice' : ''),
      label: chapter.title,
    }
  } catch { /* no old progress */ }
  return null
}

function usePathProgress() {
  const [progress, setProgress] = useState(loadProgress)
  const update = (action) => setProgress(old => action(old))
  useEffect(() => {
    try { window.localStorage.setItem(KEY, JSON.stringify(progress)) } catch { /* reading and practice stay available */ }
  }, [progress])
  return [progress, update]
}

function LocalReference({ value, lang }) {
  if (value === 'unspoken' || value === 'habits') {
    return <a href={ROOT + '?view=' + value}>{guideLabel(lang, value)} <Glyph name="chevronRight" size={16} /></a>
  }
  const topic = topics.find(item => item.num === Number(value))
  if (!topic) return null
  return <a href={topic.href}><span lang="en">{topic.title}</span> <Glyph name="chevronRight" size={16} /></a>
}

function LegacyLink({ legacy, lang, label }) {
  if (!legacy) return null
  const foundation = ['unspoken', 'habits'].includes(legacy.label)
  return (
    <a href={legacy.href} className="ohp-legacy">
      <span>{label('refPreviously')}</span>
      <strong lang={foundation ? lang : 'en'}>{foundation ? guideLabel(lang, legacy.label) : legacy.label}</strong>
      <Glyph name="chevronRight" size={17} />
    </a>
  )
}

function CourseHome({ lang, label, progress }) {
  const candidate = progress.last && !progress.finished.includes(progress.last.id)
    ? progress.last : null
  const next = OTHER_HALF_PATH.find(item => !progress.finished.includes(item.id))
  const targetId = candidate?.id || next?.id || '01'
  const stage = candidate?.stage || 'example'
  const primary = progress.finished.length === OTHER_HALF_PATH.length ? 'review'
    : progress.last || progress.finished.length ? 'resume' : 'start'
  return (
    <>
      <header className="ohp-head">
        <div className="ohp-kicker"><span>{label('optional')}</span><span>{label('count')}</span></div>
        <h1>{guideLabel(lang, 'title')}</h1>
        <p>{label('outcome')}</p>
        <div className="ohp-actions">
          <a className="ohp-primary" href={otherHalfLessonHref(targetId, stage)}>{label(primary)} <Glyph name="arrow" size={18} /></a>
          <a className="ohp-text-link" href={LIBRARY}>{label('reference')}</a>
        </div>
      </header>
      <section className="ohp-outline" aria-labelledby="ohp-route">
        <h2 id="ohp-route">{label('route')}</h2>
        <ol>
          {OTHER_HALF_PATH.map(item => (
            <li key={item.id}>
              <a href={otherHalfLessonHref(item.id)}>
                <span className="ohp-num">{item.id}</span>
                <span className="ohp-outline-copy">
                  <strong>{local(lang, item.title)}</strong>
                  <span>{local(lang, item.skill)}</span>
                </span>
                {progress.finished.includes(item.id)
                  ? <span className="ohp-done" aria-label={label('complete')} role="img"><Glyph name="check" size={17} /></span>
                  : <Glyph name="chevronRight" size={17} />}
              </a>
            </li>
          ))}
        </ol>
      </section>
      <LegacyLink legacy={readLegacyLink()} lang={lang} label={label} />
      <a className="ohp-vocab-link" href="#/lesson/146/study">{guideLabel(lang, 'vocabulary')} <Glyph name="chevronRight" size={16} /></a>
    </>
  )
}

function ReferenceLibrary({ label, lang }) {
  return (
    <>
      <a className="ohp-back" href={ROOT}><Glyph name="back" size={16} />{label('route')}</a>
      <header className="ohp-head ohp-subpage">
        <h1>{label('reference')}</h1><p>{label('refIntro')}</p>
      </header>
      <LegacyLink legacy={readLegacyLink()} lang={lang} label={label} />
      <div className="ohp-reference">
        <section>
          <h2>{label('original')}</h2>
          <LocalReference value="unspoken" lang={lang} />
          <LocalReference value="habits" lang={lang} />
          <a href={ROOT + '?view=opening'}>{label('earlier')} <Glyph name="chevronRight" size={16} /></a>
        </section>
        <section>
          <h2>{label('topicDetails')}</h2>
          <ol className="ohp-ref-list">
            {topics.map(topic => (
              <li key={topic.id}>
                <a href={topic.href}>
                  <span className="ohp-num">{String(topic.num).padStart(2, '0')}</span>
                  <span className="ohp-outline-copy">
                    <strong lang="en">{topic.title}{topic.num === 3 && ' · 18+'}</strong>
                    <span>{topicHint(lang, topic)}</span>
                  </span>
                  <Glyph name="chevronRight" size={16} />
                </a>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2>{label('archives')}</h2>
          <a href={ROOT + '?view=slang'}>{guideLabel(lang, 'wordsBook')} <Glyph name="chevronRight" size={16} /></a>
          <a href={ROOT + '?view=adult'}>{guideLabel(lang, 'adultBook')} · 18+ <Glyph name="chevronRight" size={16} /></a>
          <a href={ROOT + '?view=reference'}>{guideLabel(lang, 'fullNotes')} <Glyph name="chevronRight" size={16} /></a>
          <a href={ROOT + '/introduction'}>{guideLabel(lang, 'about')} <Glyph name="chevronRight" size={16} /></a>
        </section>
      </div>
    </>
  )
}

function Example({ item, lang, label }) {
  return (
    <>
      <section className="ohp-contrast" aria-labelledby="ohp-example">
        <h2 id="ohp-example">{label('sameLine')}</h2>
        <blockquote lang="en">“{item.example.line}”</blockquote>
        <div className="ohp-pair">
          {['a','b'].map((key, i) => (
            <div key={key}>
              <h3>{label(i ? 'caseB' : 'caseA')}</h3>
              <p lang="en">{item.example[key].setting}</p>
              {item.delivery && (
                <svg className="ohp-tone-line" viewBox="0 0 104 24" width="104" height="24"
                  fill="none" aria-hidden="true">
                  <path d="M1 19h102" stroke="currentColor" strokeWidth="1" opacity=".23" />
                  {i ? (
                    <>
                      <path d="M3 19h28" stroke="currentColor" strokeDasharray="2 4" opacity=".70" />
                      <path d="M35 15c23-1 42 0 63 3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    </>
                  ) : (
                    <path d="M4 18c10-8 13-8 24-7s20 1 30-7" stroke="currentColor"
                      strokeWidth="1.9" strokeLinecap="round" />
                  )}
                </svg>
              )}
              <p lang="en" className="ohp-inference">{item.example[key].meaning}</p>
            </div>
          ))}
        </div>
        {item.delivery && <p className="ohp-side-note">{label('writtenCue')}</p>}
      </section>
      <aside className="ohp-rule"><strong>{label('clue')}</strong><p>{local(lang, item.takeaway)}</p></aside>
      <a className="ohp-primary" href={otherHalfLessonHref(item.id, 'predict')}>{label('predict')} <Glyph name="arrow" size={18} /></a>
    </>
  )
}

function Exercise({ item, stage, progress, update, label }) {
  const task = item[stage]
  const key = item.id + ':' + stage
  const saved = progress.marks[key]
  const [selected, setSelected] = useState(saved ?? null)
  const [checked, setChecked] = useState(saved !== undefined)
  const [showReply, setShowReply] = useState(false)
  const feedback = useRef(null)
  const isCorrect = checked && selected === task.answer
  const nextItem = OTHER_HALF_PATH[Number(item.id)]
  const check = (event) => {
    event.preventDefault()
    if (selected == null || checked) return
    setChecked(true)
    update(old => ({
      ...old,
      marks: { ...old.marks, [key]: selected },
      finished: stage === 'transfer' && selected === task.answer && !old.finished.includes(item.id)
        ? [...old.finished, item.id] : old.finished,
    }))
    requestAnimationFrame(() => feedback.current?.focus())
  }
  const retry = () => {
    update(old => {
      const marks = { ...old.marks }
      delete marks[key]
      return { ...old, marks }
    })
    setSelected(null)
    setChecked(false)
    requestAnimationFrame(() => document.getElementById('ohp-pick-0')?.focus({ preventScroll: true }))
  }
  return (
    <section className="ohp-task" aria-labelledby="ohp-problem">
      <h2 id="ohp-problem" lang="en">{task.question}</h2>
      <p className="ohp-situation" lang="en">{task.setting}</p>
      {task.line && <blockquote className="ohp-quote" lang="en">“{task.line}”</blockquote>}
      <form onSubmit={check}>
        <fieldset className="ohp-choices" aria-labelledby="ohp-problem" disabled={checked}>
          {task.options.map((option, i) => (
            <label key={option.line} className={selected === i ? 'is-selected' : undefined}>
              <input type="radio" name="answer" id={'ohp-pick-' + i} checked={selected === i} onChange={() => setSelected(i)} />
              <span lang="en">{option.line}</span>
            </label>
          ))}
        </fieldset>
        {!checked && <button className="ohp-primary" disabled={selected == null}>{label('check')}</button>}
      </form>
      {checked && (
        <div tabIndex="-1" className="ohp-feedback" data-correct={isCorrect} ref={feedback} role="status">
          <strong>{label(isCorrect ? 'fits' : 'reconsider')}</strong>
          <p lang="en">{task.options[selected].feedback}</p>
        </div>
      )}
      {checked && (
        <div className="ohp-task-actions">
          {!isCorrect && <button type="button" className="ohp-secondary" onClick={retry}>{label('change')}</button>}
          {stage === 'predict' && <a className="ohp-primary" href={otherHalfLessonHref(item.id, 'transfer')}>
            {label('transfer')} <Glyph name="arrow" size={18} />
          </a>}
        </div>
      )}
      {stage === 'transfer' && isCorrect && (
        <>
          <div className="ohp-say">
            <h3>{label('practiceSay')}</h3><p>{label('sayIntro')}</p>
            {!showReply
              ? <button className="ohp-secondary" type="button" onClick={() => setShowReply(true)}>{label('model')}</button>
              : <p className="ohp-model" lang="en" aria-live="polite">“{item.speak}”</p>}
          </div>
          <a className="ohp-primary" href={nextItem ? otherHalfLessonHref(nextItem.id) : ROOT}>
            {label(nextItem ? 'then' : 'finish')} <Glyph name="arrow" size={18} />
          </a>
        </>
      )}
    </section>
  )
}

function PathLesson({ item, stage, lang, label, progress, update }) {
  const heading = useRef(null)
  useEffect(() => {
    update(old => old.last?.id === item.id && old.last?.stage === stage
      ? old : { ...old, last: { id: item.id, stage } })
    heading.current?.focus({ preventScroll: true })
  }, [item.id, stage])
  return (
    <>
      <div className="ohp-lesson-top">
        <a className="ohp-back" href={ROOT}><Glyph name="back" size={16} />{label('back')}</a>
        <span className="ohp-num">{item.id} / 06</span>
      </div>
      <header className="ohp-head ohp-subpage">
        <h1 ref={heading} tabIndex="-1">{local(lang, item.title)}</h1>
        <p>{local(lang, item.skill)}</p>
      </header>
      <nav className="ohp-steps" aria-label={label('route')}>
        {OTHER_HALF_STAGES.map((name, i) => (
          <a key={name} href={otherHalfLessonHref(item.id, name)} aria-current={name === stage ? 'step' : undefined}>
            <span aria-hidden="true">{i + 1}</span>{label(name)}
          </a>
        ))}
      </nav>
      {stage === 'example' ? <Example item={item} lang={lang} label={label} />
        : <Exercise key={item.id + ':' + stage} item={item} stage={stage} progress={progress} update={update} label={label} />}
      <details className="ohp-further">
        <summary>{label('further')}</summary>
        {item.references.map(value => <LocalReference key={value} value={value} lang={lang} />)}
      </details>
    </>
  )
}

export default function OtherHalfPath({ route }) {
  const { activeLanguage } = useLanguage()
  const lang = activeLanguage || 'en'
  const label = key => local(lang, copy[key])
  const [progress, update] = usePathProgress()
  const item = OTHER_HALF_PATH.find(entry => entry.id === route?.pathLesson)
  return (
    <div className="ohp" lang={lang}>
      {item ? <PathLesson item={item} stage={route.pathStage || 'example'} lang={lang} label={label} progress={progress} update={update} />
        : route?.section === 'worlds' ? <ReferenceLibrary lang={lang} label={label} />
        : <CourseHome lang={lang} label={label} progress={progress} />}
    </div>
  )
}

