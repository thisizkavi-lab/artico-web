// My Space hub, My notes shelf, and full searchable My notes library.
// Preserves exact legacy attempt IDs and note-saving semantics.

import Glyph from '../Glyph'
import { InterviewCardArt } from './interviewsArtwork'

const SPACE_JA = {
  'My notes': 'マイノート',
  'Edit note': 'ノートを編集',
  'Answer Builder': '回答づくり',
  'Build an answer': '回答を作る',
  'Open Answer Builder': '回答づくりを開く',
  'Choose a question, borrow a phrase, and build an answer that sounds like you.':
    '質問を選び、表現を参考にしながら、自分の言葉で回答を作りましょう。',
  'Recent workspace': '最近の作業',
  'Application documents': '応募書類',
  'Statement of purpose': '志望理由書',
  'Recent draft': '最近の下書き',
  Rehearse: '声に出して練習',
  'My Space': 'マイスペース',
  'My answers': '自分の回答',
  'View all': 'すべて見る',
  'Start with one question. Save an answer in your own words.':
    '質問を一つ選んで、自分の言葉で回答を書いてみましょう。',
  'Prepare in your own words': '自分の言葉で準備する',
  'Choose a question and save a draft to rehearse.': '質問を選び、練習するための下書きを保存しましょう。',
  'Create your first answer': '最初の回答を作る',
  'Find a question': '質問を探す',
  Tools: 'ツール',
  'Résumé / CV': '履歴書・CV',
  'Cover letter': 'カバーレター',
  'Saved phrases': '保存した表現',
  'Story bank': 'エピソード集',
  'Rehearsal Studio': 'リハーサルスタジオ',
  'Try it aloud, first with notes, then without.': '最初はメモを見ながら、次は見ずに話してみましょう。',
  'This browser can’t save changes. Copy your work before closing this tab.':
    'このブラウザーでは変更を保存できません。タブを閉じる前に内容をコピーしてください。',
  'Application materials': '応募書類',
  'Choose a rehearsal': '練習する面接を選ぶ',
  'Saved drafts': '保存した下書き',
  'Continue writing': '続きを書く',
  'No answers saved yet.': '保存した回答はまだありません。',
  'CV notes': '履歴書・CVのメモ',
  'What did you do? Add one result or detail you can explain in an interview.':
    'どんなことをしましたか。面接で説明できる成果や具体例を書いておきましょう。',
  'Cover letter notes': 'カバーレターのメモ',
  'Why this opportunity? Write a reason and an example in your own words.':
    'なぜこの機会を選んだのか、理由と具体例を自分の言葉で書きましょう。',
  'Stories to draw on': '面接で使いたいエピソード',
  'What happened, what did you do, and what changed?': '何があり、あなたは何をして、何が変わりましたか。',
  'Your saved rehearsals': '保存した練習',
  'Try another interview': '別の面接を練習する',
  'Pick an interview': '面接を選ぶ',
  'Practise aloud with or without notes.': 'メモを見ても、見なくても練習できます。',
  'Save useful wording from the language help in any rehearsal.':
    '回答づくりのヒントで、使いたい表現を保存できます。',
  Remove: '削除',
  'Back to My Space': 'マイスペースに戻る',
  'Research-engineering job': '研究開発職の面接',
  'General job interview': '採用面接',
  'PhD admission': '博士課程の入試面接',
  'Scholarship panel': '奨学金の面接',
  'Your drafts stay in this browser; Artico does not record you here.':
    '下書きはこのブラウザーに保存されます。ここでは録音しません。',
  'This browser would not save your draft. Copy it before closing this tab.':
    'このブラウザーでは下書きを保存できません。タブを閉じる前に内容をコピーしてください。',
}

export function spaceText(japanese, english) {
  return japanese ? (SPACE_JA[english] ?? english) : english
}

export function interviewCourseName(track, japanese) {
  return track === 'phd' || track === 'award' || track === 'academia'
    ? japanese ? '進学・奨学金' : 'Admissions & Scholarships'
    : japanese ? '就職面接' : 'Job Interviews'
}

export function interviewItemTrack(item) {
  const query = item.editHref.includes('?') ? item.editHref.slice(item.editHref.indexOf('?') + 1) : ''
  const id = new URLSearchParams(query).get('pathway')
  if (id && ['research', 'job', 'phd', 'award'].includes(id)) return id
  const names = {
    'Research-engineering job': 'research',
    'General job interview': 'job',
    'PhD admission': 'phd',
    'Scholarship panel': 'award',
    研究開発職の面接: 'research',
    採用面接: 'job',
    博士課程の入試面接: 'phd',
    奨学金の面接: 'award',
  }
  return names[item.detail] || ''
}

export function interviewItemCourse(item) {
  const track = interviewItemTrack(item)
  return track === 'phd' || track === 'award' ? 'phd' : track ? 'job' : ''
}

