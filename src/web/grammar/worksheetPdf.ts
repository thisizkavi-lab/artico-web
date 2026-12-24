// Pure TypeScript A4 vector PDF generator for Essential Grammar worksheets.
// Outputs standards-compliant PDF 1.4 bytes with zero external dependencies so
// learners can preview the sheet right inside the browser and download it cleanly.

import type { GrammarChapter, WorksheetSection } from './types'

const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN_X = 48
const MARGIN_TOP = 50
const MARGIN_BOTTOM = 54
const CONTENT_W = PAGE_W - MARGIN_X * 2

type PdfFont = 'F1' | 'F2' | 'F3' | 'F4' // Helvetica, Helvetica-Bold, Helvetica-Oblique, Times-Bold

function sanitizePdfText(input: string): string {
  return String(input ?? '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\u2192/g, '->')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .trim()
}

function pdfEscape(text: string): string {
  return sanitizePdfText(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
}

function estimateCharWidth(ch: string): number {
  if ('ijlI1.,;:!|\' '.includes(ch)) return 0.28
  if ('frt()[]/-'.includes(ch)) return 0.35
  if ('mwMW@#%'.includes(ch)) return 0.82
  if (ch >= 'A' && ch <= 'Z') return 0.67
  return 0.54
}

function measureWidth(text: string, fontSize: number, bold = false): number {
  const clean = sanitizePdfText(text)
  let sum = 0
  for (let i = 0; i < clean.length; i += 1) {
    sum += estimateCharWidth(clean[i])
  }
  return sum * fontSize * (bold ? 1.05 : 1.0)
}

function wrapText(text: string, maxWidth: number, fontSize: number, bold = false): string[] {
  const clean = sanitizePdfText(text)
  if (!clean) return []
  const words = clean.split(' ')
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (measureWidth(candidate, fontSize, bold) <= maxWidth) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

function fmt(n: number): string {
  return Number(n.toFixed(2)).toString()
}

class PdfDocBuilder {
  private pages: string[][] = []
  private cmds: string[] = []
  public y = PAGE_H - MARGIN_TOP

  constructor() {
    this.startPage()
  }

  private startPage() {
    this.cmds = []
    this.pages.push(this.cmds)
    this.y = PAGE_H - MARGIN_TOP
  }

  ensureSpace(needed: number) {
    if (this.y - needed < MARGIN_BOTTOM) {
      this.startPage()
    }
  }

  setFill(r: number, g: number, b: number) {
    this.cmds.push(`${fmt(r)} ${fmt(g)} ${fmt(b)} rg`)
  }

  setStroke(r: number, g: number, b: number) {
    this.cmds.push(`${fmt(r)} ${fmt(g)} ${fmt(b)} RG`)
  }

  drawLine(x1: number, y1: number, x2: number, y2: number, width = 0.75) {
    this.cmds.push(`${fmt(width)} w ${fmt(x1)} ${fmt(y1)} m ${fmt(x2)} ${fmt(y2)} l S`)
  }

  drawRect(
    x: number,
    yBottom: number,
    w: number,
    h: number,
    mode: 'f' | 'S' | 'B' = 'f',
    strokeWidth = 0.75,
  ) {
    if (mode !== 'f') this.cmds.push(`${fmt(strokeWidth)} w`)
    this.cmds.push(`${fmt(x)} ${fmt(yBottom)} ${fmt(w)} ${fmt(h)} re ${mode}`)
  }

  drawRoundedRect(
    x: number,
    yBottom: number,
    w: number,
    h: number,
    r: number,
    mode: 'f' | 'S' | 'B' = 'B',
    strokeWidth = 0.9,
  ) {
    const rad = Math.min(r, w / 2, h / 2)
    const k = rad * 0.5523
    const x2 = x + w
    const y2 = yBottom + h
    if (mode !== 'f') this.cmds.push(`${fmt(strokeWidth)} w`)
    this.cmds.push(
      [
        `${fmt(x + rad)} ${fmt(yBottom)} m`,
        `${fmt(x2 - rad)} ${fmt(yBottom)} l`,
        `${fmt(x2 - rad + k)} ${fmt(yBottom)} ${fmt(x2)} ${fmt(yBottom + rad - k)} ${fmt(x2)} ${fmt(yBottom + rad)} c`,
        `${fmt(x2)} ${fmt(y2 - rad)} l`,
        `${fmt(x2)} ${fmt(y2 - rad + k)} ${fmt(x2 - rad + k)} ${fmt(y2)} ${fmt(x2 - rad)} ${fmt(y2)} c`,
        `${fmt(x + rad)} ${fmt(y2)} l`,
        `${fmt(x + rad - k)} ${fmt(y2)} ${fmt(x)} ${fmt(y2 - rad + k)} ${fmt(x)} ${fmt(y2 - rad)} c`,
        `${fmt(x)} ${fmt(yBottom + rad)} l`,
        `${fmt(x)} ${fmt(yBottom + rad - k)} ${fmt(x + rad - k)} ${fmt(yBottom)} ${fmt(x + rad)} ${fmt(yBottom)} c`,
        `h ${mode}`,
      ].join(' '),
    )
  }

  drawCenterText(cx: number, yBaseline: number, text: string, font: PdfFont, size: number) {
    const w = measureWidth(text, size, font === 'F2' || font === 'F4')
    this.drawText(cx - w / 2, yBaseline, text, font, size)
  }

  drawText(x: number, yBaseline: number, text: string, font: PdfFont, size: number) {
    const escaped = pdfEscape(text)
    if (!escaped) return
    this.cmds.push(`BT /${font} ${fmt(size)} Tf 1 0 0 1 ${fmt(x)} ${fmt(yBaseline)} Tm (${escaped}) Tj ET`)
  }

  drawRightText(xRight: number, yBaseline: number, text: string, font: PdfFont, size: number) {
    const w = measureWidth(text, size, font === 'F2')
    this.drawText(xRight - w, yBaseline, text, font, size)
  }

  drawWrapped(
    x: number,
    text: string,
    maxWidth: number,
    font: PdfFont,
    size: number,
    lineHeight: number,
  ): number {
    const lines = wrapText(text, maxWidth, size, font === 'F2')
    for (const line of lines) {
      this.ensureSpace(lineHeight + 4)
      this.drawText(x, this.y, line, font, size)
      this.y -= lineHeight
    }
    return lines.length
  }

  finalize(): Uint8Array {
    // Build standard PDF 1.4 object table (clean bottom margin with no footer clutter)
    const objects: string[] = []
    const addObj = (body: string): number => {
      objects.push(body)
      return objects.length
    }

    const fontRegular = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
    const fontBold = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
    const fontItalic = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>')
    const fontSerifBold = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>')

    const pagesObjNum = objects.length + 1
    addObj('') // placeholder for /Pages

    const pageObjNums: number[] = []
    for (const pCmds of this.pages) {
      const stream = pCmds.join('\n')
      const contentObjNum = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`)
      const pageObjNum = addObj(
        `<< /Type /Page /Parent ${pagesObjNum} 0 R /MediaBox [0 0 ${fmt(PAGE_W)} ${fmt(PAGE_H)}] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R /F3 ${fontItalic} 0 R /F4 ${fontSerifBold} 0 R >> >> /Contents ${contentObjNum} 0 R >>`,
      )
      pageObjNums.push(pageObjNum)
    }

    objects[pagesObjNum - 1] = `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>`
    const catalogObjNum = addObj(`<< /Type /Catalog /Pages ${pagesObjNum} 0 R >>`)

    const chunks: string[] = ['%PDF-1.4\n']
    const offsets: number[] = [0]
    let byteOffset = chunks[0].length

    for (let idx = 0; idx < objects.length; idx += 1) {
      offsets.push(byteOffset)
      const entry = `${idx + 1} 0 obj\n${objects[idx]}\nendobj\n`
      chunks.push(entry)
      byteOffset += entry.length
    }

    const xrefOffset = byteOffset
    chunks.push(`xref\n0 ${objects.length + 1}\n`)
    chunks.push('0000000000 65535 f \n')
    for (let i = 1; i <= objects.length; i += 1) {
      chunks.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`)
    }
    chunks.push(
      `trailer\n<< /Size ${objects.length + 1} /Root ${catalogObjNum} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
    )

    const raw = chunks.join('')
    const out = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i += 1) {
      out[i] = raw.charCodeAt(i) & 0xff
    }
    return out
  }
}

function formatExampleLines(section: WorksheetSection): string[] {
  const ex = section.example
  if (ex.kind === 'slash') {
    const opts = ex.options.map((o) => (o === ex.circled ? `[${o}]` : o)).join(' / ')
    const main = [ex.before, `( ${opts} )`, ex.after].filter(Boolean).join(' ')
    if (ex.speakerA) {
      return [`A: ${ex.speakerA}`, `B: ${main}`]
    }
    return [main]
  }
  const line = [ex.before, ex.cue, '->', `( ${ex.answer} )`, ex.after].filter(Boolean).join(' ')
  if (ex.speakerA) {
    return [`A: ${ex.speakerA}`, `B: ${line}`]
  }
  return [line]
}

export interface WorksheetPdfOptions {
  sectionTitle?: string
  includeAnswers?: boolean
}

export function buildGrammarWorksheetPdf(
  chapter: GrammarChapter,
  options: WorksheetPdfOptions = {},
): Uint8Array {
  const { sectionTitle, includeAnswers = false } = options
  const doc = new PdfDocBuilder()

  // Top sheet brand row: lowercase serif "artico." logo + red dot + quiet chapter meta
  doc.setFill(0.141, 0.208, 0.18)
  doc.drawText(MARGIN_X, doc.y, 'artico', 'F4', 18)
  // Exact Times-Bold 18pt advance width for "artico" is ~44.5pt so the red dot sits snug
  const logoW = 44.5
  doc.setFill(0.851, 0.294, 0.294)
  doc.drawText(MARGIN_X + logoW, doc.y, '.', 'F4', 18)
  doc.setFill(0.38, 0.43, 0.5)
  doc.drawText(MARGIN_X + logoW + 13, doc.y + 1, 'Essential Grammar Worksheet', 'F1', 9)
  doc.drawRightText(
    PAGE_W - MARGIN_X,
    doc.y + 1,
    `Chapter ${chapter.id}${sectionTitle ? `  |  ${sectionTitle}` : ''}`,
    'F1',
    9,
  )
  doc.y -= 22

  // Name / Date handwriting line
  doc.setFill(0.36, 0.4, 0.48)
  doc.drawText(MARGIN_X, doc.y, 'Name:', 'F1', 9.5)
  doc.setStroke(0.72, 0.75, 0.8)
  doc.drawLine(MARGIN_X + 34, doc.y - 2, MARGIN_X + 265, doc.y - 2, 0.65)
  doc.drawText(MARGIN_X + 290, doc.y, 'Date:', 'F1', 9.5)
  doc.drawLine(MARGIN_X + 320, doc.y - 2, PAGE_W - MARGIN_X, doc.y - 2, 0.65)
  doc.y -= 18

  // Centered rounded chapter title box
  const titleLines = wrapText(`${chapter.id}. ${chapter.title}`, CONTENT_W - 40, 16, true)
  const subLines = wrapText(chapter.subtitle, CONTENT_W - 44, 10, false)
  const titleBoxH = titleLines.length * 20 + subLines.length * 14 + 22
  const titleBoxBottom = doc.y - titleBoxH
  doc.setFill(0.973, 0.98, 0.988)
  doc.setStroke(0.835, 0.863, 0.902)
  doc.drawRoundedRect(MARGIN_X, titleBoxBottom, CONTENT_W, titleBoxH, 10, 'B', 0.9)

  const cx = PAGE_W / 2
  let ty = doc.y - 22
  doc.setFill(0.08, 0.11, 0.17)
  for (const tl of titleLines) {
    doc.drawCenterText(cx, ty, tl, 'F2', 16)
    ty -= 20
  }
  ty += 3
  doc.setFill(0.35, 0.4, 0.48)
  for (const sl of subLines) {
    doc.drawCenterText(cx, ty, sl, 'F1', 10)
    ty -= 14
  }
  doc.y = titleBoxBottom - 20

  const answerKeyRows: string[] = []

  // Worksheet sections
  for (const sec of chapter.worksheetSections) {
    doc.ensureSpace(96)

    // Number badge + heading
    const badgeSize = 18
    const badgeY = doc.y - 4
    doc.setFill(0.14, 0.22, 0.4)
    doc.drawRect(MARGIN_X, badgeY, badgeSize, badgeSize, 'f')
    doc.setFill(1, 1, 1)
    doc.drawText(MARGIN_X + 6, doc.y + 1, String(sec.pointNumber), 'F2', 10.5)

    doc.setFill(0.09, 0.13, 0.2)
    doc.drawText(MARGIN_X + 26, doc.y + 1, sec.heading, 'F2', 12)
    doc.y -= 16
    doc.setFill(0.38, 0.43, 0.5)
    doc.drawWrapped(MARGIN_X + 26, sec.instruction, CONTENT_W - 26, 'F1', 9.5, 13.5)
    doc.y -= 4

    // Solved Ex. box
    const exLines = formatExampleLines(sec)
    const wrappedEx: string[] = []
    for (const l of exLines) {
      wrappedEx.push(...wrapText(l, CONTENT_W - 56, 10, false))
    }
    const boxH = Math.max(24, wrappedEx.length * 14 + 12)
    doc.ensureSpace(boxH + 10)
    const boxBottom = doc.y - boxH + 8
    doc.setFill(0.955, 0.96, 0.97)
    doc.setStroke(0.85, 0.87, 0.9)
    doc.drawRect(MARGIN_X, boxBottom, CONTENT_W, boxH, 'B', 0.65)

    doc.setFill(0.24, 0.3, 0.4)
    doc.drawText(MARGIN_X + 10, doc.y - 6, 'Ex.', 'F2', 9.5)
    doc.setFill(0.26, 0.3, 0.36)
    let exY = doc.y - 6
    for (const line of wrappedEx) {
      doc.drawText(MARGIN_X + 36, exY, line, 'F1', 10)
      exY -= 14
    }
    doc.y = boxBottom - 14

    // Items
    const secAnswers: string[] = []
    if (sec.kind === 'slash' && sec.slashItems) {
      sec.slashItems.forEach((item, idx) => {
        const num = `${idx + 1}.`
        const optStr = item.options
          .map((opt) => (includeAnswers && opt === item.correct ? `[${opt}]` : opt))
          .join(' / ')
        const mainText = [item.before, `( ${optStr} )`, item.after].filter(Boolean).join(' ')
        secAnswers.push(`${idx + 1}) ${item.correct}`)

        doc.ensureSpace(item.speakerA ? 34 : 20)
        doc.setFill(0.14, 0.22, 0.4)
        doc.drawText(MARGIN_X + 4, doc.y, num, 'F2', 10.5)
        doc.setFill(0.1, 0.13, 0.18)
        if (item.speakerA) {
          doc.drawWrapped(MARGIN_X + 24, `A: ${item.speakerA}`, CONTENT_W - 24, 'F1', 10.5, 14.5)
          doc.drawWrapped(MARGIN_X + 24, `B: ${mainText}`, CONTENT_W - 24, 'F1', 10.5, 14.5)
        } else {
          doc.drawWrapped(MARGIN_X + 24, mainText, CONTENT_W - 24, 'F1', 10.5, 14.5)
        }
        doc.y -= 5
      })
    } else if (sec.kind === 'transform' && sec.transformItems) {
      sec.transformItems.forEach((item, idx) => {
        const num = `${idx + 1}.`
        const blank = includeAnswers
          ? `( ${item.displayAnswer} )`
          : '( ____________________________________ )'
        const line = [item.before, item.cue, '->', blank, item.after].filter(Boolean).join(' ')
        secAnswers.push(`${idx + 1}) ${item.displayAnswer}`)

        doc.ensureSpace(22)
        doc.setFill(0.14, 0.22, 0.4)
        doc.drawText(MARGIN_X + 4, doc.y, num, 'F2', 10.5)
        doc.setFill(0.1, 0.13, 0.18)
        doc.drawWrapped(MARGIN_X + 24, line, CONTENT_W - 24, 'F1', 10.5, 15.5)
        doc.y -= 6
      })
    }

    if (secAnswers.length > 0) {
      answerKeyRows.push(`Section ${sec.pointNumber}: ${secAnswers.join('   |   ')}`)
    }
    doc.y -= 10
  }

  // Your turn section
  doc.ensureSpace(115)
  const ytBadgeY = doc.y - 4
  doc.setFill(0.06, 0.48, 0.44)
  doc.drawRect(MARGIN_X, ytBadgeY, 18, 18, 'f')
  doc.setFill(1, 1, 1)
  doc.drawText(MARGIN_X + 5.5, doc.y + 1, '+', 'F2', 11)
  doc.setFill(0.09, 0.13, 0.2)
  doc.drawText(MARGIN_X + 26, doc.y + 1, 'Your turn', 'F2', 12)
  doc.y -= 16
  doc.setFill(0.38, 0.43, 0.5)
  doc.drawWrapped(MARGIN_X + 26, chapter.yourTurn.cue, CONTENT_W - 26, 'F1', 9.5, 13.5)
  doc.y -= 4

  // Your turn Ex.
  const ytExLines = wrapText(chapter.yourTurn.example, CONTENT_W - 56, 10, false)
  const ytBoxH = Math.max(24, ytExLines.length * 14 + 10)
  const ytBoxBottom = doc.y - ytBoxH + 8
  doc.setFill(0.955, 0.96, 0.97)
  doc.setStroke(0.85, 0.87, 0.9)
  doc.drawRect(MARGIN_X, ytBoxBottom, CONTENT_W, ytBoxH, 'B', 0.65)
  doc.setFill(0.24, 0.3, 0.4)
  doc.drawText(MARGIN_X + 10, doc.y - 6, 'Ex.', 'F2', 9.5)
  doc.setFill(0.34, 0.38, 0.44)
  let ytY = doc.y - 6
  for (const l of ytExLines) {
    doc.drawText(MARGIN_X + 36, ytY, l, 'F3', 10)
    ytY -= 14
  }
  doc.y = ytBoxBottom - 22

  // Two clean writing lines
  doc.setStroke(0.7, 0.74, 0.8)
  doc.drawLine(MARGIN_X, doc.y, PAGE_W - MARGIN_X, doc.y, 0.7)
  doc.y -= 26
  doc.drawLine(MARGIN_X, doc.y, PAGE_W - MARGIN_X, doc.y, 0.7)
  doc.y -= 22

  // Optional Answer Key summary box
  if (includeAnswers && answerKeyRows.length > 0) {
    const wrappedKey: string[] = []
    for (const row of answerKeyRows) {
      wrappedKey.push(...wrapText(row, CONTENT_W - 24, 9, false))
    }
    const keyH = wrappedKey.length * 13 + 26
    doc.ensureSpace(keyH + 10)
    const keyBottom = doc.y - keyH + 8
    doc.setFill(0.97, 0.95, 0.89)
    doc.setStroke(0.86, 0.81, 0.66)
    doc.drawRect(MARGIN_X, keyBottom, CONTENT_W, keyH, 'B', 0.7)
    doc.setFill(0.35, 0.28, 0.11)
    doc.drawText(MARGIN_X + 12, doc.y - 6, 'Answer Key', 'F2', 9.5)
    let ky = doc.y - 20
    for (const line of wrappedKey) {
      doc.drawText(MARGIN_X + 12, ky, line, 'F1', 9)
      ky -= 13
    }
    doc.y = keyBottom - 10
  }

  return doc.finalize()
}
