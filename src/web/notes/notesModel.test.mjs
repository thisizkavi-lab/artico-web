import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const REPO_ROOT = new URL('../../../', import.meta.url)

test('notesModel handles untitled auto-save, custom titles, pinning, search, and clamping', async () => {
  const { createServer } = await import('vite')
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  try {
    const model = await vite.ssrLoadModule('/src/web/notes/notesModel.ts')
    const strings = await vite.ssrLoadModule('/src/web/notes/notesStrings.ts')
    const learning = await vite.ssrLoadModule('/src/web/learning.js')

    // Route parsing for #/notes
    assert.deepEqual(learning.parseRoute('#/notes'), { path: '/notes', page: 'notes' })

    // Blank notes are never persisted
    const blankRes = model.upsertNoteInList([], { title: '   ', body: '\n  ' }, 1000)
    assert.equal(blankRes.savedNote, null)
    assert.equal(blankRes.notes.length, 0)

    // Body-only note saves cleanly with empty title -> displayed as Untitled
    const untitledRes = model.upsertNoteInList(
      [],
      {
        title: '',
        body: 'In IELTS Reading, check Not Given vs False carefully.',
        sourcePath: '#/application/tests/ielts/reading/study',
        sourceLabel: 'IELTS · Reading',
      },
      2000,
    )
    assert.ok(untitledRes.savedNote)
    assert.equal(untitledRes.savedNote.title, '')
    assert.equal(model.displayNoteTitle(untitledRes.savedNote.title, strings.notesCopy('en').untitled), 'Untitled')
    assert.equal(model.displayNoteTitle(untitledRes.savedNote.title, strings.notesCopy('ja').untitled), '無題')
    assert.equal(untitledRes.savedNote.sourcePath, '#/application/tests/ielts/reading/study')

    // Adding a title updates the same note cleanly
    const titledRes = model.upsertNoteInList(
      untitledRes.notes,
      { id: untitledRes.savedNote.id, title: 'Reading TFNG trap', body: untitledRes.savedNote.body },
      3000,
    )
    assert.equal(titledRes.notes.length, 1)
    assert.equal(titledRes.savedNote.id, untitledRes.savedNote.id)
    assert.equal(titledRes.savedNote.title, 'Reading TFNG trap')

    // Second pinned note sorts first
    const secondRes = model.upsertNoteInList(
      titledRes.notes,
      { title: '', body: 'Second note body', pinned: true, color: 'sage' },
      2500,
    )
    assert.equal(secondRes.notes.length, 2)
    assert.equal(secondRes.notes[0].pinned, true)
    assert.equal(secondRes.notes[0].color, 'sage')

    // Search matches both custom title, untitled label, and lesson tag
    assert.equal(model.filterNotes(secondRes.notes, 'tfng', 'Untitled').length, 1)
    assert.equal(model.filterNotes(secondRes.notes, 'untitled', 'Untitled').length, 1)
    assert.equal(model.filterNotes(secondRes.notes, 'ielts', 'Untitled').length, 1)

    // Clearing all content removes the note cleanly
    const cleared = model.upsertNoteInList(
      secondRes.notes,
      { id: untitledRes.savedNote.id, title: '', body: '' },
      4000,
    )
    assert.equal(cleared.savedNote, null)
    assert.equal(cleared.notes.length, 1)

    // Widget preferences clamp safely into [0, 1]
    const norm = model.normalizeWidgetPrefs({ enabled: false, folded: false, x: 2.5, y: -1 })
    assert.equal(norm.enabled, false)
    assert.equal(norm.folded, false)
    assert.equal(norm.x, 1)
    assert.equal(norm.y, 0)

    // Anchored position keeps widget inside viewport bounds
    const bounds = model.anchoredWidgetPosition(
      { left: 0, top: 0, width: 1200, height: 800 },
      { width: 332, height: 340 },
      { x: 1, y: 1 },
    )
    assert.equal(bounds.x, 1200 - 332 - 12)
    assert.equal(bounds.y, 800 - 340 - 12)

    // All 5 languages have complete strings
    for (const lang of ['en', 'ja', 'ko', 'ne', 'zh']) {
      const copy = strings.notesCopy(lang)
      assert.ok(copy.myNotes && copy.untitled && copy.floatingNotepad, `Missing copy for ${lang}`)
    }
  } finally {
    await vite.close()
  }

  // Zero em/en dashes across all notes module files
  for (const rel of [
    'src/web/notes/notesModel.ts',
    'src/web/notes/notesStrings.ts',
    'src/web/notes/notesStore.ts',
    'src/web/notes/NotesIcons.tsx',
    'src/web/notes/FloatingNotes.tsx',
    'src/web/notes/MyNotesPage.tsx',
    'src/web/notes/notes.css',
  ]) {
    const raw = readFileSync(new URL(rel, REPO_ROOT), 'utf8')
    assert.doesNotMatch(raw, /\u2014/, `Em dash in ${rel}`)
    assert.doesNotMatch(raw, /\u2013/, `En dash in ${rel}`)
  }
})
