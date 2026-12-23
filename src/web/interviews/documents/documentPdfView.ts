// Local-only PDF proof using pinned PDF.js from public/typst-assets/.
// Bytes are immutable snapshots. A completed page set is swapped as one unit.

export interface ArticoPdfViewState {
  bytes: Uint8Array | null
  documentKey: string
  japanese: boolean
  busy?: boolean
  error?: string
  onReady?: () => void
  onError?: (message: string) => void
}

interface ArticoPdfJsPage {
  getViewport(s: { scale: number }): { width: number; height: number }
  render(s: {
    canvas: HTMLCanvasElement
    viewport: { width: number; height: number }
    background: string
  }): ArticoPdfRender
  getTextContent(): Promise<{ items: Array<{ str?: string; hasEOL?: boolean }> }>
  cleanup(): unknown
}
interface ArticoPdfRender {
  promise: Promise<unknown>
  cancel: () => void
}
interface ArticoPdfLoading {
  promise: Promise<{ numPages: number; getPage(n: number): Promise<ArticoPdfJsPage> }>
  destroy(): Promise<unknown>
}
interface ArticoPdfJsLib {
  GlobalWorkerOptions: { workerSrc: string }
  getDocument(o: Record<string, unknown>): ArticoPdfLoading
}
type ArticoPdfRun = {
  bytes: Uint8Array
  dead: boolean
  loading?: ArticoPdfLoading
  tasks: Set<ArticoPdfRender>
}
interface ArticoPdfHost {
  host: HTMLElement
  s: ArticoPdfViewState
  pages: HTMLDivElement
  empty: HTMLParagraphElement
  status: HTMLParagraphElement
  tools: HTMLDivElement
  toggle: HTMLButtonElement
  active: ArticoPdfRun | null
  shown: Uint8Array | null
  notified: boolean
  failed: Uint8Array | null
  shownWidth: number
  resizeTimer: number
  resize: ResizeObserver | null
  text: boolean
  pageCount: number
}

const BASE_URL = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/'
const articoPdfHosts = new Map<HTMLElement, ArticoPdfHost>()
let articoPdfWatcher: MutationObserver | null = null
let articoPdfLib: Promise<ArticoPdfJsLib> | null = null

