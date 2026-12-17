/**
 * English grapheme-to-Oculus-Viseme timeline converter
 * (adapted from met4citizen/TalkingHead, MIT License, NRL Report 7948 rules).
 * Produces frame-accurate Oculus viseme weights + jaw openness for spoken turns.
 */

export type OculusViseme =
  | 'sil'
  | 'PP'
  | 'FF'
  | 'TH'
  | 'DD'
  | 'kk'
  | 'CH'
  | 'SS'
  | 'nn'
  | 'RR'
  | 'aa'
  | 'E'
  | 'I'
  | 'O'
  | 'U';

export const OCULUS_VISEME_KEYS: readonly OculusViseme[] = [
  'sil',
  'PP',
  'FF',
  'TH',
  'DD',
  'kk',
  'CH',
  'SS',
  'nn',
  'RR',
  'aa',
  'E',
  'I',
  'O',
  'U',
];

export const VISEME_JAW_OPEN: Record<OculusViseme, number> = {
  sil: 0.0,
  PP: 0.02,
  FF: 0.08,
  TH: 0.14,
  DD: 0.16,
  kk: 0.2,
  CH: 0.18,
  SS: 0.1,
  nn: 0.15,
  RR: 0.2,
  aa: 0.46,
  E: 0.3,
  I: 0.22,
  O: 0.38,
  U: 0.25,
};

interface CompiledRule {
  regex: RegExp;
  move: number;
  visemes: OculusViseme[];
}

