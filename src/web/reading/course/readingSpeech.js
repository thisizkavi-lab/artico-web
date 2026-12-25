let wordHighlightTimer = null
let activeSpeaking = false
let activeAudioEl = null
let audioCtx = null

export function clearWordHighlights(root = typeof document !== 'undefined' ? document : null) {
  if (wordHighlightTimer) {
    clearInterval(wordHighlightTimer)
    wordHighlightTimer = null
  }
  if (!root) return
  root.querySelectorAll('.rc-speak-word.is-spoken').forEach((el) => {
    el.classList.remove('is-spoken')
  })
}

export function stopReadingSpeech() {
  clearWordHighlights()
  activeSpeaking = false
  if (activeAudioEl) {
    try {
      activeAudioEl.pause()
      activeAudioEl.currentTime = 0
    } catch {
      // Ignore audio pause errors
    }
    activeAudioEl = null
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel()
    } catch {
      // Ignore cancel errors in restricted environments
    }
  }
}

export function wrapSpeakableHtml(html) {
  if (!html) return ''
  let idx = 0
  return String(html).replace(/(<[^>]+>)|([^\s<]+)/g, (match, tag, word) => {
    if (tag) return tag
    return `<span class="rc-speak-word" data-widx="${idx++}">${word}</span>`
  })
}

export function styleVocabHtml(html, supportMode = 'guided') {
  if (!html) return ''
  if (supportMode === 'independent') {
    return String(html).replace(/<span class="vocab-token"[^>]*>(.*?)<\/span>/g, '$1')
  }
  if (supportMode === 'on-demand') {
    return String(html).replace(/class="vocab-token"/g, 'class="vocab-token is-on-demand"')
  }
  return String(html)
}

export function applyUserHighlightsHtml(html, highlights = [], searchQuery = '') {
  let out = String(html || '')
  const valid = Array.isArray(highlights)
    ? highlights
        .filter((h) => h && typeof h.word === 'string' && h.word.trim().length > 0)
        .sort((a, b) => b.word.length - a.word.length)
    : []

  if (valid.length > 0) {
    const parts = out.split(/(<[^>]+>)/g)
    for (const h of valid) {
      const escaped = h.word.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const re = new RegExp(`(?<![A-Za-z0-9'])(${escaped})(?![A-Za-z0-9'])`, 'gi')
      const col = ['amber', 'sage', 'blue', 'sky', 'rose'].includes(h.color) ? h.color : 'amber'
      const style = ['highlight', 'underline', 'strike'].includes(h.style) ? h.style : 'highlight'
      const normCol = col === 'blue' ? 'sky' : col
      let insideMark = false
      for (let i = 0; i < parts.length; i++) {
        const seg = parts[i]
        if (!seg) continue
        if (seg.startsWith('<')) {
          if (/^<mark\b/i.test(seg)) insideMark = true
          else if (/^<\/mark>/i.test(seg)) insideMark = false
          continue
        }
        if (insideMark) continue
        parts[i] = seg.replace(re, `<mark class="rc-user-hl is-${normCol} is-style-${style}">$1</mark>`)
      }
    }
    out = parts.join('')
  }

  const q = String(searchQuery || '').trim()
  if (q.length >= 2) {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const re = new RegExp(`(${escaped})`, 'gi')
    const parts = out.split(/(<[^>]+>)/g)
    let insideSearch = false
    for (let i = 0; i < parts.length; i++) {
      const seg = parts[i]
      if (!seg) continue
      if (seg.startsWith('<')) {
        if (/rc-search-hit/i.test(seg)) insideSearch = true
        else if (/^<\/mark>/i.test(seg)) insideSearch = false
        continue
      }
      if (insideSearch) continue
      parts[i] = seg.replace(re, '<mark class="rc-search-hit">$1</mark>')
    }
    out = parts.join('')
  }

  return out
}

/**
 * Plays pre-generated Gemini TTS studio audio MP3 when available (with live
 * rate control & proportional word highlighting), seamlessly falling back to
 * Web Speech synthesis when a unit/spread has no MP3 rendered yet.
 */
