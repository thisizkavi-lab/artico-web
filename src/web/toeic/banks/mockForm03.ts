import type { ToeicMockForm } from '../mocks/index.ts'
import { MOCK_FORM_03_LISTENING } from './mockForm03Listening.ts'
import { MOCK_FORM_03_READING } from './mockForm03Reading.ts'

export const FORM: ToeicMockForm = {
  id: 'mock-form-03',
  code: 'FORM-03',
  title: 'Full-Length 200-Question Mock Exam (Form 03)',
  jaTitle: '200問フル模擬試験 (Form 03 · 未見新版)',
  listening: MOCK_FORM_03_LISTENING,
  reading: MOCK_FORM_03_READING,
}

export default FORM
