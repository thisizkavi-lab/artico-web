// Watermark-free, selectable-text PDF print export (via isolated same-origin print iframe),
// clean Plain-Text ATS Parsing preview generator, and Jake's-Resume-inspired LaTeX (.tex) generator.
// Zero paid services, zero external APIs, 100% client-side privacy.

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const LATEX_SPECIAL_MAP = {
  '\\': '\\textbackslash{}',
  '&': '\\&',
  '%': '\\%',
  '$': '\\$',
  '#': '\\#',
  '_': '\\_',
  '{': '\\{',
  '}': '\\}',
  '~': '\\textasciitilde{}',
  '^': '\\textasciicircum{}',
}

export function escapeLatex(text = '') {
  return String(text).replace(/[\\&%$#_{}~^]/g, (ch) => LATEX_SPECIAL_MAP[ch] || ch)
}

export const RESUME_SECTION_META = {
  summary: { title: 'SUMMARY', jaTitle: '職務要約 (Summary)' },
  experience: { title: 'EXPERIENCE', jaTitle: '職務経歴 (Experience)' },
  education: { title: 'EDUCATION', jaTitle: '学歴 (Education)' },
  projects: { title: 'PROJECTS', jaTitle: 'プロジェクト (Projects)' },
  skills: { title: 'SKILLS & LANGUAGES', jaTitle: 'スキル・語学 (Skills)' },
  certifications: { title: 'LICENSES & CERTIFICATIONS', jaTitle: '資格・免許 (Certifications)' },
  publications: { title: 'PUBLICATIONS', jaTitle: '論文・出版物 (Publications)' },
  grants: { title: 'GRANTS, FELLOWSHIPS & AWARDS', jaTitle: '研究費・奨学金・受賞 (Grants)' },
  teaching: { title: 'TEACHING & MENTORING', jaTitle: '教育・指導歴 (Teaching)' },
}

export function visibleResumeSections(resume) {
  const hidden = new Set(resume.hiddenSections || [])
  return (resume.sectionOrder || []).filter((id) => !hidden.has(id) && RESUME_SECTION_META[id])
}

function hasText(val) {
  return typeof val === 'string' && val.trim().length > 0
}

function nonEmptyExperience(list = []) {
  return list.filter(
    (item) =>
      item &&
      (hasText(item.role) ||
        hasText(item.org) ||
        (Array.isArray(item.bullets) && item.bullets.some((b) => hasText(b)))),
  )
}

function nonEmptyEducation(list = []) {
  return list.filter((edu) => edu && (hasText(edu.degree) || hasText(edu.school)))
}

function nonEmptyProjects(list = []) {
  return list.filter(
    (p) =>
      p &&
      (hasText(p.name) || (Array.isArray(p.bullets) && p.bullets.some((b) => hasText(b)))),
  )
}

function nonEmptySkills(list = []) {
  return list.filter((sk) => sk && (hasText(sk.category) || hasText(sk.items)))
}

function nonEmptyCertifications(list = []) {
  return list.filter((c) => c && hasText(c.name))
}

function nonEmptyPublications(list = []) {
  return list.filter((pub) => pub && hasText(pub.citation))
}

function nonEmptyGrants(list = []) {
  return list.filter((g) => g && hasText(g.title))
}

function nonEmptyTeaching(list = []) {
  return list.filter((t) => t && (hasText(t.role) || hasText(t.org)))
}

/**
 * Generates an honest plain-text extraction preview showing how a linear text parser
 * reads the resume top-to-bottom (no fake ATS score claims).
 */
export function buildResumePlainText(resume) {
  const lines = []
  const h = resume.header || {}
  if (hasText(h.fullName)) lines.push(h.fullName.trim().toUpperCase())
  if (hasText(h.headline)) lines.push(h.headline.trim())
  const contact = [h.location, h.phone, h.email, h.links].filter(hasText).map((s) => s.trim()).join(' | ')
  if (contact) lines.push(contact)
  lines.push('')

  for (const sec of visibleResumeSections(resume)) {
    const secLines = []
    if (sec === 'summary' && hasText(resume.summary)) {
      secLines.push(resume.summary.trim())
    } else if (sec === 'experience') {
      for (const item of nonEmptyExperience(resume.experience)) {
        const heading = [item.role, item.org ? `${item.org}${hasText(item.location) ? `, ${item.location}` : ''}` : '']
          .filter(hasText)
          .join(' | ')
        if (heading || hasText(item.dates)) {
          secLines.push(`${heading}${hasText(item.dates) ? ` (${item.dates.trim()})` : ''}`.trim())
        }
        for (const b of item.bullets || []) {
          if (hasText(b)) secLines.push(`  - ${b.trim()}`)
        }
      }
    } else if (sec === 'education') {
      for (const edu of nonEmptyEducation(resume.education)) {
        const heading = [edu.degree, edu.school ? `${edu.school}${hasText(edu.location) ? `, ${edu.location}` : ''}` : '']
          .filter(hasText)
          .join(' | ')
        secLines.push(`${heading}${hasText(edu.dates) ? ` (${edu.dates.trim()})` : ''}`.trim())
        if (hasText(edu.details)) secLines.push(`  ${edu.details.trim()}`)
      }
    } else if (sec === 'projects') {
      for (const p of nonEmptyProjects(resume.projects)) {
        secLines.push(`${p.name || ''}${hasText(p.stack) ? ` [${p.stack.trim()}]` : ''}${hasText(p.dates) ? ` (${p.dates.trim()})` : ''}`.trim())
        for (const b of p.bullets || []) {
          if (hasText(b)) secLines.push(`  - ${b.trim()}`)
        }
      }
    } else if (sec === 'skills') {
      for (const sk of nonEmptySkills(resume.skills)) {
        secLines.push(hasText(sk.category) ? `${sk.category.trim()}: ${(sk.items || '').trim()}` : (sk.items || '').trim())
      }
    } else if (sec === 'certifications') {
      for (const c of nonEmptyCertifications(resume.certifications)) {
        secLines.push(`${c.name.trim()}${hasText(c.issuer) ? ` | ${c.issuer.trim()}` : ''}${hasText(c.date) ? ` (${c.date.trim()})` : ''}`)
      }
    } else if (sec === 'publications') {
      for (const pub of nonEmptyPublications(resume.publications)) {
        secLines.push(`- ${pub.citation.trim()}`)
      }
    } else if (sec === 'grants') {
      for (const g of nonEmptyGrants(resume.grants)) {
        secLines.push(`${g.title.trim()}${hasText(g.org) ? ` | ${g.org.trim()}` : ''}${hasText(g.dates) ? ` (${g.dates.trim()})` : ''}`)
      }
    } else if (sec === 'teaching') {
      for (const t of nonEmptyTeaching(resume.teaching)) {
        secLines.push(`${(t.role || '').trim()}${hasText(t.org) ? ` | ${t.org.trim()}` : ''}${hasText(t.dates) ? ` (${t.dates.trim()})` : ''}`.trim())
        if (hasText(t.details)) secLines.push(`  ${t.details.trim()}`)
      }
    }

    if (secLines.length > 0) {
      lines.push(RESUME_SECTION_META[sec].title)
      lines.push('-'.repeat(RESUME_SECTION_META[sec].title.length))
      lines.push(...secLines)
      lines.push('')
    }
  }
  return lines.join('\n').trim()
}

/**
 * Generates clean, valid single-column LaTeX source with \input{glyphtounicode} and \pdfgentounicode=1
 * so ligatures (fi, fl, ff) map cleanly to Unicode for selectable-text PDF compilation.
 */
export function buildResumeLatex(resume) {
  const h = resume.header || {}
  const paper = resume.paperSize === 'a4' ? 'a4paper' : 'letterpaper'
  const out = [
    `\\documentclass[${paper},10pt]{article}`,
    '\\usepackage[margin=0.6in]{geometry}',
    '\\usepackage[T1]{fontenc}',
    '\\usepackage{lmodern}',
    '\\usepackage{enumitem}',
    '\\usepackage[hidelinks]{hyperref}',
    '\\usepackage{titlesec}',
    '% Ensure PDF ligatures (fi, fl, ff) extract cleanly as standard Unicode text',
    '\\input{glyphtounicode}',
    '\\pdfgentounicode=1',
    '\\pagestyle{empty}',
    '\\setlength{\\parindent}{0pt}',
    '\\titleformat{\\section}{\\bfseries\\large\\scshape}{}{0em}{}[\\titlerule]',
    '\\titlespacing{\\section}{0pt}{10pt}{4pt}',
    '\\setlist[itemize]{noitemsep, topsep=2pt, leftmargin=1.4em}',
    '\\begin{document}',
    `{\\LARGE\\bfseries ${escapeLatex(h.fullName || 'Your Name')}}\\par\\vspace{2pt}`,
  ]
  if (hasText(h.headline)) out.push(`{\\normalsize ${escapeLatex(h.headline.trim())}}\\par\\vspace{2pt}`)
  const contact = [h.location, h.phone, h.email, h.links]
    .filter(hasText)
    .map((s) => escapeLatex(s.trim()))
    .join(' $\\cdot$ ')
  if (contact) out.push(`{\\small ${contact}}\\par\\vspace{4pt}`)

  for (const sec of visibleResumeSections(resume)) {
    const body = []
    if (sec === 'summary' && hasText(resume.summary)) {
      const normalizedSummary = resume.summary.trim().replace(/\n+/g, ' ')
      body.push(`${escapeLatex(normalizedSummary)}\\par`)
    } else if (sec === 'experience') {
      for (const item of nonEmptyExperience(resume.experience)) {
        body.push(`\\textbf{${escapeLatex((item.role || '').trim())}} \\hfill ${escapeLatex((item.dates || '').trim())}\\\\`)
        const orgLine = `${(item.org || '').trim()}${hasText(item.location) ? `, ${item.location.trim()}` : ''}`
        if (orgLine) body.push(`\\textit{${escapeLatex(orgLine)}}`)
        const bullets = (item.bullets || []).filter(hasText)
        if (bullets.length > 0) {
          body.push('\\begin{itemize}')
          for (const b of bullets) body.push(`  \\item ${escapeLatex(b.trim())}`)
          body.push('\\end{itemize}')
          body.push('\\vspace{4pt}')
        } else {
          body.push('\\par\\vspace{4pt}')
        }
      }
    } else if (sec === 'education') {
      for (const edu of nonEmptyEducation(resume.education)) {
        body.push(
          `\\textbf{${escapeLatex((edu.school || '').trim())}}${hasText(edu.location) ? `, ${escapeLatex(edu.location.trim())}` : ''} \\hfill ${escapeLatex((edu.dates || '').trim())}\\\\`,
        )
        body.push(
          `\\textit{${escapeLatex((edu.degree || '').trim())}}${hasText(edu.details) ? ` \\\\ {\\small ${escapeLatex(edu.details.trim())}}` : ''}\\par\\vspace{4pt}`,
        )
      }
    } else if (sec === 'projects') {
      for (const p of nonEmptyProjects(resume.projects)) {
        body.push(
          `\\textbf{${escapeLatex((p.name || '').trim())}}${hasText(p.stack) ? ` $|$ \\textit{${escapeLatex(p.stack.trim())}}` : ''} \\hfill ${escapeLatex((p.dates || '').trim())}`,
        )
        const bullets = (p.bullets || []).filter(hasText)
        if (bullets.length > 0) {
          body.push('\\begin{itemize}')
          for (const b of bullets) body.push(`  \\item ${escapeLatex(b.trim())}`)
          body.push('\\end{itemize}')
          body.push('\\vspace{4pt}')
        } else {
          body.push('\\par\\vspace{4pt}')
        }
      }
    } else if (sec === 'skills') {
      const items = nonEmptySkills(resume.skills)
      if (items.length > 0) {
        body.push('\\begin{itemize}')
        for (const sk of items) {
          if (hasText(sk.category)) {
            body.push(`  \\item \\textbf{${escapeLatex(sk.category.trim())}:} ${escapeLatex((sk.items || '').trim())}`)
          } else {
            body.push(`  \\item ${escapeLatex((sk.items || '').trim())}`)
          }
        }
        body.push('\\end{itemize}')
      }
    } else if (sec === 'certifications') {
      const items = nonEmptyCertifications(resume.certifications)
      if (items.length > 0) {
        body.push('\\begin{itemize}')
        for (const c of items) {
          body.push(
            `  \\item \\textbf{${escapeLatex(c.name.trim())}}${hasText(c.issuer) ? `, ${escapeLatex(c.issuer.trim())}` : ''}${hasText(c.date) ? ` (${escapeLatex(c.date.trim())})` : ''}`,
          )
        }
        body.push('\\end{itemize}')
      }
    } else if (sec === 'publications') {
      const items = nonEmptyPublications(resume.publications)
      if (items.length > 0) {
        body.push('\\begin{itemize}')
        for (const pub of items) body.push(`  \\item ${escapeLatex(pub.citation.trim())}`)
        body.push('\\end{itemize}')
      }
    } else if (sec === 'grants') {
      const items = nonEmptyGrants(resume.grants)
      if (items.length > 0) {
        body.push('\\begin{itemize}')
        for (const g of items) {
          body.push(
            `  \\item \\textbf{${escapeLatex(g.title.trim())}}${hasText(g.org) ? `, ${escapeLatex(g.org.trim())}` : ''}${hasText(g.dates) ? ` (${escapeLatex(g.dates.trim())})` : ''}`,
          )
        }
        body.push('\\end{itemize}')
      }
    } else if (sec === 'teaching') {
      for (const t of nonEmptyTeaching(resume.teaching)) {
        body.push(`\\textbf{${escapeLatex((t.role || '').trim())}} \\hfill ${escapeLatex((t.dates || '').trim())}\\\\`)
        body.push(
          `\\textit{${escapeLatex((t.org || '').trim())}}${hasText(t.details) ? ` \\\\ {\\small ${escapeLatex(t.details.trim())}}` : ''}\\par\\vspace{4pt}`,
        )
      }
    }

    if (body.length > 0) {
      out.push(`\\section*{${escapeLatex(RESUME_SECTION_META[sec].title)}}`)
      out.push(...body)
    }
  }

  out.push('\\end{document}')
  return out.join('\n')
}

export function buildResumePrintHtml(resume) {
  const h = resume.header || {}
  const tpl = resume.template || 'classic-serif'
  const pageSize = resume.paperSize === 'a4' ? 'A4' : 'letter'
  const isSerif = tpl === 'classic-serif' || tpl === 'academic-cv'
  const isCompact = tpl === 'latex-compact'
  const isModern = tpl === 'modern-clean'
  const docLabel = tpl === 'academic-cv' || resume.region === 'uk-ireland' ? 'CV' : 'Resume'
  const accent = isModern ? '#1e4268' : '#111827'
  const fontFamily = isSerif
    ? 'Georgia, "Times New Roman", Cambria, serif'
    : '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  const bodyPt = isCompact ? '9.8pt' : '10.4pt'
  const margin = isCompact ? '0.5in' : '0.62in'

  const contactParts = [h.location, h.phone, h.email, h.links].filter(hasText).map((s) => escapeHtml(s.trim()))

  const sectionHtml = visibleResumeSections(resume)
    .map((sec) => {
      const heading = `<h2 class="sec-h">${escapeHtml(RESUME_SECTION_META[sec].title)}</h2>`
      if (sec === 'summary') {
        if (!hasText(resume.summary)) return ''
        return `<section>${heading}<p class="summary">${escapeHtml(resume.summary.trim())}</p></section>`
      }
      if (sec === 'experience') {
        const items = nonEmptyExperience(resume.experience)
          .map((item) => {
            const bullets = (item.bullets || []).filter(hasText)
            const bulletsHtml = bullets.length
              ? `<ul>${bullets.map((b) => `<li>${escapeHtml(b.trim())}</li>`).join('')}</ul>`
              : ''
            return `<div class="entry">
              <div class="row"><strong>${escapeHtml((item.role || '').trim())}</strong><span class="dates">${escapeHtml((item.dates || '').trim())}</span></div>
              ${hasText(item.org) || hasText(item.location) ? `<div class="row sub"><em>${escapeHtml((item.org || '').trim())}</em><span>${escapeHtml((item.location || '').trim())}</span></div>` : ''}
              ${bulletsHtml}
            </div>`
          })
          .join('')
        return items ? `<section>${heading}${items}</section>` : ''
      }
      if (sec === 'education') {
        const items = nonEmptyEducation(resume.education)
          .map(
            (edu) => `<div class="entry">
              <div class="row"><strong>${escapeHtml((edu.school || '').trim())}</strong><span class="dates">${escapeHtml((edu.dates || '').trim())}</span></div>
              <div class="row sub"><em>${escapeHtml((edu.degree || '').trim())}</em><span>${escapeHtml((edu.location || '').trim())}</span></div>
              ${hasText(edu.details) ? `<p class="detail">${escapeHtml(edu.details.trim())}</p>` : ''}
            </div>`,
          )
          .join('')
        return items ? `<section>${heading}${items}</section>` : ''
      }
      if (sec === 'projects') {
        const items = nonEmptyProjects(resume.projects)
          .map((p) => {
            const bullets = (p.bullets || []).filter(hasText)
            const bulletsHtml = bullets.length
              ? `<ul>${bullets.map((b) => `<li>${escapeHtml(b.trim())}</li>`).join('')}</ul>`
              : ''
            return `<div class="entry">
              <div class="row"><strong>${escapeHtml((p.name || '').trim())}${hasText(p.stack) ? ` <span class="stack">| ${escapeHtml(p.stack.trim())}</span>` : ''}</strong><span class="dates">${escapeHtml((p.dates || '').trim())}</span></div>
              ${bulletsHtml}
            </div>`
          })
          .join('')
        return items ? `<section>${heading}${items}</section>` : ''
      }
      if (sec === 'skills') {
        const items = nonEmptySkills(resume.skills)
          .map((s) =>
            hasText(s.category)
              ? `<p class="skill-line"><strong>${escapeHtml(s.category.trim())}:</strong> ${escapeHtml((s.items || '').trim())}</p>`
              : `<p class="skill-line">${escapeHtml((s.items || '').trim())}</p>`,
          )
          .join('')
        return items ? `<section>${heading}${items}</section>` : ''
      }
      if (sec === 'certifications') {
        const items = nonEmptyCertifications(resume.certifications)
          .map(
            (c) =>
              `<div class="row skill-line"><span><strong>${escapeHtml(c.name.trim())}</strong>${hasText(c.issuer) ? `, ${escapeHtml(c.issuer.trim())}` : ''}</span><span class="dates">${escapeHtml((c.date || '').trim())}</span></div>`,
          )
          .join('')
        return items ? `<section>${heading}${items}</section>` : ''
      }
      if (sec === 'publications') {
        const items = nonEmptyPublications(resume.publications)
          .map((p) => `<li>${escapeHtml(p.citation.trim())}</li>`)
          .join('')
        return items ? `<section>${heading}<ul>${items}</ul></section>` : ''
      }
      if (sec === 'grants') {
        const items = nonEmptyGrants(resume.grants)
          .map(
            (g) =>
              `<div class="row skill-line"><span><strong>${escapeHtml(g.title.trim())}</strong>${hasText(g.org) ? `, ${escapeHtml(g.org.trim())}` : ''}</span><span class="dates">${escapeHtml((g.dates || '').trim())}</span></div>`,
          )
          .join('')
        return items ? `<section>${heading}${items}</section>` : ''
      }
      if (sec === 'teaching') {
        const items = nonEmptyTeaching(resume.teaching)
          .map(
            (t) => `<div class="entry">
              <div class="row"><strong>${escapeHtml((t.role || '').trim())}</strong><span class="dates">${escapeHtml((t.dates || '').trim())}</span></div>
              ${hasText(t.org) ? `<div class="sub"><em>${escapeHtml(t.org.trim())}</em></div>` : ''}
              ${hasText(t.details) ? `<p class="detail">${escapeHtml(t.details.trim())}</p>` : ''}
            </div>`,
          )
          .join('')
        return items ? `<section>${heading}${items}</section>` : ''
      }
      return ''
    })
    .filter(Boolean)
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml((h.fullName || 'Applicant').trim())} - ${docLabel}</title>
<style>
  @page { size: ${pageSize}; margin: ${margin}; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: #111827;
    background: #ffffff;
    font-family: ${fontFamily};
    font-size: ${bodyPt};
    line-height: ${isCompact ? '1.32' : '1.42'};
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  header {
    text-align: ${isModern ? 'left' : 'center'};
    margin-bottom: ${isCompact ? '8pt' : '11pt'};
    ${isModern ? `border-bottom: 1.5pt solid ${accent}; padding-bottom: 6pt;` : ''}
  }
  h1 {
    margin: 0 0 2pt;
    font-size: ${isCompact ? '17pt' : '19pt'};
    letter-spacing: ${isSerif ? '0.02em' : '-0.01em'};
    color: ${accent};
  }
  .headline { margin: 0 0 3pt; font-size: 10.5pt; color: #374151; }
  .contact { margin: 0; font-size: 9.2pt; color: #374151; }
  section { margin-bottom: ${isCompact ? '7pt' : '9.5pt'}; }
  .sec-h {
    margin: 0 0 4.5pt;
    font-size: ${isCompact ? '9.8pt' : '10.4pt'};
    letter-spacing: 0.08em;
    color: ${accent};
    border-bottom: 0.85pt solid ${isModern ? '#c5d4e6' : '#1f2937'};
    padding-bottom: 1.8pt;
    page-break-after: avoid;
  }
  .entry { margin-bottom: ${isCompact ? '5.5pt' : '7pt'}; page-break-inside: avoid; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
  .dates { font-size: 9.2pt; color: #374151; white-space: nowrap; }
  .sub { font-size: 9.6pt; color: #374151; margin-bottom: 2pt; }
  .stack { font-weight: 400; font-style: italic; color: #374151; }
  .summary, .detail, .skill-line { margin: 0 0 2.5pt; }
  ul { margin: 2pt 0 0; padding-left: 14pt; }
  li { margin-bottom: ${isCompact ? '1.8pt' : '2.5pt'}; }
</style>
</head>
<body>
  <header>
    <h1>${escapeHtml((h.fullName || 'Your Name').trim())}</h1>
    ${hasText(h.headline) ? `<p class="headline">${escapeHtml(h.headline.trim())}</p>` : ''}
    ${contactParts.length ? `<p class="contact">${contactParts.join(' &middot; ')}</p>` : ''}
  </header>
  ${sectionHtml}
</body>
</html>`
}

export function buildCoverLetterPrintHtml(letter) {
  const tpl = letter.template || 'classic-serif'
  const pageSize = letter.paperSize === 'a4' ? 'A4' : 'letter'
  const isSerif = tpl === 'classic-serif'
  const isCompact = tpl === 'compact-direct'
  const accent = tpl === 'modern-clean' ? '#1e4268' : '#111827'
  const fontFamily = isSerif
    ? 'Georgia, "Times New Roman", Cambria, serif'
    : '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  const contact = [letter.senderLocation, letter.senderPhone, letter.senderEmail].filter(hasText).map((s) => escapeHtml(s.trim()))
  const paragraphs = [letter.opening, letter.body1, letter.body2, letter.closing].filter(hasText)

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml((letter.senderName || 'Cover Letter').trim())} - Cover Letter</title>
<style>
  @page { size: ${pageSize}; margin: ${isCompact ? '0.68in' : '0.85in'}; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: #111827;
    background: #ffffff;
    font-family: ${fontFamily};
    font-size: ${isCompact ? '10.1pt' : '10.8pt'};
    line-height: ${isCompact ? '1.46' : '1.56'};
  }
  header {
    border-bottom: ${isCompact ? '1pt' : '1.2pt'} solid ${accent};
    padding-bottom: ${isCompact ? '6pt' : '8pt'};
    margin-bottom: ${isCompact ? '13pt' : '18pt'};
  }
  h1 { margin: 0 0 3pt; font-size: ${isCompact ? '15.5pt' : '17pt'}; color: ${accent}; }
  .contact { margin: 0; font-size: 9.4pt; color: #4b5563; }
  .meta { margin: 0 0 ${isCompact ? '11pt' : '14pt'}; font-size: 10pt; color: #374151; }
  p { margin: 0 0 ${isCompact ? '9pt' : '11pt'}; white-space: pre-line; }
  .signoff { margin-top: ${isCompact ? '12pt' : '16pt'}; }
</style>
</head>
<body>
  <header>
    <h1>${escapeHtml((letter.senderName || 'Your Name').trim())}</h1>
    ${contact.length ? `<p class="contact">${contact.join(' &middot; ')}</p>` : ''}
  </header>
  <div class="meta">
    ${hasText(letter.date) ? `<div>${escapeHtml(letter.date.trim())}</div>` : ''}
    ${hasText(letter.recipientName) ? `<div>${escapeHtml(letter.recipientName.trim())}</div>` : ''}
    ${hasText(letter.companyName) ? `<div>${escapeHtml(letter.companyName.trim())}</div>` : ''}
    ${hasText(letter.companyLocation) ? `<div>${escapeHtml(letter.companyLocation.trim())}</div>` : ''}
  </div>
  <p>${escapeHtml((letter.salutation || 'Dear Hiring Team,').trim())}</p>
  ${paragraphs.map((p) => `<p>${escapeHtml(p.trim())}</p>`).join('')}
  <div class="signoff">
    <p>${escapeHtml((letter.signoff || 'Sincerely,').trim())}<br/><strong>${escapeHtml((letter.senderName || '').trim())}</strong></p>
  </div>
</body>
</html>`
}

/**
 * Triggers a clean, selectable-text, watermark-free PDF print dialog using a hidden
 * same-origin iframe (never blocked by pop-up blockers, zero Artico chrome printed).
 * Uses idempotent onafterprint cleanup plus a generous safety timer so non-blocking
 * print sheets (Safari/WebKit/mobile) never lose their print document prematurely.
 */
export function printHtmlAsPdf(html) {
  if (typeof document === 'undefined') return false
  const iframe = document.createElement('iframe')
  iframe.setAttribute('aria-hidden', 'true')
  iframe.style.position = 'fixed'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = '0'
  iframe.style.right = '0'
  iframe.style.bottom = '0'
  document.body.appendChild(iframe)

  const win = iframe.contentWindow
  if (!win) {
    iframe.remove()
    return false
  }
  win.document.open()
  win.document.write(html)
  win.document.close()

  let cleaned = false
  let fallbackTimer = null
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    if (fallbackTimer) window.clearTimeout(fallbackTimer)
    iframe.remove()
  }

  win.onafterprint = cleanup
  fallbackTimer = window.setTimeout(cleanup, 60000)

  window.setTimeout(() => {
    try {
      win.focus()
      win.print()
    } catch {
      cleanup()
    }
  }, 150)
  return true
}

export function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  if (typeof document === 'undefined') return false
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}
