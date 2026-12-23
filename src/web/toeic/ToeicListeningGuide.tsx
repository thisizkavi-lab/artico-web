import { useState } from 'react'
import { toeicHash } from './toeicNavigation'
import ToeicIcon from './components/ToeicIcons'
import {
  fmtGuideTime,
  ToeicAnnotatedText,
  ToeicAnnotationsBar,
  ToeicAudioStrip,
  toeicAssetUrl,
  useToeicGuideAudio,
} from './components/ToeicAnnotatedText'
import type { ToeicLanguage, ToeicMark } from './types/toeic'

const ACCENT_SENTENCES: readonly { readonly text: string; readonly marks: readonly ToeicMark[] }[] = [
  {
    text: 'Good morning, everyone.',
    marks: [],
  },
  {
    text: 'Today’s schedule has changed, so the seminar about water conservation will start at ten thirty on the fourth floor.',
    marks: [
      ['Today’s', 'cue'],
      ['schedule', 'cue'],
      ['about', 'cue'],
      ['water', 'cue'],
      ['thirty', 'cue'],
      ['fourth floor', 'cue'],
    ],
  },
  {
    text: 'If you can’t attend in person, please pick up a copy of the report at the front desk after the break.',
    marks: [
      ['can’t', 'cue'],
      ['after', 'cue'],
    ],
  },
]

interface GuideAccentProfile {
  readonly id: string
  readonly code: 'US' | 'UK' | 'CA' | 'AU'
  readonly name: string
  readonly jaName: string
  readonly src: string
  readonly duration: number
  readonly timings: readonly (readonly [number, number])[]
  readonly note: string
  readonly noteMarks: readonly ToeicMark[]
  readonly jaNote: string
  readonly jaNoteMarks: readonly ToeicMark[]
}

const ACCENT_PROFILES: readonly GuideAccentProfile[] = [
  {
    id: 'accent-us',
    code: 'US',
    name: 'American',
    jaName: 'アメリカ英語',
    src: 'audio/toeic/guide/accent-us.mp3',
    duration: 14.97,
    timings: [
      [0.0, 1.35],
      [1.52, 9.08],
      [9.22, 14.97],
    ],
    note: 'Listen for the soft flapped T in water (“wader”) and thirty (“thirdy”), plus clear R sounds in fourth floor and after.',
    noteMarks: [
      ['water', 'cue'],
      ['thirty', 'cue'],
      ['fourth floor', 'answer'],
      ['after', 'answer'],
    ],
    jaNote: 'water・thirty の T が柔らかいラ行音になり、fourth floor や after の R をはっきり発音します。',
    jaNoteMarks: [
      ['water・thirty', 'cue'],
      ['fourth floor', 'answer'],
      ['after', 'answer'],
    ],
  },
  {
    id: 'accent-uk',
    code: 'UK',
    name: 'British',
    jaName: 'イギリス英語',
    src: 'audio/toeic/guide/accent-uk.mp3',
    duration: 14.65,
    timings: [
      [0.0, 1.62],
      [1.75, 9.26],
      [9.34, 14.65],
    ],
    note: 'Listen for schedule (“shed-yule”), crisp T in water and thirty, broad can’t, and dropped final R in fourth floor and after.',
    noteMarks: [
      ['schedule', 'answer'],
      ['water', 'cue'],
      ['can’t', 'cue'],
      ['fourth floor', 'cue'],
    ],
    jaNote: 'schedule が「シェジュール」に近く、語末の R（fourth floor / after）を読まず、T と can’t の母音がはっきりします。',
    jaNoteMarks: [
      ['schedule', 'answer'],
      ['fourth floor / after', 'cue'],
      ['can’t', 'cue'],
    ],
  },
  {
    id: 'accent-ca',
    code: 'CA',
    name: 'Canadian',
    jaName: 'カナダ英語',
    src: 'audio/toeic/guide/accent-ca.mp3',
    duration: 15.18,
    timings: [
      [0.0, 1.48],
      [1.68, 9.2],
      [9.36, 15.18],
    ],
    note: 'Very close to American clarity, with a subtly tighter vowel in about and crisp, balanced consonants in schedule and thirty.',
    noteMarks: [
      ['about', 'answer'],
      ['schedule', 'cue'],
      ['thirty', 'cue'],
    ],
    jaNote: '米国英語に非常に近い明瞭な R に加え、about の母音がわずかに引き締まって聞こえます。',
    jaNoteMarks: [
      ['about', 'answer'],
    ],
  },
  {
    id: 'accent-au',
    code: 'AU',
    name: 'Australian',
    jaName: 'オーストラリア英語',
    src: 'audio/toeic/guide/accent-au.mp3',
    duration: 14.15,
    timings: [
      [0.0, 1.44],
      [1.52, 8.92],
      [9.04, 14.15],
    ],
    note: 'Drops final R like British English, while shifting the vowel in Today’s and changed more openly, which often surprises first-time test-takers.',
    noteMarks: [
      ['Today’s', 'answer'],
      ['changed', 'answer'],
    ],
    jaNote: '語末の R を落とす点は英国に似つつ、Today’s や changed の母音が大きく開くため初見では聞き逃しやすいアクセントです。',
    jaNoteMarks: [
      ['Today’s', 'answer'],
      ['changed', 'answer'],
    ],
  },
]

