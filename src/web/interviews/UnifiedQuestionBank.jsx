// Unified searchable question library across Job Interviews and Admissions & Scholarships.

const BANK_PURPOSES = [
  ['Introduce yourself', '自己紹介', 'introduction background opening'],
  ['Explain why you applied', '志望理由', 'motivation fit interest why apply'],
  ['Talk about your experience', '経験を伝える', 'experience project contribution evidence'],
  ['Tell a story about something you did', '実際の行動を語る', 'behavioral behavioural collaboration disagreement conflict feedback'],
  ['Work through a situation', '仮定の場面を考える', 'situational scenario priorities hypothetical'],
  ['Explain how you think', '考え方を説明する', 'technical reasoning process problem solving'],
  ['Reflect on your strengths and limits', '強みと課題を振り返る', 'self awareness strengths weaknesses improve growth'],
  ['Show your judgment', '判断の理由を話す', 'judgment judgement ethics values decisions'],
  ['Talk about what comes next', '今後の目標を話す', 'future plans goals direction next steps'],
  ['Discuss practical matters', '条件や日程を確認する', 'logistics availability practical salary start funding'],
  ['Ask your own questions', '相手に質問する', 'mutual fit questions for us'],
  ['Guided practice', 'ガイド付き練習', 'guided rehearsal follow-up mock'],
]

