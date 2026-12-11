# Artico Writing Course Redesign: Master Architecture & Data Contracts

## 1. Four Interconnected Areas & Hash Routes

Route root: `#/application/writing` (separate from `#/application/academic`).

| Route | Area | Purpose |
| :--- | :--- | :--- |
| `#/application/writing` | **Writing Home Hub** | Calm overview of all 4 interconnected spaces, quick resume of most recent draft, live portfolio stats |
| `#/application/writing/lab` (`?cat=t01&prompt=c01-001`) | **Writing Lab** | Freely explorable 259-prompt library (all 215 legacy + 44 expansion) across 13 categories & 46 subcategories + distraction-free Writing Workspace |
| `#/application/writing/expression` & `/expression/:id` (`01`..`15`, `/study` or `/practice`) | **The Art of Expression** | 15-lesson progressive course on articulateness, observation, emotional granularity, rhythm, nuance, and voice-preserving revision |
| `#/application/writing/creative` & `/creative/:id` (`01`..`20`, `/study` or `/practice`) | **Creative Writing & Storytelling** | 20-lesson comprehensive fiction/poetry/CNF craft course with 16 verified public-domain excerpts, 12 verified YouTube craft talks, and publishing guidance |
| `#/application/writing/workshops` (`?project=short-story&stage=1`) | **Longitudinal Creative Workshops** | 3 multi-stage creative project studios: Short Story (9 stages), Novel Architecture & Manuscript (9 stages), Memoir & Creative Nonfiction (6 stages) |
| `#/application/writing/portfolio` (`?stream=all\|prompt\|freewrite\|expression\|creative\|workshop`) | **My Writing** | Personal portfolio, custom free-writing desk, local revision snapshots with word-level LCS diff, JSON backup, and Copy / Markdown / Text / Print-PDF export |

---

## 2. Persistence & 100% Legacy Compatibility (`src/web/writingDrafts.js`)

- Keeps `WRITING_DRAFT_PREFIX = 'artico.web.writing.draft.v1.'` so every existing draft (`c01-001`..`c14-001`) loads immediately without loss.
- Raises `WRITING_DRAFT_LIMIT = 40000` (sufficient for long stories and novel chapters while keeping strict upper-bound validation).
- Valid draft ID patterns:
  - Legacy prompts: `/^c(?:0[1-9]|1[0-4])-\d{3}$/`
  - Expansion prompts: `/^x(?:0[1-9]|1[0-2])-\d{3}$/`
  - Free-writing pieces: `/^free-[a-z0-9-]{2,64}$/`
  - Art of Expression exercises: `/^exp-(?:0[1-9]|1[0-5])$/`
  - Creative Writing exercises: `/^crv-(?:0[1-9]|1\d|20)$/`
  - Creative Workshop project stages: `/^cw-[a-z0-9-]{2,64}$/`
- Companion local storage keys:
  - Worksheet answers: `artico.web.writing.worksheet.v1.<id>` (JSON object `{ w1, w2, w3, w4 }`)
  - Selected writing style: `artico.web.writing.style.v1.<id>`
  - Revision snapshots: `artico.web.writing.snapshots.v1.<id>` (JSON array up to 15 `{ id, label, savedAt, text, words }`)
  - Free-writing index: `artico.web.writing.freewrites.v1` (JSON array `{ id, title, createdAt, updatedAt }`)
  - Recent activity meta: `artico.web.writing.meta.v1` (`{ lastId, lastType, lastTitle, updatedAt }`)

---

## 3. Code-Split Prompt Catalog Architecture (`src/web/writing/prompts/`)

1. `taxonomy.js`: Lightweight eager index exporting:
   - `WRITING_CATEGORIES` (13 categories `t01`..`t13`, each with `id, title, jaTitle, tagline, jaTagline, batch, subcategories: [{ id, title, jaTitle, styles, archetype }]`)
   - `WRITING_PROMPT_INDEX` (all 259 prompts with lightweight metadata: `id, category, subcategory, legacyCategory, title, jaTitle, prompt, styles, archetype, batch, hasCorrespondenceGuide`)
   - Lookup helpers: `getCategoryById`, `getSubcategoryById`, `getPromptMeta`, `getPromptsByCategory`
