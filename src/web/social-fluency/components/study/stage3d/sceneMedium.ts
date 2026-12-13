// Explicitly verified from the curriculum setting. Do not infer from isolated
// mentions of texting in otherwise face-to-face dialogue.
const TEXT_MESSAGE_SCENES = new Set(['l18-conv-2','l34-conv-2','l41-conv-2','l48-conv-2','l66-conv-2','l74-conv-2','l90-conv-2','l94-conv-1','l94-conv-2','l98-conv-1','l108-conv-1']);
export const isTextMessageScene=(id:string)=>TEXT_MESSAGE_SCENES.has(id);

const PHONE_SCENES = new Set(['l54-conv-2','l55-conv-2','l58-conv-1','l59-conv-1','l63-conv-2','l69-conv-1','l69-conv-2','l73-conv-1','l73-conv-2','l75-conv-1','l77-conv-1','l84-conv-1','l84-conv-2','l86-conv-2','l91-conv-2','l103-conv-2','l104-conv-2','l128-conv-1','l142-conv-2']);
const VIDEO_SCENES = new Set(['l71-conv-2','l83-conv-1','l83-conv-2','l85-conv-2','l86-conv-1','l95-conv-1','l101-conv-1']);
export const remoteSceneMedium = (id?:string): 'phone'|'video'|undefined => id && PHONE_SCENES.has(id) ? 'phone' : id && VIDEO_SCENES.has(id) ? 'video' : undefined;