function normalizeQuery(value) {
  return value
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[‐‑–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
}

export default function UnifiedQuestionBank({ japanese, selected, tracks, courseHref, groupHref }) {
  const ja = japanese
  const pick = (en, jp) => (ja ? jp : en)
  const academic = ['phd', 'award', 'academia', 'admissions', 'scholarship', 'scholarships'].includes(selected)
  const group = academic ? 'academia' : 'jobs'
  const other = academic ? 'jobs' : 'academia'
  const title = pick('Interview questions', '面接の質問')
  const groupName = academic
    ? pick('Admissions & scholarships', '入学・奨学金の面接')
    : pick('Job interviews', '就職・転職の面接')
  const ids = academic ? ['phd', 'award'] : ['job', 'research']
  const aid = `auqb-${group}${ja ? '-ja' : '-en'}`
  const blank = pick('No matching questions.', '該当する質問がありません。')

  const families = new Map()
  for (const id of ids) {
    for (const q of tracks.find((t) => t.id === id)?.questions || []) {
      const f =
        typeof q.family === 'number'
          ? q.family
          : typeof q.family === 'string' && /^\d+/.test(q.family)
            ? parseInt(q.family, 10)
            : 11
      let rows = families.get(f)
      if (!rows) {
        rows = []
        families.set(f, rows)
      }
      let row = rows.find((r) => normalizeQuery(r.prompt) === normalizeQuery(q.question))
      if (!row) {
        row = { prompt: q.question, choices: [] }
        rows.push(row)
      }
      if (!row.choices.some((c) => c.q.href === q.href && c.q.builderHref === q.builderHref && c.q.studioHref === q.studioHref)) {
        row.choices.push({ track: id, q })
      }
    }
  }

  const keys = [...families.keys()].sort((a, b) => a - b)
  const total = [...families.values()].reduce((n, rows) => n + rows.length, 0)
  const famName = (id) =>
    BANK_PURPOSES[id]?.[ja ? 1 : 0] ||
    families.get(id)?.[0]?.choices[0]?.q.title ||
    pick('More questions', 'その他の質問')
  const label = (id) =>
    id === 'award'
      ? pick('Scholarship', '奨学金')
      : id === 'phd'
        ? pick('Admissions', '入学選考')
        : id === 'research'
          ? pick('Project example', 'プロジェクトの例')
          : pick('Workplace example', '職場の例')
  const contextKey = (id) =>
    id === 'award'
      ? 'scholarship funding panel 奨学金'
      : id === 'phd'
        ? 'admission admissions program programme graduate phd 入試 入学選考'
        : ''
  const count = (n) => (ja ? `${n}件の質問` : `${n} ${n === 1 ? 'question' : 'questions'}`)
  const read = pick('Explore the question', '質問の解説を読む')
  const write = pick('Write my answer', '回答を書く')

  const apply = (root, reset = false) => {
    if (!root) return
    const search = root.querySelector('[data-auqb-search]')
    const select = root.querySelector('[data-auqb-purpose]')
    if (!search || !select) return
    if (reset) {
      search.value = ''
      select.value = ''
    }
    const query = normalizeQuery(search.value)
    const words = query.split(' ').filter(Boolean)
    const focus = select.value
    const filtering = Boolean(words.length || focus)
    let shown = 0
    root.querySelectorAll('[data-auqb-family]').forEach((details) => {
      const belongs = !focus || focus === details.dataset.auqbFamily
      if (filtering && !details.hasAttribute('data-auqb-before')) {
        details.dataset.auqbBefore = details.open ? 'open' : 'closed'
      }
      let inSection = 0
      details.querySelectorAll('[data-auqb-terms]').forEach((row) => {
        const match = belongs && words.every((w) => row.dataset.auqbTerms?.includes(w))
        row.hidden = !match
        if (match) inSection++
      })
      const chip = details.querySelector('[data-auqb-section-count]')
      if (chip) chip.textContent = String(inSection)
      details.hidden = !inSection
      if (filtering && inSection) details.open = true
      if (!filtering && details.hasAttribute('data-auqb-before')) {
        details.open = details.dataset.auqbBefore === 'open'
        delete details.dataset.auqbBefore
      }
      shown += inSection
    })
    const empty = root.querySelector('[data-auqb-empty]')
    if (empty) empty.hidden = Boolean(shown)
    const status = root.querySelector('[data-auqb-count]')
    if (status) {
      status.textContent = filtering
        ? ja
          ? `${total}件中${shown}件を表示`
          : `${shown} of ${count(total)}`
        : count(total)
    }
    const clear = root.querySelector('[data-auqb-clear]')
    if (clear) clear.hidden = !filtering
    if (reset) search.focus()
  }

  const action = (e) => apply(e.currentTarget.closest('.auqb'))
  const reset = (e) => apply(e.currentTarget.closest('.auqb'), true)

  return (
    <section key={aid} className="auqb" lang={ja ? 'ja' : 'en'} aria-labelledby={`${aid}-heading`}>
      <nav className="auqb-nav" aria-label={pick('Question library navigation', '質問集ナビゲーション')}>
        <a href={courseHref}>
          <span aria-hidden="true">←</span>
          {groupName}
        </a>
        <a href={groupHref(other)}>
          {academic
            ? pick('Job interview questions', '就職面接の質問')
            : pick('Admissions & scholarship questions', '入学・奨学金面接の質問')}
        </a>
      </nav>
      <header className="auqb-header">
        <h2 id={`${aid}-heading`}>{title}</h2>
        <p>
          {pick(
            'Find a question to practise. Explore what it asks, or start writing in your own words.',
            '練習したい質問を選びましょう。質問の意図を確認したり、自分の言葉で回答を書いたりできます。',
          )}
        </p>
      </header>
      <div className="auqb-filter">
        <label className="auqb-search">
          <span className="auqb-sr">{pick('Search questions or topics', '質問やテーマで検索')}</span>
          <span className="auqb-glass" aria-hidden="true" />
          <input
            type="search"
            data-auqb-search=""
            placeholder={pick('Search questions or topics', '質問やテーマを検索')}
            onInput={action}
          />
        </label>
        <label className="auqb-select">
          <span className="auqb-sr">{pick('Filter by purpose', '目的で絞り込み')}</span>
          <select data-auqb-purpose="" onChange={action}>
            <option value="">{pick('All purposes', 'すべての目的')}</option>
            {keys.map((f) => (
              <option key={f} value={String(f)}>
                {famName(f)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="auqb-results">
        <span role="status" aria-live="polite" aria-atomic="true" data-auqb-count="">
          {count(total)}
        </span>
        <button type="button" data-auqb-clear="" hidden onClick={reset}>
          {pick('Clear filters', '絞り込みを解除')}
        </button>
      </div>
      <div className="auqb-list">
        {keys.map((f, i) => (
          <details key={f} className="auqb-family" data-auqb-family={String(f)} open={i === 0}>
            <summary>
              <span className="auqb-no" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{famName(f)}</span>
              <span className="auqb-count" data-auqb-section-count="" aria-hidden="true">
                {String(families.get(f).length)}
              </span>
              <span className="auqb-chevron" aria-hidden="true" />
            </summary>
            <ul className="auqb-rows">
              {families.get(f).map((row) => {
                const multi = row.choices.length > 1
                const terms = normalizeQuery(
                  [
                    row.prompt,
                    ...(BANK_PURPOSES[f] || []),
                    ...row.choices.flatMap((c) => [c.q.title, contextKey(c.track)]),
                  ].join(' '),
                )
                return (
                  <li key={row.choices[0].q.href} className="auqb-row" data-auqb-terms={terms}>
                    <div className="auqb-prompt">
                      {academic && !multi && (
                        <span className="auqb-context">{label(row.choices[0].track)}</span>
                      )}
                      <p lang="en">
                        {multi ? (
                          row.prompt
                        ) : (
                          <a href={row.choices[0].q.href} aria-label={`${read}: ${row.prompt}`}>
                            {row.prompt}
                          </a>
                        )}
                      </p>
                    </div>
                    <div className="auqb-actions">
                      {row.choices.map((c, idx) => {
                        const ctx = label(c.track)
                        return (
                          <div key={`${c.q.builderHref}-${idx}`} className="auqb-links">
                            {multi && <span className="auqb-context">{ctx}</span>}
                            {multi && (
                              <a
                                href={c.q.href}
                                className="auqb-read"
                                aria-label={`${read}: ${row.prompt} · ${ctx}`}
                              >
                                {pick('Explore', '解説')}
                              </a>
                            )}
                            <a
                              href={c.q.builderHref}
                              className="auqb-write"
                              aria-label={`${write}: ${row.prompt}${multi ? ` · ${ctx}` : ''}`}
                            >
                              {write}
                            </a>
                            {c.q.studioHref && (
                              <a
                                href={c.q.studioHref}
                                className="auqb-rehearse"
                                aria-label={`${pick('Rehearse', 'リハーサル')}: ${row.prompt}${multi ? ` · ${ctx}` : ''}`}
                              >
                                {pick('Rehearse', 'リハーサル')}
                              </a>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </li>
                )
              })}
            </ul>
          </details>
        ))}
      </div>
      <div className="auqb-empty" data-auqb-empty="" hidden={Boolean(total)}>
        <strong>{blank}</strong>
        <p>{pick('Try a shorter search or choose a different purpose.', '短い言葉で検索するか、別の目的を選んでください。')}</p>
      </div>
    </section>
  )
}
