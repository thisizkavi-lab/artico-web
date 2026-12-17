import { useId, useState } from 'react'
import { useLanguage } from './Language'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import VocabularyMailAction from './VocabularyMailAction'
import { mailAction } from './vocabularyMailMotion'
import { vocabularyStudyGloss } from './vocabularyStudyLocale'
import { sharingExamples as example, sharingScenes } from './vocabularySharingScenes'
import './vocabulary-sharing-study.css'

const titles = {
  card: ['The business card', '名刺を読む', 'परिचय कार्ड', '读名片', '명함 읽기'],
  access: ['The sign-in screen', 'ログイン画面を読む', 'लगइन स्क्रिन', '登录页面', '로그인 화면'],
  email: ['Inside an email', 'メールの中身を見る', 'इमेलका भाग', '电子邮件的各部分', '이메일의 구성'],
}
const descriptions = {
  card: ['Pick a numbered detail to learn what it’s called.', '番号の付いた部分を選んで、英語での呼び方を確認しましょう。', 'नम्बर भएको भाग छानेर त्यसलाई अङ्ग्रेजीमा के भनिन्छ हेर्नुहोस्।', '选择带编号的部分，看看它的英文名称。', '번호가 붙은 곳을 골라 영어로 뭐라고 하는지 확인해 보세요.'],
  access: ['These details belong to an account, not to the email message.', 'アカウントの情報であり、メール本文に入れるものではありません。', 'यी खाताका विवरण हुन्, इमेलको मूल सन्देशका होइनन्।', '这些是账户信息，不是邮件正文的一部分。', '이 정보는 계정에 속하며 이메일 본문에는 들어가지 않아요.'],
  email: ['Explore the parts of a message. Nothing here sends mail or opens a link.', 'メールの各部分を確認しましょう。この例からメールを送ったりリンクを開いたりすることはできません。', 'इमेलका भाग हेर्नुहोस्। यो उदाहरणबाट इमेल पठाइँदैन र लिङ्क खुल्दैन।', '了解邮件的各个部分。这里不会发送邮件或打开链接。', '이메일의 각 부분을 살펴보세요. 실제로 메일을 보내거나 링크를 열지는 않아요.'],
}
const labels = {
  example: ['Learn from an example', '例で学ぶ', 'उदाहरणबाट सिक्नुहोस्', '看例子', '예시로 배우기'],
  detail: ['What it’s called', 'この部分の呼び方', 'यो भागलाई के भनिन्छ?', '这个部分怎么说', '이 부분의 이름'],
  words: ['Words in this example', '例に出てくる言葉', 'यस उदाहरणका शब्द', '例子里的词语', '이 예시에 나온 단어'],
  more: ['Practice the other words one at a time.', 'ほかの言葉は個別カードで練習できます。', 'अरू शब्द एकएक गरी अभ्यास गर्नुहोस्।', '逐一练习其他词语。', '나머지 단어는 하나씩 연습해 보세요.'],
  group: ['The words in this group are available as individual cards.', 'このグループの言葉は個別カードで練習できます。', 'यस समूहका शब्द छुट्टाछुट्टै कार्डमा छन्।', '这一组的词语各有一张卡片。', '이 그룹의 단어는 개별 카드에서 볼 수 있어요.'],
  practice: ['Go to Practice →', '練習へ →', 'अभ्यासमा जानुहोस् →', '去练习 →', '연습으로 →'],
}
const defaults = { card: 'name', access: 'username', email: 'subject' }
const indexed = ['en','ja','ne','zh','ko']
const copy = (line, lang) => line[Math.max(0,indexed.indexOf(lang))]
function displayName(term) {
  return term === 'forward (email action)' ? 'forward' : term
}
function Icon({ kind }) {
  const paths = {
    envelope: 'M3 6h18v12H3zM3 7l9 6 9-6',
    clip: 'M19 10l-6.8 6.8a3 3 0 01-4.2-4.2L15 5.6a2 2 0 012.8 2.8l-6.4 6.4',
    link: 'M9 15l6-6m-8 8-1 1a3 3 0 01-4-4l4-4a3 3 0 014 0m4 4a3 3 0 004 0l4-4a3 3 0 00-4-4l-1 1',
    lock: 'M6 10h12v10H6zM8 10V7a4 4 0 118 0v3m-4 6v-2',
    user: 'M12 12a4 4 0 100-8 4 4 0 000 8zm-7 8v-2a4 4 0 014-4h6a4 4 0 014 4v2',
    phone: 'M7 3H5l-2 3c0 6 9 15 15 15l3-2v-2l-4-3-2 2c-3-1-6-4-7-7l2-2z',
    reply: 'm9 5-6 6 6 6m-6-6h10a7 7 0 017 7',
    forward: 'm15 5 6 6-6 6m6-6H11a7 7 0 00-7 7',
    send: 'm3 4 18 8-18 8 4-8zm4 8h14',
    delete: 'M5 6h14M9 6V3h6v3M7 6l1 14h8l1-14m-7 4v6m4-6v6',
  }
  return <svg viewBox="0 0 24 24" height="16" width="16" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={paths[kind]} /></svg>
}

