import catalogData from './catalog.json'

export const TOTAL_SOCIAL_LESSONS = catalogData.totalLessons
export const VOCABULARY_CHAPTER_NUMBER = TOTAL_SOCIAL_LESSONS + 1
export const VOCABULARY_CHAPTER_ID = String(VOCABULARY_CHAPTER_NUMBER)

export const formatLessonId = (lessonNumber) => {
  const n = Number(lessonNumber)
  if (!Number.isInteger(n) || n < 1) return '01'
  return n < 10 ? String(n).padStart(2, '0') : String(n)
}

export const resolveLocalized = (value, lang = 'en') => {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[lang] || value.en || ''
}

const unitIconMap = {
  I: 'messages',
  II: 'storefront',
  III: 'briefcase',
  IV: 'globe',
  V: 'heart',
}

const subunitIconMap = {
  'I.A': 'greeting',
  'I.B': 'calendar',
  'I.C': 'family',
  'I.D': 'house',
  'I.E': 'cooking',
  'I.F': 'activity',
  'I.G': 'dumbbell',
  'I.H': 'party',
  'II.A': 'utensils',
  'II.B': 'bag',
  'II.C': 'wallet',
  'II.D': 'key',
  'II.E': 'route',
  'II.F': 'plane',
  'II.G': 'stethoscope',
  'II.H': 'phone',
  'II.I': 'alert',
  'III.A': 'graduation',
  'III.B': 'interview',
  'III.C': 'calendarCheck',
  'III.D': 'presentation',
  'III.E': 'briefcase',
  'III.F': 'milestone',
  'IV.A': 'building',
  'IV.B': 'sunCloud',
  'IV.C': 'film',
  'IV.D': 'cpu',
  'IV.E': 'scales',
  'IV.F': 'newspaper',
  'V.A': 'user',
  'V.B': 'heart',
  'V.C': 'smile',
  'V.D': 'compass',
  'V.E': 'lightbulb',
  'V.F': 'microphone',
}

const lessonKeywordIcons = [
  [/goodbye|wrapping up|leaving/i, 'door'],
  [/greet|hello|check-?in/i, 'greeting'],
  [/introduc|name|pronoun/i, 'badge'],
  [/filler|listen|signal|backchannel/i, 'ellipsis'],
  [/clarif|missed|clear|repeat|spell|misunderstand/i, 'help'],
  [/request|permission|offering help|favor/i, 'handshake'],
  [/sorry|apolog/i, 'apology'],
  [/thank|gratitude|appreciat/i, 'gift'],
  [/time|clock|schedule|late|deadline|cancel/i, 'clock'],
  [/weather|season|rain|storm|outdoor/i, 'sunCloud'],
  [/plan|invit|calendar|reschedul/i, 'calendar'],
  [/family|parent|sibling|relative/i, 'family'],
  [/friend|roommate|neighbor|dating|partner/i, 'users'],
  [/pet|dog|cat/i, 'paw'],
  [/chore|clean|laundry/i, 'broom'],
  [/repair|fix|broken|maintenance|plumber/i, 'wrench'],
  [/apartment|lease|rent|moving|move/i, 'key'],
  [/host|guest|home|house/i, 'house'],
  [/coffee|cafe|tea|bakery/i, 'coffee'],
  [/bar|drink|pub|cocktail/i, 'beer'],
  [/cook|recipe|kitchen|diet|grocer/i, 'cooking'],
  [/restaurant|menu|order|deliver|takeout|tip|meal|eat/i, 'utensils'],
  [/hair|salon|barber/i, 'scissors'],
  [/return|exchange|refund/i, 'undo'],
  [/deliver|package|post|mail/i, 'package'],
  [/clothes|sizing|fitting|shop|store|errand/i, 'bag'],
  [/bank|split|bill|money|pay|charge|scam|cost|salary|raise/i, 'wallet'],
  [/bus|subway|transit|train/i, 'train'],
  [/car|drive|rideshare|uber|taxi|fender|parking/i, 'car'],
  [/flight|airport|customs|boarding/i, 'plane'],
  [/hotel|check-?in|airbnb|stay/i, 'bed'],
  [/travel|direction|map|lost|navigation/i, 'mapPin'],
  [/pharmacy|prescription|medicine/i, 'pill'],
  [/doctor|clinic|symptom|urgent|hospital|insurance/i, 'stethoscope'],
  [/dentist|tooth/i, 'tooth'],
  [/mental|stress|burnout|feeling|vent|boundar/i, 'heart'],
  [/sleep|energy|tired|sick|cold|workout|gym|fitness/i, 'dumbbell'],
  [/movie|show|tv|stream/i, 'film'],
  [/music|concert|podcast/i, 'music'],
  [/book|read|library/i, 'book'],
  [/hobby|hobbies|sport|game|going out/i, 'palette'],
  [/party|holiday|wedding|birthday|milestone|congrat/i, 'party'],
  [/college|campus|class|course|professor|exam|grade/i, 'graduation'],
  [/interview|resume|job|hiring|offer/i, 'interview'],
  [/presentation|pitch|slide|demo/i, 'presentation'],
  [/slack|email|message|text/i, 'mail'],
  [/meeting|zoom|call|phone/i, 'video'],
  [/ai\b|tech|app|social media|feed|algorithm|doomscroll/i, 'cpu'],
  [/news|headline|politic|debate|social topic/i, 'newspaper'],
  [/city|neighborhood|culture|contrast/i, 'building'],
  [/humor|joke|sarcasm|banter|story/i, 'smile'],
  [/opinion|disagree|agree|nuance|reasoning|mind/i, 'scales'],
  [/911|emergency|fraud|police/i, 'alert'],
]

