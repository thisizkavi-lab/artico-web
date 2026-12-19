import { useLanguage } from './Language'
import './artico-connect.css'

const FORUM_URL = 'https://artico-connect.discourse.group/'
const PARTNER_URL = 'https://artico-connect.discourse.group/c/fina-a-learning-partner/5'

const COPY = {
  en: {
    eyebrow: 'Artico Connect',
    title: 'Discussion with other learners',
    lead: 'A calm space to talk through tricky expressions, compare how English feels in real life, and meet fellow learners on the same path.',
    openForum: 'Open Artico Connect',
    findPartner: 'Find a study partner',
    externalNote: 'Opens Artico Connect in a new tab',
    spacesHeading: 'What happens here',
    spaces: [
      {
        id: 'chapters',
        title: 'Chapter discussions',
        body: 'Ask why a line works in a certain moment, share phrases that finally clicked, and read how other learners work through the same chapter.',
        href: FORUM_URL,
        cta: 'Browse discussions',
      },
      {
        id: 'partners',
        title: 'Study partners',
        body: 'Meet another serious learner at a similar point in the syllabus to rehearse dialogues aloud for a focused 10-minute session.',
        href: PARTNER_URL,
        cta: 'Find a partner',
      },
      {
        id: 'clips',
        title: 'Clips & study notes',
        body: 'Share a short YouTube clip, podcast moment, or personal note that helped a natural phrasing or rhythm make sense.',
        href: FORUM_URL,
        cta: 'Explore threads',
      },
    ],
    principlesHeading: 'How we keep it calm',
    principles: [
      {
        title: 'Learning comes first',
        body: 'Built for real language discussion rather than social clout. No follower counts, no vanity likes, and never a dating vibe.',
      },
      {
        title: 'Equal footing for everyone',
        body: 'Learners of every age, native language, and background share the same space without bias or labels getting in the way.',
      },
      {
        title: 'Opt-in and respectful',
        body: 'Partner chats start by mutual consent, and practice stays focused on helping each other speak more naturally.',
      },
    ],
    horizonEyebrow: 'Built in over time',
    horizonTitle: 'Native Artico Connect is on the roadmap',
    horizonBody: 'As Artico grows, threaded chapter discussions with reactions, learner profiles with opt-in message requests, and browser-based 10-minute audio or video practice rooms will live right inside this page.',
  },
  ja: {
    eyebrow: 'Artico Connect',
    title: '他の学習者と話し合う',
    lead: '表現のニュアンスを相談したり、つまずきやすいポイントを共有したり、同じ目標をもつ学習仲間と落ち着いてつながれる場所です。',
    openForum: 'Artico Connect を開く',
    findPartner: '学習パートナーを探す',
    externalNote: '新しいタブで Artico Connect を開きます',
    spacesHeading: 'ここでできること',
    spaces: [
      {
        id: 'chapters',
        title: 'チャプターごとの議論',
        body: '「なぜこの場面でこの表現を使うのか」「ここでつまずいた」など、同じレッスンを進める仲間とスレッドで語り合えます。',
        href: FORUM_URL,
        cta: 'スレッドを見る',
      },
      {
        id: 'partners',
        title: '学習パートナー探し',
        body: '近い進度の学習者を見つけて、10分ほどの短い会話練習やダイアログの音読パートナーを募集できます。',
        href: PARTNER_URL,
        cta: 'パートナーを探す',
      },
      {
        id: 'clips',
        title: '動画・学習メモの共有',
        body: '英語のリズムや自然な言い回しの理解に役立った YouTube 動画やポッドキャスト、気づきを共有できます。',
        href: FORUM_URL,
        cta: '投稿を見る',
      },
    ],
    principlesHeading: '安心して学べる約束',
    principles: [
      {
        title: '学びをいちばん真ん中に',
        body: 'フォロワー数や承認欲求のための「いいね」ではなく、言葉を深く理解するための落ち着いた対話を大切にします。',
      },
      {
        title: '年齢や背景を問わず対等に',
        body: '年齢・母語・レベルの違いによる先入観をなくし、誰もが学び手として対等に参加できる場を目指します。',
      },
      {
        title: '同意と尊重をベースに',
        body: 'ダイレクトなやり取りは承認制を基本とし、安心して英語練習に集中できる環境を守ります。',
      },
    ],
    horizonEyebrow: 'これからの計画',
    horizonTitle: 'アプリ内での統合も準備しています',
    horizonBody: '今後は、リアクション付きのスレッド議論、承認制のメッセージリクエスト機能、ブラウザ上で気軽にできる10分間の音声・ビデオ練習ルームをこのページ内に育てていく予定です。',
  },
  zh: {
    eyebrow: 'Artico Connect',
    title: '与其他学习者交流讨论',
    lead: '一个安静专注的空间：讨论地道表达的微妙语感、分享学习心得，并结识走在同一条路上的英语学习者。',
    openForum: '打开 Artico Connect',
    findPartner: '寻找学习伙伴',
    externalNote: '将在新标签页打开 Artico Connect',
    spacesHeading: '在这里你可以',
    spaces: [
      {
        id: 'chapters',
        title: '章节话题讨论',
        body: '交流某句话为何在这个场景下更自然，分享让你豁然开朗的瞬间，看看其他学习者如何攻克同一章的难点。',
        href: FORUM_URL,
        cta: '浏览讨论',
      },
      {
        id: 'partners',
        title: '寻找练习伙伴',
        body: '与进度相近的认真学习者结对，围绕课程场景进行专注的 10 分钟口语对练。',
        href: PARTNER_URL,
        cta: '寻找伙伴',
      },
      {
        id: 'clips',
        title: '视频与笔记分享',
        body: '分享帮你理解真实英语表达的 YouTube 片段、播客或学习笔记。',
        href: FORUM_URL,
        cta: '查看帖子',
      },
    ],
    principlesHeading: '社区原则',
    principles: [
      {
        title: '始终以学习为核心',
        body: '没有粉丝数攀比，没有刷点赞，也没有交友软件氛围，专注真实语言交流。',
      },
      {
        title: '平等包容每位学习者',
        body: '不论年龄、母语或背景，每个人都在这里平等互助、共同进步。',
      },
      {
        title: '尊重边界与自愿交流',
        body: '私聊沟通以双方同意为前提，让练习保持轻松、安全、专注。',
      },
    ],
    horizonEyebrow: '未来规划',
    horizonTitle: '站内原生 Artico Connect 正在酝酿中',
    horizonBody: '随着社区成长，带表情回应的章节讨论串、需批准才可开启的私信请求，以及浏览器内 10 分钟语音/视频对练房间将陆续集成到此页面。',
  },
  ko: {
    eyebrow: 'Artico Connect',
    title: '다른 학습자와 토론하기',
    lead: '헷갈리는 표현의 뉘앙스를 함께 이야기하고, 학습 중 마주친 고민을 나누며, 같은 길을 걷는 학습자를 만나는 차분한 공간입니다.',
    openForum: 'Artico Connect 열기',
    findPartner: '학습 파트너 찾기',
    externalNote: '새 탭에서 Artico Connect를 엽니다',
    spacesHeading: '여기서 할 수 있는 일',
    spaces: [
      {
        id: 'chapters',
        title: '챕터별 토론',
        body: '왜 이 상황에서 이 표현이 자연스러운지 묻고, 막혔던 부분이나 깨달은 점을 같은 챕터를 공부하는 동료와 나눕니다.',
        href: FORUM_URL,
        cta: '토론 보기',
      },
      {
        id: 'partners',
        title: '학습 파트너 찾기',
        body: '비슷한 진도의 진지한 학습자와 짝을 이루어 10분 정도 집중해 대화 연습을 함께해 보세요.',
        href: PARTNER_URL,
        cta: '파트너 찾기',
      },
      {
        id: 'clips',
        title: '영상과 학습 메모 공유',
        body: '자연스러운 영어 감각을 잡는 데 도움이 된 YouTube 영상, 팟캐스트, 개인 메모를 나눌 수 있습니다.',
        href: FORUM_URL,
        cta: '글 둘러보기',
      },
    ],
    principlesHeading: '차분한 학습 공간을 지키는 약속',
    principles: [
      {
        title: '배움이 가장 먼저',
        body: '팔로워 수 경쟁이나 좋아요 숫자, 데이팅 분위기 없이 오직 영어 실력을 키우는 대화에 집중합니다.',
      },
      {
        title: '누구나 동등한 학습자로',
        body: '나이, 모국어, 배경에 따른 편견 없이 모두가 서로 존중하며 함께 배웁니다.',
      },
      {
        title: '동의와 배려를 기본으로',
        body: '개별 메시지는 요청 후 수락을 거쳐 시작하며, 연습은 항상 편안하고 안전하게 진행합니다.',
      },
    ],
    horizonEyebrow: '앞으로의 계획',
    horizonTitle: '앱 안에서 바로 이어지는 Artico Connect',
    horizonBody: '앞으로 리액션이 있는 스레드형 챕터 토론, 수락 기반 메시지 요청 프로필, 브라우저 기반 10분 음성·화상 연습 방을 이 페이지 안에 차례로 담아낼 예정입니다.',
  },
  ne: {
    eyebrow: 'Artico Connect',
    title: 'अरू सिक्नेहरूसँग छलफल',
    lead: 'अङ्ग्रेजीका सूक्ष्म भाव बुझ्न, सिकाइका अनुभव बाँड्न र समान लक्ष्य भएका गम्भीर विद्यार्थीहरूसँग शान्त वातावरणमा जोडिने ठाउँ।',
    openForum: 'Artico Connect खोल्नुहोस्',
    findPartner: 'अभ्यास साथी खोज्नुहोस्',
    externalNote: 'नयाँ ट्याबमा Artico Connect खुल्छ',
    spacesHeading: 'यहाँ के गर्न सकिन्छ',
    spaces: [
      {
        id: 'chapters',
        title: 'अध्याय छलफल',
        body: 'कुनै वाक्य किन विशेष परिस्थितिमा स्वाभाविक सुनिन्छ, कहाँ गाह्रो भयो र अरूले कसरी अभ्यास गरे भन्ने कुरा थ्रेडमा छलफल गर्नुहोस्।',
        href: FORUM_URL,
        cta: 'छलफल हेर्नुहोस्',
      },
      {
        id: 'partners',
        title: 'अभ्यास साथी',
        body: 'समान अध्यायमा रहेका अरू विद्यार्थीसँग करिब १० मिनेटको केन्द्रित बोल्ने अभ्यासका लागि जोडी बनाउनुहोस्।',
        href: PARTNER_URL,
        cta: 'साथी खोज्नुहोस्',
      },
      {
        id: 'clips',
        title: 'भिडियो र नोट साझा',
        body: 'अङ्ग्रेजीको लय वा अभिव्यक्ति बुझ्न सहयोग गर्ने YouTube भिडियो, पोडकास्ट वा सिकाइ नोट साझा गर्नुहोस्।',
        href: FORUM_URL,
        cta: 'पोस्टहरू हेर्नुहोस्',
      },
    ],
    principlesHeading: 'समुदायका आधारभूत मूल्य',
    principles: [
      {
        title: 'सिकाइ सधैँ केन्द्रमा',
        body: 'फलोअर सङ्ख्या, लाइकको होडबाजी वा डेटिङजस्तो वातावरण होइन—वास्तविक भाषा छलफलका लागि बनाइएको।',
      },
      {
        title: 'सबैलाई समान सम्मान',
        body: 'उमेर, भाषा वा पृष्ठभूमिको भेदभावविना सबै विद्यार्थी समान रूपमा सिक्न र सघाउन सक्छन्।',
      },
      {
        title: 'सहमति र मर्यादा',
        body: 'व्यक्तिगत सन्देश आपसी स्वीकृतिपछि मात्र सुरु हुन्छ, जसले अभ्यासलाई सुरक्षित र शान्त राख्छ।',
      },
    ],
    horizonEyebrow: 'आगामी योजना',
    horizonTitle: 'Artico भित्रै पूर्ण Connect अनुभव आउँदैछ',
    horizonBody: 'भविष्यमा यही पृष्ठभित्रै रियाक्सनसहितको थ्रेड छलफल, स्वीकृतिमा आधारित सन्देश अनुरोध र ब्राउजरमै चल्ने १० मिनेटको अडियो/भिडियो अभ्यास कक्ष थपिनेछन्।',
  },
}

