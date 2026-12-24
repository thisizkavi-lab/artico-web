// Curated per-lesson mapping linking each of the 44 Business English lessons
// to its most relevant fundamental Workplace Lexicon (x01..x52) and Lingo (l01..l36) items.
// Every referenced ID has studio General American audio and 5-language translations.

export interface LessonLexiconPick {
  lexiconIds: string[]
  lingoIds?: string[]
}

export const LESSON_LEXICON_MAP: Record<string, LessonLexiconPick> = {
  // Part 1: Everyday Work Talk, Requests & Updates
  '01': { lexiconIds: ['x04', 'x07'], lingoIds: ['l30'] },
  '02': { lexiconIds: ['x01', 'x02'], lingoIds: ['l29'] },
  '03': { lexiconIds: ['x03', 'x07'], lingoIds: ['l31'] },
  '04': { lexiconIds: ['x04', 'x30'], lingoIds: ['l27'] },
  '05': { lexiconIds: ['x26', 'x03'], lingoIds: ['l23'] },
  '06': { lexiconIds: ['x05', 'x27'], lingoIds: ['l32'] },
  '07': { lexiconIds: ['x08', 'x28'], lingoIds: ['l01'] },

  // Part 2: Meetings & Speaking Up
  '08': { lexiconIds: ['x08', 'x39'], lingoIds: ['l13'] },
  '09': { lexiconIds: ['x01', 'x28'], lingoIds: ['l15'] },
  '10': { lexiconIds: ['x08', 'x04'], lingoIds: ['l16'] },
  '11': { lexiconIds: ['x08', 'x02'], lingoIds: ['l14'] },
  '12': { lexiconIds: ['x03', 'x12'], lingoIds: ['l09'] },
  '13': { lexiconIds: ['x39', 'x08'], lingoIds: ['l19'] },
  '14': { lexiconIds: ['x07', 'x30'], lingoIds: ['l25'] },

  // Part 3: Reading Subtext, Diplomacy & Tone
  '15': { lexiconIds: ['x02', 'x39'], lingoIds: ['l07', 'l08'] },
  '16': { lexiconIds: ['x20', 'x04'], lingoIds: ['l11'] },
  '17': { lexiconIds: ['x02', 'x05'], lingoIds: ['l03'] },
  '18': { lexiconIds: ['x06', 'x01'], lingoIds: ['l33', 'l34'] },
  '19': { lexiconIds: ['x42', 'x03'], lingoIds: ['l11', 'l26'] },
  '20': { lexiconIds: ['x27', 'x28'], lingoIds: ['l01', 'l02'] },
  '21': { lexiconIds: ['x34', 'x39'], lingoIds: ['l36'] },

  // Part 4: Clear Writing, Recaps & Safe AI
  '22': { lexiconIds: ['x07', 'x02'], lingoIds: ['l31'] },
  '23': { lexiconIds: ['x04', 'x12'], lingoIds: ['l20'] },
  '24': { lexiconIds: ['x39', 'x34'], lingoIds: ['l18'] },
  '25': { lexiconIds: ['x08', 'x31'], lingoIds: ['l25'] },
  '26': { lexiconIds: ['x37', 'x08'], lingoIds: ['l28'] },
  '27': { lexiconIds: ['x50', 'x02'], lingoIds: ['l28'] },

  // Part 5: Customers, Clients, Pricing & Vendors
  '28': { lexiconIds: ['x17', 'x22'], lingoIds: ['l01'] },
  '29': { lexiconIds: ['x21', 'x24'], lingoIds: ['l14'] },
  '30': { lexiconIds: ['x17', 'x36'], lingoIds: ['l16'] },
  '31': { lexiconIds: ['x22', 'x10'], lingoIds: ['l24'] },
  '32': { lexiconIds: ['x19', 'x20'], lingoIds: ['l26'] },
  '33': { lexiconIds: ['x18', 'x19'], lingoIds: ['l19'] },
  '34': { lexiconIds: ['x24', 'x23', 'x51'] },
  '35': { lexiconIds: ['x45', 'x46', 'x49'] },
  '36': { lexiconIds: ['x47', 'x48', 'x32'] },

  // Part 6: Numbers, Feedback & Leading People
  '37': { lexiconIds: ['x15', 'x35', 'x29'] },
  '38': { lexiconIds: ['x09', 'x10', 'x14'] },
  '39': { lexiconIds: ['x01', 'x04', 'x43'] },
  '40': { lexiconIds: ['x43', 'x40'], lingoIds: ['l12'] },
  '41': { lexiconIds: ['x41', 'x43'], lingoIds: ['l26'] },
  '42': { lexiconIds: ['x41', 'x38'], lingoIds: ['l10'] },
  '43': { lexiconIds: ['x40', 'x42', 'x39'] },
  '44': { lexiconIds: ['x06', 'x44', 'x05'] },
}

export function lexiconToSlotPhrase(term: string): string {
  const first = term.split('/')[0]?.split('(')[0]?.trim() || term
  const cleaned = first.replace(/\s+vs\..*$/i, '').trim()
  return cleaned.length > 0 ? `the ${cleaned.toLowerCase()}` : term
}
