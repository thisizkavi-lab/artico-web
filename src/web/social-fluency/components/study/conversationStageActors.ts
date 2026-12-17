import type { AvatarKey, ConversationTurn } from '../../types/course';

interface StageActor {
  key: string;
  who: string;
  avatar?: AvatarKey;
  speakerIndex: number;
  side: 'left' | 'right';
}

/** A named role is one character even if a later line has a different voice slot.
 * The speakerIndex on the turn itself is still used by audio as authored. */
export function conversationStageActors(turns: ConversationTurn[]) {
  const cast = new Map<string, StageActor>();
  for (const turn of turns) {
    if (cast.size >= 3 || cast.has(turn.who)) continue;
    cast.set(turn.who, {
      key: `${turn.speakerIndex}:${turn.who}`,
      who: turn.who,
      avatar: turn.avatar,
      speakerIndex: turn.speakerIndex,
      side: turn.side,
    });
  }
  const allActors = Array.from(cast.values());
  const leftActors = allActors.filter((a) => a.side === 'left');
  const rightActors = allActors.filter((a) => a.side === 'right');
  if (!leftActors.length && rightActors.length >= 2) {
    leftActors.push({ ...rightActors.shift()!, side: 'left' });
  } else if (!rightActors.length && leftActors.length >= 2) {
    rightActors.push({ ...leftActors.pop()!, side: 'right' });
  }
  return { allActors, leftActors, rightActors };
}
