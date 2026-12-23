// Answer Builder question directory for Job Interviews and Admissions & Scholarships.

import {
  interviewCourseName,
  interviewItemCourse,
  itemHasWork,
  itemIsNote,
  NoteGlyph,
  savedNotesFromItems,
} from './MySpaceWorkspace'

function builderChoices(items, tracks, academic) {
  const authored = new Map(items.filter(itemHasWork).map((item) => [item.editHref, item]))
  const source = academic ? ['phd', 'award'] : ['job', 'research']
  const unique = new Set()
  const rows = source.flatMap((id) => {
    const track = tracks.find((t) => t.id === id)
    return (track?.questions || [])
      .filter((q) => q.href && q.question.trim() && !unique.has(q.href) && Boolean(unique.add(q.href)))
      .map((q) => ({ ...q, track: id, work: authored.get(q.href) }))
  })
  const rank = (f) => {
    if (f === null || f === 'guided') return 110
    const n = parseInt(String(f), 10)
    return Number.isFinite(n) ? 10 * n + (String(f).includes('-') ? 1 : 0) : 100
  }
  const groups = new Map()
  for (const row of rows.sort((a, b) => rank(a.family) - rank(b.family))) {
    const identity = row.question
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .trim()
    const group = groups.get(identity)
    if (group) group.push(row)
    else groups.set(identity, [row])
  }
  return [...groups.values()].flatMap((group) => {
    const worked = group.filter((q) => q.work)
    return worked.length ? worked : group.slice(0, 1)
  })
}