export function speakReadingText(
  plainText,
  { audioUrl = null, container = null, rate = 1, wordHighlight = true, onDone = null } = {},
) {
  stopReadingSpeech()
  if (typeof window === 'undefined' || (!plainText && !audioUrl)) {
    if (onDone) onDone()
    return false
  }

  const wordEls = container ? Array.from(container.querySelectorAll('.rc-speak-word')) : []
  const useHl = Boolean(wordHighlight && wordEls.length > 0)

  const highlightIndex = (i) => {
    wordEls.forEach((el) => el.classList.remove('is-spoken'))
    if (i >= 0 && i < wordEls.length) wordEls[i].classList.add('is-spoken')
  }

  // Path A: Native Studio Audio MP3 (Gemini TTS)
  if (audioUrl) {
    try {
      const audio = new Audio(audioUrl)
      audio.playbackRate = rate || 1
      activeAudioEl = audio
      activeSpeaking = true

      if (useHl) {
        audio.ontimeupdate = () => {
          if (!activeSpeaking || !audio.duration || !Number.isFinite(audio.duration)) return
          const ratio = Math.max(0, Math.min(0.999, audio.currentTime / audio.duration))
          const idx = Math.floor(ratio * wordEls.length)
          highlightIndex(idx)
        }
      }

      audio.onended = () => {
        clearWordHighlights()
        activeSpeaking = false
        activeAudioEl = null
        if (onDone) onDone()
      }

      audio.onerror = () => {
        activeAudioEl = null
        // Fall back cleanly to browser TTS if MP3 fails
        if (plainText) {
          speakReadingText(plainText, { audioUrl: null, container, rate, wordHighlight, onDone })
        } else {
          clearWordHighlights()
          activeSpeaking = false
          if (onDone) onDone()
        }
      }

      const playPromise = audio.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          activeAudioEl = null
          if (plainText) {
            speakReadingText(plainText, { audioUrl: null, container, rate, wordHighlight, onDone })
          } else {
            activeSpeaking = false
            if (onDone) onDone()
          }
        })
      }
      return true
    } catch {
      activeAudioEl = null
    }
  }

  // Path B: Browser Web Speech synthesis fallback
  if (!('speechSynthesis' in window) || !plainText) {
    if (onDone) onDone()
    return false
  }

  activeSpeaking = true
  const utterance = new SpeechSynthesisUtterance(plainText)
  utterance.lang = 'en-US'
  utterance.rate = rate || 1
  try {
    const voices = window.speechSynthesis.getVoices() || []
    const us =
      voices.find((v) => v.lang === 'en-US' && /Samantha|Google US|Alex|Natural/i.test(v.name)) ||
      voices.find((v) => v.lang && v.lang.startsWith('en-US'))
    if (us) utterance.voice = us
  } catch {
    // Default voice fallback
  }

  let boundaryFired = false
  const rawWords = plainText.trim().split(/\s+/)
  let cursor = 0
  const offsets = rawWords.map((w) => {
    const pos = plainText.indexOf(w, cursor)
    cursor = pos + w.length
    return pos
  })

  if (useHl) {
    utterance.onboundary = (ev) => {
      if (ev.name === 'word' || typeof ev.charIndex === 'number') {
        boundaryFired = true
        if (wordHighlightTimer) {
          clearInterval(wordHighlightTimer)
          wordHighlightTimer = null
        }
        let best = 0
        for (let i = 0; i < offsets.length; i++) {
          if (offsets[i] <= ev.charIndex + 1) best = i
        }
        highlightIndex(best)
      }
    }
    let fallbackIdx = 0
    highlightIndex(0)
    const msPerWord = Math.round(330 / (rate || 1))
    wordHighlightTimer = setInterval(() => {
      if (boundaryFired || !activeSpeaking) {
        if (wordHighlightTimer) clearInterval(wordHighlightTimer)
        wordHighlightTimer = null
        return
      }
      fallbackIdx += 1
      if (fallbackIdx < wordEls.length) highlightIndex(fallbackIdx)
      else {
        clearInterval(wordHighlightTimer)
        wordHighlightTimer = null
      }
    }, msPerWord)
  }

  utterance.onend = () => {
    clearWordHighlights()
    activeSpeaking = false
    if (onDone) onDone()
  }
  utterance.onerror = () => {
    clearWordHighlights()
    activeSpeaking = false
    if (onDone) onDone()
  }

  try {
    window.speechSynthesis.speak(utterance)
    return true
  } catch {
    stopReadingSpeech()
    return false
  }
}

