/**
 * Per-scene direction for the Little Prince clay stage.
 *
 * This is the single place to control what each character carries in a scene.
 * Keys are conversation block IDs; inner keys are speaker names exactly as they
 * appear in the lesson (`turn.who`). Prop IDs refer to `props` in
 * `public/little-prince/manifest.json`.
 *
 * Example: to give Sakura a tote bag in Lesson 1 Scene 1, add
 *   Sakura: { props: ['tote'] }
 * once a `tote` prop exists in the manifest.
 */

export type LittlePrincePropId = 'briefcase' | (string & {});

export interface ActorDirection {
  /** Items held in the character's resting hand (drawn with correct occlusion). */
  props?: LittlePrincePropId[];
}

export interface SceneDirection {
  actors?: Record<string, ActorDirection>;
}

export const LITTLE_PRINCE_SCENE_DIRECTIONS: Record<string, SceneDirection> = {
  // Morning in the Apartment Elevator: the neighbour is leaving for an early meeting.
  'l1-conv-1': {
    actors: {
      Neighbor: { props: ['briefcase'] },
    },
  },
};

export function propsForActor(
  blockId: string | undefined,
  who: string
): LittlePrincePropId[] {
  if (!blockId) return [];
  return LITTLE_PRINCE_SCENE_DIRECTIONS[blockId]?.actors?.[who]?.props ?? [];
}
