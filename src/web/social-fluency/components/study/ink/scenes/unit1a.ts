import { INF, type StagingSpec } from '../types';

export const UNIT1A_STAGINGS: Record<string, StagingSpec> = {
  'l1-conv-1': {
    id: 'l1-conv-1',
    blockId: 'l1-conv-1',
    room: 'lift',
    cast: ['neighbor', 'sakura'],
    atlases: ['ted-lift', 'ted-pair', 'ted-sakura', 'ted-sakura-extra'],
    turns: {
      1: {
        shot: 'wide',
        base: ['wait', 'listen'],
        posesR: [[0, .24, 'stride'], [.24, .48, 'turn']],
        eyesR: [[.48, .59, 'blink'], [.59, INF, 'left']],
        eyesL: [[.79, .91, 'blink']],
      },
      2: {
        shot: 'near',
        base: ['wait', 'listen'],
        posesR: [[1.54, 2.42, 'soften']],
        eyesR: [[.92, 1.06, 'blink']],
        eyesL: [[1.29, 1.42, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['wait', 'listen'],
        posesL: [[1.10, 2.34, 'explain']],
        eyesL: [[.96, 1.09, 'blink']],
        eyesR: [[1.44, 1.94, 'down'], [1.94, 2.05, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['wait', 'listen'],
        posesR: [[.20, 1.16, 'warm']],
        eyesR: [[1.22, 1.35, 'blink']],
        eyesL: [[1.62, 1.75, 'blink'], [1.96, INF, 'up']],
        liftArrivingAfter: 1.96,
      },
    },
  },

  'l1-conv-2': {
    id: 'l1-conv-2',
    blockId: 'l1-conv-2',
    room: 'cafe',
    cast: ['emma', 'sakura'],
    atlases: ['ted-cafe', 'ted-pair', 'ted-emma', 'ted-sakura', 'ted-sakura-extra', 'ted-sakura-coffee'],
    turns: {
      1: {
        shot: 'wide',
        base: ['pocket', 'sakura_stand_coffee_hold'],
        posesL: [[0, .28, 'wave'], [.28, .62, 'pass'], [1.52, INF, 'ask']],
        posesR: [[0, .36, 'queue'], [.36, INF, 'sakura_stand_coffee_hold']],
        eyesR: [[.28, .36, 'left'], [.36, .46, 'blink'], [1.57, 1.72, 'blink']],
        eyesL: [[.64, .77, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['pocket', 'sakura_stand_coffee_hold'],
        posesR: [[.42, 1.45, 'sakura_stand_coffee_show']],
        posesL: [[2.42, 3.30, 'lean']],
        eyesL: [[1.63, 1.78, 'blink'], [2.65, 3.04, 'down']],
        eyesR: [[2.10, 2.23, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['pocket', 'sakura_stand_coffee_hold'],
        posesL: [[1.64, 2.20, 'busy'], [2.62, INF, 'ask']],
        eyesR: [[.89, 1.03, 'blink'], [2.40, 2.54, 'blink']],
        eyesL: [[1.29, 1.64, 'down']],
      },
      4: {
        shot: 'two',
        base: ['pocket', 'sakura_stand_coffee_hold'],
        posesL: [[2.74, INF, 'lean']],
        posesR: [[.55, 2.45, 'sakura_stand_coffee_show']],
        eyesR: [[1.31, 2.11, 'right'], [2.29, 2.43, 'blink']],
        eyesL: [[1.78, 2.20, 'down'], [2.63, 2.77, 'blink']],
      },
    },
  },

  'l1-conv-2:seated': {
    id: 'l1-conv-2:seated',
    blockId: 'l1-conv-2',
    room: 'seated',
    cast: ['emma', 'sakura'],
    atlases: ['ted-cafe', 'ted-pair', 'ted-emma', 'ted-sakura-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['lean', 'rest'],
        posesL: [[0, .28, 'wave'], [.28, .62, 'pass']],
        posesR: [[0, .38, 'think'], [.38, .88, 'offer']],
        eyesR: [[.38, .47, 'blink'], [1.57, 1.72, 'blink']],
        eyesL: [[.63, .76, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['lean', 'rest'],
        posesR: [[.48, 1.18, 'offer'], [3.30, INF, 'offer']],
        eyesL: [[1.63, 1.78, 'blink'], [2.65, 3.04, 'down']],
        eyesR: [[2.10, 2.23, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['lean', 'rest'],
        posesL: [[1.65, 2.19, 'busy'], [2.64, INF, 'ask']],
        posesR: [[2.84, INF, 'sakura_reach']],
        eyesR: [[.89, 1.03, 'blink'], [2.40, 2.54, 'blink'], [2.84, INF, 'down']],
        eyesL: [[1.29, 1.65, 'down']],
      },
      4: {
        shot: 'two',
        base: ['lean', 'cup'],
        posesR: [[0, .24, 'sakura_reach'], [.24, INF, 'cup']],
        eyesR: [[0, .24, 'down'], [1.31, 2.11, 'down'], [2.29, 2.43, 'blink']],
        eyesL: [[1.78, 2.20, 'down'], [2.63, 2.77, 'blink']],
      },
    },
  },

  // 1. l111-conv-2 — Café counter, Emma (left) & Sakura (right).
  // Deadpan behind-the-ear cringe hesitation about Emma's sci-fi show recommendation.
  'l111-conv-2': {
    id: 'l111-conv-2',
    blockId: 'l111-conv-2',
    room: 'cafe',
    cast: ['emma', 'sakura'],
    atlases: ['ted-cafe', 'ted-emma', 'ted-sakura', 'ted-sakura-extra'],
    turns: {
      1: {
        shot: 'wide',
        base: ['pocket', 'listen'],
        reducedBase: ['ask', 'hesitate'],
        posesL: [[.24, 2.22, 'lean'], [2.22, INF, 'ask']],
        posesR: [[1.74, INF, 'hesitate']],
        eyesL: [[1.10, 1.23, 'blink'], [1.95, 2.22, 'right'], [3.45, 3.58, 'blink']],
        eyesR: [[.82, .95, 'blink'], [1.74, 2.52, 'down'], [2.52, 2.65, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['pocket', 'hesitate'],
        reducedBase: ['lean', 'sheepish'],
        posesR: [[.42, 2.30, 'soften'], [2.30, INF, 'sheepish']],
        posesL: [[2.46, INF, 'lean']],
        eyesR: [[1.32, 1.45, 'blink'], [2.30, 2.86, 'down'], [3.22, 3.35, 'blink']],
        eyesL: [[1.04, 1.17, 'blink'], [2.62, 2.75, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['pocket', 'sheepish'],
        reducedBase: ['ask', 'listen'],
        posesL: [[.32, 1.16, 'busy'], [1.16, INF, 'ask']],
        posesR: [[1.12, 2.46, 'listen'], [2.46, INF, 'warm']],
        eyesL: [[2.02, 2.15, 'blink']],
        eyesR: [[.96, 1.10, 'blink'], [2.32, 2.45, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['pocket', 'listen'],
        posesR: [[.22, .94, 'warm'], [.94, 2.42, 'soften'], [2.42, INF, 'sheepish']],
        posesL: [[1.35, 2.75, 'lean']],
        eyesR: [[1.66, 1.79, 'blink']],
        eyesL: [[.88, 1.01, 'blink'], [2.52, 2.65, 'blink']],
      },
    },
  },

  // 2. l144-conv-2 — Seated lunch nook (warm ochre paper wash), Emma (left) & Sakura (right).
  'l144-conv-2': {
    id: 'l144-conv-2',
    blockId: 'l144-conv-2',
    room: 'lunch',
    cast: ['emma', 'sakura'],
    atlases: ['ted-nook', 'ted-emma-seat', 'ted-sakura-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['emma_seat_listen', 'rest'],
        reducedBase: ['emma_seat_ask', 'offer'],
        posesL: [[.28, INF, 'emma_seat_ask']],
        posesR: [[1.76, INF, 'offer']],
        eyesL: [[1.28, 1.41, 'blink']],
        eyesR: [[.78, .91, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['emma_seat_listen', 'offer'],
        reducedBase: ['emma_seat_cup', 'offer'],
        posesR: [[0, 1.15, 'rest'], [1.15, INF, 'offer']],
        posesL: [[1.24, INF, 'emma_seat_cup']],
        eyesR: [[1.22, 1.35, 'blink'], [2.48, 2.61, 'blink']],
        eyesL: [[1.10, 1.23, 'down'], [1.96, 2.09, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['emma_seat_cup', 'rest'],
        reducedBase: ['emma_seat_ask', 'sakura_reach'],
        posesL: [[0, 1.56, 'emma_seat_cup'], [1.56, INF, 'emma_seat_ask']],
        posesR: [[0, .82, 'offer'], [3.88, INF, 'sakura_reach']],
        eyesL: [[1.42, 1.56, 'down'], [2.95, 3.08, 'blink']],
        eyesR: [[1.14, 1.27, 'blink'], [2.72, 2.85, 'blink'], [3.88, INF, 'down']],
      },
      4: {
        shot: 'two',
        base: ['emma_seat_listen', 'cup'],
        posesR: [[0, .24, 'sakura_reach'], [.24, INF, 'cup']],
        eyesR: [[0, .24, 'down'], [1.38, 1.51, 'blink']],
        eyesL: [[1.05, 1.18, 'blink'], [2.76, 2.89, 'blink']],
      },
    },
  },

  // 3. l9-conv-2 — Café table (soft dusty terracotta-rose wash), Jisoo (left) & Emma (right).
  'l9-conv-2': {
    id: 'l9-conv-2',
    blockId: 'l9-conv-2',
    room: 'grocery',
    cast: ['jisoo', 'emma'],
    atlases: ['ted-nook', 'ted-jisoo', 'ted-emma-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['jisoo_apologize', 'emma_seat_left_reassure'],
        posesL: [[0, 1.18, 'jisoo_bag_bump'], [1.18, INF, 'jisoo_apologize']],
        posesR: [[0, 1.32, 'emma_seat_left_listen'], [1.32, INF, 'emma_seat_left_reassure']],
        eyesL: [[1.06, 1.18, 'blink'], [2.75, 3.45, 'down']],
        eyesR: [[.44, 1.14, 'down'], [1.14, 1.27, 'blink'], [2.62, 2.75, 'blink']],
        glassBumped: [.36, 1.18],
      },
      2: {
        shot: 'two',
        base: ['jisoo_listen', 'emma_seat_left_reassure'],
        posesL: [[0, 1.06, 'jisoo_apologize'], [1.06, INF, 'jisoo_listen']],
        posesR: [[0, 2.18, 'emma_seat_left_reassure'], [2.18, INF, 'emma_seat_left_listen']],
        eyesR: [[1.32, 1.45, 'blink'], [2.22, 2.74, 'down']],
        eyesL: [[.94, 1.07, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['jisoo_yield', 'emma_seat_left_listen'],
        posesL: [[0, .94, 'jisoo_listen'], [.94, INF, 'jisoo_yield']],
        posesR: [[.96, 1.56, 'emma_seat_left_reassure']],
        listenerMouth: [[1.04, 1.34, 'EH']],
        eyesL: [[.68, .81, 'blink'], [1.52, 1.64, 'blink']],
        eyesR: [[.84, .96, 'blink'], [1.56, 1.69, 'blink'], [2.95, 3.08, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['jisoo_listen', 'emma_seat_left_reassure'],
        posesL: [[0, .62, 'jisoo_yield'], [.62, INF, 'jisoo_listen']],
        eyesR: [[1.08, 1.21, 'blink']],
        eyesL: [[1.42, 1.55, 'blink']],
      },
    },
  },

  // 4. l126-conv-1 — Café table (cool dusty blue-sage wash) over iced lattes, Emma (left) & Wei (right).
  'l126-conv-1': {
    id: 'l126-conv-1',
    blockId: 'l126-conv-1',
    room: 'iced',
    cast: ['emma', 'wei'],
    atlases: ['ted-nook', 'ted-emma-seat', 'ted-wei', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['emma_seat_listen', 'wei_listen'],
        reducedBase: ['emma_seat_ask', 'wei_listen'],
        posesL: [[.24, 2.32, 'emma_seat_ask'], [2.32, 3.10, 'emma_seat_listen'], [3.10, INF, 'emma_seat_ask']],
        eyesL: [[1.44, 1.57, 'blink'], [2.52, 2.95, 'down'], [3.92, 4.05, 'blink']],
        eyesR: [[1.08, 1.21, 'blink'], [3.52, 4.18, 'down'], [4.18, 4.31, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['emma_seat_listen', 'wei_wraps'],
        reducedBase: ['emma_seat_listen', 'wei_good_news'],
        posesR: [[0, .24, 'wei_listen'], [.24, 2.50, 'wei_wraps'], [2.50, INF, 'wei_good_news']],
        posesL: [[2.96, INF, 'emma_seat_ask']],
        eyesR: [[1.28, 1.41, 'blink'], [2.04, 2.38, 'down']],
        eyesL: [[.92, 1.05, 'blink'], [2.82, 2.95, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['emma_seat_listen', 'wei_listen'],
        reducedBase: ['emma_seat_ask', 'wei_listen'],
        posesL: [[0, 1.82, 'emma_seat_ask'], [1.82, 2.12, 'emma_seat_listen'], [2.12, 3.55, 'emma_seat_ask']],
        posesR: [[0, 1.15, 'wei_good_news'], [1.15, INF, 'wei_listen']],
        eyesL: [[1.68, 1.81, 'blink'], [3.22, 3.35, 'blink']],
        eyesR: [[1.02, 1.15, 'blink'], [2.58, 2.71, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['emma_seat_listen', 'wei_good_news'],
        posesR: [[0, 1.56, 'wei_appreciate'], [1.56, INF, 'wei_good_news']],
        eyesR: [[0, .72, 'down'], [1.42, 1.55, 'blink'], [2.86, 2.99, 'blink']],
        eyesL: [[1.14, 1.27, 'blink'], [2.62, 2.75, 'blink']],
      },
    },
  },

  // 5. l145-conv-1 — Wednesday dinner (warm evening wash), Sam (left) & Raju (right).
  // Raju blanks mid-sentence on "guarantor"; Sam snaps onto the word with an instant light-bulb cue.
  'l145-conv-1': {
    id: 'l145-conv-1',
    blockId: 'l145-conv-1',
    room: 'dinner',
    cast: ['sam', 'raju'],
    atlases: ['ted-nook', 'ted-sam-seat', 'ted-raju-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_seat_listen', 'raju_seat_listen'],
        reducedBase: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[.32, INF, 'sam_seat_ask']],
        eyesL: [[1.50, 1.63, 'blink']],
        eyesR: [[1.05, 1.18, 'blink'], [2.25, 2.75, 'down']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_seat_listen', 'raju_seat_search'],
        reducedBase: ['sam_seat_listen', 'raju_seat_search'],
        posesR: [[0, .72, 'raju_seat_explain'], [.72, 3.10, 'raju_seat_search'], [3.10, INF, 'raju_seat_snap']],
        posesL: [[4.08, INF, 'sam_seat_realize']],
        eyesR: [[.92, 2.38, 'up'], [2.38, 2.51, 'blink'], [3.70, 3.83, 'blink']],
        eyesL: [[1.40, 1.53, 'blink'], [3.40, 3.53, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_seat_reassure', 'raju_seat_listen'],
        reducedBase: ['sam_seat_realize', 'raju_seat_snap'],
        posesL: [[0, 1.76, 'sam_seat_realize'], [1.76, INF, 'sam_seat_reassure']],
        posesR: [[1.10, 2.60, 'raju_seat_snap']],
        eyesL: [[1.62, 1.75, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[.96, 1.09, 'blink'], [2.62, 2.75, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_seat_listen', 'raju_seat_explain'],
        reducedBase: ['sam_seat_reassure', 'raju_seat_explain'],
        posesR: [[0, 2.18, 'raju_seat_snap'], [2.18, INF, 'raju_seat_explain']],
        posesL: [[3.55, INF, 'sam_seat_reassure']],
        eyesR: [[1.55, 1.68, 'blink'], [3.85, 3.98, 'blink']],
        eyesL: [[1.20, 1.33, 'blink'], [3.20, 3.33, 'blink']],
      },
    },
  },

  // 6. l145-conv-2 — Thursday morning office session (ted-office plate + rectangular conference table with laptops).
  'l145-conv-2': {
    id: 'l145-conv-2',
    blockId: 'l145-conv-2',
    room: 'office',
    cast: ['sam', 'raju'],
    atlases: ['ted-office', 'ted-sam-seat', 'ted-raju-seat', 'ted-work-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_seat_listen', 'raju_seat_listen'],
        reducedBase: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[.28, INF, 'sam_seat_ask']],
        eyesL: [[1.45, 1.58, 'blink']],
        eyesR: [[1.10, 1.23, 'blink'], [2.60, 3.15, 'up']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_seat_listen', 'raju_seat_search'],
        reducedBase: ['sam_seat_listen', 'raju_seat_search'],
        posesR: [[0, 2.48, 'raju_seat_search'], [2.48, INF, 'raju_seat_snap']],
        posesL: [[4.15, INF, 'sam_seat_realize']],
        eyesR: [[.45, 1.38, 'up'], [1.95, 2.08, 'blink'], [3.60, 3.73, 'blink']],
        eyesL: [[1.32, 1.45, 'blink'], [3.25, 3.38, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_seat_reassure', 'raju_seat_listen'],
        reducedBase: ['sam_seat_realize', 'raju_seat_explain'],
        posesL: [[0, 2.95, 'sam_seat_realize'], [2.95, INF, 'sam_seat_reassure']],
        posesR: [[3.65, INF, 'raju_seat_explain']],
        eyesL: [[2.45, 2.58, 'blink'], [4.40, 4.53, 'blink']],
        eyesR: [[1.35, 1.48, 'blink'], [3.50, 3.63, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_seat_listen', 'raju_seat_explain'],
        reducedBase: ['sam_seat_reassure', 'raju_seat_explain'],
        posesR: [[0, 1.75, 'raju_seat_snap'], [1.75, INF, 'raju_seat_explain']],
        posesL: [[2.05, INF, 'sam_seat_reassure']],
        eyesR: [[1.32, 1.45, 'blink'], [3.10, 3.23, 'blink']],
        eyesL: [[1.08, 1.21, 'blink'], [2.85, 2.98, 'blink']],
      },
    },
  },

  // 7. l134-conv-2 — One year later over iced coffee at a sunny corner café, Sam (left) & Raju (right).
  'l134-conv-2': {
    id: 'l134-conv-2',
    blockId: 'l134-conv-2',
    room: 'iced',
    cast: ['sam', 'raju'],
    atlases: ['ted-nook', 'ted-sam-seat', 'ted-raju-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[0, 1.78, 'sam_seat_realize'], [1.78, INF, 'sam_seat_ask']],
        eyesL: [[1.52, 1.65, 'blink']],
        eyesR: [[1.08, 1.21, 'blink'], [2.65, 2.78, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_seat_listen', 'raju_seat_snap'],
        posesR: [[0, 2.08, 'raju_seat_explain'], [2.08, INF, 'raju_seat_snap']],
        posesL: [[2.75, INF, 'sam_seat_reassure']],
        eyesR: [[.72, 1.42, 'down'], [1.92, 2.05, 'blink'], [3.45, 3.58, 'blink']],
        eyesL: [[1.28, 1.41, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[0, .28, 'sam_seat_listen'], [.28, INF, 'sam_seat_ask']],
        posesR: [[2.42, INF, 'raju_seat_search']],
        eyesL: [[1.48, 1.61, 'blink']],
        eyesR: [[1.15, 1.28, 'blink'], [2.52, 2.95, 'down']],
      },
      4: {
        shot: 'two',
        base: ['sam_seat_listen', 'raju_seat_explain'],
        posesR: [[0, 1.85, 'raju_seat_snap'], [1.85, INF, 'raju_seat_explain']],
        posesL: [[2.85, INF, 'sam_seat_reassure']],
        eyesR: [[1.40, 1.53, 'blink'], [3.45, 3.58, 'blink']],
        eyesL: [[1.12, 1.25, 'blink'], [3.10, 3.23, 'blink']],
      },
    },
  },

  // 8. l35-conv-1 — Saturday morning coffee shop by the window, Sam (left) & Raju (right).
  'l35-conv-1': {
    id: 'l35-conv-1',
    blockId: 'l35-conv-1',
    room: 'coffee',
    cast: ['sam', 'raju'],
    atlases: ['ted-nook', 'ted-sam-seat', 'ted-raju-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_seat_listen', 'raju_seat_listen'],
        reducedBase: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[.28, INF, 'sam_seat_ask']],
        eyesL: [[1.22, 1.35, 'blink']],
        eyesR: [[.92, 1.05, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_seat_listen', 'raju_seat_explain'],
        posesR: [[0, 1.65, 'raju_seat_snap'], [1.65, INF, 'raju_seat_explain']],
        posesL: [[2.32, INF, 'sam_seat_realize']],
        eyesR: [[1.35, 1.48, 'blink'], [2.75, 2.88, 'blink']],
        eyesL: [[1.12, 1.25, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[0, 2.05, 'sam_seat_realize'], [2.05, INF, 'sam_seat_ask']],
        eyesL: [[1.78, 1.91, 'blink'], [3.55, 3.68, 'blink']],
        eyesR: [[1.18, 1.31, 'blink'], [3.05, 3.18, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_seat_listen', 'raju_seat_explain'],
        posesR: [[0, 1.62, 'raju_seat_snap'], [1.62, INF, 'raju_seat_explain']],
        posesL: [[2.28, INF, 'sam_seat_reassure']],
        eyesR: [[1.25, 1.38, 'blink'], [2.88, 3.01, 'blink']],
        eyesL: [[1.05, 1.18, 'blink'], [2.62, 2.75, 'blink']],
      },
    },
  },

  // 9. l3-conv-1 — Morning coffee before work, Hannah (left) & Kenji (right).
  'l3-conv-1': {
    id: 'l3-conv-1',
    blockId: 'l3-conv-1',
    room: 'coffee',
    cast: ['hannah', 'kenji'],
    atlases: ['ted-nook', 'ted-hannah-seat', 'ted-kenji-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_seat_story', 'kenji_seat_listen'],
        posesL: [[0, .24, 'hannah_seat_listen'], [.24, INF, 'hannah_seat_story']],
        posesR: [[2.25, INF, 'kenji_seat_think']],
        eyesL: [[1.52, 1.65, 'blink'], [3.05, 3.18, 'blink']],
        eyesR: [[1.10, 1.23, 'blink'], [2.65, 2.78, 'blink']],
      },
      2: {
        shot: 'near',
        base: ['hannah_seat_listen', 'kenji_seat_explain'],
        posesR: [[0, 1.85, 'kenji_seat_think'], [1.85, INF, 'kenji_seat_explain']],
        eyesR: [[1.45, 1.58, 'blink']],
        eyesL: [[1.02, 1.15, 'blink'], [2.52, 2.65, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['hannah_seat_story', 'kenji_seat_listen'],
        posesL: [[0, 3.12, 'hannah_seat_story'], [3.12, INF, 'hannah_seat_reassure']],
        posesR: [[3.55, INF, 'kenji_seat_reassure']],
        eyesL: [[1.70, 1.83, 'blink'], [3.20, 3.55, 'down']],
        eyesR: [[1.28, 1.41, 'blink'], [2.85, 2.98, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['hannah_seat_ask', 'kenji_seat_explain'],
        posesR: [[0, 1.22, 'kenji_seat_reassure'], [1.22, INF, 'kenji_seat_explain']],
        posesL: [[0, 1.95, 'hannah_seat_listen'], [1.95, INF, 'hannah_seat_ask']],
        eyesR: [[1.15, 1.28, 'blink'], [2.55, 2.68, 'blink']],
        eyesL: [[1.05, 1.18, 'blink']],
      },
    },
  },

  // 9b. l3-conv-2 — Lunch break standing outside the office on a sunny sidewalk, Hannah (left) & Kenji (right).
  'l3-conv-2': {
    id: 'l3-conv-2',
    blockId: 'l3-conv-2',
    room: 'street',
    cast: ['hannah', 'kenji'],
    atlases: ['ted-street', 'ted-hannah-stand', 'ted-kenji-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_stand_ask', 'kenji_stand_listen'],
        posesL: [[0, .24, 'hannah_stand_listen'], [.24, INF, 'hannah_stand_ask']],
        posesR: [[1.65, INF, 'kenji_stand_think']],
        eyesL: [[1.12, 1.25, 'blink']],
        eyesR: [[.95, 1.08, 'blink'], [1.75, 2.25, 'up']],
      },
      2: {
        shot: 'closeup',
        base: ['hannah_stand_listen', 'kenji_stand_explain'],
        posesR: [[0, 2.15, 'kenji_stand_think'], [2.15, INF, 'kenji_stand_explain']],
        eyesR: [[.55, 1.55, 'up'], [1.95, 2.08, 'blink'], [3.45, 3.58, 'blink']],
        eyesL: [[1.32, 1.45, 'blink'], [2.95, 3.08, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['hannah_stand_hip', 'kenji_stand_think'],
        posesL: [[0, .28, 'hannah_stand_warm'], [.28, INF, 'hannah_stand_hip']],
        posesR: [[0, 1.65, 'kenji_stand_listen'], [1.65, INF, 'kenji_stand_think']],
        eyesL: [[1.35, 1.48, 'blink']],
        eyesR: [[1.12, 1.25, 'blink'], [2.15, 2.75, 'up']],
      },
      4: {
        shot: 'two',
        base: ['hannah_stand_warm', 'kenji_stand_explain'],
        posesR: [[0, 1.58, 'kenji_stand_think'], [1.58, INF, 'kenji_stand_explain']],
        posesL: [[0, 2.15, 'hannah_stand_listen'], [2.15, INF, 'hannah_stand_warm']],
        eyesR: [[.45, 1.35, 'up'], [1.50, 1.63, 'blink'], [3.35, 3.48, 'blink']],
        eyesL: [[1.28, 1.41, 'blink'], [2.95, 3.08, 'blink']],
      },
    },
  },

  // 10. l14-conv-2 — Mixed standing + seated! Hannah sits at her workstation desk while Kenji stops by standing with his mug.
  'l14-conv-2': {
    id: 'l14-conv-2',
    blockId: 'l14-conv-2',
    room: 'desk',
    cast: ['hannah', 'kenji'],
    atlases: ['ted-office', 'ted-hannah-seat', 'ted-kenji-stand', 'ted-work-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_seat_ask', 'kenji_stand_mug'],
        posesL: [[0, .32, 'hannah_seat_listen'], [.32, INF, 'hannah_seat_ask']],
        eyesL: [[1.28, 1.41, 'blink']],
        eyesR: [[.95, 1.08, 'blink'], [1.50, 2.10, 'down']],
      },
      2: {
        shot: 'near',
        base: ['hannah_seat_listen', 'kenji_stand_mug'],
        eyesR: [[1.35, 1.48, 'blink'], [2.85, 2.98, 'blink']],
        eyesL: [[1.12, 1.25, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['hannah_seat_reassure', 'kenji_stand_mug'],
        posesL: [[0, 3.65, 'hannah_seat_story'], [3.65, INF, 'hannah_seat_reassure']],
        eyesL: [[1.62, 1.75, 'blink'], [3.85, 4.30, 'down'], [5.15, 5.28, 'blink']],
        eyesR: [[1.40, 1.53, 'blink'], [3.40, 3.53, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['hannah_seat_reassure', 'kenji_stand_mug'],
        posesL: [[0, 1.25, 'hannah_seat_listen'], [1.25, INF, 'hannah_seat_reassure']],
        eyesR: [[1.15, 1.28, 'blink']],
        eyesL: [[1.05, 1.18, 'blink']],
      },
    },
  },

  // 11. l80-conv-2 — Syncing on presentation slides (rectangular work table with laptops), Hannah (left) & Kenji (right).
  'l80-conv-2': {
    id: 'l80-conv-2',
    blockId: 'l80-conv-2',
    room: 'campus_seat',
    cast: ['hannah', 'kenji'],
    atlases: ['ted-campus', 'ted-hannah-seat', 'ted-kenji-seat', 'ted-work-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_seat_listen', 'kenji_seat_explain'],
        posesR: [[0, .28, 'kenji_seat_listen'], [.28, INF, 'kenji_seat_explain']],
        eyesR: [[1.55, 1.68, 'blink']],
        eyesL: [[1.15, 1.28, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['hannah_seat_ask', 'kenji_seat_listen'],
        posesL: [[0, 2.25, 'hannah_seat_reassure'], [2.25, INF, 'hannah_seat_ask']],
        posesR: [[3.05, INF, 'kenji_seat_think']],
        eyesL: [[1.48, 1.61, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[1.20, 1.33, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['hannah_seat_listen', 'kenji_seat_explain'],
        posesR: [[0, 1.15, 'kenji_seat_think'], [1.15, INF, 'kenji_seat_explain']],
        eyesR: [[1.68, 1.81, 'blink'], [3.05, 3.18, 'blink']],
        eyesL: [[1.35, 1.48, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['hannah_seat_ask', 'kenji_seat_reassure'],
        posesL: [[0, 1.35, 'hannah_seat_reassure'], [1.35, INF, 'hannah_seat_ask']],
        posesR: [[0, 2.15, 'kenji_seat_listen'], [2.15, INF, 'kenji_seat_reassure']],
        eyesL: [[1.40, 1.53, 'blink'], [3.12, 3.25, 'blink']],
        eyesR: [[1.22, 1.35, 'blink']],
      },
    },
  },

  // 12. l102-conv-2 — Kenji hands off files to Hannah before leaving (rectangular work table with laptops).
  'l102-conv-2': {
    id: 'l102-conv-2',
    blockId: 'l102-conv-2',
    room: 'office',
    cast: ['kenji', 'hannah'],
    atlases: ['ted-office', 'ted-kenji-seat', 'ted-hannah-seat', 'ted-work-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['kenji_seat_right_explain', 'hannah_seat_left_listen'],
        posesL: [[0, .38, 'kenji_seat_right_listen'], [.38, INF, 'kenji_seat_right_explain']],
        posesR: [[3.60, INF, 'hannah_seat_left_reassure']],
        eyesL: [[1.95, 2.08, 'blink'], [4.20, 4.33, 'blink']],
        eyesR: [[1.40, 1.53, 'blink'], [3.50, 3.63, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['kenji_seat_right_listen', 'hannah_seat_left_ask'],
        posesR: [[0, 2.20, 'hannah_seat_left_reassure'], [2.20, INF, 'hannah_seat_left_ask']],
        posesL: [[4.30, INF, 'kenji_seat_right_reassure']],
        eyesR: [[1.55, 1.68, 'blink'], [4.05, 4.18, 'blink']],
        eyesL: [[1.30, 1.43, 'blink'], [3.40, 3.53, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['kenji_seat_right_explain', 'hannah_seat_left_listen'],
        posesL: [[0, 1.58, 'kenji_seat_right_reassure'], [1.58, INF, 'kenji_seat_right_explain']],
        eyesL: [[1.42, 1.55, 'blink']],
        eyesR: [[1.05, 1.18, 'blink'], [2.45, 2.58, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['kenji_seat_right_reassure', 'hannah_seat_left_ask'],
        posesR: [[0, 1.85, 'hannah_seat_left_reassure'], [1.85, INF, 'hannah_seat_left_ask']],
        posesL: [[0, 2.10, 'kenji_seat_right_listen'], [2.10, INF, 'kenji_seat_right_reassure']],
        eyesR: [[1.38, 1.51, 'blink'], [3.35, 3.48, 'blink']],
        eyesL: [[1.25, 1.38, 'blink']],
      },
    },
  },

  // 13. l113-conv-2 — Spotting rage-bait over lunch, Kenji (left) & Hannah (right).
  'l113-conv-2': {
    id: 'l113-conv-2',
    blockId: 'l113-conv-2',
    room: 'coffee',
    cast: ['kenji', 'hannah'],
    atlases: ['ted-nook', 'ted-kenji-seat', 'ted-hannah-seat', 'ted-props'],
    props: ['table_phone_center'],
    turns: {
      1: {
        shot: 'wide',
        base: ['kenji_seat_right_explain', 'hannah_seat_left_listen'],
        posesL: [[0, 1.55, 'kenji_seat_right_think'], [1.55, INF, 'kenji_seat_right_explain']],
        eyesL: [[1.32, 1.45, 'blink']],
        eyesR: [[1.05, 1.18, 'blink'], [2.35, 2.95, 'down']],
      },
      2: {
        shot: 'closeup',
        base: ['kenji_seat_right_listen', 'hannah_seat_left_ask'],
        posesR: [[0, 2.35, 'hannah_seat_left_story'], [2.35, INF, 'hannah_seat_left_ask']],
        posesL: [[2.50, INF, 'kenji_seat_right_think']],
        eyesR: [[.35, 1.05, 'down'], [1.55, 1.68, 'blink'], [3.25, 3.38, 'blink']],
        eyesL: [[1.28, 1.41, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['kenji_seat_right_explain', 'hannah_seat_left_listen'],
        posesL: [[0, 2.35, 'kenji_seat_right_think'], [2.35, INF, 'kenji_seat_right_explain']],
        eyesL: [[1.62, 1.75, 'blink'], [3.30, 3.43, 'blink']],
        eyesR: [[1.20, 1.33, 'blink'], [2.95, 3.08, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['kenji_seat_right_reassure', 'hannah_seat_left_story'],
        posesR: [[0, 1.85, 'hannah_seat_left_reassure'], [1.85, INF, 'hannah_seat_left_story']],
        posesL: [[0, 2.15, 'kenji_seat_right_listen'], [2.15, INF, 'kenji_seat_right_reassure']],
        eyesR: [[1.35, 1.48, 'blink'], [3.15, 3.28, 'blink']],
        eyesL: [[1.15, 1.28, 'blink']],
      },
    },
  },

  // 14. l135-conv-1 — Cozy evening ramen shop (ted-ramen plate + steaming ramen bowls & chopsticks), Hannah (left) & Kenji (right).
  'l135-conv-1': {
    id: 'l135-conv-1',
    blockId: 'l135-conv-1',
    room: 'ramen',
    cast: ['hannah', 'kenji'],
    atlases: ['ted-ramen', 'ted-hannah-seat', 'ted-kenji-seat', 'ted-work-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_seat_ask', 'kenji_seat_listen'],
        posesL: [[0, 2.10, 'hannah_seat_story'], [2.10, INF, 'hannah_seat_ask']],
        eyesL: [[1.48, 1.61, 'blink'], [3.05, 3.18, 'blink']],
        eyesR: [[1.15, 1.28, 'blink'], [2.75, 3.45, 'down']],
      },
      2: {
        shot: 'closeup',
        base: ['hannah_seat_listen', 'kenji_seat_reassure'],
        posesR: [[0, 2.45, 'kenji_seat_think'], [2.45, INF, 'kenji_seat_reassure']],
        posesL: [[3.15, INF, 'hannah_seat_reassure']],
        eyesR: [[.85, 1.65, 'down'], [2.28, 2.41, 'blink'], [4.05, 4.18, 'blink']],
        eyesL: [[1.45, 1.58, 'blink'], [3.50, 3.63, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['hannah_seat_ask', 'kenji_seat_listen'],
        posesL: [[0, 1.38, 'hannah_seat_reassure'], [1.38, INF, 'hannah_seat_ask']],
        posesR: [[2.40, INF, 'kenji_seat_think']],
        eyesL: [[1.25, 1.38, 'blink'], [2.75, 2.88, 'blink']],
        eyesR: [[1.08, 1.21, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['hannah_seat_reassure', 'kenji_seat_reassure'],
        posesR: [[0, 2.45, 'kenji_seat_explain'], [2.45, INF, 'kenji_seat_reassure']],
        posesL: [[0, 2.85, 'hannah_seat_listen'], [2.85, INF, 'hannah_seat_reassure']],
        eyesR: [[1.55, 1.68, 'blink'], [3.55, 3.68, 'blink']],
        eyesL: [[1.30, 1.43, 'blink'], [3.20, 3.33, 'blink']],
      },
    },
  },

  // 15. l79-conv-2 — University seminar room (ted-seminar plate + rectangular seminar table with laptops & notebook).
  'l79-conv-2': {
    id: 'l79-conv-2',
    blockId: 'l79-conv-2',
    room: 'seminar',
    cast: ['sam', 'raju'],
    atlases: ['ted-seminar', 'ted-sam-seat', 'ted-raju-seat', 'ted-work-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[0, .28, 'sam_seat_listen'], [.28, INF, 'sam_seat_ask']],
        posesR: [[2.50, INF, 'raju_seat_search']],
        eyesL: [[1.62, 1.75, 'blink']],
        eyesR: [[1.22, 1.35, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_seat_listen', 'raju_seat_snap'],
        posesR: [[0, 1.35, 'raju_seat_explain'], [1.35, INF, 'raju_seat_snap']],
        eyesR: [[1.45, 1.58, 'blink']],
        eyesL: [[1.15, 1.28, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[0, 1.10, 'sam_seat_realize'], [1.10, INF, 'sam_seat_ask']],
        eyesL: [[1.55, 1.68, 'blink']],
        eyesR: [[1.28, 1.41, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_seat_reassure', 'raju_seat_explain'],
        posesR: [[0, 2.65, 'raju_seat_snap'], [2.65, INF, 'raju_seat_explain']],
        posesL: [[0, 3.25, 'sam_seat_listen'], [3.25, INF, 'sam_seat_reassure']],
        eyesR: [[1.68, 1.81, 'blink'], [3.75, 3.88, 'blink']],
        eyesL: [[1.35, 1.48, 'blink']],
      },
    },
  },

  // 17. l112-conv-1 — Catching up on a viral meme at lunch, Sam (left) & Raju (right).
  'l112-conv-1': {
    id: 'l112-conv-1',
    blockId: 'l112-conv-1',
    room: 'coffee',
    cast: ['sam', 'raju'],
    atlases: ['ted-nook', 'ted-sam-seat', 'ted-raju-seat', 'ted-props'],
    props: ['table_phone_center'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[0, 2.55, 'sam_seat_realize'], [2.55, INF, 'sam_seat_ask']],
        eyesL: [[1.65, 1.78, 'blink'], [3.55, 3.68, 'blink']],
        eyesR: [[1.25, 1.38, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_seat_listen', 'raju_seat_snap'],
        posesR: [[0, 1.95, 'raju_seat_search'], [1.95, INF, 'raju_seat_snap']],
        eyesR: [[1.35, 1.48, 'blink']],
        eyesL: [[1.12, 1.25, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_seat_ask', 'raju_seat_listen'],
        posesL: [[0, 2.25, 'sam_seat_realize'], [2.25, INF, 'sam_seat_ask']],
        posesR: [[2.90, INF, 'raju_seat_snap']],
        eyesL: [[1.55, 1.68, 'blink'], [3.40, 3.53, 'blink']],
        eyesR: [[1.22, 1.35, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_seat_reassure', 'raju_seat_explain'],
        posesR: [[0, 1.95, 'raju_seat_snap'], [1.95, INF, 'raju_seat_explain']],
        posesL: [[0, 2.20, 'sam_seat_listen'], [2.20, INF, 'sam_seat_reassure']],
        eyesR: [[1.48, 1.61, 'blink'], [3.45, 3.58, 'blink']],
        eyesL: [[1.25, 1.38, 'blink']],
      },
    },
  },

  // 19. l123-conv-1 — Over dinner Raju listens as Sam opens up, Sam (left) & Raju (right).
  'l123-conv-1': {
    id: 'l123-conv-1',
    blockId: 'l123-conv-1',
    room: 'dinner',
    cast: ['sam', 'raju'],
    atlases: ['ted-nook', 'ted-sam-seat', 'ted-raju-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_seat_reassure', 'raju_seat_listen'],
        posesL: [[0, 3.25, 'sam_seat_ask'], [3.25, INF, 'sam_seat_reassure']],
        posesR: [[3.65, INF, 'raju_seat_explain']],
        eyesL: [[1.55, 1.68, 'blink'], [3.35, 3.95, 'down']],
        eyesR: [[1.25, 1.38, 'blink'], [3.10, 3.23, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_seat_listen', 'raju_seat_explain'],
        posesR: [[0, 1.65, 'raju_seat_snap'], [1.65, INF, 'raju_seat_explain']],
        eyesR: [[1.32, 1.45, 'blink']],
        eyesL: [[1.08, 1.21, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_seat_reassure', 'raju_seat_listen'],
        posesL: [[0, 1.45, 'sam_seat_ask'], [1.45, INF, 'sam_seat_reassure']],
        eyesL: [[1.28, 1.41, 'blink']],
        eyesR: [[1.05, 1.18, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_seat_reassure', 'raju_seat_explain'],
        posesR: [[0, 1.25, 'raju_seat_snap'], [1.25, INF, 'raju_seat_explain']],
        posesL: [[0, 1.75, 'sam_seat_listen'], [1.75, INF, 'sam_seat_reassure']],
        eyesR: [[1.35, 1.48, 'blink']],
        eyesL: [[1.15, 1.28, 'blink']],
      },
    },
  },
  // Wave 1 Unit I — 9 new zero-shortcut scenes (Park 2p/3p, Rainy Lobby, Café line, Party, Hallway, Breakroom).

  // L02-1: Before the Neighborhood Run Club — Crowded park track (Maya left, Raju right, standing).
  'l2-conv-1': {
    id: 'l2-conv-1',
    blockId: 'l2-conv-1',
    room: 'park',
    cast: ['maya', 'raju'],
    atlases: ['ted-park-runclub', 'ted-asha-stand', 'ted-raju-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['asha_stand_r_ask', 'raju_stand_listen'],
        posesL: [[0, 1.35, 'asha_stand_r_warm'], [1.35, INF, 'asha_stand_r_ask']],
        eyesL: [[1.15, 1.28, 'blink']],
        eyesR: [[.90, 1.03, 'blink']],
      },
      2: {
        shot: 'near',
        base: ['asha_stand_r_listen', 'raju_stand_warm'],
        posesR: [[0, 1.35, 'raju_stand_wave'], [1.35, INF, 'raju_stand_warm']],
        eyesR: [[1.18, 1.31, 'blink']],
        eyesL: [[.85, .98, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['asha_stand_r_ask', 'raju_stand_listen'],
        posesL: [[0, 1.85, 'asha_stand_r_warm'], [1.85, INF, 'asha_stand_r_ask']],
        posesR: [[3.35, INF, 'raju_stand_explain']],
        eyesL: [[1.48, 1.61, 'blink'], [3.05, 3.18, 'blink']],
        eyesR: [[1.22, 1.35, 'blink'], [2.75, 2.88, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['asha_stand_r_warm', 'raju_stand_explain'],
        posesR: [[0, 2.45, 'raju_stand_explain'], [2.45, INF, 'raju_stand_warm']],
        posesL: [[0, 2.55, 'asha_stand_r_listen'], [2.55, INF, 'asha_stand_r_warm']],
        eyesR: [[1.52, 1.65, 'blink'], [3.10, 3.23, 'blink']],
        eyesL: [[1.18, 1.31, 'blink']],
      },
    },
  },

  // L02-2: After the Run — Genuine 3-person Park introduction (Sam far-left, Raju center-left, Maya right)!
  'l2-conv-2': {
    id: 'l2-conv-2',
    blockId: 'l2-conv-2',
    room: 'park',
    cast: ['sam', 'raju', 'maya'],
    atlases: ['ted-park-runclub', 'ted-sam-stand', 'ted-raju-stand', 'ted-asha-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_stand_r_warm', 'asha_stand_listen'],
        baseMid: 'raju_stand_r_explain',
        posesM: [[0, 1.65, 'raju_stand_wave'], [1.65, INF, 'raju_stand_r_explain']],
        posesR: [[2.15, INF, 'asha_stand_warm']],
        eyesL: [[1.10, 1.23, 'blink']],
        eyesM: [[1.45, 1.58, 'blink']],
        eyesR: [[.95, 1.08, 'blink'], [2.35, 2.48, 'blink']],
      },
      2: {
        shot: 'two',
        base: ['sam_stand_r_listen', 'asha_stand_ask'],
        baseMid: 'raju_stand_r_listen',
        posesR: [[0, 2.45, 'asha_stand_warm'], [2.45, INF, 'asha_stand_ask']],
        posesL: [[0, 1.85, 'sam_stand_r_warm'], [1.85, INF, 'sam_stand_r_listen']],
        eyesR: [[1.65, 1.78, 'blink'], [3.25, 3.38, 'blink']],
        eyesL: [[1.35, 1.48, 'blink']],
        eyesM: [[1.95, 2.08, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['sam_stand_r_gesture', 'asha_stand_listen'],
        baseMid: 'raju_stand_r_warm',
        posesL: [[0, 1.45, 'sam_stand_r_warm'], [1.45, INF, 'sam_stand_r_gesture']],
        eyesL: [[1.32, 1.45, 'blink'], [2.95, 3.08, 'blink']],
        eyesM: [[1.60, 1.73, 'blink']],
        eyesR: [[1.18, 1.31, 'blink'], [2.85, 2.98, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_stand_r_warm', 'asha_stand_warm'],
        baseMid: 'raju_stand_r_warm',
        posesR: [[0, 1.75, 'asha_stand_ask'], [1.75, INF, 'asha_stand_warm']],
        posesL: [[0, 2.15, 'sam_stand_r_listen'], [2.15, INF, 'sam_stand_r_warm']],
        posesM: [[0, 2.25, 'raju_stand_r_listen'], [2.25, INF, 'raju_stand_r_warm']],
        eyesR: [[1.42, 1.55, 'blink'], [2.95, 3.08, 'blink']],
        eyesL: [[1.20, 1.33, 'blink']],
        eyesM: [[1.55, 1.68, 'blink']],
      },
    },
  },

  // L11-1: Rainy Afternoon — Apartment lobby with storm rain outside glass door & Asha's wet umbrella!
  'l11-conv-1': {
    id: 'l11-conv-1',
    blockId: 'l11-conv-1',
    room: 'lobby_rain',
    cast: ['hannah', 'asha'],
    atlases: ['ted-lobby', 'ted-hannah-stand', 'ted-asha-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_stand_ask', 'asha_stand_umbrella'],
        posesL: [[0, .35, 'hannah_stand_listen'], [.35, INF, 'hannah_stand_ask']],
        eyesL: [[.60, 1.30, 'right'], [1.30, 1.43, 'blink']],
        eyesR: [[1.05, 1.18, 'blink'], [1.85, 2.35, 'down']],
      },
      2: {
        shot: 'closeup',
        base: ['hannah_stand_listen', 'asha_stand_umbrella'],
        posesL: [[2.85, INF, 'hannah_stand_hip']],
        eyesR: [[1.45, 1.58, 'blink'], [3.15, 3.28, 'blink']],
        eyesL: [[1.15, 1.28, 'blink'], [2.75, 2.88, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['hannah_stand_hip', 'asha_stand_umbrella'],
        posesL: [[0, 2.75, 'hannah_stand_ask'], [2.75, INF, 'hannah_stand_hip']],
        eyesL: [[1.55, 1.68, 'blink'], [3.45, 3.58, 'blink']],
        eyesR: [[1.25, 1.38, 'blink'], [3.10, 3.23, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['hannah_stand_warm', 'asha_stand_umbrella'],
        posesL: [[0, 1.95, 'hannah_stand_listen'], [1.95, INF, 'hannah_stand_warm']],
        eyesR: [[1.35, 1.48, 'blink'], [2.65, 2.78, 'blink']],
        eyesL: [[1.10, 1.23, 'blink']],
      },
    },
  },

  // L11-2: The Next Morning — Sunny corner café pickup line (Hannah left, Asha right).
  'l11-conv-2': {
    id: 'l11-conv-2',
    blockId: 'l11-conv-2',
    room: 'cafe',
    cast: ['hannah', 'asha'],
    atlases: ['ted-cafe', 'ted-hannah-stand', 'ted-asha-stand'],
    props: ['walk_pastry_coldbrew'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_stand_listen', 'asha_stand_ask'],
        posesR: [[0, .24, 'asha_stand_listen'], [.24, INF, 'asha_stand_ask']],
        eyesR: [[1.12, 1.25, 'blink']],
        eyesL: [[.85, .98, 'blink']],
      },
      2: {
        shot: 'near',
        base: ['hannah_stand_ask', 'asha_stand_listen'],
        posesL: [[0, 1.25, 'hannah_stand_warm'], [1.25, INF, 'hannah_stand_ask']],
        posesR: [[3.20, INF, 'asha_stand_warm']],
        eyesL: [[1.55, 1.68, 'blink'], [3.45, 3.58, 'blink']],
        eyesR: [[1.20, 1.33, 'blink'], [3.05, 3.18, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['hannah_stand_listen', 'asha_stand_ask'],
        posesR: [[0, 3.70, 'asha_stand_warm'], [3.70, INF, 'asha_stand_ask']],
        posesL: [[4.30, INF, 'hannah_stand_warm']],
        eyesR: [[1.65, 1.78, 'blink'], [3.85, 3.98, 'blink'], [5.45, 5.58, 'blink']],
        eyesL: [[1.40, 1.53, 'blink'], [3.95, 4.08, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['hannah_stand_warm', 'asha_stand_warm'],
        posesL: [[0, 2.85, 'hannah_stand_ask'], [2.85, INF, 'hannah_stand_warm']],
        posesR: [[0, 2.95, 'asha_stand_listen'], [2.95, INF, 'asha_stand_warm']],
        eyesL: [[1.50, 1.63, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[1.25, 1.38, 'blink']],
      },
    },
  },

  // L12-1: Welcome Mixer — Swapping Hometowns (Party room, Emma left, Sakura right).
  'l12-conv-1': {
    id: 'l12-conv-1',
    blockId: 'l12-conv-1',
    room: 'party',
    cast: ['emma', 'sakura'],
    atlases: ['ted-party', 'ted-pair', 'ted-emma', 'ted-sakura', 'ted-sakura-extra'],
    turns: {
      1: {
        shot: 'wide',
        base: ['ask', 'listen'],
        posesL: [[.20, 1.05, 'wave_mid'], [1.05, INF, 'ask']],
        eyesL: [[1.52, 1.65, 'blink']],
        eyesR: [[1.08, 1.21, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['pocket', 'soften'],
        posesR: [[0, 2.50, 'soften'], [2.50, INF, 'warm']],
        posesL: [[2.55, INF, 'lean']],
        eyesR: [[1.35, 1.48, 'blink']],
        eyesL: [[1.15, 1.28, 'blink'], [2.45, 2.58, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['lean', 'listen'],
        posesL: [[0, 1.55, 'ask'], [1.55, INF, 'lean']],
        posesR: [[1.65, INF, 'warm']],
        eyesL: [[1.20, 1.33, 'blink']],
        eyesR: [[.95, 1.08, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['lean', 'soften'],
        posesR: [[0, 1.35, 'warm'], [1.35, INF, 'soften']],
        posesL: [[0, 1.45, 'pocket'], [1.45, INF, 'lean']],
        eyesR: [[1.48, 1.61, 'blink']],
        eyesL: [[1.12, 1.25, 'blink']],
      },
    },
  },

  // L12-2: Before Class — Campus hallway outside classroom (Emma left, Sakura right).
  'l12-conv-2': {
    id: 'l12-conv-2',
    blockId: 'l12-conv-2',
    room: 'hallway',
    cast: ['emma', 'sakura'],
    atlases: ['ted-hallway', 'ted-emma', 'ted-sakura', 'ted-sakura-extra'],
    turns: {
      1: {
        shot: 'wide',
        base: ['ask', 'listen'],
        posesL: [[0, .35, 'pocket'], [.35, INF, 'ask']],
        eyesL: [[1.22, 1.35, 'blink']],
        eyesR: [[.95, 1.08, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['pocket', 'warm'],
        posesR: [[0, 2.05, 'soften'], [2.05, INF, 'warm']],
        posesL: [[2.35, INF, 'lean']],
        eyesR: [[1.45, 1.58, 'blink']],
        eyesL: [[1.18, 1.31, 'blink'], [2.65, 2.78, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['ask', 'listen'],
        posesL: [[0, 2.65, 'lean'], [2.65, INF, 'ask']],
        eyesL: [[1.52, 1.65, 'blink'], [3.05, 3.18, 'blink']],
        eyesR: [[1.25, 1.38, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['lean', 'warm'],
        posesR: [[0, 1.65, 'warm'], [1.65, 3.20, 'soften'], [3.20, INF, 'warm']],
        posesL: [[0, 2.85, 'pocket'], [2.85, INF, 'lean']],
        eyesR: [[1.75, 1.88, 'blink'], [3.45, 3.58, 'blink']],
        eyesL: [[1.35, 1.48, 'blink'], [3.10, 3.23, 'blink']],
      },
    },
  },

  // L13-1: Chatting About Work at a Housewarming Party (Party room, Asha left, Raju right).
  'l13-conv-1': {
    id: 'l13-conv-1',
    blockId: 'l13-conv-1',
    room: 'party',
    cast: ['asha', 'raju'],
    atlases: ['ted-party', 'ted-asha-stand', 'ted-raju-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['asha_stand_r_ask', 'raju_stand_listen'],
        posesL: [[0, .28, 'asha_stand_r_listen'], [.28, INF, 'asha_stand_r_ask']],
        eyesL: [[.85, .98, 'blink']],
        eyesR: [[.65, .78, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['asha_stand_r_listen', 'raju_stand_explain'],
        posesR: [[0, 2.95, 'raju_stand_explain'], [2.95, INF, 'raju_stand_warm']],
        eyesR: [[1.48, 1.61, 'blink'], [2.85, 2.98, 'blink']],
        eyesL: [[1.18, 1.31, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['asha_stand_r_ask', 'raju_stand_listen'],
        posesL: [[0, 1.75, 'asha_stand_r_warm'], [1.75, INF, 'asha_stand_r_ask']],
        eyesL: [[1.42, 1.55, 'blink'], [2.85, 2.98, 'blink']],
        eyesR: [[1.15, 1.28, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['asha_stand_r_warm', 'raju_stand_warm'],
        posesR: [[0, 2.55, 'raju_stand_explain'], [2.55, INF, 'raju_stand_warm']],
        posesL: [[0, 2.85, 'asha_stand_r_listen'], [2.85, INF, 'asha_stand_r_warm']],
        eyesR: [[1.52, 1.65, 'blink'], [3.25, 3.38, 'blink']],
        eyesL: [[1.25, 1.38, 'blink']],
      },
    },
  },

  // L13-2: Over Coffee — Corner café line (Sam left, Raju right, standing).
  'l13-conv-2': {
    id: 'l13-conv-2',
    blockId: 'l13-conv-2',
    room: 'cafe',
    cast: ['sam', 'raju'],
    atlases: ['ted-cafe', 'ted-sam-stand', 'ted-raju-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_stand_r_listen', 'raju_stand_explain'],
        posesR: [[0, .25, 'raju_stand_listen'], [.25, INF, 'raju_stand_explain']],
        eyesR: [[1.35, 1.48, 'blink']],
        eyesL: [[1.05, 1.18, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_stand_r_gesture', 'raju_stand_listen'],
        posesL: [[0, 2.45, 'sam_stand_r_ask'], [2.45, INF, 'sam_stand_r_gesture']],
        eyesL: [[1.55, 1.68, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[1.25, 1.38, 'blink'], [3.05, 3.18, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_stand_r_listen', 'raju_stand_explain'],
        posesR: [[0, 1.55, 'raju_stand_warm'], [1.55, INF, 'raju_stand_explain']],
        eyesR: [[1.35, 1.48, 'blink'], [2.95, 3.08, 'blink']],
        eyesL: [[1.15, 1.28, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_stand_r_warm', 'raju_stand_warm'],
        posesL: [[0, 1.95, 'sam_stand_r_gesture'], [1.95, INF, 'sam_stand_r_warm']],
        posesR: [[0, 1.85, 'raju_stand_listen'], [1.85, INF, 'raju_stand_warm']],
        eyesL: [[1.38, 1.51, 'blink']],
        eyesR: [[1.12, 1.25, 'blink']],
      },
    },
  },

  // L14-1: Friday Afternoon by the Coffee Machine — Office breakroom (Hannah left, Kenji right w/ mug).
  'l14-conv-1': {
    id: 'l14-conv-1',
    blockId: 'l14-conv-1',
    room: 'breakroom',
    cast: ['hannah', 'kenji'],
    atlases: ['ted-breakroom', 'ted-hannah-stand', 'ted-kenji-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['hannah_stand_ask', 'kenji_stand_mug'],
        posesL: [[0, 1.95, 'hannah_stand_warm'], [1.95, INF, 'hannah_stand_ask']],
        eyesL: [[1.48, 1.61, 'blink'], [3.15, 3.28, 'blink']],
        eyesR: [[1.18, 1.31, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['hannah_stand_listen', 'kenji_stand_mug'],
        posesL: [[3.55, INF, 'hannah_stand_warm']],
        eyesR: [[1.55, 1.68, 'blink'], [3.35, 3.48, 'blink']],
        eyesL: [[1.28, 1.41, 'blink'], [3.05, 3.18, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['hannah_stand_warm', 'kenji_stand_mug'],
        posesL: [[0, 2.05, 'hannah_stand_ask'], [2.05, INF, 'hannah_stand_warm']],
        eyesL: [[1.45, 1.58, 'blink']],
        eyesR: [[1.15, 1.28, 'blink'], [2.45, 2.58, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['hannah_stand_warm', 'kenji_stand_mug'],
        posesL: [[0, 1.60, 'hannah_stand_listen'], [1.60, INF, 'hannah_stand_warm']],
        eyesR: [[1.42, 1.55, 'blink']],
        eyesL: [[1.18, 1.31, 'blink']],
      },
    },
  },

  // Wave 2 Unit I — 6 zero-shortcut scenes (Noisy café, Dusk street, Mixed seated+standing café, Lobby w/ boxes, Apartment door w/ watch, Seated lunch).

  // L04-1: Loud Cafe — Catching Tonight's Street Name (Café counter standing, Sabina left, Jake right).
  'l4-conv-1': {
    id: 'l4-conv-1',
    blockId: 'l4-conv-1',
    room: 'cafe',
    cast: ['sabina', 'jake'],
    atlases: ['ted-cafe', 'ted-sabina-stand', 'ted-jake-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sabina_stand_r_clarify', 'jake_stand_iced_coffee'],
        posesL: [[1.65, INF, 'sabina_stand_r_clarify']],
        eyesR: [[1.45, 1.58, 'blink']],
        eyesL: [[1.15, 1.28, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sabina_stand_r_ask', 'jake_stand_iced_coffee'],
        posesL: [[0, 2.05, 'sabina_stand_r_clarify'], [2.05, INF, 'sabina_stand_r_ask']],
        eyesL: [[1.55, 1.68, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[1.25, 1.38, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sabina_stand_r_listen', 'jake_stand_iced_coffee'],
        posesL: [[4.10, INF, 'sabina_stand_r_warm']],
        eyesR: [[1.65, 1.78, 'blink'], [3.65, 3.78, 'blink']],
        eyesL: [[1.35, 1.48, 'blink'], [3.95, 4.08, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sabina_stand_r_warm', 'jake_stand_iced_coffee'],
        posesL: [[0, 2.35, 'sabina_stand_r_ask'], [2.35, INF, 'sabina_stand_r_warm']],
        eyesL: [[1.55, 1.68, 'blink'], [3.85, 3.98, 'blink']],
        eyesR: [[1.28, 1.41, 'blink'], [3.45, 3.58, 'blink']],
      },
    },
  },

  // L04-2: After Dinner — Evening outside restaurant on Norris Street (Dusk street, Jake left, Sabina right).
  'l4-conv-2': {
    id: 'l4-conv-2',
    blockId: 'l4-conv-2',
    room: 'street_evening',
    cast: ['jake', 'sabina'],
    atlases: ['ted-street', 'ted-jake-stand', 'ted-sabina-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['jake_stand_r_explain', 'sabina_stand_listen'],
        posesR: [[1.85, INF, 'sabina_stand_clarify']],
        eyesL: [[1.32, 1.45, 'blink']],
        eyesR: [[1.05, 1.18, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['jake_stand_r_listen', 'sabina_stand_ask'],
        posesR: [[0, 1.75, 'sabina_stand_clarify'], [1.75, INF, 'sabina_stand_ask']],
        eyesR: [[1.48, 1.61, 'blink']],
        eyesL: [[1.18, 1.31, 'blink'], [2.65, 2.78, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['jake_stand_r_explain', 'sabina_stand_listen'],
        posesR: [[3.05, INF, 'sabina_stand_warm']],
        eyesL: [[1.55, 1.68, 'blink'], [3.15, 3.28, 'blink']],
        eyesR: [[1.25, 1.38, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['jake_stand_r_explain', 'sabina_stand_ask'],
        posesR: [[0, 2.05, 'sabina_stand_warm'], [2.05, INF, 'sabina_stand_ask']],
        posesL: [[0, 3.65, 'jake_stand_r_listen'], [3.65, INF, 'jake_stand_r_explain']],
        eyesR: [[1.45, 1.58, 'blink'], [3.55, 3.68, 'blink']],
        eyesL: [[1.20, 1.33, 'blink']],
      },
    },
  },

  // L05-1: Sharing a Table at a Packed Cafe — Genuine Mixed Seated+Standing! Maya seated left, Wei standing right.
  'l5-conv-1': {
    id: 'l5-conv-1',
    blockId: 'l5-conv-1',
    room: 'cafe_mixed',
    cast: ['maya', 'wei'],
    atlases: ['ted-nook', 'ted-asha-seat', 'ted-wei-stand', 'ted-wei', 'ted-props'],
    props: ['cafe_chairs_outlet'],
    turns: {
      1: {
        shot: 'wide',
        base: ['asha_seat_r_listen', 'wei_stand_ask'],
        posesR: [[0, .25, 'wei_stand_listen'], [.25, INF, 'wei_stand_ask']],
        eyesR: [[1.15, 1.28, 'blink']],
        eyesL: [[.85, .98, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['asha_seat_r_point', 'wei_stand_listen'],
        posesL: [[0, 2.65, 'asha_seat_r_ask'], [2.65, INF, 'asha_seat_r_point']],
        eyesL: [[1.55, 1.68, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[1.25, 1.38, 'blink'], [2.85, 3.40, 'down']],
      },
      3: {
        shot: 'near',
        base: ['asha_seat_r_listen', 'wei_good_news'],
        posesR: [[0, 1.45, 'wei_listen'], [1.45, INF, 'wei_good_news']],
        eyesR: [[1.35, 1.48, 'blink'], [1.65, 2.25, 'down'], [2.95, 3.08, 'blink']],
        eyesL: [[1.12, 1.25, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['asha_seat_r_warm', 'wei_appreciate'],
        eyesL: [[.95, 1.08, 'blink']],
        eyesR: [[.75, .88, 'blink']],
      },
    },
  },

  // L05-2: Carrying Boxes Into an Apartment Lobby — Lobby standing, Emma left, Wei right carrying stack of boxes!
  'l5-conv-2': {
    id: 'l5-conv-2',
    blockId: 'l5-conv-2',
    room: 'lobby',
    cast: ['emma', 'wei'],
    atlases: ['ted-lobby', 'ted-emma', 'ted-emma-box', 'ted-wei-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['ask', 'wei_stand_boxes_hold'],
        posesL: [[0, .35, 'lean'], [.35, INF, 'ask']],
        eyesL: [[.65, 1.25, 'down'], [1.25, 1.38, 'blink']],
        eyesR: [[1.05, 1.18, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['lean', 'wei_stand_boxes_hold'],
        posesL: [[2.10, INF, 'ask']],
        eyesR: [[1.45, 1.58, 'blink'], [3.05, 3.18, 'blink']],
        eyesL: [[1.20, 1.33, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['emma_stand_box_hold', 'wei_stand_boxes_thanks'],
        posesL: [[0, 1.45, 'emma_stand_box_hold'], [1.45, INF, 'emma_stand_box_door']],
        eyesL: [[1.48, 1.61, 'blink'], [3.15, 3.28, 'blink']],
        eyesR: [[1.15, 1.28, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['emma_stand_box_door', 'wei_stand_boxes_thanks'],
        eyesR: [[1.25, 1.38, 'blink']],
        eyesL: [[1.02, 1.15, 'blink']],
      },
    },
  },

  // L15-1: Heading Out to Catch the Bus — Apartment lobby door, Jake left checking wristwatch, Sabina right.
  'l15-conv-1': {
    id: 'l15-conv-1',
    blockId: 'l15-conv-1',
    room: 'lobby',
    cast: ['jake', 'sabina'],
    atlases: ['ted-lobby', 'ted-jake-stand', 'ted-sabina-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['jake_stand_r_explain', 'sabina_stand_listen'],
        eyesL: [[1.45, 1.58, 'blink']],
        eyesR: [[1.15, 1.28, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['jake_stand_r_listen', 'sabina_stand_clarify'],
        posesR: [[0, 2.15, 'sabina_stand_ask'], [2.15, INF, 'sabina_stand_clarify']],
        eyesR: [[0.10, 0.85, 'down'], [1.55, 1.68, 'blink'], [3.55, 3.68, 'blink']],
        eyesL: [[1.28, 1.41, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['jake_stand_r_explain', 'sabina_stand_listen'],
        posesL: [[0, 2.15, 'jake_stand_r_explain'], [2.15, INF, 'jake_stand_r_watch']],
        eyesL: [[1.42, 1.55, 'blink']],
        eyesR: [[1.15, 1.28, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['jake_stand_r_listen', 'sabina_stand_warm'],
        eyesR: [[1.18, 1.31, 'blink']],
        eyesL: [[.95, 1.08, 'blink']],
      },
    },
  },

  // L15-2: Monday at Lunch — Seated lunch nook table, Jake left, Sabina right.
  'l15-conv-2': {
    id: 'l15-conv-2',
    blockId: 'l15-conv-2',
    room: 'lunch',
    cast: ['jake', 'sabina'],
    atlases: ['ted-nook', 'ted-jake-seat', 'ted-sabina-seat', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['jake_seat_r_listen', 'sabina_seat_ask'],
        posesR: [[0, .25, 'sabina_seat_listen'], [.25, INF, 'sabina_seat_ask']],
        eyesR: [[1.15, 1.28, 'blink']],
        eyesL: [[.90, 1.03, 'blink']],
      },
      2: {
        shot: 'near',
        base: ['jake_seat_r_ask', 'sabina_seat_listen'],
        posesL: [[0, 2.45, 'jake_seat_r_explain'], [2.45, INF, 'jake_seat_r_ask']],
        eyesL: [[1.48, 1.61, 'blink'], [3.05, 3.18, 'blink']],
        eyesR: [[1.20, 1.33, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['jake_seat_r_listen', 'sabina_seat_suggest'],
        eyesR: [[1.45, 1.58, 'blink']],
        eyesL: [[1.15, 1.28, 'blink'], [2.45, 2.58, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['jake_seat_r_warm', 'sabina_seat_warm'],
        posesL: [[0, 1.35, 'jake_seat_r_warm'], [1.35, INF, 'jake_seat_r_explain']],
        posesR: [[0, 1.65, 'sabina_seat_listen'], [1.65, INF, 'sabina_seat_warm']],
        eyesL: [[1.42, 1.55, 'blink']],
        eyesR: [[1.18, 1.31, 'blink']],
      },
    },
  },

  // Wave 3 Unit I — Final 9 zero-shortcut scenes (Completing 30/30 Unit I Lessons 1–15!).

  // L06-1: Picking a Movie for Tonight — Office breakroom, Sam (left) & Minho (right), standing.
  'l6-conv-1': {
    id: 'l6-conv-1',
    blockId: 'l6-conv-1',
    room: 'breakroom',
    cast: ['sam', 'minho'],
    atlases: ['ted-breakroom', 'ted-sam-stand', 'ted-minho-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_stand_r_ask', 'minho_stand_listen'],
        posesR: [[2.15, INF, 'minho_stand_not_huge']],
        eyesL: [[1.38, 1.51, 'blink']],
        eyesR: [[1.05, 1.18, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_stand_r_listen', 'minho_stand_not_huge'],
        eyesR: [[1.48, 1.61, 'blink'], [2.95, 3.08, 'blink']],
        eyesL: [[1.20, 1.33, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_stand_r_ask', 'minho_stand_listen'],
        posesL: [[0, 1.25, 'sam_stand_r_warm'], [1.25, INF, 'sam_stand_r_ask']],
        eyesL: [[1.35, 1.48, 'blink'], [2.85, 2.98, 'blink']],
        eyesR: [[1.15, 1.28, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_stand_r_warm', 'minho_stand_enthuse'],
        posesL: [[0, 1.75, 'sam_stand_r_listen'], [1.75, INF, 'sam_stand_r_warm']],
        eyesR: [[1.32, 1.45, 'blink']],
        eyesL: [[1.08, 1.21, 'blink']],
      },
    },
  },

  // L06-2: Picking Lunch & Seating With a Coworker — Sunny street outside office, Sam (left) & Minho (right).
  'l6-conv-2': {
    id: 'l6-conv-2',
    blockId: 'l6-conv-2',
    room: 'street',
    cast: ['sam', 'minho'],
    atlases: ['ted-street', 'ted-sam-stand', 'ted-minho-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['sam_stand_r_ask', 'minho_stand_listen'],
        eyesL: [[1.32, 1.45, 'blink']],
        eyesR: [[1.02, 1.15, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['sam_stand_r_listen', 'minho_stand_enthuse'],
        posesL: [[3.45, INF, 'sam_stand_r_warm']],
        eyesR: [[1.55, 1.68, 'blink'], [3.35, 3.48, 'blink']],
        eyesL: [[1.25, 1.38, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['sam_stand_r_ask', 'minho_stand_listen'],
        posesL: [[0, 2.35, 'sam_stand_r_gesture'], [2.35, INF, 'sam_stand_r_ask']],
        eyesL: [[1.52, 1.65, 'blink'], [3.55, 3.68, 'blink']],
        eyesR: [[1.22, 1.35, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['sam_stand_r_warm', 'minho_stand_enthuse'],
        posesR: [[0, 1.65, 'minho_stand_easy'], [1.65, INF, 'minho_stand_enthuse']],
        eyesR: [[1.48, 1.61, 'blink'], [3.05, 3.18, 'blink']],
        eyesL: [[1.18, 1.31, 'blink']],
      },
    },
  },

  // L07-1: Bonding Before a 9 AM Meeting — Hallway w/ 8:50 wall clock, Momo (left) & Ben/Jake (right).
  'l7-conv-1': {
    id: 'l7-conv-1',
    blockId: 'l7-conv-1',
    room: 'hallway',
    cast: ['momo', 'ben'],
    atlases: ['ted-hallway', 'ted-momo-stand', 'ted-jake-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['momo_stand_r_tired', 'jake_stand_listen'],
        posesR: [[2.15, INF, 'jake_stand_watch']],
        eyesL: [[1.42, 1.55, 'blink']],
        eyesR: [[1.10, 1.23, 'blink'], [2.20, 2.85, 'down']],
      },
      2: {
        shot: 'near',
        base: ['momo_stand_r_tired', 'jake_stand_explain'],
        eyesR: [[1.45, 1.58, 'blink'], [2.95, 3.08, 'blink']],
        eyesL: [[1.18, 1.31, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['momo_stand_r_ask', 'jake_stand_listen'],
        posesL: [[0, 1.75, 'momo_stand_r_tired'], [1.75, INF, 'momo_stand_r_ask']],
        eyesL: [[1.52, 1.65, 'blink'], [3.10, 3.23, 'blink']],
        eyesR: [[1.22, 1.35, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['momo_stand_r_warm', 'jake_stand_explain'],
        posesR: [[0, 2.65, 'jake_stand_explain'], [2.65, INF, 'jake_stand_watch']],
        posesL: [[0, 2.75, 'momo_stand_r_listen'], [2.75, INF, 'momo_stand_r_warm']],
        eyesR: [[1.55, 1.68, 'blink']],
        eyesL: [[1.20, 1.33, 'blink']],
      },
    },
  },

  // L07-2: Trading Takes After a Movie — Evening dusk street outside theater, Momo (left) & Ben/Jake (right).
  'l7-conv-2': {
    id: 'l7-conv-2',
    blockId: 'l7-conv-2',
    room: 'street_evening',
    cast: ['momo', 'ben'],
    atlases: ['ted-street', 'ted-momo-stand', 'ted-jake-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['momo_stand_r_ask', 'jake_stand_listen'],
        eyesL: [[1.38, 1.51, 'blink']],
        eyesR: [[1.08, 1.21, 'blink']],
      },
      2: {
        shot: 'near',
        base: ['momo_stand_r_listen', 'jake_stand_explain'],
        eyesR: [[1.52, 1.65, 'blink'], [3.25, 3.38, 'blink']],
        eyesL: [[1.25, 1.38, 'blink']],
      },
      3: {
        shot: 'closeup',
        base: ['momo_stand_r_warm', 'jake_stand_listen'],
        posesL: [[0, 2.25, 'momo_stand_r_ask'], [2.25, INF, 'momo_stand_r_warm']],
        eyesL: [[1.48, 1.61, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[1.20, 1.33, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['momo_stand_r_warm', 'jake_stand_explain'],
        eyesR: [[1.42, 1.55, 'blink']],
        eyesL: [[1.15, 1.28, 'blink']],
      },
    },
  },

  // L08-1: Bringing a Coworker an Extra Iced Coffee — REVERSED mixed standing+seated desk!
  // Standing Jake (left) offers iced latte -> Seated Rohan (right) at his workstation desk!
  'l8-conv-1': {
    id: 'l8-conv-1',
    blockId: 'l8-conv-1',
    room: 'desk_right',
    cast: ['jake', 'rohan'],
    atlases: ['ted-office', 'ted-jake-stand', 'ted-rohan-seat', 'ted-work-props', 'ted-props'],
    turns: {
      1: {
        shot: 'wide',
        base: ['jake_stand_r_iced_coffee', 'rohan_seat_listen'],
        posesR: [[1.35, INF, 'rohan_seat_surprised_thanks']],
        eyesL: [[1.28, 1.41, 'blink']],
        eyesR: [[1.02, 1.15, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['jake_stand_r_iced_coffee', 'rohan_seat_surprised_thanks'],
        posesR: [[0, 2.40, 'rohan_seat_surprised_thanks'], [2.40, INF, 'rohan_seat_reach']],
        eyesR: [[1.55, 1.68, 'blink'], [3.35, 3.48, 'blink']],
        eyesL: [[1.25, 1.38, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['jake_stand_r_explain', 'rohan_seat_listen'],
        posesR: [[2.15, INF, 'rohan_seat_appreciate']],
        eyesL: [[1.42, 1.55, 'blink']],
        eyesR: [[1.15, 1.28, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['jake_stand_r_listen', 'rohan_seat_appreciate'],
        eyesR: [[1.38, 1.51, 'blink']],
        eyesL: [[1.12, 1.25, 'blink']],
      },
    },
  },

  // L08-2: Trading Compliments in a Bakery Line — Standing café/bakery line, Jake (left) & Rohan (right in jacket + sneakers).
  'l8-conv-2': {
    id: 'l8-conv-2',
    blockId: 'l8-conv-2',
    room: 'cafe',
    cast: ['jake', 'rohan'],
    atlases: ['ted-cafe', 'ted-jake-stand', 'ted-rohan-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['jake_stand_r_explain', 'rohan_stand_listen'],
        posesR: [[1.65, INF, 'rohan_stand_modest']],
        eyesL: [[1.32, 1.45, 'blink']],
        eyesR: [[1.05, 1.18, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['jake_stand_r_listen', 'rohan_stand_explain'],
        posesR: [[0, 1.55, 'rohan_stand_modest'], [1.55, INF, 'rohan_stand_explain']],
        eyesR: [[1.38, 1.51, 'blink']],
        eyesL: [[1.12, 1.25, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['jake_stand_r_explain', 'rohan_stand_listen'],
        posesR: [[2.75, INF, 'rohan_stand_warm']],
        eyesL: [[1.25, 1.38, 'blink'], [1.95, 2.95, 'down']],
        eyesR: [[1.15, 1.28, 'blink'], [2.25, 2.85, 'down']],
      },
      4: {
        shot: 'two',
        base: ['jake_stand_r_listen', 'rohan_stand_warm'],
        eyesR: [[1.35, 1.48, 'blink']],
        eyesL: [[1.08, 1.21, 'blink']],
      },
    },
  },

  // L09-1: Quick Errand: Squeezing Through a Grocery Aisle — Bespoke market aisle w/ dropped glove handoff!
  'l9-conv-1': {
    id: 'l9-conv-1',
    blockId: 'l9-conv-1',
    room: 'market',
    cast: ['jisoo', 'shopper'],
    atlases: ['ted-grocery', 'ted-jisoo-stand', 'ted-shopper-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['jisoo_stand_r_sneak_past', 'shopper_stand_basket'],
        posesR: [[1.95, INF, 'shopper_stand_yield']],
        eyesL: [[1.28, 1.41, 'blink']],
        eyesR: [[1.02, 1.15, 'blink']],
      },
      2: {
        shot: 'near',
        base: ['jisoo_stand_r_listen', 'shopper_stand_yield'],
        eyesR: [[1.35, 1.48, 'blink']],
        eyesL: [[1.08, 1.21, 'blink'], [1.95, INF, 'down']],
      },
      3: {
        shot: 'closeup',
        base: ['jisoo_stand_r_point_glove', 'shopper_stand_surprised'],
        posesR: [[0, 2.65, 'shopper_stand_basket'], [2.65, INF, 'shopper_stand_surprised']],
        eyesL: [[1.55, 1.68, 'blink'], [3.35, 3.48, 'blink']],
        eyesR: [[1.25, 1.38, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['jisoo_stand_r_warm', 'shopper_stand_thank'],
        eyesR: [[1.15, 1.28, 'blink']],
        eyesL: [[.92, 1.05, 'blink']],
      },
    },
  },

  // L10-1: Afternoon Sidewalk Chat: Wrapping Up Politely — Sunny street outside bakery, Mei (left) & Sam (right).
  'l10-conv-1': {
    id: 'l10-conv-1',
    blockId: 'l10-conv-1',
    room: 'street',
    cast: ['mei', 'sam'],
    atlases: ['ted-street', 'ted-mei-stand', 'ted-sam-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['mei_stand_r_wrap_up', 'sam_stand_listen'],
        eyesL: [[1.55, 1.68, 'blink'], [3.15, 3.28, 'blink']],
        eyesR: [[1.25, 1.38, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['mei_stand_r_listen', 'sam_stand_warm'],
        eyesR: [[1.32, 1.45, 'blink']],
        eyesL: [[1.05, 1.18, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['mei_stand_r_wave', 'sam_stand_warm'],
        eyesL: [[1.25, 1.38, 'blink']],
        eyesR: [[.98, 1.11, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['mei_stand_r_wave', 'sam_stand_warm'],
        eyesR: [[1.28, 1.41, 'blink']],
        eyesL: [[1.02, 1.15, 'blink']],
      },
    },
  },

  // L10-2: That Evening: Heading Home After Friday Dinner — Dusk evening street outside restaurant, Mei (left) & Sam (right).
  'l10-conv-2': {
    id: 'l10-conv-2',
    blockId: 'l10-conv-2',
    room: 'street_evening',
    cast: ['mei', 'sam'],
    atlases: ['ted-street', 'ted-mei-stand', 'ted-sam-stand'],
    turns: {
      1: {
        shot: 'wide',
        base: ['mei_stand_r_head_out', 'sam_stand_listen'],
        eyesL: [[1.48, 1.61, 'blink']],
        eyesR: [[1.18, 1.31, 'blink']],
      },
      2: {
        shot: 'closeup',
        base: ['mei_stand_r_listen', 'sam_stand_warm'],
        posesR: [[0, 2.55, 'sam_stand_gesture'], [2.55, INF, 'sam_stand_warm']],
        eyesR: [[1.52, 1.65, 'blink'], [3.15, 3.28, 'blink']],
        eyesL: [[1.22, 1.35, 'blink']],
      },
      3: {
        shot: 'near',
        base: ['mei_stand_r_wave', 'sam_stand_listen'],
        posesL: [[0, 2.40, 'mei_stand_r_wrap_up'], [2.40, INF, 'mei_stand_r_wave']],
        eyesL: [[1.45, 1.58, 'blink'], [2.95, 3.08, 'blink']],
        eyesR: [[1.18, 1.31, 'blink']],
      },
      4: {
        shot: 'two',
        base: ['mei_stand_r_wave', 'sam_stand_warm'],
        eyesR: [[1.05, 1.18, 'blink']],
        eyesL: [[.85, .98, 'blink']],
      },
    },
  },
};
