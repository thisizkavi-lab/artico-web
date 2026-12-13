// Each path is one pen-down movement in unjoined manuscript print.
// The guide coordinates refer to the pen centre. All four rules are equally spaced.
export const GUIDES = [18, 60, 102, 144]
export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

// SVG arcs keep the extrema and tangents of the round letters exact.
// Start the lower bowls at their junction with the stem.
const oval = 'M80 18 A38 42 0 0 0 80 102 A38 42 0 0 0 80 18 Z'
const bowlRight = 'M101 81 A21 21 0 0 0 59 81 A21 21 0 0 0 101 81 Z'
const bowlLeft = 'M59 81 A21 21 0 0 1 101 81 A21 21 0 0 1 59 81 Z'
const shoulder = 'M60 81 A20 21 0 0 1 100 81 L100 102'
const openCurve = 'M116 34.8 A40 42 0 1 0 116 85.2'

export const CAPITAL_STROKES = {
  // Each end of the crossbar lies exactly two thirds down its diagonal.
  A: ['M44 102 L80 18 L116 102', 'M56 74 L104 74'],
  B: ['M50 18 L50 102', 'M50 18 L86 18 A21 21 0 0 1 86 60 L50 60', 'M50 60 L89 60 A21 21 0 0 1 89 102 L50 102'],
  C: [openCurve],
  D: ['M48 18 L48 102', 'M48 18 L70 18 A42 42 0 0 1 70 102 L48 102'],
  E: ['M51 18 L51 102', 'M51 18 L109 18', 'M51 60 L100 60', 'M51 102 L109 102'],
  F: ['M51 18 L51 102', 'M51 18 L109 18', 'M51 60 L100 60'],
  G: [openCurve + ' L116 62 L86 62'],
  H: ['M46 18 L46 102', 'M114 18 L114 102', 'M46 60 L114 60'],
  I: ['M56 18 L104 18', 'M80 18 L80 102', 'M56 102 L104 102'],
  J: ['M50 18 L110 18', 'M98 18 L98 78 A24 24 0 0 1 50 78'],
  K: ['M48 18 L48 102', 'M112 18 L48 78', 'M72 55.5 L112 102'],
  L: ['M53 18 L53 102 L107 102'],
  M: ['M40 102 L40 18 L80 72 L120 18 L120 102'],
  N: ['M46 102 L46 18 L114 102 L114 18'],
  O: [oval],
  P: ['M51 18 L51 102', 'M51 18 L86 18 A23 23 0 0 1 86 64 L51 64'],
  Q: [oval, 'M93 81 L122 114'],
  R: ['M49 18 L49 102', 'M49 18 L88 18 A23 23 0 0 1 88 64 L49 64', 'M80 64 L111 102'],
  S: ['M108 29 C101 22 91 18 80 18 C62 18 52 26 52 38 C52 50 62 55 80 60 C98 65 110 69 110 82 C110 94 98 102 80 102 C67 102 57 98 50 90'],
  T: ['M43 18 L117 18', 'M80 18 L80 102'],
  U: ['M47 18 L47 69 A33 33 0 0 0 113 69 L113 18'],
  V: ['M44 18 L80 102 L116 18'],
  W: ['M32 18 L56 102 L80 36 L104 102 L128 18'],
  X: ['M48 18 L112 102', 'M112 18 L48 102'],
  Y: ['M46 18 L80 60 L114 18', 'M80 60 L80 102'],
  Z: ['M48 18 L112 18 L48 102 L112 102'],
}

export const SMALL_STROKES = {
  a: [bowlRight, 'M101 60 L101 102'],
  b: ['M59 18 L59 102', bowlLeft],
  c: ['M98 68.4 A20 21 0 1 0 98 93.6'],
  d: [bowlRight, 'M101 18 L101 102'],
  e: ['M59 81 L101 81 A21 21 0 1 0 96.8 93.6'],
  f: ['M97 22 C94 19 90 18 86 18 C77 18 72 25 72 34 L72 102', 'M57 60 L94 60'],
  g: [bowlRight, 'M101 60 L101 123 A21 21 0 0 1 59 123'],
  h: ['M60 18 L60 102', shoulder],
  i: ['M80 60 L80 102', 'M80 38 L80 40'],
  j: ['M97 60 L97 127 A17 17 0 0 1 63 127', 'M97 38 L97 40'],
  k: ['M60 18 L60 102', 'M100 60 L60 90', 'M76 78 L100 102'],
  l: ['M80 18 L80 102'],
  m: ['M44 60 L44 102', 'M44 81 A18 21 0 0 1 80 81 L80 102', 'M80 81 A18 21 0 0 1 116 81 L116 102'],
  n: ['M60 60 L60 102', shoulder],
  o: ['M80 60 A21 21 0 0 0 80 102 A21 21 0 0 0 80 60 Z'],
  p: ['M59 60 L59 144', bowlLeft],
  q: [bowlRight, 'M101 60 L101 144'],
  r: ['M66 60 L66 102', 'M66 81 A21 21 0 0 1 87 60 L94 60'],
  s: ['M94 66 C90 62 85 60 79 60 C70 60 65 64 65 70 C65 76 70 78 80 81 C90 84 96 86 96 92 C96 98 90 102 80 102 C73 102 68 100 64 96'],
  t: ['M74 32 L74 90 A12 12 0 0 0 86 102 L94 102', 'M59 60 L95 60'],
  u: ['M60 60 L60 81 A20 21 0 0 0 100 81', 'M100 60 L100 102'],
  v: ['M59 60 L80 102 L101 60'],
  w: ['M44 60 L62 102 L80 69 L98 102 L116 60'],
  x: ['M60 60 L100 102', 'M100 60 L60 102'],
  y: ['M59 60 L80 102', 'M101 60 L66 130 Q59 144 47 144'],
  z: ['M60 60 L100 60 L60 102 L100 102'],
}

export function getLetterStrokes(letter, form = 'capital') {
  const normalized = typeof letter === 'string' && /^[A-Za-z]$/.test(letter)
    ? letter.toUpperCase()
    : 'A'
  return form === 'small'
    ? SMALL_STROKES[normalized.toLowerCase()]
    : CAPITAL_STROKES[normalized]
}

export function getStartPosition(d) {
  const found = d.match(/^M\s*([\d.]+)\s+([\d.]+)/)
  return found ? [Number(found[1]), Number(found[2])] : [0, 0]
}

// Keep labels clear of the ink. Two strokes may share a pen-down point
// (the upper-left corner of E, for example), but never share a label.
export function strokeLabelPosition(letter, index, x, y) {
  if (letter === 'i') return [x - 13, y]
  if (letter === 'Y' && index === 1) return [x, y - 17]
  if (letter === 'K' && index === 2) return [x - 12, y - 5]
  if (letter === 'Q' && index === 1) return [x - 13, y]
  if (letter === 'R' && index === 2) return [x - 9, y + 11]
  if (letter === 'k' && index === 2) return [x - 1, y + 14]
  if (letter === 'm' && index === 2) return [x + 13, y]
  if (x === 80 || (index === 1 && 'BDEFJPR'.includes(letter))) return [x, y - 12]
  return [x + (x < 80 ? -13 : 13), y]
}