function CardMock({ mark, active }) {
  return (
    <div className="vsh-card-stage">
      <div className="vsh-card-sample" data-active={active === 'card' || undefined} lang="en">
        <div className="vsh-card-top">
          {mark('company', example.company, {
            children: <><svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
                <path d="M16 1.5 29 9v14l-13 7.5L3 23V9Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="m10 25 3.6-11L23 7m-11 13 10-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg><span>{example.company}</span></>,
            className: 'vsh-wordmark',
          })}
          {mark('card', 'Business card', { className: 'vsh-card-tag' })}
        </div>
        <div className="vsh-identity" data-active={active === 'name' || undefined}>
          {mark('name', 'Full name', { className: 'vsh-fullname' })}
          <div className="vsh-name-line">
            {mark('title', 'Dr.', { className: 'vsh-title-part' })}
            {mark('first', 'Maya', { className: 'vsh-name-part' })}
            {mark('middle', 'Elise', { className: 'vsh-name-part' })}
            {mark('last', 'Chen', { className: 'vsh-name-part' })}
          </div>
          {mark('job', 'Research Director', { className: 'vsh-job' })}
        </div>
        <div className="vsh-contact" data-active={active === 'contact' || undefined}>
          {mark('contact', 'Contact', { className: 'vsh-contact-label' })}
          <div className="vsh-contact-fields">
            {mark('phone', example.phone, { icon: 'phone' })}
            {mark('address', example.address, { icon: 'envelope' })}
          </div>
        </div>
      </div>
    </div>
  )
}

function AccessMock({ mark }) {
  return (
    <div className="vsh-access-stage">
      <div className="vsh-access-sample" lang="en">
        <div className="vsh-access-header"><Icon kind="lock" /><strong>Sign in</strong><span>Example only</span></div>
        <div className="vsh-access-fields">
          {mark('username', example.username, { children: <><span>Username</span><b>{example.username}</b></> })}
          {mark('password', 'Masked password', { children: <><span>Password</span><b aria-hidden="true">{example.password}</b></> })}
        </div>
      </div>
    </div>
  )
}

function EmailMock({ mark, active }) {
  return (
    <div className="vsh-email-sample" lang="en" data-active={active === 'email' || undefined}>
      <header className="vsh-mail-header">
        {mark('email', 'Mail', { icon: 'envelope', className: 'vsh-mail-name' })}
        <span>Example only</span>
      </header>
      <div className="vsh-mail-workspace">
        <div className="vsh-mail-folders" role="group" aria-label="Example mail folders">
          {mark('inbox', 'Inbox')}
          {mark('draft', 'Drafts')}
          {mark('outbox', 'Outbox')}
          {mark('junk', 'Junk')}
        </div>
        <div className="vsh-composer">
          <div className="vsh-headers">
            <div className="vsh-header-row"><span>From</span>{mark('address', example.address)}</div>
            <div className="vsh-header-row"><span>To</span>{mark('address', example.recipients.join(', '))}</div>
            <div className="vsh-header-row"><span>Subject</span>
              {mark('subject', 'Studio visit on Thursday')}</div>
          </div>
          <div className="vsh-message">
            <p>Hi Jo and Mina,</p>
            <p>Could you look over the brief before Thursday? I’ve attached a copy.</p>
            <p>Here’s the schedule: {mark('link', 'Visit details', { icon: 'link' })}.</p>
            <div className="vsh-signature">Thanks,<br />{mark('signature', 'Maya Chen', { children: <span>Maya Chen<span className="vsh-signature-role">Research Director</span></span> })}</div>
          </div>
          <div className="vsh-attachment">
            {mark('attachment', 'studio-brief.pdf', { icon: 'clip' })}
          </div>
          <div className="vsh-mail-actions" role="group" aria-label="Example mail actions">
            {mark('send', 'Send', { icon: 'send', className: 'vsh-send' })}
            {mark('reply', 'Reply', { icon: 'reply' })}
            {mark('reply-all', 'Reply all')}
            {mark('forward', 'Forward', { icon: 'forward' })}
            {mark('delete', 'Delete', { icon: 'delete' })}
          </div>
        </div>
      </div>
    </div>
  )
}

