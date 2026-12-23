// Runs the pinned Typst engine inside a local dedicated Worker. The worker receives
// the source by postMessage only. No source, draft, telemetry or fonts are posted.

export type ArticoPdfCompileOptions = { channel?: string; revision?: number }
type ArticoPdfCompileJob = {
  id: number
  source: string
  channel?: string
  revision: number
  settled: boolean
  accept: (bytes: Uint8Array) => void
  decline: (reason: Error) => void
}

const BASE_URL = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/'

const articoLocalPdfCompiler = (() => {
  const workerProgram = String.raw`
    let lib, engine, cjk = false, deva = false;
    const main = '/main.typ';
    const needsCJK = /[\u1100-\u11ff\u2e80-\u2fff\u3000-\u31ff\u3400-\u4dbf\u4e00-\u9fff\ua960-\ua97f\uac00-\ud7ff\uf900-\ufaff\ufe30-\ufe4f\uff01-\uffef\u{1b000}-\u{1b2ff}\u{20000}-\u{323af}]/u;
    const needsDeva = /[\u0900-\u097f\u1cd0-\u1cff\ua8e0-\ua8ff]/u;
    function errorPosition(d) {
      if (!Array.isArray(d)) return undefined;
      for (const item of d) {
        if (typeof item?.range !== 'string') continue;
        const m = /^(\d{1,8}):(\d{1,8})-\d{1,8}:\d{1,8}$/.exec(item.range);
        if (m) return [Number(m[1])+1,Number(m[2])+1];
      }
    }
    self.onmessage = async (event) => {
      const {id, source, assetURL} = event.data;
      let stage = 'load', position;
      try {
        if (!lib) lib = await import(assetURL);
        const wantsCJK = needsCJK.test(source), wantsDeva = needsDeva.test(source);
        if (!engine || (wantsCJK && !cjk) || (wantsDeva && !deva)) {
          if (engine) { engine.free(); engine = null; }
          cjk = cjk || wantsCJK; deva = deva || wantsDeva;
          engine = await lib.createLocalCompiler({includeCJK:cjk,includeDevanagari:deva});
        }
        stage = 'compile';
        engine.addSource(main, source);
        const info = await engine.compile({mainFilePath:main, format:1, diagnostics:'full'});
        const data = info?.result;
        if (!(data instanceof Uint8Array) || data.length < 20 ||
          data[0]!==37 || data[1]!==80 || data[2]!==68 || data[3]!==70 || data[4]!==45) {
          position = errorPosition(info?.diagnostics);
          throw new Error('The typesetter returned no PDF.');
        }
        const owned = data.slice();
        self.postMessage({id,pdf:owned.buffer},[owned.buffer]);
      } catch (_) {
        self.postMessage({id,stage,position});
      } finally {
        if (engine) { try { engine.resetShadow(); engine.reset(); } catch (_) {} }
      }
    };`

  const queue: ArticoPdfCompileJob[] = []
  const latest = new Map<string, number>()
  let id = 0
  let worker: Worker | undefined
  let url: string | undefined
  let active: ArticoPdfCompileJob | undefined
  let timer: number | undefined
  let idleTimer: number | undefined

  const stale = () => new DOMException('A newer revision replaced this preview.', 'AbortError')
  const fail = (j: ArticoPdfCompileJob, e: Error) => {
    if (!j.settled) {
      j.settled = true
      j.decline(e)
    }
  }
  const resetWorker = () => {
    if (worker) {
      worker.terminate()
      worker = undefined
    }
    if (url) {
      URL.revokeObjectURL(url)
      url = undefined
    }
    if (idleTimer !== undefined) {
      window.clearTimeout(idleTimer)
      idleTimer = undefined
    }
  }
  const finish = () => {
    if (timer !== undefined) {
      window.clearTimeout(timer)
      timer = undefined
    }
    active = undefined
    if (queue.length) pump()
    else {
      if (idleTimer !== undefined) window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        if (!active && !queue.length) resetWorker()
      }, 90000)
    }
  }
  const crash = (message: string) => {
    const job = active
    resetWorker()
    if (job) fail(job, new Error(message))
    finish()
  }
  const getAssetURL = () => {
    if (!/^https?:$/.test(location.protocol)) {
      throw new Error('Open Artico over HTTP(S) to run the local PDF compiler.')
    }
    const base = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`
    return new URL(`${base}typst-assets/compiler.mjs`, location.href).href
  }
  const ensureWorker = () => {
    if (worker) return worker
    if (typeof Worker !== 'function' || typeof WebAssembly !== 'object') {
      throw new Error(
        'This browser does not support local PDF typesetting. Open Artico in a browser with Web Workers and WebAssembly enabled.',
      )
    }
    url = URL.createObjectURL(new Blob([workerProgram], { type: 'text/javascript' }))
    worker = new Worker(url, { type: 'module', name: 'Artico document typesetter' })
    const current = worker
    current.onerror = () => {
      if (worker === current) {
        crash('The PDF worker could not start or stopped unexpectedly. Reload and try again.')
      }
    }
    current.onmessageerror = () => {
      if (worker === current) {
        crash('The browser could not return the PDF. Reload and try again.')
      }
    }
    current.onmessage = (
      e: MessageEvent<{ id?: number; pdf?: ArrayBuffer; stage?: string; position?: [number, number] }>,
    ) => {
      const j = active
      if (worker !== current || !j || e.data?.id !== j.id) return
      if (!j.settled) {
        if (j.channel && latest.get(j.channel) !== j.revision) fail(j, stale())
        else if (e.data.pdf instanceof ArrayBuffer && e.data.pdf.byteLength > 20) {
          j.settled = true
          j.accept(new Uint8Array(e.data.pdf))
        } else {
          const msg =
            e.data.stage === 'load'
              ? 'The local PDF engine or its fonts could not load. Reload and try again.'
              : 'This draft could not be typeset. Check the last edit or try another layout.'
          const pos = e.data.position
          fail(j, new Error(msg + (pos ? ` Typesetting source: line ${pos[0]}, column ${pos[1]}.` : '')))
        }
      }
      finish()
    }
    return current
  }
  function pump() {
    if (active) return
    const job = queue.shift()
    if (!job) return
    active = job
    if (idleTimer !== undefined) {
      window.clearTimeout(idleTimer)
      idleTimer = undefined
    }
    try {
      const assetURL = getAssetURL()
      const w = ensureWorker()
      timer = window.setTimeout(
        () => crash('PDF typesetting timed out. Retry; if it persists, check the draft length and browser memory.'),
        120000,
      )
      w.postMessage({ id: job.id, source: job.source, assetURL })
      job.source = ''
    } catch (e) {
      crash(e instanceof Error ? e.message : 'The local PDF worker could not be started.')
    }
  }
  return (source: string, opts: ArticoPdfCompileOptions = {}): Promise<Uint8Array> => {
    if (typeof source !== 'string' || !source.trim()) {
      return Promise.reject(new Error('Write some document text before creating a PDF.'))
    }
    const ticket = ++id
    const channel = opts.channel || undefined
    const revision = opts.revision ?? ticket
    if (channel) {
      if (!Number.isFinite(revision)) return Promise.reject(new Error('Invalid PDF preview revision.'))
      const previous = latest.get(channel)
      if (previous !== undefined && revision <= previous) return Promise.reject(stale())
      latest.set(channel, revision)
      for (let ix = queue.length - 1; ix >= 0; ix--) {
        if (queue[ix].channel === channel) {
          const [old] = queue.splice(ix, 1)
          fail(old, stale())
        }
      }
      if (active?.channel === channel) fail(active, stale())
    }
    return new Promise<Uint8Array>((accept, decline) => {
      queue.push({ id: ticket, source, channel, revision, settled: false, accept, decline })
      pump()
    })
  }
})()

export function articoCompileDocumentPdf(
  source: string,
  options?: ArticoPdfCompileOptions,
): Promise<Uint8Array> {
  return articoLocalPdfCompiler(source, options)
}