function articoPdfLoadLib(): Promise<ArticoPdfJsLib> {
  if (articoPdfLib) return articoPdfLib
  const base = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`
  const dir = new URL(`${base}typst-assets/`, location.href)
  const moduleURL = new URL('pdf.mjs', dir).href
  articoPdfLib = import(/* @vite-ignore */ moduleURL)
    .then((lib: ArticoPdfJsLib) => {
      lib.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.mjs', dir).href
      return lib
    })
    .catch((e: unknown) => {
      articoPdfLib = null
      throw e
    })
  return articoPdfLib
}

function articoPdfStop(v: ArticoPdfHost): void {
  const a = v.active
  if (!a) return
  v.active = null
  a.dead = true
  for (const task of a.tasks) {
    try {
      task.cancel()
    } catch {
      /* render may have already finished */
    }
  }
  if (a.loading) void a.loading.destroy().catch(() => {})
}

function articoPdfFree(p: HTMLElement): void {
  p.querySelectorAll('canvas').forEach((c) => {
    c.width = 0
    c.height = 0
  })
  p.replaceChildren()
}

function articoPdfWords(v: ArticoPdfHost): void {
  const ja = v.s.japanese
  v.toggle.textContent = v.text
    ? ja ? '用紙に戻る' : 'Show paper'
    : ja ? 'テキストで読む' : 'Read as text'
  v.toggle.setAttribute('aria-pressed', String(v.text))
  v.host.dataset.pdfMode = v.text ? 'text' : 'paper'
  v.tools.hidden = v.pageCount === 0
  v.pages.setAttribute('aria-label', ja ? 'PDFプレビュー' : 'PDF preview')
  v.pages.querySelectorAll<HTMLElement>('.adpv-page').forEach((p, i) => {
    const label = ja ? `${i + 1} / ${v.pageCount} ページ` : `Page ${i + 1} of ${v.pageCount}`
    p.setAttribute('aria-label', label)
    const mark = p.querySelector<HTMLElement>('.adpv-folio')
    if (mark) mark.textContent = label
  })
}

function articoPdfStatus(v: ArticoPdfHost, mode: 'blank' | 'busy' | 'ready' | 'error', msg?: string): void {
  const ja = v.s.japanese
  v.host.dataset.pdfState = mode
  const firstPending = mode === 'busy' && !v.pageCount
  v.empty.hidden = mode !== 'blank' && !firstPending
  v.empty.textContent = firstPending
    ? ja ? 'PDFを組版中…' : 'Preparing PDF…'
    : ja ? '入力した内容がここに表示されます。' : 'Your writing will appear here.'
  v.pages.setAttribute('aria-busy', String(mode === 'busy'))
  const words =
    mode === 'busy'
      ? v.shown
        ? ja ? 'プレビューを更新中…' : 'Updating preview…'
        : ja ? 'PDFを組版中…' : 'Preparing PDF…'
      : mode === 'error'
        ? (msg || (ja ? 'PDFを表示できませんでした。' : 'The PDF could not be displayed.')) +
          (v.shown ? (ja ? ' 前回のプレビューを表示しています。' : ' The previous preview is still shown.') : '')
        : ''
  if (v.status.textContent !== words) v.status.textContent = words
  v.status.hidden = !words
  v.status.classList.toggle('adpv-at-only', firstPending)
}

function articoPdfSize(v: ArticoPdfHost): number {
  return Math.max(80, Math.round((v.pages.clientWidth || v.host.clientWidth || 360) - 2))
}

function articoPdfMount(host: HTMLElement, s: ArticoPdfViewState): ArticoPdfHost {
  host.classList.add('adpv')
  const status = document.createElement('p')
  status.className = 'adpv-status'
  status.setAttribute('role', 'status')
  status.setAttribute('aria-live', 'polite')
  status.hidden = true
  const empty = document.createElement('p')
  empty.className = 'adpv-empty'
  empty.hidden = true
  const pages = document.createElement('div')
  pages.className = 'adpv-pages'
  pages.setAttribute('role', 'region')
  const tools = document.createElement('div')
  tools.className = 'adpv-tools'
  tools.hidden = true
  const toggle = document.createElement('button')
  toggle.className = 'adpv-text-toggle'
  toggle.type = 'button'
  tools.append(toggle)
  host.replaceChildren(status, empty, pages, tools)

  const v: ArticoPdfHost = {
    host,
    s,
    pages,
    empty,
    status,
    tools,
    toggle,
    active: null,
    shown: null,
    failed: null,
    notified: false,
    shownWidth: 0,
    resizeTimer: 0,
    resize: null,
    text: false,
    pageCount: 0,
  }
  toggle.addEventListener('click', () => {
    v.text = !v.text
    articoPdfWords(v)
  })
  if (typeof ResizeObserver !== 'undefined') {
    v.resize = new ResizeObserver(() => {
      clearTimeout(v.resizeTimer)
      v.resizeTimer = window.setTimeout(() => {
        if (v.s.busy || v.s.error || v.active || !v.shown || v.s.bytes !== v.shown || !host.isConnected) return
        const width = articoPdfSize(v)
        const ratio = width / Math.max(1, v.shownWidth)
        if (ratio > 1.17 || ratio < 0.72) void articoPdfPaint(v, v.shown, true)
      }, 160)
    })
    v.resize.observe(host)
  }
  articoPdfHosts.set(host, v)
  if (!articoPdfWatcher && document.body) {
    articoPdfWatcher = new MutationObserver(() => {
      for (const [h] of articoPdfHosts) {
        if (!h.isConnected) articoDisposeDocumentPdf(h)
      }
    })
    articoPdfWatcher.observe(document.body, { childList: true, subtree: true })
  }
  return v
}

export function articoDisposeDocumentPdf(host: HTMLElement): void {
  const v = articoPdfHosts.get(host)
  if (!v) return
  articoPdfHosts.delete(host)
  v.resize?.disconnect()
  clearTimeout(v.resizeTimer)
  articoPdfStop(v)
  articoPdfFree(v.pages)
  host.replaceChildren()
  if (!articoPdfHosts.size) {
    articoPdfWatcher?.disconnect()
    articoPdfWatcher = null
  }
}

async function articoPdfPaint(v: ArticoPdfHost, bytes: Uint8Array, sharpen = false): Promise<void> {
  articoPdfStop(v)
  const a: ArticoPdfRun = { bytes, dead: false, tasks: new Set() }
  v.active = a
  const current = () => !a.dead && v.active === a && v.s.bytes === bytes && v.host.isConnected
  if (!sharpen) articoPdfStatus(v, 'busy')
  const off = document.createElement('div')
  let fail = false
  try {
    const lib = await articoPdfLoadLib()
    if (!current()) return
    const task = lib.getDocument({
      data: bytes.slice(),
      isEvalSupported: false,
      useSystemFonts: false,
      useWorkerFetch: false,
      useWasm: false,
      disableAutoFetch: true,
      disableStream: true,
      verbosity: 0,
    })
    a.loading = task
    const doc = await task.promise
    if (!current()) return
    const n = doc.numPages
    if (!n) throw Error('Empty PDF')
    const width = articoPdfSize(v)
    const nodes: HTMLElement[] = new Array(n)
    let next = 1
    const renderPage = async () => {
      while (current() && next <= n) {
        const index = next++
        const page = await doc.getPage(index)
        if (!current()) return
        const unit = page.getViewport({ scale: 1 })
        const cssScale = width / unit.width
        const area = (width * width * unit.height) / unit.width
        const ratio = Math.min(
          Math.max(1.5, window.devicePixelRatio || 1),
          2.5,
          Math.sqrt(Math.min(3200000, 23000000 / n) / Math.max(1, area)),
        )
        const view = page.getViewport({ scale: cssScale * ratio })
        const figure = document.createElement('section')
        figure.className = 'adpv-page'
        figure.setAttribute('role', 'group')
        const canvas = document.createElement('canvas')
        canvas.className = 'adpv-canvas'
        canvas.setAttribute('aria-hidden', 'true')
        canvas.width = Math.ceil(view.width)
        canvas.height = Math.ceil(view.height)
        const text = document.createElement('p')
        text.className = 'adpv-transcript'
        const mark = document.createElement('span')
        mark.className = 'adpv-folio'
        mark.setAttribute('aria-hidden', 'true')
        mark.hidden = n === 1
        figure.append(canvas, text, mark)
        nodes[index - 1] = figure
        const drawing = page.render({ canvas, viewport: view, background: '#ffffff' })
        a.tasks.add(drawing)
        try {
          const [, words] = await Promise.all([drawing.promise, page.getTextContent()])
          let para = ''
          for (const item of words.items) {
            if (typeof item.str !== 'string') continue
            if (para && !/\s$/.test(para) && item.str && !/^[\s,.;:!?)}\]]/.test(item.str)) para += ' '
            para += item.str
            if (item.hasEOL) para += '\n'
          }
          text.textContent =
            para.trim() ||
            (v.s.japanese ? 'このページには抽出できるテキストがありません。' : 'No text could be extracted from this page.')
        } finally {
          a.tasks.delete(drawing)
          page.cleanup()
        }
      }
    }
    await Promise.all([renderPage(), ...(n > 1 ? [renderPage()] : [])])
    if (!current()) return
    off.append(...nodes)
    const nextSet = document.createDocumentFragment()
    while (off.firstChild) nextSet.append(off.firstChild)
    const oldCanvases = Array.from(v.pages.querySelectorAll('canvas'))
    v.pages.replaceChildren(nextSet)
    oldCanvases.forEach((c) => {
      c.width = 0
      c.height = 0
    })
    v.shown = bytes
    v.failed = null
    v.pageCount = n
    v.shownWidth = width
    articoPdfWords(v)
    articoPdfStatus(v, 'ready')
    if (!v.notified) {
      v.notified = true
      v.s.onReady?.()
    }
  } catch {
    if (!current()) return
    if (sharpen && v.shown === bytes) {
      articoPdfStatus(v, 'ready')
      return
    }
    fail = true
    v.failed = bytes
    const m = v.s.japanese
      ? 'PDFを表示できませんでした。書き直すともう一度試せます。'
      : 'The PDF could not be displayed. Edit the draft to try again.'
    articoPdfStatus(v, 'error', m)
    v.s.onError?.(m)
  } finally {
    if (v.active === a) v.active = null
    if (!a.dead && a.loading) void a.loading.destroy().catch(() => {})
    if (fail || a.dead) articoPdfFree(off)
  }
}

export function articoUpdateDocumentPdf(host: HTMLElement, s: ArticoPdfViewState): void {
  const v = articoPdfHosts.get(host) ?? articoPdfMount(host, s)
  const old = v.s
  v.s = s
  if (old.documentKey !== s.documentKey) {
    articoPdfStop(v)
    articoPdfFree(v.pages)
    v.shown = null
    v.failed = null
    v.notified = false
    v.pageCount = 0
    v.text = false
  }
  articoPdfWords(v)
  if (s.error || s.busy) {
    articoPdfStop(v)
    v.notified = false
    v.failed = null
    articoPdfStatus(v, s.error ? 'error' : 'busy', s.error)
    return
  }
  if (!s.bytes) {
    articoPdfStop(v)
    articoPdfFree(v.pages)
    v.shown = null
    v.failed = null
    v.pageCount = 0
    v.notified = false
    v.text = false
    articoPdfWords(v)
    articoPdfStatus(v, 'blank')
    return
  }
  if (v.active?.bytes === s.bytes) return
  if (v.shown === s.bytes) {
    articoPdfStop(v)
    articoPdfStatus(v, 'ready')
    if (!v.notified) {
      v.notified = true
      s.onReady?.()
    }
    return
  }
  if (v.failed === s.bytes) return
  v.notified = false
  void articoPdfPaint(v, s.bytes)
}