export function playMessagePopSfx(isSent = false) {
  if (typeof window === 'undefined') return
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    if (!audioCtx) audioCtx = new AC()
    if (audioCtx.state === 'suspended') audioCtx.resume()
    const now = audioCtx.currentTime
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'sine'
    if (isSent) {
      osc.frequency.setValueAtTime(520, now)
      osc.frequency.exponentialRampToValueAtTime(1020, now + 0.085)
    } else {
      osc.frequency.setValueAtTime(840, now)
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.095)
    }
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.11, now + 0.014)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(now)
    osc.stop(now + 0.12)
  } catch {
    // Ignore audio context errors when autoplay is restricted
  }
}

/* Synthesizes a realistic matte paper page-turn sound (lift + fibrous arc + soft settle) */
let cachedNoiseBuffer = null

function getPaperNoiseBuffer(ctx) {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer
  }
  const length = Math.floor(ctx.sampleRate * 0.42)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let b0 = 0
  let b1 = 0
  let b2 = 0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    b0 = 0.997 * b0 + white * 0.029
    b1 = 0.985 * b1 + white * 0.032
    b2 = 0.950 * b2 + white * 0.048
    data[i] = (b0 + b1 + b2 + white * 0.18) * 0.72
  }
  cachedNoiseBuffer = buffer
  return buffer
}

export function playPageTurnSfx(direction = 'next') {
  if (typeof window === 'undefined') return
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    if (!audioCtx) audioCtx = new AC()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const now = audioCtx.currentTime
    const noiseBuf = getPaperNoiseBuffer(audioCtx)
    const isPrev = direction === 'prev'

    const liftSrc = audioCtx.createBufferSource()
    liftSrc.buffer = noiseBuf
    const liftBp = audioCtx.createBiquadFilter()
    liftBp.type = 'bandpass'
    liftBp.frequency.setValueAtTime(isPrev ? 2500 : 2900, now)
    liftBp.frequency.exponentialRampToValueAtTime(isPrev ? 3400 : 4100, now + 0.045)
    liftBp.Q.setValueAtTime(2.0, now)
    const liftGain = audioCtx.createGain()
    liftGain.gain.setValueAtTime(0.001, now)
    liftGain.gain.linearRampToValueAtTime(0.085, now + 0.014)
    liftGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)
    liftSrc.connect(liftBp)
    liftBp.connect(liftGain)
    liftGain.connect(audioCtx.destination)
    liftSrc.start(now, 0.01, 0.07)

    const sweepSrc = audioCtx.createBufferSource()
    sweepSrc.buffer = noiseBuf
    const sweepBp = audioCtx.createBiquadFilter()
    sweepBp.type = 'bandpass'
    sweepBp.frequency.setValueAtTime(isPrev ? 960 : 1120, now + 0.025)
    sweepBp.frequency.exponentialRampToValueAtTime(isPrev ? 2050 : 2450, now + 0.13)
    sweepBp.frequency.exponentialRampToValueAtTime(isPrev ? 760 : 880, now + 0.27)
    sweepBp.Q.setValueAtTime(1.25, now + 0.025)
    const sweepGain = audioCtx.createGain()
    sweepGain.gain.setValueAtTime(0.001, now + 0.025)
    sweepGain.gain.linearRampToValueAtTime(0.16, now + 0.115)
    sweepGain.gain.exponentialRampToValueAtTime(0.045, now + 0.21)
    sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.29)
    sweepSrc.connect(sweepBp)
    sweepBp.connect(sweepGain)
    sweepGain.connect(audioCtx.destination)
    sweepSrc.start(now + 0.025, 0.05, 0.28)

    const settleSrc = audioCtx.createBufferSource()
    settleSrc.buffer = noiseBuf
    const settleLp = audioCtx.createBiquadFilter()
    settleLp.type = 'lowpass'
    settleLp.frequency.setValueAtTime(360, now + 0.215)
    settleLp.frequency.exponentialRampToValueAtTime(150, now + 0.32)
    const settleGain = audioCtx.createGain()
    settleGain.gain.setValueAtTime(0.001, now + 0.215)
    settleGain.gain.linearRampToValueAtTime(0.09, now + 0.24)
    settleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.33)
    settleSrc.connect(settleLp)
    settleLp.connect(settleGain)
    settleGain.connect(audioCtx.destination)
    settleSrc.start(now + 0.215, 0.18, 0.13)
  } catch {
    // Ignore Web Audio errors when autoplay is blocked
  }
}
