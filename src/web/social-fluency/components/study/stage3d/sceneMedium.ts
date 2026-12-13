// Explicitly verified from the curriculum setting. Do not infer from isolated
// mentions of texting in otherwise face-to-face dialogue.
const TEXT_MESSAGE_SCENES = new Set(['l18-conv-2','l34-conv-2','l41-conv-2','l48-conv-2','l66-conv-2']);
export const isTextMessageScene=(id:string)=>TEXT_MESSAGE_SCENES.has(id);
