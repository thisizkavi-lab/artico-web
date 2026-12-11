import { MOCK01_LISTENING } from './mockForm01Listening.js'
import { MOCK01_READING } from './mockForm01Reading.js'

export const MOCK_FORM_01 = {
  id: 'mock-form-01',
  code: 'Form 01',
  title: 'Full-Length TOEIC L&R Mock Exam (Form 01)',
  jaTitle: 'TOEIC L&R 200問フル模擬試験 (Form 01)',
  subtitle: '200 questions matching official test proportions: 100 Listening (P1: 6, P2: 25 A-C, P3: 39, P4: 30) and 100 Reading (P5: 30, P6: 16, P7: 54) under Japan public test rules.',
  jaSubtitle: '日本の公開テストと同じ200問構成（L 100問: P1:6 / P2:25 A-C / P3:39 / P4:30 ＋ R 100問: P5:30 / P6:16 / P7:54）。1回再生・書き込み禁止・マークシート形式。',
  listening: MOCK01_LISTENING,
  reading: MOCK01_READING,
}

export const TOEIC_MOCK_LAUNCHERS = [
  {
    id: 'mock-form-01',
    mode: 'full',
    badge: '200 questions · ~120 min',
    jaBadge: '全200問 · 約120分',
    tone: 'primary',
    title: 'Full-Length 200-Question Mock Exam (Form 01)',
    jaTitle: 'フル模擬試験 全200問 (Form 01)',
    summary: 'Complete 100-question single-play Listening (~45 min) followed directly by 100-question timed Reading (75 min), with part-by-part accuracy and full answer explanations.',
    jaSummary: 'リスニング100問(約45分・1回再生)に続けてリーディング100問(75分・書き込み禁止)を通しで受験。パート別正答率・時間配分・全問解説を確認できます。',
    form: MOCK_FORM_01,
  },
  {
    id: 'mock-form-01-listening',
    mode: 'listening',
    badge: '100 questions · ~45 min',
    jaBadge: '100問 · 約45分',
    tone: 'secondary',
    title: 'Listening Section Mock (Parts 1-4)',
    jaTitle: 'リスニング模試 100問 (Parts 1-4)',
    summary: 'Full 100-question Listening section across US, UK, Canadian, and Australian speakers, including 3-speaker conversations, graphics, and intention items.',
    jaSummary: 'Part 1(6問)・Part 2(25問 A-C)・Part 3(39問)・Part 4(30問)の計100問を4か国発音・1回再生で通して練習します。',
    form: MOCK_FORM_01,
  },
  {
    id: 'mock-form-01-reading',
    mode: 'reading',
    badge: '100 questions · 75 min',
    jaBadge: '100問 · 75分',
    tone: 'secondary',
    title: 'Reading Section Mock (Parts 5-7)',
    jaTitle: 'リーディング模試 100問 (Parts 5-7)',
    summary: 'Full 100-question, 75-minute Reading section (30 Part 5 + 16 Part 6 + 54 Part 7 across Single, Double, and Triple passages) with per-part pacing breakdown.',
    jaSummary: 'Part 5(30問)・Part 6(16問)・Part 7(54問: シングル・ダブル・トリプル)を75分タイマーで解き、パート別の所要時間を記録します。',
    form: MOCK_FORM_01,
  },
]

export function getMockLauncherById(formId) {
  return TOEIC_MOCK_LAUNCHERS.find((item) => item.id === formId) ?? null
}