const RAW_RULES: Record<string, string[]> = {
  A: [
    '[A] =aa', ' [ARE] =aa RR', ' [AR]O=aa RR', '[AR]#=E RR',
    ' ^[AS]#=E SS', '[A]WA=aa', '[AW]=aa', ' :[ANY]=E nn I',
    '[A]^+#=E', '#:[ALLY]=aa nn I', ' [AL]#=aa nn', '[AGAIN]=aa kk E nn',
    '#:[AG]E=I kk', '[A]^+:#=aa', ':[A]^+ =E', '[A]^%=E',
    ' [ARR]=aa RR', '[ARR]=aa RR', ' :[AR] =aa RR', '[AR] =E',
    '[AR]=aa RR', '[AIR]=E RR', '[AI]=E', '[AY]=E', '[AU]=aa',
    '#:[AL] =aa nn', '#:[ALS] =aa nn SS', '[ALK]=aa kk', '[AL]^=aa nn',
    ' :[ABLE]=E PP aa nn', '[ABLE]=aa PP aa nn', '[ANG]+=E nn kk', '[A]=aa',
  ],
  B: [
    ' [BE]^#=PP I', '[BEING]=PP I I nn', ' [BOTH] =PP O TH',
    ' [BUS]#=PP I SS', '[BUIL]=PP I nn', '[B]=PP',
  ],
  C: [
    ' [CH]^=kk', '^E[CH]=kk', '[CH]=CH', ' S[CI]#=SS aa',
    '[CI]A=SS', '[CI]O=SS', '[CI]EN=SS', '[C]+=SS',
    '[CK]=kk', '[COM]%=kk aa PP', '[C]=kk',
  ],
  D: [
    '#:[DED] =DD I DD', '.E[D] =DD', '#^:E[D] =DD', ' [DE]^#=DD I',
    ' [DO] =DD U', ' [DOES]=DD aa SS', ' [DOING]=DD U I nn',
    ' [DOW]=DD aa', '[DU]A=kk U', '[D]=DD',
  ],
  E: [
    '#:[E] =', "'^:[E] =", ' :[E] =I', '#[ED] =DD', '#:[E]D =',
    '[EV]ER=E FF', '[E]^%=I', '[ERI]#=I RR I', '[ERI]=E RR I',
    '#:[ER]#=E', '[ER]#=E RR', '[ER]=E', ' [EVEN]=I FF E nn',
    '#:[E]W=', '@[EW]=U', '[EW]=I U', '[E]O=I', '#:&[ES] =I SS',
    '#:[E]S =', '#:[ELY] =nn I', '#:[EMENT]=PP E nn DD', '[EFUL]=FF U nn',
    '[EE]=I', '[EARN]=E nn', ' [EAR]^=E', '[EAD]=E DD', '#:[EA] =I aa',
    '[EA]SU=E', '[EA]=I', '[EIGH]=E', '[EI]=I', ' [EYE]=aa', '[EY]=I',
    '[EU]=I U', '[E]=E',
  ],
  F: ['[FUL]=FF U nn', '[F]=FF'],
  G: [
    '[GIV]=kk I FF', ' [G]I^=kk', '[GE]T=kk E', 'SU[GGES]=kk kk E SS',
    '[GG]=kk', ' B#[G]=kk', '[G]+=kk', '[GREAT]=kk RR E DD',
    '#[GH]=', '[G]=kk',
  ],
  H: [
    ' [HAV]=I aa FF', ' [HERE]=I I RR', ' [HOUR]=aa E', '[HOW]=I aa',
    '[H]#=I', '[H]=',
  ],
  I: [
    ' [IN]=I nn', ' [I] =aa', '[IN]D=aa nn', '[IER]=I E',
    '#:R[IED] =I DD', '[IED] =aa DD', '[IEN]=I E nn', '[IE]T=aa E',
    ' :[I]%=aa', '[I]%=I', '[IE]=I', '[I]^+:#=I', '[IR]#=aa RR',
    '[IZ]%=aa SS', '[IS]%=aa SS', '[I]D%=aa', '+^[I]^+=I',
    '[I]T%=aa', '#^:[I]^+=I', '[I]^+=aa', '[IR]=E', '[IGH]=aa',
    '[ILD]=aa nn DD', '[IGN] =aa nn', '[IGN]^=aa nn', '[IGN]%=aa nn',
    '[IQUE]=I kk', '[I]=I',
  ],
  J: ['[J]=kk'],
  K: [' [K]N=', '[K]=kk'],
  L: ['[LO]C#=nn O', 'L[L]=', '#^:[L]%=aa nn', '[LEAD]=nn I DD', '[L]=nn'],
  M: ['[MOV]=PP U FF', '[M]=PP'],
  N: [
    'E[NG]+=nn kk', '[NG]R=nn kk', '[NG]#=nn kk', '[NGL]%=nn kk aa nn',
    '[NG]=nn', '[NK]=nn kk', ' [NOW] =nn aa', '[N]=nn',
  ],
  O: [
    '[OF] =aa FF', '[OROUGH]=E O', '#:[OR] =E', '#:[ORS] =E SS',
    '[OR]=aa RR', ' [ONE]=FF aa nn', '[OW]=O', ' [OVER]=O FF E',
    '[OV]=aa FF', '[O]^%=O', '[O]^EN=O', '[O]^I#=O', '[OL]D=O nn',
    '[OUGHT]=aa DD', '[OUGH]=aa FF', ' [OU]=aa', 'H[OU]S#=aa',
    '[OUS]=aa SS', '[OUR]=aa RR', '[OULD]=U DD', '^[OU]^L=aa',
    '[OUP]=U O', '[OU]=aa', '[OY]=O', '[OING]=O I nn', '[OI]=O',
    '[OOR]=aa RR', '[OOK]=U kk', '[OOD]=U DD', '[OO]=U', '[O]E=O',
    '[O] =O', '[OA]=O', ' [ONLY]=O nn nn I', ' [ONCE]=FF aa nn SS',
    "[ON'T]=O nn DD", 'C[O]N=aa', '[O]NG=aa', ' ^:[O]N=aa',
    'I[ON]=aa nn', '#:[ON] =aa nn', '#^[ON]=aa nn', '[O]ST =O',
    '[OF]^=aa FF', '[OTHER]=aa TH E', '[OSS] =aa SS', '#^:[OM]=aa PP',
    '[O]=aa',
  ],
  P: ['[PH]=FF', '[PEOP]=PP I PP', '[POW]=PP aa', '[PUT] =PP U DD', '[P]=PP'],
  Q: ['[QUAR]=kk FF aa RR', '[QU]=kk FF', '[Q]=kk'],
  R: [' [RE]^#=RR I', '[R]=RR'],
  S: [
    '[SH]=SS', '#[SION]=SS aa nn', '[SOME]=SS aa PP', '#[SUR]#=SS E',
    '[SUR]#=SS E', '#[SU]#=SS U', '#[SSU]#=SS U', '#[SED] =SS DD',
    '#[S]#=SS', '[SAID]=SS E DD', '^[SION]=SS aa nn', '[S]S=',
    '.[S] =SS', '#:.E[S] =SS', '#^:##[S] =SS', '#^:#[S] =SS',
    'U[S] =SS', ' :#[S] =SS', ' [SCH]=SS kk', '[S]C+=',
    '#[SM]=SS PP', "#[SN]'=SS aa nn", '[S]=SS',
  ],
  T: [
    ' [THE] =TH aa', '[TO] =DD U', '[THAT] =TH aa DD', ' [THIS] =TH I SS',
    ' [THEY]=TH E', ' [THERE]=TH E RR', '[THER]=TH E', '[THEIR]=TH E RR',
    ' [THAN] =TH aa nn', ' [THEM] =TH E PP', '[THESE] =TH I SS',
    ' [THEN]=TH E nn', '[THROUGH]=TH RR U', '[THOSE]=TH O SS',
    '[THOUGH] =TH O', ' [THUS]=TH aa SS', '[TH]=TH', '#:[TED] =DD I DD',
    'S[TI]#N=CH', '[TI]O=SS', '[TI]A=SS', '[TIEN]=SS aa nn',
    '[TUR]#=CH E', '[TU]A=CH U', ' [TWO]=DD U', '[T]=DD',
  ],
  U: [
    ' [UN]I=I U nn', ' [UN]=aa nn', ' [UPON]=aa PP aa nn',
    '@[UR]#=U RR', '[UR]#=I U RR', '[UR]=E', '[U]^ =aa',
    '[U]^^=aa', '[UY]=aa', ' G[U]#=', 'G[U]%=', 'G[U]#=FF',
    '#N[U]=I U', '@[U]=I', '[U]=I U',
  ],
  V: ['[VIEW]=FF I U', '[V]=FF'],
  W: [
    ' [WERE]=FF E', '[WA]S=FF aa', '[WA]T=FF aa', '[WHERE]=FF E RR',
    '[WHAT]=FF aa DD', '[WHOL]=I O nn', '[WHO]=I U', '[WH]=FF',
    '[WAR]=FF aa RR', '[WOR]^=FF E', '[WR]=RR', '[W]=FF',
  ],
  X: [' [X]=SS', '[X]=kk SS'],
  Y: [
    '[YOUNG]=I aa nn', ' [YOU]=I U', ' [YES]=I E SS', ' [Y]=I',
    '#^:[Y] =I', '#^:[Y]I=I', ' :[Y] =aa', ' :[Y]#=aa',
    ' :[Y]^+:#=I', ' :[Y]^#=I', '[Y]=I',
  ],
  Z: ['[Z]=SS'],
};