interface P1Example {
  readonly id: string
  readonly tab: string
  readonly jaTab: string
  readonly accent: string
  readonly audioSrc: string
  readonly duration: number
  readonly imgSrc: string
  readonly imgAlt: string
  readonly answerKey: string
  readonly answerText: string
  readonly reason: string
  readonly reasonMarks: readonly ToeicMark[]
  readonly jaReason: string
  readonly jaReasonMarks: readonly ToeicMark[]
  readonly options: readonly {
    readonly key: string
    readonly start: number
    readonly end: number
    readonly text: string
    readonly marks: readonly ToeicMark[]
    readonly correct?: boolean
  }[]
}

const P1_EXAMPLES: readonly P1Example[] = [
  {
    id: 'p1-lab',
    tab: '1 · People in action',
    jaTab: '1 · 人物の動作',
    accent: 'US narrator',
    audioSrc: 'audio/toeic/guide/demo-p1-lab.mp3',
    duration: 16.04,
    imgSrc: 'assets/toeic/part1/p1-study-01.jpg',
    imgAlt: 'A laboratory technician wearing clear safety glasses while turning a dial on a stainless-steel benchtop instrument.',
    answerKey: 'B',
    answerText: 'She is adjusting a piece of laboratory equipment.',
    reason: 'Her hands are visibly turning a dial, matching adjusting plus the broader noun laboratory equipment. Putting on is wrong because her glasses are already on, and are being stacked requires someone actively stacking bottles right now.',
    reasonMarks: [
      ['adjusting', 'answer'],
      ['laboratory equipment', 'cue'],
      ['Putting on', 'trap'],
      ['are being stacked', 'trap'],
    ],
    jaReason: '手元でダイヤルを回しているため adjusting と上位語 laboratory equipment が正解。眼鏡は装着済みなので putting on は誤り、棚のボトルは静止しているため are being stacked も誤りです。',
    jaReasonMarks: [
      ['adjusting', 'answer'],
      ['laboratory equipment', 'cue'],
      ['putting on', 'trap'],
      ['are being stacked', 'trap'],
    ],
    options: [
      { key: 'A', start: 0.0, end: 3.65, text: 'She is putting on a pair of safety glasses.', marks: [['putting on', 'trap']] },
      { key: 'B', start: 4.1, end: 7.98, text: 'She is adjusting a piece of laboratory equipment.', marks: [['adjusting', 'answer'], ['laboratory equipment', 'cue']], correct: true },
      { key: 'C', start: 8.35, end: 12.05, text: 'She is pouring liquid into a glass beaker.', marks: [['pouring liquid', 'trap']] },
      { key: 'D', start: 12.55, end: 16.04, text: 'Bottles are being stacked on a lower shelf.', marks: [['are being stacked', 'trap']] },
    ],
  },
  {
    id: 'p1-hall',
    tab: '2 · Empty scene (0 people)',
    jaTab: '2 · 無人写真（人物ゼロ）',
    accent: 'UK narrator',
    audioSrc: 'audio/toeic/guide/demo-p1-hall.mp3',
    duration: 17.85,
    imgSrc: 'assets/toeic/part1/p1-study-02.jpg',
    imgAlt: 'An empty sunlit conference hall with rows of wooden chairs neatly lined up facing a podium.',
    answerKey: 'C',
    answerText: 'Rows of chairs have been set up facing a podium.',
    reason: 'Zero people appear in the room, which immediately rules out are being arranged (ongoing human action) and A presenter is standing. Have been set up describes the finished arrangement cleanly.',
    reasonMarks: [
      ['are being arranged', 'trap'],
      ['A presenter is standing', 'trap'],
      ['Have been set up', 'answer'],
    ],
    jaReason: '人物が1人も写っていないため、進行動作の are being arranged や A presenter is standing は即除外。配置済みの状態を表す have been set up が正解です。',
    jaReasonMarks: [
      ['are being arranged', 'trap'],
      ['A presenter is standing', 'trap'],
      ['have been set up', 'answer'],
    ],
    options: [
      { key: 'A', start: 0.0, end: 4.0, text: 'Chairs are being arranged in straight rows.', marks: [['are being arranged', 'trap']] },
      { key: 'B', start: 4.4, end: 8.5, text: 'A presenter is standing behind a wooden podium.', marks: [['A presenter is standing', 'trap']] },
      { key: 'C', start: 8.9, end: 13.6, text: 'Rows of chairs have been set up facing a podium.', marks: [['have been set up', 'answer']], correct: true },
      { key: 'D', start: 14.1, end: 17.85, text: 'Curtains have been drawn across the tall windows.', marks: [['Curtains have been drawn', 'trap']] },
    ],
  },
]

interface P2Example {
  readonly id: string
  readonly tab: string
  readonly jaTab: string
  readonly accent: string
  readonly audioSrc: string
  readonly duration: number
  readonly answerKey: string
  readonly answerText: string
  readonly reason: string
  readonly reasonMarks: readonly ToeicMark[]
  readonly jaReason: string
  readonly jaReasonMarks: readonly ToeicMark[]
  readonly lines: readonly {
    readonly key: string
    readonly start: number
    readonly end: number
    readonly text: string
    readonly marks: readonly ToeicMark[]
    readonly isQuestion?: boolean
    readonly correct?: boolean
  }[]
}