function SpaceIcon({ id }) {
  if (id === 'chapters') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3v-3H7.5A2.5 2.5 0 0 1 5 12.5v-6Z" />
        <path d="M9 8.5h6M9 11.5h4" />
      </svg>
    )
  }
  if (id === 'partners') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 9.5A2.5 2.5 0 0 1 7 7h6.5A2.5 2.5 0 0 1 16 9.5v4A2.5 2.5 0 0 1 13.5 16H9.8L6.5 18.5V16H7a2.5 2.5 0 0 1-2.5-2.5v-4Z" />
        <path d="M16 10.5h1a2.5 2.5 0 0 1 2.5 2.5v3a2.5 2.5 0 0 1-2.5 2.5h-.3V21l-2.8-2.5h-2.4" />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
    </svg>
  )
}

function ExternalArrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
      <header className="acn-hero">
        <p className="acn-eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="acn-lead">{copy.lead}</p>
        <div className="acn-hero-actions">
          <a
            className="acn-primary-btn"
            href={FORUM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{copy.openForum}</span>
            <ExternalArrow />
          </a>
          <a
            className="acn-secondary-btn"
            href={PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{copy.findPartner}</span>
            <ExternalArrow />
          </a>
        </div>
        <p className="acn-hero-note">{copy.externalNote}</p>
      </header>

      <section className="acn-section" aria-labelledby="acn-spaces-heading">
        <h2 id="acn-spaces-heading" className="acn-section-title">{copy.spacesHeading}</h2>
        <div className="acn-spaces">
          {copy.spaces.map((space) => (
            <a
              key={space.id}
              className="acn-space-card"
              href={space.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="acn-space-icon">
                <SpaceIcon id={space.id} />
              </span>
              <h3>{space.title}</h3>
              <p>{space.body}</p>
              <span className="acn-space-cta">
                <span>{space.cta}</span>
                <ExternalArrow />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="acn-section" aria-labelledby="acn-principles-heading">
        <h2 id="acn-principles-heading" className="acn-section-title">{copy.principlesHeading}</h2>
        <div className="acn-principles">
          {copy.principles.map((item) => (
            <div key={item.title} className="acn-principle">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="acn-horizon">
        <p className="acn-horizon-eyebrow">{copy.horizonEyebrow}</p>
        <h2>{copy.horizonTitle}</h2>
        <p>{copy.horizonBody}</p>
      </aside>
    </div>
  )
}