export const unitIcon = (roman) => unitIconMap[roman] ?? 'messages'
export const subunitIcon = (roman, letter) => subunitIconMap[`${roman}.${letter}`] ?? unitIcon(roman)

export const socialUnits = catalogData.units.map((unit) => ({
  ...unit,
  subunits: unit.subunits.map((subunit) => ({
    ...subunit,
    lessons: subunit.lessons.map((lesson) => {
      const matched = lessonKeywordIcons.find(([re]) => re.test(lesson.title))
      return {
        ...lesson,
        id: formatLessonId(lesson.lessonNumber),
        unitRoman: unit.roman,
        unitTitle: unit.title,
        unitLocalizedTitle: unit.localizedTitle,
        subunitLetter: subunit.letter,
        subunitTitle: subunit.title,
        subunitLocalizedTitle: subunit.localizedTitle,
        ja: lesson.localizedTitle?.ja ?? lesson.title,
        goalJa: lesson.goal?.ja ?? lesson.goal?.en ?? '',
        iconName: matched ? matched[1] : subunitIcon(unit.roman, subunit.letter),
      }
    }),
  })),
}))

export const socialLessons = socialUnits.flatMap((unit) =>
  unit.subunits.flatMap((subunit) => subunit.lessons),
)

export const socialLessonByNumber = Object.fromEntries(
  socialLessons.map((lesson) => [lesson.lessonNumber, lesson]),
)

export const socialLessonById = Object.fromEntries(
  socialLessons.flatMap((lesson) => {
    const entries = [[String(lesson.lessonNumber), lesson]]
    if (lesson.id !== String(lesson.lessonNumber)) {
      entries.push([lesson.id, lesson])
    }
    return entries
  }),
)

export function findSocialLessonMeta(idOrNumber) {
  if (idOrNumber == null) return null
  const key = String(idOrNumber)
  if (socialLessonById[key]) return socialLessonById[key]
  const n = Number.parseInt(key, 10)
  return Number.isInteger(n) ? socialLessonByNumber[n] ?? null : null
}

export function socialLessonIcon(idOrNumber) {
  return findSocialLessonMeta(idOrNumber)?.iconName ?? 'messages'
}