const P2_EXAMPLES: readonly P2Example[] = [
  {
    id: 'p2-wh',
    tab: '1 · Wh- question + word echo',
    jaTab: '1 · 疑問詞＋単語反復の罠',
    accent: 'US Q · UK A-C',
    audioSrc: 'audio/toeic/guide/demo-p2-wh-trap.mp3',
    duration: 11.91,
    answerKey: 'B',
    answerText: 'By four o’clock this afternoon.',
    reason: 'Catch the very first word When. It asks for a time, matching By four o’clock this afternoon. Option (A) baits you with Yes and repeating report, while (C) answers Where (second floor).',
    reasonMarks: [
      ['When', 'cue'],
      ['By four o’clock this afternoon', 'answer'],
      ['Yes', 'trap'],
      ['report', 'trap'],
      ['second floor', 'trap'],
    ],
    jaReason: '最初の1語 When を掴むのがすべて。時刻を答える By four o’clock this afternoon が正解です。(A)は Yes と report の反復罠、(C)は場所（second floor）の罠です。',
    jaReasonMarks: [
      ['When', 'cue'],
      ['By four o’clock this afternoon', 'answer'],
      ['Yes', 'trap'],
      ['report', 'trap'],
      ['second floor', 'trap'],
    ],
    lines: [
      { key: 'Q', start: 0.0, end: 2.45, text: 'When is the revised budget report due?', marks: [['When', 'cue'], ['report', 'cue']], isQuestion: true },
      { key: 'A', start: 2.9, end: 5.65, text: 'Yes, I reviewed the report this morning.', marks: [['Yes', 'trap'], ['report', 'trap']] },
      { key: 'B', start: 6.05, end: 8.6, text: 'By four o’clock this afternoon.', marks: [['By four o’clock this afternoon', 'answer']], correct: true },
      { key: 'C', start: 9.05, end: 11.91, text: 'On the second floor near accounting.', marks: [['On the second floor', 'trap']] },
    ],
  },
  {
    id: 'p2-indirect',
    tab: '2 · Indirect reply (modern TOEIC)',
    jaTab: '2 · 間接応答（近年最頻出）',
    accent: 'AU Q · CA A-C',
    audioSrc: 'audio/toeic/guide/demo-p2-indirect.mp3',
    duration: 12.71,
    answerKey: 'B',
    answerText: 'Ask Kenji, he set up the room earlier.',
    reason: 'Modern Part 2 rewards real workplace meaning over textbook templates. Ask Kenji solves the Where question naturally with zero repeated words, while (A) traps you with the similar sound project and (C) echoes conference.',
    reasonMarks: [
      ['Ask Kenji', 'answer'],
      ['Where', 'cue'],
      ['project', 'trap'],
      ['conference', 'trap'],
    ],
    jaReason: '近年の Part 2 は直球の返答だけでなく「別担当者へ案内する」自然な会話が正解になります。Ask Kenji が自然で、(A)は似た音 project、(C)は conference 反復の罠です。',
    jaReasonMarks: [
      ['Ask Kenji', 'answer'],
      ['project', 'trap'],
      ['conference', 'trap'],
    ],
    lines: [
      { key: 'Q', start: 0.0, end: 2.5, text: 'Where did they move the conference projector?', marks: [['Where', 'cue'], ['projector', 'cue']], isQuestion: true },
      { key: 'A', start: 3.08, end: 5.75, text: 'The project starts next Monday.', marks: [['project', 'trap']] },
      { key: 'B', start: 6.22, end: 9.4, text: 'Ask Kenji, he set up the room earlier.', marks: [['Ask Kenji', 'answer'], ['set up the room', 'cue']], correct: true },
      { key: 'C', start: 9.82, end: 12.71, text: 'No, I haven’t been to the conference yet.', marks: [['No', 'trap'], ['conference', 'trap']] },
    ],
  },
]

const P3_GRAPHIC: readonly (readonly [string, string, string])[] = [
  ['Room 204', '2nd Floor', 'Whiteboard'],
  ['Room 308', '3rd Floor', 'Overhead projector'],
  ['Room 412', '4th Floor', 'Video conferencing'],
]

const P3_TURNS: readonly {
  readonly speaker: string
  readonly start: number
  readonly end: number
  readonly text: string
  readonly marks: readonly ToeicMark[]
}[] = [
  {
    speaker: 'Woman (US)',
    start: 0.0,
    end: 6.05,
    text: 'Hi Mark, did you see that our client presentation was moved from Room 204 to the room with video conferencing?',
    marks: [['Room 204', 'trap'], ['video conferencing', 'cue']],
  },
  {
    speaker: 'Man (UK)',
    start: 6.25,
    end: 13.68,
    text: 'Actually, I just checked the schedule. Only the room on the fourth floor has a built-in camera, so we’ll need to bring our handouts upstairs.',
    marks: [['fourth floor', 'answer'], ['built-in camera', 'cue']],
  },
  {
    speaker: 'Woman (US)',
    start: 13.88,
    end: 17.05,
    text: 'Wait, isn’t the fourth-floor room booked until two?',
    marks: [['until two', 'trap']],
  },
  {
    speaker: 'Man (UK)',
    start: 17.22,
    end: 22.88,
    text: 'That’s why I pushed the client call back to two thirty. Could you let reception know so they direct our guests to the right floor?',
    marks: [['two thirty', 'answer'], ['let reception know', 'answer']],
  },
]

