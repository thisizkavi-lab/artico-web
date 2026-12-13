import type { AvatarKey } from '../../../types/course';
import { BATCH_2_DIRECTIONS } from './sceneDirectionsBatch2';
import { BATCH_3_DIRECTIONS } from './sceneDirectionsBatch3';
import { BATCH_4_DIRECTIONS } from './sceneDirectionsBatch4';
import { BATCH_5_DIRECTIONS } from './sceneDirectionsBatch5';
import { BATCH_6_DIRECTIONS } from './sceneDirectionsBatch6';
import { BATCH_7_DIRECTIONS } from './sceneDirectionsBatch7';
import { BATCH_8_DIRECTIONS } from './sceneDirectionsBatch8';
import { BATCH_9_DIRECTIONS } from './sceneDirectionsBatch9';

/**
 * Scene directions are authored against stable conversation/turn IDs, not inferred
 * from keywords. Identity and wardrobe are separate. Pending items are explicitly
 * not considered rendered or reviewed; the audit tracks them independently.
 */
export interface ActorCue {
  pitch?: number;
  smile?: number;
  brow?: number;
  gesture?: number;
  roll?: number;
  focus?: string;
}
export interface SceneDirection {
  facts: string;
  pending: string[];
  wardrobe?: Partial<Record<string, AvatarKey>>;
  footwear?: Partial<Record<string, 'sneakers'>>;
  turns: Record<string, Partial<Record<string, ActorCue>>>;
}

