// Hovering across a table should not start a download for every row crossed.
// Focus and touch get a head start without delaying the actual click handler.
export function pronunciationIntent(prepare) {
  return {
    onFocus: () => prepare(),
    onPointerEnter: event => {
      if (event.pointerType === 'touch') return prepare()
      const button = event.currentTarget
      setTimeout(() => {
        if (button.isConnected && button.matches(':hover')) prepare()
      }, 55)
    },
  }
}

export function canWarmPronunciation() {
  const connection = globalThis.navigator?.connection
  return !connection?.saveData && !['slow-2g', '2g'].includes(connection?.effectiveType)
}

function release(audio) {
  audio.onended = audio.onerror = audio.onplaying = null
  audio.pause()
  audio.removeAttribute('src')
  audio.load()
}

// Enough for an IPA row (symbol + four words) and one neighboring choice.
// Keep the decoded media available for comparison, without retaining an
// audio element for every word the learner encounters.
export function createPronunciationCache() {
  const clips = new Map()
  function get(url) {
    if (!url || typeof Audio === 'undefined') return null
    let audio = clips.get(url)
    clips.delete(url)
    if (audio?.error) {
      release(audio)
      audio = null
    }
    if (!audio) {
      if (clips.size >= 6) {
        for (const [key, older] of clips) {
          if (!older.paused) continue
          clips.delete(key)
          release(older)
          break
        }
      }
      audio = new Audio()
      audio.preload = 'auto'
      audio.src = url
    }
    clips.set(url, audio)
    return audio
  }
  return {
    get,
    prepare(url) {
      if (canWarmPronunciation()) get(url)
    },
    clear() {
      clips.forEach(release)
      clips.clear()
    },
  }
}