2. `batch01.js`..`batch08.js`: 8 modular batch files (each exporting a named map `BATCH_01_PROMPTS`..`BATCH_08_PROMPTS` keyed by prompt `id`), loaded on demand via `loader.js` (`loadBatch(batchNum)`, `loadPromptDetail(promptId)`, `BATCH_LOADERS`) so Vite code-splits each batch cleanly!
3. Required per-prompt detail contract in every batch file:
   ```js
   {
     id: 'c01-001',
     intro: 'Brief thought-stimulating opener (1-3 sentences, never dictating the answer).',
     jaIntro: '日本語の導入（1-2文）。',
     styles: ['Personal', 'Conversational', 'Reflective'],
     lexicon: {
       groups: [
         // 3-4 prompt-specific thematic groups, 4-5 items each (12-18 total entries)
         {
           theme: '...',
           jaTheme: '...',
           items: [
             { term: '...', pos: 'noun|verb|adj|adv|collocation|phrasal verb|idiom', depth: 'core|nuanced', meaning: '...', example: '...' },
           ],
         },
       ],
       patterns: [
         // 2-3 natural General American sentence structures
         { frame: '...', note: '...' },
       ],
       distinctions: [
         // 1-2 subtle meaning contrasts specific to this prompt
         { pair: 'word A vs. word B', difference: '...' },
       ],
     },
     worksheet: {
       archetype: '...',
       jaArchetype: '...',
       steps: [
         // 4 customized, prompt-specific planning questions
         { id: 'w1', label: '...', prompt: '...' },
         { id: 'w2', label: '...', prompt: '...' },
         { id: 'w3', label: '...', prompt: '...' },
         { id: 'w4', label: '...', prompt: '...' },
       ],
     },
     // Optional: required on practical correspondence prompts (c12-013..c12-021, x11-002)
     correspondenceGuide: {
       toneTarget: '...',
       moves: ['...'],
       reusableFrames: ['...'],
     },
     samples: [
       // 2-3 distinct non-formulaic adult responses across depths and stylistic angles
       { depth: 'Foundational', angle: '...', title: '...', text: '...', craftNote: '...' },
       { depth: 'Developing', angle: '...', title: '...', text: '...', craftNote: '...' },
       { depth: 'Advanced', angle: '...', title: '...', text: '...', craftNote: '...' },
     ],
   }
   ```

---

## 4. Module File Ownership Map

- **Core Utilities & Verified Registry:**
  - `src/web/writingDrafts.js`
  - `src/web/writing/textDiff.js`
  - `src/web/writing/expressiveDiagnostics.js`
  - `src/web/writing/verifiedSources.js`
  - `src/web/writing/WritingVideoPlayer.jsx`
  - `src/web/writing/writing.css`
- **Prompt Catalog (Taxonomy + 8 Batches + Loader):**
  - `src/web/writing/prompts/taxonomy.js`
  - `src/web/writing/prompts/loader.js`
  - `src/web/writing/prompts/batch01.js` (`t01` + `t06`, 34 prompts)
  - `src/web/writing/prompts/batch02.js` (`t02` + `t09`, 38 prompts)
  - `src/web/writing/prompts/batch03.js` (`t03` + `t12`, 38 prompts)
  - `src/web/writing/prompts/batch04.js` (`t04`, 25 prompts)
  - `src/web/writing/prompts/batch05.js` (`t05`, 27 prompts)
  - `src/web/writing/prompts/batch06.js` (`t07` + `t08`, 36 prompts)
  - `src/web/writing/prompts/batch07.js` (`t10` + `t11`, 36 prompts)
  - `src/web/writing/prompts/batch08.js` (`t13`, 25 prompts)
- **Instructional Courses & Workshops:**
  - `src/web/writing/expression/expressionData.js` (15 lessons)
  - `src/web/writing/expression/ExpressionStudio.jsx`
  - `src/web/writing/creative/creativeData.js` (20 lessons)
  - `src/web/writing/creative/CreativeStudio.jsx`
  - `src/web/writing/workshops/workshopsData.js` (Short Story 9-stage, Novel 9-stage, Memoir/CNF 6-stage)
  - `src/web/writing/workshops/CreativeWorkshopsStudio.jsx`
- **Workspaces, Portfolio & Course Shell:**
  - `src/web/writing/WritingLabWorkspace.jsx`
  - `src/web/writing/MyWritingPortfolio.jsx`
  - `src/web/WritingStudio.jsx`
- **Platform Integration & Tests:**
  - `src/web/Application.jsx`, `src/web/learning.js`, `src/web/breadcrumbPaths.js`, `src/web/applicationTracks.js`
  - `src/web/writingStudio.test.js`, `scripts/application-render.test.mjs`
