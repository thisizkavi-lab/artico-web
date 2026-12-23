// Single in-memory PDF revision per mounted writing desk. No storage or draft upload.

import { articoCompileDocumentPdf } from './documentPdfEngine'
import { articoUpdateDocumentPdf } from './documentPdfView'

export type ArticoPdfSnapshot = {
  source: string
  documentKey: string
  japanese: boolean
  empty: boolean
}

type ArticoPdfControl = {
  snapshot: ArticoPdfSnapshot
  revision: number
  channel: string
  timer: number
  bytes: Uint8Array | null
  ready: boolean
  error?: string
  compiling: boolean
}

let articoPdfChannelCounter = 0
const articoPdfControls = new WeakMap<HTMLElement, ArticoPdfControl>()

function articoPdfExportButton(host: HTMLElement, enabled: boolean): void {
  const btn = host.closest('.adoc-output')?.querySelector<HTMLButtonElement>('[data-adoc-download-pdf]')
  if (btn) btn.disabled = !enabled
}

export function articoSetDocumentPdf(host: HTMLElement, snapshot: ArticoPdfSnapshot): void {
  let control = articoPdfControls.get(host)
  if (!control) {
    control = {
      snapshot,
      revision: 0,
      channel: 'document-preview-' + ++articoPdfChannelCounter,
      timer: 0,
      bytes: null,
      ready: false,
      compiling: false,
    }
    articoPdfControls.set(host, control)
  }
  const c = control
  const updateView = (busy: boolean, error?: string) => {
    if (!host.isConnected) return
    const active = c.revision
    articoUpdateDocumentPdf(host, {
      bytes: c.bytes,
      documentKey: c.snapshot.documentKey,
      japanese: c.snapshot.japanese,
      busy,
      error,
      onReady: () => {
        if (c.revision !== active || !host.isConnected || c.compiling || c.error || !c.bytes || c.snapshot.empty) {
          return
        }
        c.ready = true
        articoPdfExportButton(host, true)
      },
      onError: () => {
        if (c.revision !== active || !host.isConnected) return
        c.ready = false
        c.error = c.snapshot.japanese
          ? 'PDFを表示できませんでした。'
          : 'The PDF preview could not be displayed.'
        articoPdfExportButton(host, false)
      },
    })
  }
  const previous = c.snapshot
  const changed =
    c.revision === 0 ||
    previous.source !== snapshot.source ||
    previous.documentKey !== snapshot.documentKey ||
    previous.empty !== snapshot.empty
  c.snapshot = snapshot
  if (!changed) {
    articoPdfExportButton(host, c.ready)
    if (previous.japanese !== snapshot.japanese) updateView(c.compiling, c.error)
    return
  }
  window.clearTimeout(c.timer)
  c.revision++
  const revision = c.revision
  c.ready = false
  c.error = undefined
  if (previous.documentKey !== snapshot.documentKey || snapshot.empty) c.bytes = null
  articoPdfExportButton(host, false)
  if (snapshot.empty) {
    c.compiling = false
    updateView(false)
    return
  }
  c.compiling = true
  updateView(true)
  c.timer = window.setTimeout(async () => {
    try {
      const bytes = await articoCompileDocumentPdf(snapshot.source, { channel: c.channel, revision })
      if (!host.isConnected || c.revision !== revision) return
      if (bytes.length < 5 || String.fromCharCode(...bytes.subarray(0, 5)) !== '%PDF-') {
        throw new Error('Invalid PDF bytes')
      }
      c.bytes = bytes
      c.compiling = false
      updateView(false)
    } catch {
      if (!host.isConnected || c.revision !== revision) return
      c.compiling = false
      c.ready = false
      c.error =
        location.protocol === 'file:'
          ? c.snapshot.japanese
            ? 'PDFの作成にはローカルサーバーで開いたページを使用してください。'
            : 'Open Artico over HTTP(S) to use the local PDF engine.'
          : c.snapshot.japanese
            ? 'PDFを作成できませんでした。ページを再読み込みして再試行してください。'
            : 'Could not typeset this document. Reload and try again.'
      updateView(false, c.error)
      articoPdfExportButton(host, false)
    }
  }, 220)
}

export function articoReadyDocumentPdf(
  host: HTMLElement | null,
  source: string,
  documentKey: string,
): Uint8Array | null {
  const c = host ? articoPdfControls.get(host) : undefined
  return c && c.ready && !c.compiling && !c.error && c.snapshot.source === source && c.snapshot.documentKey === documentKey
    ? c.bytes
    : null
}
