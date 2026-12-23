const EXACT_JA_TAGS: Record<string, string> = {
  Key: '正解',
  'Action-Phase Trap': '動作の段階ひっかけ',
  'Associated-Object Trap': '写っている物からの連想ひっかけ',
  'Passive Progressive Trap': '受け身進行形のひっかけ',
  '0-Person "being" Trap': '無人写真の being ひっかけ',
  'Non-Existent Agent Trap': '写っていない人物のひっかけ',
  'Missing Agent': '写っていない人物',
  'Background Distortion': '背景の事実違い',
  'Object Fabrication': '写っていない物のひっかけ',
  'Posture Distortion': '姿勢の事実違い',
  'Passive Progressive + Location Trap': '受け身進行形・場所のひっかけ',
  'Position & State Distortion': '位置・状態の事実違い',
  'Yes/No on A-or-B Trap': 'A or B 疑問文への Yes/No ひっかけ',
  'Alternative Question Yes/No Trap': 'A or B 疑問文への Yes/No ひっかけ',
  'Non-Finite Trap': '動詞の形（準動詞）の誤り',
  'Singular Agreement Trap': '単数・複数の一致ミス',
  'Blank-Only Past Trap': '空所直前だけ見た時制ひっかけ',
  '3rd-Person -s Trap': '三単現 -s のひっかけ',
  'Sequence-of-Tense Trap': '時制の一致ひっかけ',
  'Gerund/Participle Trap': '動名詞・分詞の誤り',
  'Tense Mismatch': '時制の不一致',
  'Noun Trap': '名詞の誤り',
  'Past/Participle Trap': '過去形・分詞の誤り',
  'Participle Trap': '分詞の誤り',
  'Adjective Trap': '形容詞の誤り',
  'Conjunction Trap': '接続詞の誤り',
  'Preposition Trap': '前置詞の誤り',
  'Conjunctive Adverb Trap': '接続副詞の誤り',
  'Intransitive Trap': '自動詞の誤り',
}

export function localizeToeicTag(tag?: string | null, ja: boolean = false): string {
  if (!tag || !ja) return tag || ''
  if (EXACT_JA_TAGS[tag]) return EXACT_JA_TAGS[tag]

  let out = String(tag)
  out = out.replace(/^Key\s*·\s*/, '正解 · ')
  out = out.replace(/\bCategory Word\b/gi, 'まとめ語')
  out = out.replace(/\bDouble-Meaning Word\b/gi, '2つの意味を持つ語')
  out = out.replace(/\bRelated-Word Echo\b/gi, '関連語の反復')
  out = out.replace(/\bWord Echo\b/gi, '同じ語の反復')
  out = out.replace(/\bExact-Word Echo\b/gi, '同じ語の反復')
  out = out.replace(/\bSound-Alike Trap\b/gi, '似た音のひっかけ')
  out = out.replace(/\bSame-Sound Trap\b/gi, '同音語のひっかけ')
  out = out.replace(/\bWH-Mismatch\b/gi, '疑問詞の不一致')
  out = out.replace(/\bYes\/No on Negative Question\b/gi, '否定疑問文の Yes/No')
  out = out.replace(/\bNegative Question Yes\/No\b/gi, '否定疑問文の Yes/No')
  out = out.replace(/\bStatement Reply\b/gi, '発言への返答')
  out = out.replace(/\bSentence Insertion\b/gi, '文挿入')
  out = out.replace(/\bBase Verb Rule\b/gi, 'that節の動詞原形ルール')
  out = out.replace(/\bTrap\b/g, 'ひっかけ')
  return out
}