export function interviewNoteLabel(item, japanese) {
  const track = interviewItemTrack(item)
  if (!track) return spaceText(japanese, item.detail)
  if (track === 'phd') return japanese ? '進学・奨学金 · 進学' : 'Admissions & Scholarships · Admission'
  if (track === 'award') return japanese ? '進学・奨学金 · 奨学金' : 'Admissions & Scholarships · Scholarship'
  return interviewCourseName(track, japanese)
}

export function itemHasWork(item) {
  return item.preview.trim().length > 0 || item.hasWork === true || item.savedNote === true
}

export function itemIsNote(item) {
  return item.savedNote === true || (item.savedNote === undefined && itemHasWork(item))
}

export function savedNotesFromItems(items) {
  const notes = items.filter(itemIsNote)
  if (notes.every((n) => typeof n.updatedAt === 'number' && Number.isFinite(n.updatedAt))) {
    notes.sort((a, b) => b.updatedAt - a.updatedAt)
  }
  const seen = new Set()
  return notes.filter((n) => {
    if (seen.has(n.editHref)) return false
    seen.add(n.editHref)
    return true
  })
}

export function NoteGlyph({ kind }) {
  const d = {
    note: 'M6 3.5h9l3.5 3.5v13H6zm8 0V8h4M9 12h6M9 15h4',
    play: 'm8 5 10 7-10 7Z',
    search: 'M15.2 15.2 20 20m-2.8-9a6.2 6.2 0 1 1-12.4 0 6.2 6.2 0 0 1 12.4 0Z',
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    back: 'M20 12H5m6-6-6 6 6 6',
  }
  return (
    <svg
      width={17}
      height={17}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d[kind]} />
    </svg>
  )
}

function NoteCard({ item, ja }) {
  const tr = (en, jp) => (ja ? jp : en)
  const edit = tr('Edit note', 'ノートを編集')
  const rehearse = tr('Rehearse', '声に出して練習')
  const text = item.preview.trim().replace(/\s+/g, ' ')
  const preview = text.length > 175 ? text.slice(0, 174).trimEnd() + '…' : text
  return (
    <li className="anw-card" data-note-card="true" data-note-key={item.editHref}>
      <div className="anw-meta">
        <NoteGlyph kind="note" />
        <span>{interviewNoteLabel(item, ja)}</span>
      </div>
      <h3>
        <a href={item.editHref} lang="en">
          {item.title}
        </a>
      </h3>
      <p className="anw-excerpt" dir="auto">
        {preview || tr('Outline or sketch saved.', 'アウトライン・スケッチを保存しました。')}
      </p>
      <div className="anw-actions">
        <a href={item.editHref} aria-label={`${edit}: ${item.title}`}>
          {edit}
        </a>
        <a className="anw-practise" href={item.href} aria-label={`${rehearse}: ${item.title}`}>
          <NoteGlyph kind="play" />
          {rehearse}
        </a>
      </div>
    </li>
  )
}

export function NotesLibrary({ japanese, items, backHref, builderHref, headingRef }) {
  const tr = (en, ja) => (japanese ? ja : en)
  const notes = savedNotesFromItems(items)
  const norm = (v) => v.normalize('NFKC').toLocaleLowerCase().trim()
  const searchable = new Map(
    notes.map((n) => [
      n.editHref,
      norm([n.title, n.detail, interviewNoteLabel(n, japanese), interviewNoteLabel(n, false), n.preview].join(' ')),
    ]),
  )

  const queryResult = (input) => {
    const library = input.closest('.anw-library')
    if (!library) return
    const words = norm(input.value).split(/\s+/).filter(Boolean)
    let count = 0
    for (const card of Array.from(library.querySelectorAll('[data-note-card]'))) {
      const hay = searchable.get(card.dataset.noteKey || '') || ''
      card.hidden = !words.every((w) => hay.includes(w))
      if (!card.hidden) count++
    }
    const none = library.querySelector('.anw-no-results')
    if (none) none.hidden = count !== 0
    const status = library.querySelector('.anw-result-status')
    if (status) status.textContent = tr(`${count} ${count === 1 ? 'note' : 'notes'} found`, `${count}件のノート`)
  }

  return (
    <section className="anw anw-library" aria-labelledby="anw-library-heading">
      <a className="anw-back" href={backHref}>
        <NoteGlyph kind="back" />
        {tr('Back to My Space', 'マイスペースに戻る')}
      </a>
      <div className="anw-library-heading">
        <h1 id="anw-library-heading" ref={headingRef} tabIndex={-1}>
          {tr('My notes', 'マイノート')}
        </h1>
        <a className="anw-new" href={builderHref}>
          {tr('Choose a question', '質問を選ぶ')}
          <NoteGlyph kind="arrow" />
        </a>
      </div>
      {notes.length ? (
        <div className="anw-library-body">
          {notes.length > 2 && (
            <label className="anw-search">
              <NoteGlyph kind="search" />
              <span className="anw-sr-only">{tr('Search your notes', 'ノートを検索')}</span>
              <input
                type="search"
                placeholder={tr('Search your notes', 'ノートを検索')}
                onInput={(ev) => queryResult(ev.currentTarget)}
              />
            </label>
          )}
          <span className="anw-sr-only anw-result-status" aria-live="polite" role="status" />
          <ul className="anw-grid">
            {notes.map((a) => (
              <NoteCard key={a.editHref} item={a} ja={japanese} />
            ))}
          </ul>
          <p className="anw-no-results" hidden>
            {tr('No matching notes. Try a different word.', '一致するノートがありません。別の言葉で検索してください。')}
          </p>
        </div>
      ) : (
        <p className="anw-empty">
          {tr(
            'No notes yet. Save an answer in Answer Builder to keep it here.',
            'まだノートはありません。回答づくりで回答を保存すると、ここに表示されます。',
          )}
        </p>
      )}
    </section>
  )
}

