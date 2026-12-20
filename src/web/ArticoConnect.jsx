import { useLanguage } from './Language'
import './artico-connect.css'

const FORUM_URL = 'https://artico-connect.discourse.group/'

const COPY = {
  en: {
    title: 'Artico Connect',
    lead: 'Talk through chapters and share notes with fellow learners.',
    actionTitle: 'Discussions',
    actionDesc: 'Chapter questions, nuances, and clips.',
  },
  ja: {
    title: 'Artico Connect',
    lead: 'チャプターの疑問や学習メモを仲間と共有する場所です。',
    actionTitle: 'ディスカッション',
    actionDesc: '表現のニュアンスや学習メモの共有。',
  },
  zh: {
    title: 'Artico Connect',
    lead: '与同路学习者交流章节难点、分享笔记。',
    actionTitle: '讨论区',
    actionDesc: '章节提问、表达语感与片段分享。',
  },
  ko: {
    title: 'Artico Connect',
    lead: '챕터 표현을 함께 이야기하고 학습 메모를 나누는 공간입니다.',
    actionTitle: '토론방',
    actionDesc: '챕터 질문, 뉘앙스, 학습 메모 공유.',
  },
  ne: {
    title: 'Artico Connect',
    lead: 'अध्यायका प्रश्नहरू छलफल गर्ने र सिकाइ नोटहरू साझा गर्ने शान्त ठाउँ।',
    actionTitle: 'छलफल',
    actionDesc: 'अध्याय प्रश्न, भाव र सिकाइ नोटहरू।',
  },
}

function DiscussionsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3v-3H7.5A2.5 2.5 0 0 1 5 12.5v-6Z" />
      <path d="M9 8.5h6M9 11.5h4" />
    </svg>
  )
}

function ExternalArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 14 14 6M8 6h6v6" />
    </svg>
  )
}

export default function ArticoConnect() {
  const { activeLanguage } = useLanguage()
  const lang = COPY[activeLanguage] ? activeLanguage : 'en'
  const copy = COPY[lang]

  return (
    <div className="aw-page aw-library-page acn-page" lang={lang}>
      <header className="acn-head">
        <h1>{copy.title}</h1>
        <p className="acn-lead">{copy.lead}</p>
      </header>

      <div className="acn-links">
        <a
          className="acn-link-card"
          href={FORUM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="acn-link-icon">
            <DiscussionsIcon />
          </span>
          <span className="acn-link-body">
            <strong>{copy.actionTitle}</strong>
            <span>{copy.actionDesc}</span>
          </span>
          <span className="acn-link-arrow">
            <ExternalArrow />
          </span>
        </a>
      </div>
    </div>
  )
}
