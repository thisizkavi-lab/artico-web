import type { ToeicMockForm } from '../mocks/index.ts'
import { MOCK_FORM_04_LISTENING } from './mockForm04Listening.ts'
import { MOCK_FORM_04_READING } from './mockForm04Reading.ts'

export const FORM: ToeicMockForm = {
  id: 'mock-form-04',
  code: 'FORM-04',
  title: 'Full-Length 200-Question Mock Exam (Form 04)',
  jaTitle: '200問フル模擬試験 (Form 04 · 未見新版)',
  listening: MOCK_FORM_04_LISTENING,
  reading: MOCK_FORM_04_READING,
}

export default FORM
