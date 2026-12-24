import type { ToeicMockForm } from '../mocks/index.ts'
import { MOCK_FORM_05_LISTENING } from './mockForm05Listening.ts'
import { MOCK_FORM_05_READING } from './mockForm05Reading.ts'

export const FORM: ToeicMockForm = {
  id: 'mock-form-05',
  code: 'FORM-05',
  title: 'Full-Length 200-Question Mock Exam (Form 05)',
  jaTitle: '200問フル模擬試験 (Form 05 · 未見新版)',
  listening: MOCK_FORM_05_LISTENING,
  reading: MOCK_FORM_05_READING,
}

export default FORM