export const SCENE_DIRECTIONS: Record<string, SceneDirection> = {
  ...BATCH_2_DIRECTIONS,
  ...BATCH_3_DIRECTIONS,
  ...BATCH_4_DIRECTIONS,
  ...BATCH_5_DIRECTIONS,
  ...BATCH_6_DIRECTIONS,
  ...BATCH_7_DIRECTIONS,
  ...BATCH_8_DIRECTIONS,
  ...BATCH_9_DIRECTIONS,
  // Outfit is a narrative object in both scenes; identity and voice remain fixed.
  'l50-conv-1': {...BATCH_2_DIRECTIONS['l50-conv-1'], wardrobe: {Minho:'sam'}},
  'l21-conv-2': {...BATCH_3_DIRECTIONS['l21-conv-2'], wardrobe: {Mei:'sara'}},
  'l1-conv-1': {
    facts: 'Morning inside the apartment elevator; Sakura is going out for coffee and the neighbor is leaving for a meeting. Both stand.',
    pending: ['Elevator door movement, arrival and exit timing; no claim of completed motion.'],
    turns: {'l1-c1-t1': {Neighbor: {smile: .35}}, 'l1-c1-t2': {Sakura: {smile: .30}}, 'l1-c1-t3': {Neighbor: {gesture: .5}}, 'l1-c1-t4': {Sakura: {smile: .35}}},
  },
  'l1-conv-2': {
    facts: 'Ten minutes later: Sakura waits in the cafe queue; Emma enters and recognizes her. Keep Sakura continuous across scenes.',
    pending: ['Door arrival and waiting queue extras; ensure clothing continuity with elevator.'],
    turns: {'l1-c2-t1': {Emma: {smile: .6, brow: .25}, Sakura: {smile: .45}}, 'l1-c2-t2': {Sakura: {smile: .5}}, 'l1-c2-t3': {Emma: {smile: .25}}, 'l1-c2-t4': {Sakura: {smile: .48}}},
  },
  'l2-conv-1': {
    facts: 'Saturday morning, park track, runners Maya and Raju meet before the run; check-in table and loud music are contextual.',
    pending: ['Both require plausible running clothing and shoes; check-in table and music source.'],
    turns: {'l2-c1-t1': {Maya: {smile: .32}}, 'l2-c1-t2': {Raju: {smile: .4}}, 'l2-c1-t3': {Maya: {brow: .32, roll: .07}}, 'l2-c1-t4': {Raju: {smile: .35, gesture: .65}}},
  },
  'l2-conv-2': {
    facts: 'An hour after the run, Maya and Raju cool down at a water table; Sam joins. All three are visible, and Maya is introduced to Sam.',
    pending: ['Run clothing continuity, water bottles, arrival motion and name-directed eye contact among three actors.'],
    turns: {'l2-c2-t1': {Raju: {gesture: .8}, Maya: {smile: .3}, Sam: {smile: .3}}, 'l2-c2-t2': {Maya: {smile: .42}}, 'l2-c2-t3': {Sam: {smile: .35}}, 'l2-c2-t4': {Maya: {smile: .5}}},
  },
  'l3-conv-1': {
    facts: 'Hannah and Kenji sit across a coffee table before work; rain and the bus are past events, not events happening inside the cafe.',
    pending: ['Confirm visible coffee and rainy exterior; no literal bus action in this scene.'],
    turns: {'l3-c1-t1': {Hannah: {smile: .03, brow: .28}, Kenji: {smile: .02}}, 'l3-c1-t2': {Kenji: {brow: .34, smile: .03}}, 'l3-c1-t3': {Hannah: {smile: .28, brow: .2}}, 'l3-c1-t4': {Kenji: {smile: .48}}},
  },
  'l3-conv-2': {
    facts: 'Lunchtime outside the office; Hannah asks Kenji to choose a taco restaurant, not yet inside a restaurant.',
    pending: ['Coworker in setting is a silent extra; walking motion and accurate street context.'],
    turns: {'l3-c2-t1': {Hannah: {brow: .2}}, 'l3-c2-t2': {Kenji: {pitch: -.10, brow: .3, gesture: .2}}, 'l3-c2-t3': {Hannah: {smile: .35, gesture: .45}}, 'l3-c2-t4': {Kenji: {smile: .48, gesture: .8}}},
  },
  'l4-conv-1': {
    facts: 'Noisy lunchtime cafe; Sabina cannot hear Jake over the espresso machine. He spells Norris Street.',
    pending: ['Ear-cupping and a meaningful espresso-machine activity; ambient sound must not obscure the teaching recording.'],
    turns: {'l4-c1-t1': {Sabina: {brow: .34, smile: .04, roll: .08}}, 'l4-c1-t2': {Jake: {gesture: .65}}, 'l4-c1-t3': {Sabina: {brow: .29}}, 'l4-c1-t4': {Jake: {gesture: .35, smile: .3}}},
  },
  'l4-conv-2': {
    facts: 'After dinner outside the restaurant at night; Jake explains an idiom to Sabina, not physically playing music.',
    pending: ['Restaurant exterior and clothing continuity from earlier cafe; verify street lighting.'],
    turns: {'l4-c2-t1': {Jake: {gesture: .35}}, 'l4-c2-t2': {Sabina: {brow: .34, roll: .06, smile: .03}}, 'l4-c2-t3': {Jake: {gesture: .7, smile: .25}}, 'l4-c2-t4': {Sabina: {smile: .4}}},
  },
  'l5-conv-1': {
    facts: 'Wei stands beside seated Maya at a busy cafe; an open end chair and usable electrical outlet are central.',
    pending: ['Distinct occupied and available chairs, reachable outlet, charger, laptop, background customers and pointing.'],
    turns: {'l5-c1-t1': {Wei: {pitch: .15, brow: .18}}, 'l5-c1-t2': {Maya: {gesture: .7, smile: .18}}, 'l5-c1-t3': {Wei: {pitch: .24, smile: .35}}, 'l5-c1-t4': {Maya: {smile: .4}}},
  },
  'l5-conv-2': {
    facts: 'Wei arrives in apartment lobby carrying delivery boxes; Emma offers help and to hold the door, and watches his bag.',
    pending: ['Boxes must be carried rather than just on floor; bag, handoff and door-hold animation.'],
    turns: {'l5-c2-t1': {Emma: {pitch: .23, brow: .35}}, 'l5-c2-t2': {Wei: {smile: .42}}, 'l5-c2-t3': {Emma: {smile: .32, gesture: .6}}, 'l5-c2-t4': {Wei: {smile: .48}}},
  },
  'l6-conv-1': {
    facts: 'Sam and Minho are coworkers in the office kitchen, deciding what movie to watch later.',
    pending: ['Maintain clothing and identities across lunch; no cinema scene before they go.'],
    turns: {'l6-c1-t1': {Sam: {brow: .2}}, 'l6-c1-t2': {Minho: {smile: .06, roll: -.05, gesture: .35}}, 'l6-c1-t3': {Sam: {smile: .36}}, 'l6-c1-t4': {Minho: {smile: .5, gesture: .75}}},
  },
  'l6-conv-2': {
    facts: 'Sam and Minho head outside for lunch; deciding Thai versus sandwiches and inside versus patio, not eating yet.',
    pending: ['Walking animation, appropriate office-to-street clothing and visible alternative dining entrances.'],
    turns: {'l6-c2-t1': {Sam: {gesture: .7}}, 'l6-c2-t2': {Minho: {smile: .35}}, 'l6-c2-t3': {Sam: {brow: .2, gesture: .55}}, 'l6-c2-t4': {Minho: {smile: .42, gesture: .4}}},
  },
  'l7-conv-1': {
    facts: '8:50 AM outside office conference room; Momo and Ben are tired and want coffee before the meeting.',
    pending: ['Conference-room sign and readable clock at 8:50; tired body posture.'],
    turns: {'l7-c1-t1': {Momo: {smile: .01, pitch: .09, gesture: .15}}, 'l7-c1-t2': {Ben: {smile: .08, pitch: .05}}, 'l7-c1-t3': {Momo: {brow: .22}}, 'l7-c1-t4': {Ben: {smile: .35, gesture: .65}}},
  },
  'l7-conv-2': {
    facts: 'After the evening movie outside a theater; Momo and Ben disagree gently about the ending. Hannah is present in the setting.',
    pending: ['Hannah as silent background extra, authentic theater facade and exit movement.'],
    turns: {'l7-c2-t1': {Momo: {brow: .18}}, 'l7-c2-t2': {Ben: {smile: .04, roll: -.05}}, 'l7-c2-t3': {Momo: {smile: .28, gesture: .45}}, 'l7-c2-t4': {Ben: {smile: .42}}},
  },
  'l8-conv-1': {
    facts: 'Jake stands beside seated Rohan at his office desk just after lunch; the gift is an iced latte, not an ordinary hot mug.',
    pending: ['Physical handoff of the cup; confirm exact wardrobe continuity with the next scene.'],
    turns: {'l8-c1-t1': {Jake: {pitch: .18, gesture: .65}, Rohan: {pitch: .18}}, 'l8-c1-t2': {Rohan: {brow: .3, smile: .55}}, 'l8-c1-t3': {Jake: {smile: .38}}, 'l8-c1-t4': {Rohan: {smile: .48}}},
  },
  'l8-conv-2': {
    facts: 'Later at a bakery queue: Rohan has put on his jacket; Jake compliments Rohan’s jacket and then his sneakers. Same characters and voices as the office scene.',
    wardrobe: {Jake: 'ben', Rohan: 'sam'},
    footwear: {Rohan: 'sneakers'},
    pending: ['Precise hand pointing and additional queue customers; visually verify sneaker fit and wardrobe continuity.'],
    turns: {
      'l8-c2-t1': {Jake: {pitch: .22, gesture: .55, smile: .35}, Rohan: {smile: .25}},
      'l8-c2-t2': {Rohan: {smile: .52, gesture: .38}},
      'l8-c2-t3': {Jake: {pitch: .42, gesture: .48, smile: .45}, Rohan: {pitch: .22, smile: .32}},
      'l8-c2-t4': {Rohan: {smile: .55, gesture: .4}},
    },
  },
  'l9-conv-1': {
    facts: 'Jisoo passes a shopper’s cart in a narrow grocery aisle and notices a glove that has fallen onto the floor.',
    pending: ['Dropped glove, cart movement and passing choreography.'],
    turns: {'l9-c1-t1': {Jisoo: {smile: .15, gesture: .35}}, 'l9-c1-t2': {Shopper: {smile: .32}}, 'l9-c1-t3': {Jisoo: {pitch: .38, brow: .27}}, 'l9-c1-t4': {Shopper: {pitch: .30, brow: .30, smile: .4}}},
  },
  'l9-conv-2': {
    facts: 'Twenty minutes later at a sunny cafe table; Jisoo sets down her grocery bag and bumps Emma’s water glass without spilling.',
    pending: ['Grocery bag, visible water glass, brief bump animation, overlap timing.'],
    turns: {'l9-c2-t1': {Jisoo: {pitch: .26, brow: .34, smile: .03}}, 'l9-c2-t2': {Emma: {smile: .42, gesture: .35}}, 'l9-c2-t3': {Jisoo: {smile: .22}}, 'l9-c2-t4': {Emma: {smile: .35, gesture: .45}}},
  },
  'l10-conv-1': {
    facts: 'Friday afternoon outside a neighborhood bakery; Mei is returning to work and ends a chance meeting with Sam.',
    pending: ['Genuine departure/wave and body orientation toward intended exit; no indoor setting.'],
    turns: {'l10-c1-t1': {Mei: {smile: .25, gesture: .35}}, 'l10-c1-t2': {Sam: {smile: .42}}, 'l10-c1-t3': {Mei: {smile: .5}}, 'l10-c1-t4': {Sam: {smile: .48, gesture: .55}}},
  },
  'l10-conv-2': {
    facts: 'Later Friday night outside a restaurant after dinner; Mei has an early shift and says goodbye to Sam.',
    pending: ['Restaurant doorway, departure gesture and evening clothing continuity.'],
    turns: {'l10-c2-t1': {Mei: {smile: .22, gesture: .35}}, 'l10-c2-t2': {Sam: {smile: .42, brow: .18}}, 'l10-c2-t3': {Mei: {smile: .48}}, 'l10-c2-t4': {Sam: {smile: .5, gesture: .55}}},
  },
};