const OPS: Record<string, string> = {
  '#': '[AEIOUY]+',
  '.': '[BDVGJLMNRWZ]',
  '%': '(?:ER|E|ES|ED|ING|ELY)',
  '&': '(?:[SCGZXJ]|CH|SH)',
  '@': '(?:[TSRDLZNJ]|TH|CH|SH)',
  '^': '[BCDFGHJKLMNPQRSTVWXZ]',
  '+': '[EIY]',
  ':': '[BCDFGHJKLMNPQRSTVWXZ]*',
  ' ': '\\b',
};

const VISEME_DURATIONS: Record<string, number> = {
  aa: 0.95,
  E: 0.9,
  I: 0.92,
  O: 0.96,
  U: 0.95,
  PP: 1.08,
  SS: 1.2,
  TH: 1.0,
  DD: 1.05,
  FF: 1.0,
  kk: 1.15,
  CH: 1.1,
  nn: 0.88,
  RR: 0.88,
  sil: 1.0,
};

const PAUSE_DURATIONS: Record<string, number> = {
  ' ': 0.55,
  ',': 2.1,
  '.': 2.6,
  '!': 2.6,
  '?': 2.6,
  ';': 2.2,
  ':': 2.0,
  '-': 0.9,
  '—': 2.0,
  '–': 1.6,
  '…': 2.5,
};

