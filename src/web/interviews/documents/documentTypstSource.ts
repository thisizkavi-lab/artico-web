// Original typesetting rules for Artico. The snapshot is an allow-list:
// no access to storage, DOM, private notes, example text, or remote resources.
export interface ArticoDocumentTypstSnapshot {
  readonly kind: "cv" | "letter" | "sop";
  readonly style: string;
  readonly format: "a4" | "letter";
  readonly sections: readonly { readonly id:string; readonly heading:string; readonly text:string }[];
  /** Present, even as "", means the learner's edited copy is authoritative. */
  readonly editedText?: string;
}

/** Produce a Typst *string literal*. Never insert learner text in markup/code context.
 * Typst and JSON have different Unicode escapes (notably tabs, controls, and surrogates). */
export function articoDocTypstLiteral(value: string): string {
  let result = '"';
  for (const ch of value) {
    const n = ch.codePointAt(0)!;
    if (ch === "\\") result += "\\\\";
    else if (ch === '"') result += '\\"';
    else if (ch === "\n") result += "\\n";
    else if (ch === "\r") result += "\\r";
    else if (ch === "\t") result += "\\t";
    else if (n >= 0xd800 && n <= 0xdfff) result += "\\u{fffd}";
    else if (n < 32 || (n >= 0x7f && n <= 0x9f) || n === 0x2028 || n === 0x2029) {
      result += "\\u{" + n.toString(16) + "}";
    } else result += ch;
  }
  return result + '"';
}