export default function AnswerBuilderHub({ japanese, items, tracks, selected, trackHref, backHref, notesHref }) {
  const tr = (en, ja) => (japanese ? ja : en)
  const academic = selected === 'phd' || selected === 'award'
  const choices = builderChoices(items, tracks, academic)
  const notes = savedNotesFromItems(items)
  const chosenKey = academic ? 'phd' : 'job'
  const courseName = (k) => interviewCourseName(k, japanese)
  const keyFor = (f) => (f === null || f === 'guided' ? 'guided' : String(f).split('-')[0])
  const jp = [
    '自己紹介',
    '志望理由',
    'これまでの経験',
    '過去の行動',
    '状況への対応',
    '考え方・専門知識',
    '自己理解',
    '価値観・判断',
    '将来の計画',
    '実務面の確認',
  ]
  const familyLabel = (q) =>
    japanese
      ? (jp[Number.parseInt(keyFor(q.family), 10)] ?? (keyFor(q.family) === 'guided' ? '総合練習' : q.title))
      : q.title || 'Practice'
  const filters = [...new Map(choices.map((q) => [keyFor(q.family), familyLabel(q)])).entries()]
  const field = (isJp, track) =>
    track === 'phd' ? (isJp ? '進学' : 'Admission') : track === 'award' ? (isJp ? '奨学金' : 'Scholarship') : ''
  const normalize = (value) => value.normalize('NFKC').toLocaleLowerCase().trim()
  const questionIndex = new Map(
    choices.map((q) => [
      q.href,
      normalize(
        [q.question, q.title, familyLabel(q), field(japanese, q.track), field(false, q.track), q.work?.preview || ''].join(' '),
      ),
    ]),
  )

  const update = (ev) => {
    const hub = ev.currentTarget.closest('.ab-hub')
    if (!hub) return
    const words = normalize(hub.querySelector('.ab-search input')?.value || '')
      .split(/\s+/)
      .filter(Boolean)
    const family = hub.querySelector('.ab-family')?.value || ''
    let n = 0
    hub.querySelectorAll('[data-ab-row]').forEach((li) => {
      li.hidden =
        Boolean(family && li.dataset.family !== family) ||
        !words.every((w) => questionIndex.get(li.dataset.href || '')?.includes(w))
      if (!li.hidden) n++
    })
    const empty = hub.querySelector('.ab-no-match')
    if (empty) empty.hidden = n !== 0
    const count = hub.querySelector('.ab-count')
    if (count) count.textContent = japanese ? `${n}件` : `${n}${n === 1 ? ' question' : ' questions'}`
  }

  const reset = (ev) => {
    const hub = ev.currentTarget.closest('.ab-hub')
    const input = hub?.querySelector('.ab-search input')
    const family = hub?.querySelector('.ab-family')
    if (input) input.value = ''
    if (family) family.value = ''
    update(ev)
    input?.focus()
  }

  const draftStatus = (q) =>
    q.work ? (itemIsNote(q.work) ? tr('Saved note', '保存済み') : tr('Draft', '下書き')) : ''
  const repeated = new Map()
  for (const q of choices) repeated.set(q.question, (repeated.get(q.question) || 0) + 1)
  const duplicateIndex = new Map()
  for (const q of choices.filter((item) => (repeated.get(item.question) || 0) > 1)) {
    duplicateIndex.set(q.href, choices.filter((x) => x.question === q.question).indexOf(q) + 1)
  }

  const written = items.filter(
    (item) => itemHasWork(item) && !itemIsNote(item) && interviewItemCourse(item) === chosenKey,
  )

  return (
    <div key={`course-${chosenKey}`} className="ab-hub ab-library">
      <nav className="ab-courses" aria-label={tr('Interview courses', '面接コース')}>
        {['job', 'phd'].map((id) => (
          <a key={id} className="ab-course" href={trackHref(id)} aria-current={id === chosenKey ? 'page' : undefined}>
            {courseName(id)}
          </a>
        ))}
      </nav>

      {written.length > 0 && (
        <details className="ab-workstrip">
          <summary>
            {tr('In progress', '作成中')}
            <span>{String(written.length)}</span>
          </summary>
          <ul>
            {written.map((a) => (
              <li key={a.editHref}>
                <div className="ab-draft-copy">
                  <h3 lang="en">{a.title}</h3>
                  <p dir="auto">{a.preview || tr('Outline or sketch', 'アウトライン・スケッチ')}</p>
                </div>
                <div className="ab-draft-actions">
                  <a href={a.editHref} aria-label={`${tr('Edit: ', '編集：')}${a.title}`}>
                    {tr('Edit', '編集')}
                  </a>
                  <a href={a.href} aria-label={`${tr('Rehearse: ', '練習：')}${a.title}`}>
                    {tr('Rehearse', '練習')}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}

      <section className="ab-directory" aria-labelledby="ab-directory-title">
        <div className="ab-directory-heading">
          <h2 id="ab-directory-title">{tr('Choose a question', '質問を選ぶ')}</h2>
          <span className="ab-count" role="status" aria-live="polite" aria-atomic="true">
            {japanese ? `${choices.length}件` : `${choices.length}${choices.length === 1 ? ' question' : ' questions'}`}
          </span>
        </div>
        <div className="ab-filters">
          <label className="ab-search">
            <NoteGlyph kind="search" />
            <span className="anw-sr-only">{tr('Search questions', '質問を検索')}</span>
            <input type="search" placeholder={tr('Search questions', '質問を検索')} onInput={update} />
          </label>
          <label className="ab-family-field">
            <span className="anw-sr-only">{tr('Question type', '質問の種類')}</span>
            <select className="ab-family" onChange={update}>
              <option value="">{tr('All question types', 'すべての質問タイプ')}</option>
              {filters.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <ul className="ab-index">
          {choices.map((q) => (
            <li key={q.href} data-ab-row="true" data-family={keyFor(q.family)} data-href={q.href}>
              <a href={q.href}>
                <span className="ab-qcopy">
                  <small>
                    {familyLabel(q)}
                    {academic ? ` · ${field(japanese, q.track)}` : null}
                  </small>
                  <strong lang="en">{q.question}</strong>
                  {q.work && duplicateIndex.has(q.href) && (
                    <span className="ab-version" dir="auto">
                      {q.work.preview.trim() || `${tr('Note ', 'ノート ')}${duplicateIndex.get(q.href)}`}
                    </span>
                  )}
                </span>
                {q.work && <span className="ab-work-tag">{draftStatus(q)}</span>}
                <NoteGlyph kind="arrow" />
              </a>
            </li>
          ))}
        </ul>
        <p className="ab-no-match" hidden={choices.length !== 0}>
          {tr('No matching questions.', '一致する質問はありません。')}{' '}
          <button type="button" onClick={reset}>
            {tr('Clear filters', '絞り込みを解除')}
          </button>
        </p>
      </section>

      <div className="ab-footer-links">
        <a href={backHref} className="ab-back">
          <NoteGlyph kind="back" />
          {tr('Back to My Space', 'マイスペースに戻る')}
        </a>
        {notesHref && notes.length > 0 && (
          <a href={notesHref} className="ab-notes-link">
            {tr('My notes', 'マイノート')}
            <NoteGlyph kind="arrow" />
          </a>
        )}
      </div>
    </div>
  )
}