const P3_QUESTIONS: readonly {
  readonly num: number
  readonly tag: string
  readonly prompt: string
  readonly answer: string
  readonly reason: string
  readonly marks: readonly ToeicMark[]
}[] = [
  {
    num: 32,
    tag: 'Graphic link',
    prompt: 'Look at the graphic. Which room will the speakers use?',
    answer: '(C) Room 412',
    reason: 'The speakers never say “412”. Instead they cross-reference fourth floor and video conferencing, which matches Room 412 while ruling out Room 204.',
    marks: [
      ['fourth floor', 'cue'],
      ['video conferencing', 'cue'],
      ['Room 412', 'answer'],
      ['Room 204', 'trap'],
    ],
  },
  {
    num: 33,
    tag: 'Detail & pivot',
    prompt: 'What time will the client call begin?',
    answer: '(B) 2:30 P.M.',
    reason: 'Until two is the old booking conflict. Wait for the resolution: pushed the client call back to two thirty.',
    marks: [
      ['Until two', 'trap'],
      ['two thirty', 'answer'],
    ],
  },
  {
    num: 34,
    tag: 'Next action',
    prompt: 'What does the man ask the woman to do?',
    answer: '(D) Notify the front desk',
    reason: 'Spoken let reception know is paraphrased on the printed choice as Notify the front desk.',
    marks: [
      ['let reception know', 'cue'],
      ['Notify the front desk', 'answer'],
    ],
  },
]

const P4_BEATS: readonly {
  readonly beat: string
  readonly start: number
  readonly end: number
  readonly text: string
  readonly marks: readonly ToeicMark[]
}[] = [
  {
    beat: 'Opening → Q71',
    start: 0.0,
    end: 10.35,
    text: 'Hello Ms. Sato, this is Claire calling from Westside Printing. Your company’s trade-show brochures are ready ahead of schedule, so you can pick them up today instead of Friday.',
    marks: [['ahead of schedule', 'answer'], ['today', 'answer'], ['Friday', 'trap']],
  },
  {
    beat: 'Pivot → Q72',
    start: 10.4,
    end: 17.88,
    text: 'However, our main street entrance is closed for paving this afternoon, so please use the side gate on Oak Avenue.',
    marks: [['However', 'cue'], ['main street entrance is closed', 'answer'], ['side gate on Oak Avenue', 'cue']],
  },
  {
    beat: 'Closing → Q73',
    start: 17.95,
    end: 24.2,
    text: 'Give us a call at extension 204 when you arrive, and someone will bring the boxes right out to your car.',
    marks: [['call at extension 204', 'answer']],
  },
]