export default function MySpaceWorkspace({ items, panel, canSave, japanese }) {
  const label = (english) => spaceText(japanese, english)
  const notes = savedNotesFromItems(items)
  const glyph = (path) => (
    <svg
      viewBox="0 0 24 24"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  )
  const documentPath = 'M6 3.5h8l4 4V20a.8.8 0 0 1-.8.8H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1ZM14 3.5V8h4M8.5 12h6.8M8.5 15.7h5'
  const letterPath = 'M3.5 6.5h17v12h-17zM3.5 7l8.5 6.5L20.5 7'
  const statementPath = 'M4.5 3.5h11l3.5 3.4v13.6H4.5zM15.5 3.5V7h3.4M8 10.4h7M8 13.6h4.5M8 16.8h6'

  const renderTool = (type, toolLabel, path) => (
    <a href={panel(type)} className="asw-tool" data-tool={type}>
      <span className="asw-tool-content">
        <InterviewCardArt
          artKey={type}
          fallback={<span className="asw-tool-mark">{glyph(path)}</span>}
        />
        <strong>{toolLabel}</strong>
      </span>
      <span className="asw-tool-arrow" aria-hidden="true">
        <Glyph name="arrow" size={19} />
      </span>
    </a>
  )

  const recent = items.find((a) => itemHasWork(a) && !itemIsNote(a))
  const studio = items.length === 1 ? items[0].href : panel('rehearse')

  return (
    <div className="asw">
      <section className="asw-answers" aria-labelledby="asw-answers">
        <div className="asw-empty">
          <div className="asw-empty-copy">
            <h2 id="asw-answers">{label('Answer Builder')}</h2>
            <p>{label('Choose a question, borrow a phrase, and build an answer that sounds like you.')}</p>
            <a className="asw-start" href={panel('builder')}>
              {label('Build an answer')}
              <Glyph name="arrow" size={19} />
            </a>
            {recent && (
              <a className="asw-resume-recent" href={recent.editHref}>
                {japanese ? '下書きの続きを書く：' : 'Resume draft: '}
                <span lang="en">{recent.title}</span>
              </a>
            )}
          </div>
          <span className="asw-art asw-file-art" aria-hidden="true">
            <InterviewCardArt artKey="builder" />
          </span>
        </div>
      </section>

      <section className="anw anw-shelf" aria-labelledby="anw-shelf-heading">
        <div className="anw-shelf-heading">
          <h2 id="anw-shelf-heading">{label('My notes')}</h2>
          {notes.length > 2 && (
            <a className="anw-view-all" href={panel('answers')}>
              {japanese ? `すべて見る（${notes.length}件）` : `View all ${notes.length} notes`}
              <NoteGlyph kind="arrow" />
            </a>
          )}
        </div>
        {notes.length ? (
          <ul className="anw-grid">
            {notes.slice(0, 2).map((a) => (
              <NoteCard key={a.editHref} item={a} ja={japanese} />
            ))}
          </ul>
        ) : (
          <p className="anw-empty">
            {japanese
              ? '回答をノートに保存すると、ここから開いて練習できます。'
              : 'Save an answer as a note to find it here and rehearse it.'}
          </p>
        )}
      </section>

      <section className="asw-tools" aria-labelledby="asw-tools">
        <h2 id="asw-tools">{label('Application documents')}</h2>
        <div className="asw-tool-grid">
          {renderTool('cv', label('Résumé / CV'), documentPath)}
          {renderTool('letter', label('Cover letter'), letterPath)}
          {renderTool('sop', label('Statement of purpose'), statementPath)}
        </div>
      </section>

      {!canSave && (
        <p role="status" className="asw-storage">
          {label('This browser can’t save changes. Copy your work before closing this tab.')}
        </p>
      )}

      <a href={studio} className="asw-studio" data-iar-art-trigger="true">
        <span className="asw-art asw-studio-art" aria-hidden="true">
          <InterviewCardArt artKey="studio" />
        </span>
        <span className="asw-studio-copy">
          <strong>{label('Rehearsal Studio')}</strong>
          <small>{label('Try it aloud, first with notes, then without.')}</small>
        </span>
        <span className="asw-studio-arrow" aria-hidden="true">
          <Glyph name="arrow" size={19} />
        </span>
      </a>
    </div>
  )
}
