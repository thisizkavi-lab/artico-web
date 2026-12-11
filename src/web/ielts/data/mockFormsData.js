/**
 * Artico IELTS v2: Complete CD-IELTS Full Mock Exam Bank (4 Complete Forms)
 *
 * Exports `MOCK_EXAM_FORMS` containing 4 full 40L / 40R / 2W / 3S exams:
 * - `form-ac-01`: Baseline Form · Academic (existing audio/ielts/sim/sim1-p1..p4.m4a)
 * - `form-ac-02`: Post-Study Unseen Form · Academic (audio/ielts/v2/sim-ac02-p1..p4.m4a)
 * - `form-gt-01`: Baseline Form · General Training (existing audio/ielts/sim/sim2-p1..p4.m4a)
 * - `form-gt-02`: Post-Study Unseen Form · General Training (audio/ielts/v2/sim-gt02-p1..p4.m4a)
 *
 * Total: 320 objective Listening/Reading questions, 8 full Writing tasks with
 * Band 8.0+ reference models, and 12 Speaking exam parts with examiner audio paths.
 */
import { FORM_AC_01 } from './mocks/formAc01.js'
import { FORM_AC_02 } from './mocks/formAc02.js'
import { FORM_GT_01 } from './mocks/formGt01.js'
import { FORM_GT_02 } from './mocks/formGt02.js'

export { FORM_AC_01, FORM_AC_02, FORM_GT_01, FORM_GT_02 }

export const MOCK_EXAM_FORMS = [FORM_AC_01, FORM_AC_02, FORM_GT_01, FORM_GT_02]
