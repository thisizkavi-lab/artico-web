export const JOBS_BASE = '/application/interviews'

export const JOBS_WORKSPACES = [
  {
    id: 'curriculum',
    title: 'Curriculum (Study & Practice)',
    jaTitle: 'カリキュラム (学習・実践)',
    icon: 'book',
    tone: 'blue',
    summary: 'Follow 18 lessons from reading a job post to negotiating an offer.',
    jaSummary: '求人票を読むところから条件交渉まで、18レッスンで練習します。',
  },
  {
    id: 'resume',
    title: 'Resume & CV Studio',
    jaTitle: 'レジュメ・CVスタジオ',
    icon: 'briefcase',
    tone: 'green',
    summary: 'Turn your experience into résumé bullets and export your CV.',
    jaSummary: '経験を伝える箇条書きを作り、レジュメやCVを書き出します。',
  },
  {
    id: 'cover-letter',
    title: 'Cover Letter Studio',
    jaTitle: 'カバーレタースタジオ',
    icon: 'pencil',
    tone: 'purple',
    summary: 'Connect one employer’s needs to examples from your own work.',
    jaSummary: '応募先が求めることに、自分の経験を結び付けます。',
  },
  {
    id: 'stories',
    title: 'My Story Bank & Career Kit',
    jaTitle: '経験ストーリーバンク',
    icon: 'lightbulb',
    tone: 'warm',
    summary: 'Save stories, introductions, and questions for your next interview.',
    jaSummary: '次の面接に向けて、経験談・自己紹介・逆質問をまとめます。',
  },
  {
    id: 'mock',
    title: 'Mock Interview Simulator',
    jaTitle: '模擬面接シミュレーター',
    icon: 'ear',
    tone: 'blue',
    summary: 'Answer interview questions aloud and review your responses.',
    jaSummary: '面接の質問に声で答え、自分の回答を振り返ります。',
  },
]

export const JOBS_INDUSTRIES = [
  { id: 'hospitality-retail', label: 'Hospitality, Retail & Service', jaLabel: '接客・飲食・小売・サービス' },
  { id: 'corporate-admin', label: 'Administration & Business Ops', jaLabel: '事務・運営・ビジネスサポート' },
  { id: 'healthcare', label: 'Healthcare & Clinical', jaLabel: '医療・看護・ヘルスケア' },
  { id: 'manufacturing-ops', label: 'Manufacturing, Logistics & Trades', jaLabel: '製造・物流・現場技術' },
  { id: 'finance', label: 'Finance & Accounting', jaLabel: '金融・会計・財務' },
  { id: 'tech-engineering', label: 'Technology & Engineering', jaLabel: 'IT・ソフトウェア・エンジニアリング' },
  { id: 'research-academia', label: 'Scientific Research & Academia', jaLabel: '科学研究・アカデミア' },
  { id: 'management', label: 'Management & Team Leadership', jaLabel: 'マネジメント・管理職' },
]

export const JOBS_PROFILES = [
  { id: 'student', label: 'Student / First Job', jaLabel: '学生・初めての仕事' },
  { id: 'recent-grad', label: 'Recent Graduate (0-2 yrs)', jaLabel: '新卒・第二新卒 (0-2年)' },
  { id: 'service-hourly', label: 'Service / Hourly / Frontline', jaLabel: '接客・シフト・現場職' },
  { id: 'career-changer', label: 'Career Changer / Pivot', jaLabel: 'キャリアチェンジ・異業種転職' },
  { id: 'experienced', label: 'Experienced Professional (3+ yrs)', jaLabel: '実務経験者 (3年以上)' },
  { id: 'engineer', label: 'Engineer / Technical Specialist', jaLabel: 'エンジニア・技術専門職' },
  { id: 'researcher', label: 'Researcher / Academic (CV)', jaLabel: '研究者・大学・ポスドク (CV)' },
]

export const JOBS_REGIONS = [
  { id: 'us-canada', label: 'US / Canada (No photo, 1-2p Resume)', jaLabel: '米国・カナダ (写真なし・1-2頁レジュメ)' },
  { id: 'uk-ireland', label: 'UK / Ireland (No photo, 2p CV)', jaLabel: '英国・アイルランド (写真なし・2頁CV)' },
  { id: 'eu-intl', label: 'Continental EU / International', jaLabel: '欧州・国際企業' },
  { id: 'japan-intl', label: 'Japan (Global / Gaishikei & Local Bridge)', jaLabel: '日本 (外資系・英語採用・国内併用)' },
]

export function jobsPath(section = 'home', params = {}) {
  const safe = /^(?:home|curriculum|resume|cover-letter|stories|mock)$/.test(section) ? section : 'home'
  if (safe === 'home') return JOBS_BASE
  const query = new URLSearchParams()
  if (safe === 'curriculum' && (params.mode === 'study' || params.mode === 'practice')) {
    query.set('mode', params.mode)
  }
  if (safe === 'curriculum' && params.lesson && /^[a-z0-9-]{2,64}$/.test(String(params.lesson))) {
    query.set('lesson', String(params.lesson))
  }
  const qs = query.toString()
  return `${JOBS_BASE}/${safe}${qs ? `?${qs}` : ''}`
}

export function jobsHash(section = 'home', params = {}) {
  return `#${jobsPath(section, params)}`
}