const DIGIT_WORDS: Record<string, string> = {
  '0': 'zero',
  '1': 'one',
  '2': 'two',
  '3': 'three',
  '4': 'four',
  '5': 'five',
  '6': 'six',
  '7': 'seven',
  '8': 'eight',
  '9': 'nine',
};

const TEEN_WORDS: Record<string, string> = {
  '10': 'ten',
  '11': 'eleven',
  '12': 'twelve',
  '13': 'thirteen',
  '14': 'fourteen',
  '15': 'fifteen',
  '16': 'sixteen',
  '17': 'seventeen',
  '18': 'eighteen',
  '19': 'nineteen',
};

const TENS_WORDS: Record<string, string> = {
  '2': 'twenty',
  '3': 'thirty',
  '4': 'forty',
  '5': 'fifty',
  '6': 'sixty',
  '7': 'seventy',
  '8': 'eighty',
  '9': 'ninety',
};

function expandSpokenNumbers(text: string): string {
  return text
    .replace(/\$(\d{1,2})\b/g, '$1 dollars')
    .replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h: string, m: string) =>
      m === '00' ? h : `${h} ${m.startsWith('0') ? `oh ${m[1]}` : m}`
    )
    .replace(/\b(\d{1,2})\b/g, (raw) => {
      if (TEEN_WORDS[raw]) return TEEN_WORDS[raw]!;
      if (raw.length === 1) return DIGIT_WORDS[raw] ?? raw;
      const tens = TENS_WORDS[raw[0]!];
      const ones = raw[1] === '0' ? '' : ` ${DIGIT_WORDS[raw[1]!] ?? ''}`;
      return tens ? `${tens}${ones}` : raw;
    })
    .replace(/\d/g, (d) => ` ${DIGIT_WORDS[d] ?? ''} `);
}

const VALID_SET = new Set<string>(OCULUS_VISEME_KEYS);

let compiledRulesCache: Record<string, CompiledRule[]> | null = null;

function getCompiledRules(): Record<string, CompiledRule[]> {
  if (compiledRulesCache) return compiledRulesCache;
  const out: Record<string, CompiledRule[]> = {};
  for (const [letter, rules] of Object.entries(RAW_RULES)) {
    out[letter] = rules.map((rule) => {
      const posL = rule.indexOf('[');
      const posR = rule.indexOf(']');
      const posE = rule.indexOf('=');
      const strLeft = rule.substring(0, posL);
      const strLetters = rule.substring(posL + 1, posR);
      const strRight = rule.substring(posR + 1, posE);
      const strVisemes = rule.substring(posE + 1);

      let exp = '';
      exp += [...strLeft].map((x) => OPS[x] || x).join('');
      const ctxLetters = [...strLetters];
      if (ctxLetters[0]) ctxLetters[0] = ctxLetters[0].toLowerCase();
      exp += ctxLetters.join('');
      exp += [...strRight].map((x) => OPS[x] || x).join('');

      const visemes = strVisemes
        .split(' ')
        .filter((v): v is OculusViseme => VALID_SET.has(v));

      return {
        regex: new RegExp(exp),
        move: Math.max(1, ctxLetters.length),
        visemes,
      };
    });
  }
  compiledRulesCache = out;
  return out;
}

export interface VisemeEvent {
  viseme: OculusViseme;
  /** Normalized start [0..1] across the spoken turn */
  start: number;
  /** Normalized end [0..1] across the spoken turn */
  end: number;
}

export interface VisemeTimeline {
  events: VisemeEvent[];
  estimatedDurationSec: number;
}

