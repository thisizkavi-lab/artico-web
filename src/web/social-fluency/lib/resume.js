// Keep one small bookmark per activity. The shell already saves per-route
// scroll positions and the learner store owns selected phrases and ratings.
const key = (mode) => 'artico.social.resume.v1.' + mode
const validId = (value) => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(value)

function read(mode, lesson) {
  try {
    const mark = JSON.parse(window.localStorage.getItem(key(mode)))
    return mark?.lesson === lesson ? mark : null
  } catch {
    return null
  }
}

function write(mode, value) {
  try {
    if (value) window.localStorage.setItem(key(mode), JSON.stringify(value))
    else window.localStorage.removeItem(key(mode))
  } catch {
    // Keep all activities usable when storage is disabled or full.
  }
}

// Only Continue links use this function. A direct lesson URL, a phrase from
// Saved and a newly selected course always keep their own navigation targets.
export function resumePath(path) {
  const match = /^\/lesson\/(\d{1,3})\/(study|practice)(?:\?line=([a-zA-Z0-9_-]{1,80}))?$/.exec(path)
  if (!match) return path
  const [, id, mode, source = null] = match
  const mark = read(mode, Number(id))
  if (!mark || mark.source !== source) return path
  const base = path.split('?')[0]
  if (mode === 'study') return validId(mark.anchor) ? base : path
  if (mark.card === null) return base
  if (!validId(mark.card)) return path
  return base + '?line=' + mark.card
}

export function rememberPractice(lesson, source, card) {
  write('practice', { lesson, source: source ?? null, card })
}

export function studyPlace(lesson) {
  const mark = read('study', lesson)
  if (mark?.atStart || !validId(mark?.anchor) || !Number.isFinite(mark.offset)) return null
  return { anchor: mark.anchor, offset: mark.offset, line: validId(mark.line) ? mark.line : null }
}

// Measure once when leaving. The nearest visible line plus its offset survives
// changed type size, a different support language and mobile layout changes.
export function trackStudy(root, lesson, source, place) {
  const viewport = root.closest('#aw-content')
  if (!viewport) return
  const initialLine = source || place?.line
  let selected = initialLine ? document.getElementById('line-' + initialLine) : null
  function select(event) {
    selected = event.target.closest('[id^="line-"], .pia-player')
  }
  function capture() {
    const rect = viewport.getBoundingClientRect()
    const top = Math.max(rect.top, viewport.querySelector('.ip-mode-bar')?.getBoundingClientRect().bottom ?? rect.top)
    const visible = (el) => {
      const box = el?.getBoundingClientRect()
      return box?.height && box.bottom > top && box.top < rect.bottom
    }
    // The active speech bubble changes as the conversation advances.
    const player = selected?.closest('.pia-player')
    const target = player?.querySelector('button[id^="line-"]') ?? selected
    const line = visible(target) ? target.id.slice(5) : null
    const anchor = line ? (player || target) :
      [...root.querySelectorAll('section[id], article[id], [id^="line-"]')].findLast(el =>
        visible(el) && el.getBoundingClientRect().top <= top + 38)
    if (!anchor || viewport.scrollTop < 1) {
      write('study', { lesson, source: source ?? null, anchor: 'study-00', offset: 0, atStart: true })
      return
    }
    write('study', { lesson, source: source ?? null, anchor: anchor.id, line,
      offset: anchor.getBoundingClientRect().top - rect.top })
  }
  const frame = place && requestAnimationFrame(() => {
    const el = document.getElementById(place.anchor)
    if (!el || !root.contains(el)) return
    viewport.scrollTop += el.getBoundingClientRect().top - viewport.getBoundingClientRect().top - place.offset
  })
  root.addEventListener('click', select, true)
  window.addEventListener('popstate', capture, true)
  window.addEventListener('pagehide', capture)
  return () => {
    if (frame) cancelAnimationFrame(frame)
    root.removeEventListener('click', select, true)
    window.removeEventListener('popstate', capture, true)
    window.removeEventListener('pagehide', capture)
  }
}

export function rememberQuiz(lesson, questions, currentIndex, answers, finished) {
  if (finished || (!currentIndex && answers[0] === undefined)) {
    if (read('quiz', lesson)) write('quiz', null)
    return
  }
  write('quiz', { lesson, ids: questions.map(q => q.id), currentIndex, answers })
}

export function quizPlace(lesson, questions) {
  const mark = read('quiz', lesson)
  const index = mark?.currentIndex
  if (!Number.isInteger(index) || index < 0 || index >= questions.length ||
      !Array.isArray(mark.ids) || questions.length !== mark.ids.length ||
      !questions.every((q, i) => q.id === mark.ids[i])) return null
  const answers = {}
  for (let i = 0; i < questions.length; i++) {
    const selected = mark.answers?.[i]
    if (selected === undefined && i >= index) break
    if (!Number.isInteger(selected) || selected < 0 || selected >= questions[i].options.length) return null
    answers[i] = selected
  }
  return { currentIndex: index, answers }
}