const P4_QUESTIONS: readonly {
  readonly num: number
  readonly prompt: string
  readonly answer: string
  readonly reason: string
  readonly marks: readonly ToeicMark[]
}[] = [
  {
    num: 71,
    prompt: 'Why is the speaker calling?',
    answer: '(A) To say a print order is ready early',
    reason: 'Ahead of schedule and today instead of Friday confirm the order finished early (Friday is the old date).',
    marks: [
      ['Ahead of schedule', 'answer'],
      ['today', 'answer'],
      ['Friday', 'trap'],
    ],
  },
  {
    num: 72,
    prompt: 'What problem does the speaker mention?',
    answer: '(C) The main entrance is closed',
    reason: 'The pivot word However signals the problem immediately: main street entrance is closed.',
    marks: [
      ['However', 'cue'],
      ['main street entrance is closed', 'answer'],
    ],
  },
  {
    num: 73,
    prompt: 'What should Ms. Sato do when she arrives?',
    answer: '(B) Phone extension 204',
    reason: 'Part 4 almost always puts the listener’s next action in the final line: call at extension 204.',
    marks: [
      ['call at extension 204', 'answer'],
    ],
  },
]

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function ToeicListeningGuide({ language = 'en' }: { readonly language?: ToeicLanguage | string }) {
  const ja = language === 'ja'
  const [showMarks, setShowMarks] = useState(true)
  const [accentIdx, setAccentIdx] = useState(0)
  const [p1Idx, setP1Idx] = useState(0)
  const [p2Idx, setP2Idx] = useState(0)
  const audio = useToeicGuideAudio()

  const activeAccent = ACCENT_PROFILES[accentIdx]
  const activeP1 = P1_EXAMPLES[p1Idx]
  const activeP2 = P2_EXAMPLES[p2Idx]

  const switchAccent = (idx: number) => {
    if (audio.playingId?.startsWith('accent-')) audio.stop()
    setAccentIdx(idx)
  }

  const switchP1 = (idx: number) => {
    if (audio.playingId?.startsWith('p1-')) audio.stop()
    setP1Idx(idx)
  }

  const switchP2 = (idx: number) => {
    if (audio.playingId?.startsWith('p2-')) audio.stop()
    setP2Idx(idx)
  }

  return (
    <div className="tc-guide-flow tc-linear-track">
      {/* Quiet linear jump bar + global Annotations switch */}
      <div className="tc-guide-toolbar">
        <nav className="tc-guide-jumps" aria-label={ja ? 'セクション移動' : 'Jump to section'}>
          {[
            ['tc-l-basics', ja ? '基本' : 'Basics'],
            ['tc-l-accents', ja ? '4つの英語' : '4 Accents'],
            ['tc-l-p1', 'Part 1'],
            ['tc-l-p2', 'Part 2'],
            ['tc-l-p3', 'Part 3'],
            ['tc-l-p4', 'Part 4'],
          ].map(([id, label]) => (
            <button key={id} type="button" onClick={() => scrollToSection(id)}>
              {label}
            </button>
          ))}
        </nav>
        <ToeicAnnotationsBar
          showMarks={showMarks}
          onToggle={() => setShowMarks((v) => !v)}
          language={language}
        />
      </div>

      {/* 00 · HOW LISTENING WORKS */}
      <section id="tc-l-basics" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">00</span>
          <div>
            <h2>{ja ? 'リスニングの基本ルール' : 'How Listening works'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? '約45分 · 4パート · 100問 · 音声は1回のみ' : '~45 minutes · 4 parts · 100 questions · Audio plays once only'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? '試験はリスニングから始まり、約45分間止まらずに流れ続けます。まずは次の3点だけ押さえてから、下の4つのアクセントと各パートへ進みましょう。'
            : 'Listening opens the test and runs continuously for about 45 minutes with no pauses or replays. Remember three simple habits as you scroll through each part below:'}
        </p>

        <ol className="tc-linear-rows">
          <li>
            <span>01</span>
            <div>
              <strong>{ja ? '聞き逃したら1秒で手放す' : 'Miss one, let it go right away'}</strong>
              <p>{ja ? '1問に迷って止まると、次の会話の冒頭まで聞き逃します。すぐマークして次へ移りましょう。' : 'Freezing on one question costs you the start of the next recording. Pick a bubble and move on.'}</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <strong>{ja ? '説明音声（Directions）の間に先読みする' : 'Use spoken directions to look ahead'}</strong>
              <p>{ja ? '各パート冒頭の英語説明は毎回同じです。その数十秒で写真を見たり、Part 3 の設問を先読みします。' : 'Every part plays the same opening directions. Use those 30-40 seconds to inspect photos or scan Part 3 questions.'}</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <strong>{ja ? '問題用紙には書かず、解答用紙に鉛筆を添える' : 'No writing in the booklet'}</strong>
              <p>{ja ? '下線やメモは禁止です。解答用紙の A-D に鉛筆の先をそっと置き、消去法で即決します。' : 'Underlining or taking notes is not allowed. Hover your pencil over A-D on the answer sheet as you listen.'}</p>
            </div>
          </li>
        </ol>
      </section>

      {/* 01 · 4 OFFICIAL ACCENTS */}
      <section id="tc-l-accents" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">01</span>
          <div>
            <h2>{ja ? '本番で流れる4つの英語を聴き比べる' : 'Hear the 4 official exam accents'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? '同じ2文のアナウンスを、米・英・加・豪のプロナレーター音声で再生' : 'Same workplace announcement read in studio exam style across US, UK, Canadian & Australian voices'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? '本番の音声は日常会話より明瞭で一定のテンポ（約155語/分）ですが、4地域の話者がランダムに切り替わります。下のタブを切り替えて聴き比べ、気になる文をクリックするとその1文だけ再生できます。'
            : 'Official exam voices are studio-clear (~155 wpm), not casual street slang, but the accent switches without warning. Switch countries below and click any line to replay it:'}
        </p>

        <article className="tc-stage-card">
          <div className="tc-stage-tabs" role="tablist" aria-label="Official TOEIC accents">
            {ACCENT_PROFILES.map((acc, idx) => (
              <button
                key={acc.id}
                type="button"
                role="tab"
                aria-selected={idx === accentIdx}
                onClick={() => switchAccent(idx)}
              >
                <span className="tc-stage-code">{acc.code}</span>
                <span>{ja ? acc.jaName : acc.name}</span>
              </button>
            ))}
          </div>

          <ToeicAudioStrip
            id={activeAccent.id}
            src={activeAccent.src}
            audio={audio}
            fallbackDuration={activeAccent.duration}
            label={ja ? `${activeAccent.jaName}で聴く` : `Play ${activeAccent.name}`}
            pauseLabel={ja ? '一時停止' : 'Pause'}
          />

          <div className="tc-sync-transcript" aria-label="Synced transcript">
            {ACCENT_SENTENCES.map((sent, idx) => {
              const [start, end] = activeAccent.timings[idx]
              const active = audio.isLineActive(activeAccent.id, start, end)
              return (
                <button
                  key={idx}
                  type="button"
                  className={`tc-sync-line${active ? ' is-active' : ''}`}
                  onClick={() => audio.playSegment(activeAccent.id, activeAccent.src, start, end)}
                >
                  <span className="tc-sync-stamp">
                    {active ? <ToeicIcon name="volume-2" /> : fmtGuideTime(start)}
                  </span>
                  <span className="tc-sync-text is-serif">
                    <ToeicAnnotatedText text={sent.text} marks={sent.marks} active={showMarks} />
                  </span>
                </button>
              )
            })}
          </div>

          <div className="tc-stage-explain">
            <span className="tc-stage-eyebrow">{ja ? `${activeAccent.jaName}の聞き取りポイント` : `What to listen for (${activeAccent.name})`}</span>
            <p>
              <ToeicAnnotatedText
                text={ja ? activeAccent.jaNote : activeAccent.note}
                marks={ja ? activeAccent.jaNoteMarks : activeAccent.noteMarks}
                active={showMarks}
              />
            </p>
          </div>
        </article>
      </section>

      {/* PART 1 · PHOTOGRAPHS */}
      <section id="tc-l-p1" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">Part 1</span>
          <div>
            <h2>{ja ? '写真描写問題 · Photographs' : 'Photographs'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? 'Q1-6（6問）· 音声のみ4択 (A-D) · 問題用紙には写真だけ印刷' : 'Q1-6 (6 questions) · 4 spoken choices (A-D) · Only the photo is printed'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? '問題用紙に英文は一切ありません。再生前の数秒で「人がいるか・無人か」を一瞬で確認し、動作（putting on）と状態（wearing）、そして無人写真での “is/are being” 罠を見抜きます。'
            : 'Your booklet prints only the photo and zero text. Check in one second whether people appear or the scene is empty, then listen for the exact visible action or finished state.'}
        </p>

        <article className="tc-stage-card">
          <div className="tc-stage-tabs" role="tablist" aria-label="Part 1 examples">
            {P1_EXAMPLES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                role="tab"
                aria-selected={idx === p1Idx}
                onClick={() => switchP1(idx)}
              >
                {ja ? ex.jaTab : ex.tab}
              </button>
            ))}
          </div>

          <ToeicAudioStrip
            id={activeP1.id}
            src={activeP1.audioSrc}
            audio={audio}
            fallbackDuration={activeP1.duration}
            label={ja ? 'A-Dを聴く' : 'Play A-D'}
            pauseLabel={ja ? '一時停止' : 'Pause'}
            meta={activeP1.accent}
          />

          <div className="tc-p1-exam-frame">
            <img src={toeicAssetUrl(activeP1.imgSrc)} alt={activeP1.imgAlt} loading="lazy" />
            <span className="tc-exam-caption">
              {ja ? '本番の見え方：写真のみ印刷（下の英文は音声のみで流れます）' : 'Exam view: photo only (lines A-D below are spoken, never printed)'}
            </span>
          </div>

          <div className="tc-sync-transcript" aria-label="Part 1 spoken choices">
            {activeP1.options.map((opt) => {
              const active = audio.isLineActive(activeP1.id, opt.start, opt.end)
              return (
                <button
                  key={opt.key}
                  type="button"
                  className={`tc-sync-line${active ? ' is-active' : ''}${opt.correct ? ' is-correct' : ''}`}
                  onClick={() => audio.playSegment(activeP1.id, activeP1.audioSrc, opt.start, opt.end)}
                >
                  <span className={`tc-sync-key${opt.correct ? ' is-correct' : ''}`}>
                    {active ? <ToeicIcon name="volume-2" /> : opt.key}
                  </span>
                  <span className="tc-sync-text">
                    <ToeicAnnotatedText text={opt.text} marks={opt.marks} active={showMarks} />
                  </span>
                </button>
              )
            })}
          </div>

          <div className="tc-stage-explain">
            <div className="tc-stage-answer-head">
              <span className="tc-answer-badge">{ja ? '正解' : 'Answer'} ({activeP1.answerKey})</span>
              <strong>{activeP1.answerText}</strong>
            </div>
            <p>
              <ToeicAnnotatedText
                text={ja ? activeP1.jaReason : activeP1.reason}
                marks={ja ? activeP1.jaReasonMarks : activeP1.reasonMarks}
                active={showMarks}
              />
            </p>
          </div>
        </article>
      </section>

      {/* PART 2 · QUESTION-RESPONSE */}
      <section id="tc-l-p2" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">Part 2</span>
          <div>
            <h2>{ja ? '応答問題 · Question-Response' : 'Question-Response'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? 'Q7-31（25問）· 音声のみ3択 (A-C) · 英文は一切印刷されない' : 'Q7-31 (25 questions) · 3 spoken choices (A-C) · Nothing printed in the booklet'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? '質問1つに対して3つの返答 (A)(B)(C) だけが流れます（D はありません）。最初の2語（Who / When / Where など）を逃さず、質問と同じ単語や似た音のひっかけを避けます。'
            : 'You hear one question or remark followed by ONLY three replies (A, B, C, never D). Catch the very first word, watch out for echoed words or similar sounds, and accept natural indirect replies.'}
        </p>

        <article className="tc-stage-card">
          <div className="tc-stage-tabs" role="tablist" aria-label="Part 2 examples">
            {P2_EXAMPLES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                role="tab"
                aria-selected={idx === p2Idx}
                onClick={() => switchP2(idx)}
              >
                {ja ? ex.jaTab : ex.tab}
              </button>
            ))}
          </div>

          <div className="tc-exam-blank-preview">
            <span className="tc-exam-caption">{ja ? '本番の問題用紙：これだけしか書かれていません' : 'Exactly what appears on your exam page:'}</span>
            <p>7. Mark your answer on your answer sheet.</p>
          </div>

          <ToeicAudioStrip
            id={activeP2.id}
            src={activeP2.audioSrc}
            audio={audio}
            fallbackDuration={activeP2.duration}
            label={ja ? '質問＋A-Cを聴く' : 'Play Q + A-C'}
            pauseLabel={ja ? '一時停止' : 'Pause'}
            meta={activeP2.accent}
          />

          <div className="tc-sync-transcript" aria-label="Part 2 spoken question and replies">
            {activeP2.lines.map((line) => {
              const active = audio.isLineActive(activeP2.id, line.start, line.end)
              return (
                <button
                  key={line.key}
                  type="button"
                  className={`tc-sync-line${active ? ' is-active' : ''}${line.isQuestion ? ' is-question' : ''}${line.correct ? ' is-correct' : ''}`}
                  onClick={() => audio.playSegment(activeP2.id, activeP2.audioSrc, line.start, line.end)}
                >
                  <span className={`tc-sync-key${line.correct ? ' is-correct' : ''}${line.isQuestion ? ' is-q' : ''}`}>
                    {active ? <ToeicIcon name="volume-2" /> : line.key}
                  </span>
                  <span className={`tc-sync-text${line.isQuestion ? ' is-serif' : ''}`}>
                    <ToeicAnnotatedText text={line.text} marks={line.marks} active={showMarks} />
                  </span>
                </button>
              )
            })}
          </div>

          <div className="tc-stage-explain">
            <div className="tc-stage-answer-head">
              <span className="tc-answer-badge">{ja ? '正解' : 'Answer'} ({activeP2.answerKey})</span>
              <strong>{activeP2.answerText}</strong>
            </div>
            <p>
              <ToeicAnnotatedText
                text={ja ? activeP2.jaReason : activeP2.reason}
                marks={ja ? activeP2.jaReasonMarks : activeP2.reasonMarks}
                active={showMarks}
              />
            </p>
          </div>
        </article>
      </section>

      {/* PART 3 · CONVERSATIONS */}
      <section id="tc-l-p3" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">Part 3</span>
          <div>
            <h2>{ja ? '会話問題 · Conversations' : 'Conversations'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? 'Q32-70（13会話 × 各3問 = 39問）· 設問と4択は印刷あり · 図表・意図問題あり' : 'Q32-70 (13 conversations × 3 Qs = 39 Qs) · Printed questions, graphics & speaker intent'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? 'ここから設問と4択が問題用紙に印刷されます。2〜3人の職場会話を1回だけ聴いて3問に答えます。勝負を決めるのは、音声が始まる前に次の3問へ目を移す「先読みリズム」です。'
            : 'Questions and choices are now printed in your booklet. You hear 2 or 3 coworkers once and answer 3 questions in order, including graphic links and speaker intent. Follow one repeatable rhythm:'}
        </p>

        <ol className="tc-linear-rows is-compact">
          <li>
            <span>01</span>
            <div>
              <strong>{ja ? '放送前に3つの設問だけ先読みする' : 'Scan the 3 questions before audio starts'}</strong>
              <p>{ja ? '場所・問題点・次の行動など、聞き取る的を絞ってから会話に入ります。' : 'Know the exact detail, problem, or next action to catch before anyone speaks.'}</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <strong>{ja ? '会話の進行順にその場でマークする' : 'Mark answers in order as you hear them'}</strong>
              <p>{ja ? '設問1→2→3の順番で根拠が出てきます。図表問題では音声と表の別列を照合します。' : 'Clues arrive in order from Q1 to Q3; on graphic sets, match spoken clues against the table.'}</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <strong>{ja ? '設問読み上げの25秒で次の3問を読む' : 'Read the next set during the spoken questions'}</strong>
              <p>{ja ? 'ナレーターが32〜34番を読み上げる間に、すでに35〜37番を先読みしておきます。' : 'While the narrator reads Q32-34 aloud, your eyes move directly to Q35-37.'}</p>
            </div>
          </li>
        </ol>

        <article className="tc-stage-card">
          <ToeicAudioStrip
            id="p3-conv"
            src="audio/toeic/guide/demo-p3-conv.mp3"
            audio={audio}
            fallbackDuration={22.88}
            label={ja ? '会話を聴く' : 'Play conversation'}
            pauseLabel={ja ? '一時停止' : 'Pause'}
            meta="US + UK speakers"
          />

          <div className="tc-mini-graphic" aria-label="Sample exam graphic">
            <div className="tc-mini-graphic-head">
              <span>{ja ? '本番の図表イメージ' : 'Exam graphic'}</span>
              <strong>Meeting Room Schedule</strong>
            </div>
            <table>
              <tbody>
                {P3_GRAPHIC.map(([room, floor, equip]) => (
                  <tr key={room} className={room === 'Room 412' && showMarks ? 'is-hit' : ''}>
                    <td><b>{room}</b></td>
                    <td>{floor}</td>
                    <td>{equip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tc-sync-transcript" aria-label="Part 3 synced dialogue">
            {P3_TURNS.map((t, idx) => {
              const active = audio.isLineActive('p3-conv', t.start, t.end)
              return (
                <button
                  key={idx}
                  type="button"
                  className={`tc-sync-line is-turn${active ? ' is-active' : ''}`}
                  onClick={() => audio.playSegment('p3-conv', 'audio/toeic/guide/demo-p3-conv.mp3', t.start, t.end)}
                >
                  <span className="tc-sync-stamp">
                    {active ? <ToeicIcon name="volume-2" /> : fmtGuideTime(t.start)}
                  </span>
                  <span className="tc-sync-body">
                    <span className="tc-sync-speaker">{t.speaker}</span>
                    <span className="tc-sync-text">
                      <ToeicAnnotatedText text={t.text} marks={t.marks} active={showMarks} />
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="tc-stage-explain is-qlist">
            <span className="tc-stage-eyebrow">{ja ? '印刷される3問と色分け解説' : '3 printed questions & color-coded answers'}</span>
            {P3_QUESTIONS.map((q) => (
              <div key={q.num} className="tc-stage-q">
                <div className="tc-stage-q-top">
                  <span className="tc-mini-q-num">Q{q.num} · {q.tag}</span>
                  <span className="tc-answer-badge">{q.answer}</span>
                </div>
                <p className="tc-stage-q-stem">{q.prompt}</p>
                <p className="tc-stage-q-why">
                  <ToeicAnnotatedText text={q.reason} marks={q.marks} active={showMarks} />
                </p>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* PART 4 · SHORT TALKS */}
      <section id="tc-l-p4" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">Part 4</span>
          <div>
            <h2>{ja ? '説明文問題 · Short Talks' : 'Short Talks'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? 'Q71-100（10談話 × 各3問 = 30問）· 1人の連続アナウンス・留守電・案内' : 'Q71-100 (10 talks × 3 Qs = 30 Qs) · One continuous speaker'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? '形式は Part 3 と同じですが、1人の話し手が最初から最後まで止まらずに話します。どの談話も「冒頭（誰が・何のため）→ 中盤の転換（However 等）→ 終盤（次の行動）」の3段構成で進むため、この流れに乗って聞き取ります。'
            : 'Same 3 printed questions per set, but one speaker talks straight through: voicemails, announcements, tours, or briefings. Follow the three natural beats of every talk: Opening → Pivot → Closing action.'}
        </p>

        <article className="tc-stage-card">
          <ToeicAudioStrip
            id="p4-talk"
            src="audio/toeic/guide/demo-p4-talk.mp3"
            audio={audio}
            fallbackDuration={24.2}
            label={ja ? '留守電を聴く' : 'Play voicemail'}
            pauseLabel={ja ? '一時停止' : 'Pause'}
            meta="AU speaker"
          />

          <div className="tc-sync-transcript" aria-label="Part 4 synced voicemail">
            {P4_BEATS.map((b, idx) => {
              const active = audio.isLineActive('p4-talk', b.start, b.end)
              return (
                <button
                  key={idx}
                  type="button"
                  className={`tc-sync-line is-turn${active ? ' is-active' : ''}`}
                  onClick={() => audio.playSegment('p4-talk', 'audio/toeic/guide/demo-p4-talk.mp3', b.start, b.end)}
                >
                  <span className="tc-sync-stamp">
                    {active ? <ToeicIcon name="volume-2" /> : fmtGuideTime(b.start)}
                  </span>
                  <span className="tc-sync-body">
                    <span className="tc-sync-speaker">{b.beat}</span>
                    <span className="tc-sync-text">
                      <ToeicAnnotatedText text={b.text} marks={b.marks} active={showMarks} />
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="tc-stage-explain is-qlist">
            <span className="tc-stage-eyebrow">{ja ? '印刷される3問と色分け解説' : '3 printed questions & color-coded answers'}</span>
            {P4_QUESTIONS.map((q) => (
              <div key={q.num} className="tc-stage-q">
                <div className="tc-stage-q-top">
                  <span className="tc-mini-q-num">Q{q.num}</span>
                  <span className="tc-answer-badge">{q.answer}</span>
                </div>
                <p className="tc-stage-q-stem">{q.prompt}</p>
                <p className="tc-stage-q-why">
                  <ToeicAnnotatedText text={q.reason} marks={q.marks} active={showMarks} />
                </p>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* READY FOR PRACTICE BRIDGE */}
      <footer className="tc-guide-bridge">
        <div>
          <h3>{ja ? 'リスニングの全体像を掴みました' : 'You have covered all four Listening parts'}</h3>
          <p>
            {ja
              ? '次は Practice に切り替えて、実際の解答用紙で未見のセットに挑戦しましょう。各パートの集中レッスンも開けます。'
              : 'Switch to Practice to test yourself on unseen sets with the answer sheet, or open focused drills for any part.'}
          </p>
        </div>
        <div className="tc-guide-bridge-actions">
          <a className="action" href={toeicHash('listening', { mode: 'practice' })}>
            <span>{ja ? 'Practice に進む' : 'Go to Practice'}</span>
            <ToeicIcon name="arrow-right" />
          </a>
          <div className="tc-guide-deep-links">
            {[1, 2, 3, 4].map((n) => (
              <a key={n} href={toeicHash('listening', { mode: 'study', part: n })}>
                Part {n}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
