// Modular registry of all 88 extractable Spoken Formulas (2 per lesson across Parts 1-6).
import type { SpokenFormula } from '../types'
import { PART_01_FORMULAS } from './part01'
import { PART_02_FORMULAS } from './part02'
import { PART_03_FORMULAS } from './part03'
import { PART_04_FORMULAS } from './part04'
import { PART_05_FORMULAS } from './part05'
import { PART_06_FORMULAS } from './part06'

export const ALL_BUSINESS_FORMULAS: Record<string, SpokenFormula[]> = {
  ...PART_01_FORMULAS,
  ...PART_02_FORMULAS,
  ...PART_03_FORMULAS,
  ...PART_04_FORMULAS,
  ...PART_05_FORMULAS,
  ...PART_06_FORMULAS,
}
