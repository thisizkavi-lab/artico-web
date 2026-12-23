import type { ToeicMockForm } from '../mocks/index.ts'
import { MOCK_FORM_02_LISTENING } from './mockForm02Listening.ts'
import { MOCK_FORM_02_READING } from './mockForm02Reading.ts'

export const FORM: ToeicMockForm = {
  id: 'mock-form-02',
  code: 'FORM-02',
  title: 'Full-Length 200-Question Mock Exam (Form 02)',
  jaTitle: '200問フル模擬試験 (Form 02 · 未見新版)',
  listening: MOCK_FORM_02_LISTENING,
  reading: MOCK_FORM_02_READING,
}

export default FORM
