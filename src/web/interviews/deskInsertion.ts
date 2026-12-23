// Preserve the browser's textarea selection across notebook clicks.
// The native attempt remains the only source of truth for the answer.
export function articoDeskInsert(
  field: HTMLTextAreaElement|null, value: string, phrase: string,
  update:(text:string)=>void, notify:(text:string)=>void, japanese:boolean
): void {
  const text = field?.value ?? value;
  const start = Math.max(0, Math.min(text.length, field?.selectionStart ?? text.length));
  const end = Math.max(start, Math.min(text.length, field?.selectionEnd ?? start));
  // A contextual starting phrase ends in an ellipsis to show where writing continues.
  const fragment = phrase.trim().replace(/(?:…|\.\.\.)$/u, "").trimEnd();
  if (!fragment) return;
  const before=text.slice(0,start),after=text.slice(end);
  const left = before&&!/\s$/u.test(before)&&!/[([{“‘]$/u.test(before)&&!/^\p{P}/u.test(fragment) ? " " : "";
  const right = after && !/^\s|^[),.!?;:…’”]/u.test(after) && !/\s$/u.test(fragment) ? " " : "";
  const insertion = left + fragment + right;
  update(before+insertion+after);
  notify(japanese?"表現を挿入しました。":"Phrase inserted.");
  requestAnimationFrame(()=>{if(field?.isConnected){field.focus(); const caret=before.length+insertion.length;field.setSelectionRange(caret,caret);}});
}
export function articoDeskSelectedWords(field:HTMLTextAreaElement|null):string {
  if(!field) return "";
  const start=field.selectionStart??0,end=field.selectionEnd??start;
  return field.value.slice(start,end).trim();
}