export function articoDocumentTypstSource(snapshot: ArticoDocumentTypstSnapshot): string {
  const q = articoDocTypstLiteral;
  const text = (s:string, styleArgs=""):string => {
    const asText = (part:string) => '#text(' + styleArgs + q(part) + ')';
    // Break pathological ASCII identifiers across physical lines without
    // adding a visible hyphen or an invisible copy/paste character. Leave
    // ordinary prose, dates, URLs and complex grapheme sequences unchanged.
    const parts = s.split(/([!-~]{90,})/g);
    return parts.map((part,i) => i%2
      ? (part.match(/.{1,35}/g)??[]).map(asText).join('#linebreak()')
      : asText(part)).join('') || asText('');
  };
  const cv = snapshot.kind === 'cv';
  const compact = snapshot.style === 'compact';
  const modern = snapshot.style === 'modern';
  const classic = !modern && !compact;
  const page = snapshot.format === 'letter' ? 'us-letter' : 'a4';
  const prose = !cv;
  const body = compact ? '10.5pt' : '11pt';
  const inset = prose ? 25.4 : compact ? 16 : 19;
  const headingGap = compact ? 9 : 14;
  const leading = prose ? '.68em' : compact ? '.41em' : '.51em';
  const displayText = typeof snapshot.editedText === 'string' ? snapshot.editedText :
    snapshot.sections.map(s => (cv?s.heading:'')+' '+s.text).join(' ');
  const fonts = [classic ? 'Libertinus Serif' : 'Source Sans 3'];
  if (/[\u3000-\u30ff\u31f0-\u31ff\u3400-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{323af}]/u.test(displayText))
    fonts.push('Noto Sans CJK JP');
  if (/[\u0900-\u097f\ua8e0-\ua8ff\u{11b00}-\u{11b5f}]/u.test(displayText))
    fonts.push('Noto Sans Devanagari');
  const font = fonts.length === 1 ? q(fonts[0]) : '('+fonts.map(q).join(', ')+')';
  const lines = [
    '// Artico document. All editable content is literal text.',
    '#set document(date: none)',
    '#set page(paper: "'+page+'", margin: (x: '+inset+'mm, y: '+(prose?25.4:compact?16:18)+'mm))',
    '#set text(font: '+font+', size: '+body+', fill: rgb("#202624"), lang: "en", hyphenate: false, ligatures: false)',
    '#set par(justify: false, leading: '+leading+', spacing: '+(prose?'0.86em':'0.40em')+')',
    '#show heading.where(level: 1): set block(above: '+headingGap+'pt, below: 5pt, sticky: true)',
    '#show heading.where(level: 1): it => block(width: 100%, sticky: true, above: '+headingGap+'pt, below: 5pt, inset: (bottom: 3pt), stroke: (bottom: 0.45pt + rgb("#aab3ad")), text(size: '+(modern?'12.5':'11.8')+'pt, weight: "bold", it.body))',
  ];

  // Put source commands on separate paragraphs or join their content explicitly;
  // newlines in the source language itself are not a reliable visual paragraph break.
  function gap(amount:string) { lines.push('#v('+amount+')'); }
  function block(contents:string, above='0pt', below='0pt', sticky=false) {
    lines.push('#block(width: 100%, above: '+above+', below: '+below+', sticky: '+sticky+')['+contents+']');
  }
  function sourceLines(s:string) { return s.replace(/\r\n?/g,'\n').split('\n'); }
  function plainParagraphs(s:string) {
    let run:string[]=[];
    const flush = () => {
      if (!run.length) return;
      block(run.map(s=>text(s)).join('#linebreak()'));
      run=[];
    };
    for (const ln of sourceLines(s)) {
      if (ln==='') { flush(); gap(prose?'0.85em':'0.60em'); }
      else run.push(ln);
    }
    flush();
  }

  // Do not infer or insert a salutation, heading, author, section label, or
  // contact line in edited copy; blank edited copy also never falls back.
  if (typeof snapshot.editedText === 'string') {
    plainParagraphs(snapshot.editedText);
    return lines.join('\n')+'\n';
  }

  let visible = false;
  for (const section of snapshot.sections) {
    if (!section.text.trim()) continue;
    if (cv && section.heading) lines.push('#heading(level: 1, '+q(section.heading)+')');
    else if (visible) gap(prose?'0.85em':'0.52em');
    visible=true;

    if (cv && section.id === 'contact') {
      const [first, ...rest] = sourceLines(section.text);
      // A contact-only entry (no name) is still a legal document. Do not
      // promote the email address or URL to name-size type.
      const isName = !!first && !/[@|]|https?:\/\/|www\.|\d{3}/i.test(first) && first.length<=100;
      const front = isName ? text(first,'size: '+(compact?19:22)+'pt, weight: "bold", ') : text(first);
      block(classic?'#align(center)['+front+']':front,'0pt','5pt');
      if (rest.length) {
        const contacts = rest.map(s=>text(s,'size: 9.8pt, ')).join('#linebreak()');
        block(classic?'#align(center)['+contacts+']':contacts);
      }
      continue;
    }
    if (!cv) { plainParagraphs(section.text); continue; }

    const rows = sourceLines(section.text);
    rows.forEach((line,i) => {
      if (!line) { gap('0.48em'); return; }
      const bullet = /^(\s*)([-•–])(\s+)(.*)$/.exec(line);
      if (bullet) {
        // The stored marker is itself printed, not replaced with a new bullet.
        const markerWidth = '1.0em';
        lines.push('#block(width: 100%, above: '+(compact?'3':'4')+'pt, below: '+(compact?'3':'4')+'pt)['
          +'#pad(left: '+markerWidth+')[#h(-'+markerWidth+')#box(width: '+markerWidth+')['+text(bullet[1]+bullet[2]+bullet[3])+']'+text(bullet[4])+']]');
        return;
      }
      const entry = /^([^|]+)(\|[^|]+)(\|\s*[^|]+)$/.exec(line);
      if (entry && /(?:\b(?:19|20)\d{2}\b|present|expected|current)/i.test(entry[3])) {
        // Typical short dates align to the far edge. Long free text stays
        // in normal line flow. Keep literal separators and learner wording.
        const gapCode = entry[3].length<=35 && entry[1].length+entry[2].length<100 ? '#h(1fr)' : '';
        block(text(entry[1],'weight: "bold", ')+text(entry[2])+gapCode+
          text(entry[3],'size: '+(compact?'9.8':'10.2')+'pt, fill: rgb("#3c4742"), '),
          compact?'4pt':'6pt',compact?'2pt':'3pt', i+1<rows.length && !!rows[i+1] && !rows[i+1].includes('|'));
        return;
      }
      block(text(line),compact?'2.4pt':'3.2pt',compact?'2.4pt':'3.2pt');
    });
  }
  return lines.join('\n')+'\n';
}
