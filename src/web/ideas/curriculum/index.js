// Unified curriculum index for Artico Ideas & Expression (10 Parts / 30 Lessons)
// Combines Parts I-III (Lessons 01-09), Parts IV-VI (Lessons 10-18), and Parts VII-X (Lessons 19-30).

import { PARTS_1_TO_3_LESSONS } from './parts1to3.js'
import { PARTS_4_TO_6_LESSONS } from './parts4to6.js'
import { PARTS_7_TO_10_LESSONS } from './parts7to10.js'

export const IDEAS_BASE = '/application/ideas'

export const IDEAS_PARTS = [
  {
    id: 'part-1',
    num: 'I',
    title: 'The Nature of Ideas and Expression',
    titleJa: 'アイデアと言語表現の本質',
    subtitle: 'Calibrate mental states from fleeting hunches to justified knowledge, diagnose the illusion of understanding, and separate articulation from fluency or eloquence.',
    subtitleJa: 'ふとした思いつきから根拠ある知識までを見極め、説明深度の錯覚を暴き、流暢さや雄弁さと明晰な言語化を区別する。',
    lessonIds: ['01', '02', '03'],
  },
  {
    id: 'part-2',
    num: 'II',
    title: 'Learning to Think Clearly',
    titleJa: '明晰に考えるための思考法',
    subtitle: 'Ask fertile discriminating questions, dissolve verbal disputes and hidden assumptions, and catch high-frequency reasoning flaws.',
    subtitleJa: '仮説を峻別する問いを立て、定義のすれ違いと隠れた前提を解きほぐし、代表的な推論エラーを見抜く。',
    lessonIds: ['04', '05', '06'],
  },
  {
    id: 'part-3',
    num: 'III',
    title: 'Developing Ideas',
    titleJa: 'アイデアを発展させ検証する',
    subtitle: 'Follow second-order implications, move cleanly across abstraction levels, stress-test thought experiments, and reframe stuck problems.',
    subtitleJa: '二次的帰結の追跡、抽象のはしごの上下運動、思考実験のノブ検証、反例とリフレーミングでアイデアを鍛える。',
    lessonIds: ['07', '08', '09'],
  },
  {
    id: 'part-4',
    num: 'IV',
    title: 'Translating Thought into Language',
    titleJa: '思考を言語へと翻訳する',
    subtitle: 'Use writing and speech as discovery tools, organize incomplete thoughts around load-bearing logic, and express subtle intellectual stances.',
    subtitleJa: '言語化を発見の道具として使い、未完成の思考を中核論理で構造化し、繊細な知的・感情的ニュアンスを表現する。',
    lessonIds: ['10', '11', '12'],
  },
  {
    id: 'part-5',
    num: 'V',
    title: 'Precision, Concision & Clarity',
    titleJa: '精確さ・簡潔さ・明快さ',
    subtitle: 'Cut verbal fog, compress complex thoughts progressively without distorting truth, and master earned simplicity alongside core conceptual distinctions.',
    subtitleJa: '曖昧な表現を削ぎ落とし、真意を損なわない段階的圧縮と、浅薄ではない「獲得されたシンプルさ」を体得する。',
    lessonIds: ['13', '14', '15'],
  },
  {
    id: 'part-6',
    num: 'VI',
    title: 'The Art of Explanation',
    titleJa: 'わかりやすく説明する技術',
    subtitle: 'Escape the curse of knowledge, build intuition before formalism, mark analogy breakdown boundaries, and calibrate explanations across audiences.',
    subtitleJa: '知識の呪いを脱し、直感から形式への橋渡し、アナロジーの破綻境界の明示、聴き手に合わせた深度調整を実践する。',
    lessonIds: ['16', '17', '18'],
  },
  {
    id: 'part-7',
    num: 'VII',
    title: 'Rhetoric & Memorable Expression',
    titleJa: 'レトリックと記憶に残る表現',
    subtitle: 'Pair classic rhetorical tools with their failure modes, stress-test aphorisms, and separate persuasive force from logical soundness.',
    subtitleJa: 'レトリックの技法と失敗モードを対で学び、格言の圧縮を検証し、説得力と論理的妥当性を厳密に切り分ける。',
    lessonIds: ['19', '20', '21'],
  },
  {
    id: 'part-8',
    num: 'VIII',
    title: 'Argumentation & Intellectual Integrity',
    titleJa: '論証と知的誠実さ',
    subtitle: 'Build Toulmin arguments and fair steelmen, map disagreements cleanly, adopt scout mindset, and express calibrated uncertainty publicly.',
    subtitleJa: 'トゥールミン論証と誠実なスティールマン、意見対立の4層分解、スカウト思考、根拠に見合った不確実性の表現を身につける。',
    lessonIds: ['22', '23', '24'],
  },
  {
    id: 'part-9',
    num: 'IX',
    title: 'Thinking and Expressing in Real Time',
    titleJa: 'リアルタイムの思考と対話力',
    subtitle: 'Use lightweight spoken scaffolds under live pressure, buy thinking time and repair smoothly, and ask high-leverage follow-up questions.',
    subtitleJa: '即興の場で使える軽量な話し方の足場、自然な思考時間の確保と会話の修復、対話を深める追質問を実践する。',
    lessonIds: ['25', '26', '27'],
  },
  {
    id: 'part-10',
    num: 'X',
    title: 'Developing an Individual Intellectual Voice',
    titleJa: '独自の知的ボイスを育てる',
    subtitle: 'Extract cognitive mechanisms without borrowing fake personas, balance clarity with warmth and wit, and sustain deliberate practice loops.',
    subtitleJa: '借り物のペルソナに頼らず思考のメカニズムだけを抽出し、明晰さと温かさ・ユーモアを統合する反復練習を確立する。',
    lessonIds: ['28', '29', '30'],
  },
]

export const IDEAS_LESSONS = [
  ...PARTS_1_TO_3_LESSONS,
  ...PARTS_4_TO_6_LESSONS,
  ...PARTS_7_TO_10_LESSONS,
]

export const ideasLesson = (id) =>
  IDEAS_LESSONS.find((lesson) => lesson.id === id)

export const ideasTask = (id) =>
  IDEAS_LESSONS.flatMap((lesson) => lesson.tasks || []).find((task) => task.id === id)

export const ideasPartForLesson = (lessonId) =>
  IDEAS_PARTS.find((part) => part.lessonIds.includes(lessonId))

export const ideasPath = (lesson = 'home', mode = 'study', task) =>
  IDEAS_BASE + '/' + lesson + '/' + mode + (task ? '?task=' + encodeURIComponent(task) : '')

export const ideasSectionPath = (section) =>
  section && section !== 'home' ? IDEAS_BASE + '/' + encodeURIComponent(section) : IDEAS_BASE