export function buildVisemeTimeline(rawText: string): VisemeTimeline {
  const rules = getCompiledRules();
  const clean = expandSpokenNumbers(rawText)
    .replace(/\.\.\./g, '…')
    .replace(/["“”‘’_*#()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean) {
    return { events: [], estimatedDurationSec: 1.2 };
  }

  const upper = clean.toUpperCase();
  const chars = [...upper];
  let idx = 0;
  let t = 0;
  const rawEvents: Array<{ viseme: OculusViseme; tStart: number; dur: number }> = [];

  while (idx < chars.length) {
    const c = chars[idx]!;
    const ruleset = rules[c];
    if (ruleset) {
      let matched = false;
      const probe = upper.substring(0, idx) + c.toLowerCase() + upper.substring(idx + 1);
      for (let r = 0; r < ruleset.length; r++) {
        const rule = ruleset[r]!;
        if (rule.regex.test(probe)) {
          for (const viseme of rule.visemes) {
            const baseDur = VISEME_DURATIONS[viseme] ?? 1.0;
            const prev = rawEvents[rawEvents.length - 1];
            if (prev && prev.viseme === viseme && Math.abs(prev.tStart + prev.dur - t) < 0.05) {
              const extra = 0.7 * baseDur;
              prev.dur += extra;
              t += extra;
            } else {
              rawEvents.push({ viseme, tStart: t, dur: baseDur });
              t += baseDur;
            }
          }
          idx += rule.move;
          matched = true;
          break;
        }
      }
      if (!matched) {
        idx += 1;
      }
    } else {
      const pause = PAUSE_DURATIONS[c] ?? 0;
      if (pause >= 1.5) {
        rawEvents.push({ viseme: 'sil', tStart: t, dur: pause });
      }
      t += pause;
      idx += 1;
    }
  }

  const totalT = Math.max(1, t);
  const wordsCount = clean.split(/\s+/).filter(Boolean).length;
  const estimatedDurationSec = Math.max(1.15, wordsCount * 0.36 + 0.35);

  const events: VisemeEvent[] = rawEvents.map((e) => ({
    viseme: e.viseme,
    start: e.tStart / totalT,
    end: (e.tStart + e.dur) / totalT,
  }));

  return { events, estimatedDurationSec };
}

/**
 * Evaluates smooth Oculus viseme blend weights at normalized turn progress `u` in [0..1].
 */
export function sampleVisemeWeights(
  timeline: VisemeTimeline,
  u: number,
  outWeights: Record<OculusViseme, number>
): number {
  for (const k of OCULUS_VISEME_KEYS) {
    outWeights[k] = 0;
  }
  if (timeline.events.length === 0 || u < 0 || u > 1) {
    return 0;
  }

  // Recorded audio clips carry ~3% leading & ~4% trailing silence padding;
  // map active speech cleanly onto [0.025 .. 0.965] so lips close right as the last syllable ends.
  if (u < 0.02 || u > 0.975) {
    return 0;
  }
  const mappedU = Math.min(1, Math.max(0, (u - 0.025) / 0.94));

  let jawOpen = 0;
  for (let i = 0; i < timeline.events.length; i++) {
    const ev = timeline.events[i]!;
    const span = Math.max(0.008, ev.end - ev.start);
    const pad = span * 0.42;
    if (mappedU < ev.start - pad || mappedU > ev.end + pad) continue;

    const center = (ev.start + ev.end) * 0.5;
    const half = span * 0.5 + pad;
    const dist = Math.abs(mappedU - center) / half;
    if (dist >= 1) continue;

    // Smooth cosine bell so neighboring phonemes co-articulate naturally
    const w = 0.5 * (1 + Math.cos(Math.PI * dist));
    if (ev.viseme !== 'sil') {
      const scaled = w * 0.74;
      if (scaled > outWeights[ev.viseme]) {
        outWeights[ev.viseme] = scaled;
      }
      jawOpen = Math.max(jawOpen, w * VISEME_JAW_OPEN[ev.viseme]);
    }
  }

  return jawOpen;
}