function AnnotationBoard({ scene, items, relatedItems, japanese, lang, Mock }) {
  const uid = useId()
  const available = new Map(items)
  const related = new Map(relatedItems)
  const slots = sharingScenes[scene].map(slot => ({
    ...slot, terms: slot.terms.filter(term => (slot.reference ? related : available).has(term)),
  })).filter(slot => slot.terms.length)
  const [selection, select] = useState(defaults[scene])
  if (!slots.length) return null
  const chosen = slots.find(slot => slot.id === selection) || slots[0]
  function mark(id, value, { children, icon, className = '' } = {}) {
    const index = slots.findIndex(slot => slot.id === id)
    const content = <>{icon && <Icon kind={icon} />}<span className="vsh-mark-value">{children ?? value}</span></>
    if (index < 0) return <span className={`vsh-mark-static ${className}`}>{content}</span>
    const slot = slots[index]
    return <button type="button" className={`vsh-mark ${className}`} data-mark={id}
      aria-label={`${value}: ${slot.terms.map(displayName).join(' / ')}`} aria-controls={uid + '-detail'}
      aria-pressed={slot.id === chosen.id} onClick={() => select(id)}>
      {content}<span className="vsh-pin" aria-hidden="true">{index + 1}</span>
    </button>
  }
  const caption = (
    <div id={uid + '-detail'} className="vsh-caption" data-active-mark={chosen.id}>
      <div aria-live="polite">
        <div className="vsh-caption-index"><span className="vsh-pin" aria-hidden="true">{slots.indexOf(chosen) + 1}</span>
          <span>{copy(labels.detail,lang)}</span>
        </div>
        <div className="vsh-term-list">
          {chosen.terms.map(term => {
            const gloss = vocabularyStudyGloss(term,7,lang)
            return <div key={term} className="vsh-term" data-audio-term={term}>
              <div><strong lang="en">{displayName(term)}</strong>
                {gloss && <span lang={lang}>{gloss}</span>}</div>
              <RecordedVocabularyButton text={term} topic={7} japanese={japanese} />
            </div>
          })}
        </div>
        {scene==='email'&&mailAction(chosen.terms[0])
          ? <VocabularyMailAction key={chosen.id} term={chosen.terms[0]} lang={lang} showControls />
          : <p lang={japanese ? 'ja' : 'en'}>{copy(chosen.note,japanese ? 'ja' : 'en')}</p>}
      </div>
    </div>
  )
  return (
    <section className={`vsh-board vsh-${scene}`} aria-labelledby={uid + '-title'} data-sharing-scene={scene}>
      <header className="vsh-board-header">
        <div><span className="vsh-eyebrow">{copy(labels.example,lang)}</span>
          <h4 id={uid + '-title'}>{copy(titles[scene],lang)}</h4></div>
        <p>{copy(descriptions[scene],lang)}</p>
      </header>
      <div className="vsh-board-layout">
        <Mock mark={mark} active={chosen.id} />
        {caption}
      </div>
      <div className="vsh-key" role="group" aria-label={copy(labels.words,lang)}>
        {slots.map((slot, index) => (
          <button key={slot.id} type="button" data-term-key={slot.id}
            data-covered-terms={slot.reference ? undefined : slot.terms.join('|')}
            aria-controls={uid + '-detail'} aria-pressed={slot.id === chosen.id}
            onClick={() => select(slot.id)}>
            <span className="vsh-pin" aria-hidden="true">{index + 1}</span>
            <span lang="en">{slot.label || slot.terms.map(displayName).join(' / ')}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default function VocabularySharingStudy({ group, items, relatedItems = [], japanese, practiceHref }) {
  const { activeLanguage: lang } = useLanguage()
  const scenes = group === 0 ? ['card', 'access'] : group === 2 ? ['email'] : []
  const covered = new Set(scenes.flatMap(scene => sharingScenes[scene].flatMap(slot => slot.terms)))
  return <div className="vsh-study">
    {scenes.map(scene => <AnnotationBoard key={scene} scene={scene} items={items} relatedItems={relatedItems} japanese={japanese} lang={lang}
      Mock={scene === 'card' ? CardMock : scene === 'access' ? AccessMock : EmailMock} />)}
    {items.some(([term]) => !covered.has(term)) && practiceHref && <p className="vsh-practice-note">
      {copy(scenes.length ? labels.more : labels.group,lang)}{' '}
      <a href={practiceHref}>{copy(labels.practice,lang)}</a>
    </p>}
  </div>
}