export function sceneWardrobe(blockId: string | undefined, who: string): AvatarKey | undefined {
  return blockId ? SCENE_DIRECTIONS[blockId]?.wardrobe?.[who] : undefined;
}

const OBJECT_FOCUS: Record<string,Record<string,string>> = {
  'l57-c2-t1': {Tech:'wifi-router'},
  'l57-c2-t2': {Raju:'wall-network-jack', Tech:'wall-network-jack'},
  'l57-c2-t3': {Tech:'wifi-router'},
  'l64-c2-t1': {Sam:'backpack-in-bin', Jisoo:'backpack-in-bin'},
  'l70-c1-t1': {Nurse:'vitals-monitor'},
  'l70-c2-t2': {Doctor:'ankle-film'},
  'l96-c1-t2': {Jake:'may-spike'},
  'l96-c1-t3': {Rohan:'may-spike', Jake:'may-spike'},
  'l108-c2-t1': {Emma:'green-compost-bin'},
  'l108-c2-t2': {Jisoo:'green-compost-bin', Emma:'green-compost-bin'},
  'l110-c1-t2': {Asha:'phone'},
  'l116-c1-t1': {Sam:'iced-matcha'},
  'l116-c1-t2': {Minho:'iced-matcha'},
  'l117-c1-t1': {Ben:'twenty-dollar-sandwich'},
  'l117-c1-t3': {Ben:'tip-tablet-pivot', Momo:'tip-tablet-pivot'},
  'l119-c1-t1': {Emma:'secondhand-coffee-table'},
  'l119-c1-t3': {Emma:'pasta-maker', Jisoo:'pasta-maker'},
  'l133-c2-t1': {Emma:'sakura-stapler', Sakura:'sakura-stapler'},
  'l140-c1-t1': {Rohan:'vintage-camera'},
  'l143-c2-t1': {Hannah:'neon-lime-test-patch'},
  'l143-c2-t2': {Asha:'neon-lime-test-patch'},
  'l143-c2-t3': {Hannah:'sage-green-sample', Asha:'sage-green-sample'},
  'l144-c1-t2': {Sakura:'broken-umbrella', Emma:'broken-umbrella'},
};
export function sceneActorCue(blockId: string | undefined, activeTurnKey: string, who: string): ActorCue | undefined {
  const turn=activeTurnKey.split(':').at(-1) ?? '';
  const cue=blockId ? SCENE_DIRECTIONS[blockId]?.turns[turn]?.[who] : undefined;
  const focus=OBJECT_FOCUS[turn]?.[who];
  return focus ? {...cue,focus} : cue;
}

export function sceneFootwear(blockId: string | undefined, who: string): 'sneakers' | undefined {
  return blockId ? SCENE_DIRECTIONS[blockId]?.footwear?.[who] : undefined;
}
