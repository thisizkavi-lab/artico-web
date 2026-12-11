# Artico Academic & Research Writing: Curriculum & UI Architecture Specification

## 1. Course Vision & Architectural Principles

Artico's **Academic & Research Writing** course (`#/application/academic`) is an interactive scholarly writing laboratory designed primarily for non-native English speakers developing toward graduate-level and publication-quality research communication.

Core architectural mandates:
- **Intellectual clarity first:** Teach writing as transforming evidence, reasoning, and original thinking into defensible scholarly communication.
- **No false universal rules:** Every lesson explicitly states *what* a principle is, *why* it matters, *how* it works, *effective vs. ineffective examples*, *when NOT to apply it*, and *how to apply it independently*.
- **Authentic scholarship at the center:** Anchor instruction in 14 live-verified CC BY 4.0 published research papers across 7 disciplines (28 verbatim excerpts), 6 CC BY 4.0 PLOS language exemplars, current verified publishing/reporting/AI standards (CONSORT 2025, PRISMA 2020, STROBE, ARRIVE 2.0, TRIPOD+AI, CARE, ICMJE, CRediT, COPE, Oct 2024 WMA Declaration of Helsinki, Nature/Science/Elsevier/IEEE/APA/NIH AI policies), and 12 live-verified YouTube academic writing lecture segments.
- **Calm, university-press UI:** Standalone editorial stylesheet (`src/web/academic/academic.css`, `.aw2-*` class prefix) with warm paper surfaces (`#fcfbf8`), deep slate-ink typography (`#182230`), generous whitespace, restrained color-coded rhetorical highlighting on continuous manuscript prose (never fragmenting paragraphs into card soup), zero gamification, and zero em dashes (`\u2014`).
- **Deliberate practice without rigid string matching or fake AI grading:** Pair structured diagnostic drills with open-ended drafting, transparent deterministic client-side mechanical diagnostics (`writingDiagnostics.js`), self-review rubrics, and multiple valid worked solutions with explicit editorial reasoning.

---

## 2. Routing, State & Backward Compatibility

### Hash Routes (`src/web/learning.js` + `src/web/breadcrumbPaths.js`)
- `#/application/academic` -> Overview Hub & 10-Part / 32-Lesson Curriculum Map
- `#/application/academic/lesson/:id/study` (`:id` = `01`..`32`) -> Adaptive Lesson Study Lab
- `#/application/academic/lesson/:id/practice` (`:id` = `01`..`32`) -> Deliberate Practice Studio
- `#/application/academic/language` (optional `?fn=<id>&tab=<functions|verbs|collocations>`) -> Systematic Academic Language Studio
- `#/application/academic/workshops` (optional `?case=<slug>&stage=<1-8>`) -> Longitudinal Writing Workshops
- `#/application/academic/sources` (optional `?tab=<papers|videos|standards>`) -> Verified Source, Authentic Papers & Video Registry

### Persistent State & Legacy Compatibility
- `src/web/learning.js` `sanitizeLearning` preserves legacy keys (`application-academic-location`, `application-academic-done-01.01`..`06.05`, `application-academic-0..2`) AND accepts new keys:
  - `application-academic-done-(?:0[1-9]|[12]\d|3[0-2])`
  - `application-academic-goal`
  - `application-academic-workshop-[a-z0-9-]+`
- `src/web/academicDrafts.js` preserves `ACADEMIC_DRAFT_PREFIX = 'artico.web.academic.draft.v1.'` and expands `valid(id)` to accept legacy `01.01`..`06.05`, new lesson IDs `01`..`32`, and workshop draft IDs `ws-[a-z0-9-]+`.

---

## 3. Complete 10-Part / 32-Lesson Curriculum Map

| Part | Title | Lessons |
| :--- | :--- | :--- |
| **Part I** (`part-01`) | Foundations of Academic Thinking & Writing | `01` The Scholarly Contract & Register Contrasts; `02` Epistemic Units, Inference & Toulmin Arguments; `03` Authorial Voice, Objectivity & Clear Thinking |
| **Part II** (`part-02`) | Academic English at the Word & Sentence Level | `04` Precision, Collocations & Technical vs. Complicated Prose; `05` High-Stakes Academic Grammar for Non-Native Scholars; `06` Active vs. Passive Voice, Concision & Ambiguity Repair; `07` Reader Expectations: Topic Position, Stress Position & Hedging |
| **Part III** (`part-03`) | Paragraphs, Coherence & Complex Argumentation | `08` Paragraph Architecture & Controlling Ideas; `09` Cohesion vs. Coherence, Given-to-New Flow & Transitions; `10` Complex Arguments, Counterarguments & Complete Essays |
| **Part IV** (`part-04`) | Reading, Literature & Source Integration | `11` Critical Reading & Extracting Claims from Papers; `12` Summarizing, Paraphrasing, Quoting & True Synthesis; `13` Research Gaps, Citation Conventions & Attribution Integrity |
| **Part V** (`part-05`) | Academic Genres Beyond IMRaD | `14` Essays, Critical Reviews, Annotated Bibliographies & Literature Reviews; `15` Lab Reports, Technical Reports, Research Proposals & Conference Abstracts; `16` Review Articles, Systematic Reviews, Theses, Grants & Research Statements |
| **Part VI** (`part-06`) | Writing a Research Paper (Full Manuscript Craft) | `17` Contribution, Research Question, Story Arc & Manuscript Architecture; `18` Titles, Abstracts, Keywords & CARS Introductions; `19` Reproducible Methods, Storyline Results & Stand-Alone Visuals; `20` Discussions, Limitations, Alternative Explanations & Conclusions; `21` Full Authentic Research Manuscript Walkthrough |
| **Part VII** (`part-07`) | Scientific & Technical Communication | `22` Quantitative & Statistical Reporting Without Dichotomania; `23` Explaining Graphs, Tables, Equations & Mechanisms in Prose; `24` Uncertainty, Assumptions, Null Results & Avoiding Spin |
| **Part VIII** (`part-08`) | Disciplinary Writing Across Seven Academic Domains | `25` STEM & Formal Sciences: Biology/Medicine, Physics/Chemistry, Math, CS/AI & Engineering; `26` Psychology, Social Sciences, Humanities & Philosophy |
| **Part IX** (`part-09`) | Academic Publishing, Peer Review & Responsible Scholarship | `27` Journals, Preprints, Open Access & Submission Packages; `28` Peer Review, Editorial Decisions & Responding to Reviewers; `29` Authorship, Reporting Standards, Ethics & Responsible AI |
| **Part X** (`part-10`) | The Writing Process, Iterative Revision & Scholarly Craft | `30` Cognitive Writing Process, Planning, Figure-Led Drafting & Outlining; `31` The Iterative 4-Pass Revision Protocol; `32` Individual Voice, Large Documents, Collaboration & Authoring Toolchains |

---

## 4. Standardized Data Contracts (Zero Schema Drift Across Modules)

### A. Lesson Object Schema (`src/web/academic/curriculum/parts*.js`)
```js
{
  id: '01',                        // '01'..'32'
  partId: 'part-01',               // 'part-01'..'part-10'
  legacyIds: ['01.01', '01.02'],   // optional mapping for legacy progress migration
  title: '...',                    // English title
  jaTitle: '...',                  // Japanese title
  subtitle: '...',                 // 1-sentence intellectual promise
  jaSubtitle: '...',               // Japanese scaffold subtitle
  guidingQuestion: '...',          // Central scholarly question
  jaGuidingQuestion: '...',
  estMinutes: 25,
  labKind: 'register-lab',         // Selects specialized UI lab widget
  pillars: {
    what: '...',
    why: '...',
    how: '...',
    whenNot: '...',                // Context-dependent counter-principle / myth challenge
  },
  jaSummary: '...',                // Concise Japanese conceptual summary
  sections: [                      // 2-3 focused scholarly teaching subsections
    { heading: '...', body: ['...'], keyTakeaway: '...' }
  ],
  labData: { ... },                // Structured payload consumed by AcademicLabWidgets
  paperIds: ['figueroa-2023'],     // Links to verified CC BY 4.0 papers in sourceRegistry.js
  languageFunctionIds: ['fn-01'],  // Links to functions in languageData.js
  videoIds: ['vid-mcenerney-01'],  // Optional verified YouTube segment IDs from sourceRegistry.js
  practice: {
    diagnostic: {
      kind: 'choice' | 'order' | 'spot-flaw',
      title: '...',
      prompt: '...',
      jaPrompt: '...',
      // choice: options: [{ label, rationale }], correctIndex (or validIndices array)
      // order: items: [string], correctOrder: [indices], rationale
      // spot-flaw: passage: string, options: [{ label, flawType, rationale }], correctIndex
    },
    writingTask: {
      title: '...',
      prompt: '...',
      jaPrompt: '...',
      sourceMaterial: '...',       // Raw facts / excerpt / dataset to transform
      targetWords: '90-160 words',
      criteria: ['...', '...', '...'],
      workedSolutions: [           // 2 distinct valid approaches acknowledging pluralism
        {
          label: 'Approach A: ...',
          text: '...',
          whyItWorks: '...',
        },
        {
          label: 'Approach B: ...',
          text: '...',
          whyItWorks: '...',
        },
      ],
    },
  },
}
```

### B. Supported `labKind` Values in `AcademicLabWidgets.jsx`
1. `register-lab`: 4-register live translator + linguistic feature inspector (`registers: [{ id, label, audience, text, notes }]`)
2. `toulmin-lab`: Interactive Claim / Grounds / Warrant / Backing / Qualifier / Rebuttal X-ray + inference mode cards (`argument: { title, context, components: [{ role, text, analysis }] }`, `inferences: [...]`)
3. `revision-diff`: Multi-step progressive inline diff (`steps: [{ label, summary, segments: [{ type: 'same'|'del'|'add', text }], rationale }]`, `whenNot: '...'`)
4. `grammar-lab`: Interactive L2 academic grammar diagnostic cards + 4-step article/tense/punctuation decision explorer (`topics: [{ id, title, rule, examples: [{ flawed, fixed, why }], exception }]`)
5. `topic-stress-lab`: Interactive Gopen & Swan Topic Position / Subject-Verb / Stress Position highlighter + Claim-Strength Hedge Slider (`sentences: [{ id, label, draft: [{ text, zone }], revised: [{ text, zone }], note }]`, `hedgeScale: [{ level, sentence, stance, verdict }]`)
6. `paragraph-architect`: Interactive paragraph-sentence reorderer + given-to-new chaining / Delete-the-Linker toggle (`sentences: [{ id, role, text, given, newInfo }]`, `correctOrder: [...]`, `linkerComparison: { overstuffed, clean, why }`)
7. `fallacy-lab`: Interactive counterargument steelmanning + logical fallacy detector & repairer (`cases: [{ id, fallacy, flawedClaim, diagnosis, repairedClaim, principle }]`)
8. `manuscript-xray`: Continuous realistic manuscript paper surface with toggleable restrained rhetorical-move overlays (`title, venue, citation, license, paragraphs: [{ heading, spans: [{ text, move, note }] }]`)
9. `synthesis-lab`: Side-by-side "Sequence of Summaries (Anti-Pattern)" vs. "Concept-Centric Synthesis Matrix" + Patchwriting vs. Paraphrase comparator (`patchwritingLab`, `matrix: { columns, rows }`, `summaryParade`, `trueSynthesis`)
10. `citation-lab`: Live multi-style citation comparator (APA 7 / IEEE / Vancouver / Chicago 18 / MLA 9) + integral vs. non-integral stance switcher (`sourceMeta`, `styles: [{ id, name, inText, reference, notes }]`, `integralPairs`)
11. `genre-blueprint`: Interactive multi-genre structural & rhetorical-move comparator (`genres: [{ id, name, reader, purpose, moves: [{ name, role }], linguistics, failureMode, deltaFromImrad }]`)
12. `stats-prose-lab`: Interactive quantitative SVG figure + Spin vs. Calibrated Statistical Reporting toggle + equation prose grammar inspector (`chartSpec`, `comparisons: [{ label, flawedSpin, spinType, calibrated, why }]`, `equationWalkthrough`)
13. `discipline-comparator`: Interactive multi-discipline authentic paper lens comparing evidence, structure, voice, hedging, citation, and verified excerpts across disciplines (`disciplines: [{ id, name, evidence, structure, voice, hedging, citation, paperId, hallmark }]`)
14. `publishing-triage`: Interactive Predatory-Journal Think-Check-Submit auditor, EQUATOR/ICMJE/CRediT/AI-policy matrix & AI excess-vocabulary scrubber (`mode: 'predatory' | 'rebuttal' | 'ethics-ai'`, structured scenario payloads)
15. `four-pass-workbench`: Interactive 4-Pass Progressive Revision Lab (`Pass 1 Reverse Outline -> Pass 2 Cohesion -> Pass 3 Sentence Clarity -> Pass 4 Numerical & DOI Integrity`) + Authoring Toolchain selector (`passes`, `toolchains`)

---

## 5. Module File Ownership Map (For Clean Parallel Construction)

| Track | Files Owned |
| :--- | :--- |
| **Track A (Core Registry & Language Data)** | `src/web/academic/sourceRegistry.js`, `src/web/academic/languageData.js`, `src/web/academic/writingDiagnostics.js` |
| **Track B (Curriculum Parts I-III: Lessons 01-10)** | `src/web/academic/curriculum/parts1to3.js` |
| **Track C (Curriculum Parts IV-VI: Lessons 11-21)** | `src/web/academic/curriculum/parts4to6.js` |
| **Track D (Curriculum Parts VII-X: Lessons 22-32)** | `src/web/academic/curriculum/parts7to10.js`, `src/web/academic/curriculum/index.js` |
| **Track E (Longitudinal Workshops Data & Studio)** | `src/web/academic/workshopsData.js`, `src/web/academic/AcademicWorkshopStudio.jsx` |
| **Track F (Lab UI Widgets, Video Player & Styles)** | `src/web/academic/academic.css`, `src/web/academic/AcademicVideoPlayer.jsx`, `src/web/academic/AcademicLabWidgets.jsx` |
| **Track G (Lesson Studio, Language Studio, Source Registry & Course Shell)** | `src/web/academic/AcademicLessonStudio.jsx`, `src/web/academic/AcademicLanguageStudio.jsx`, `src/web/academic/AcademicSourceRegistry.jsx`, `src/web/AcademicCourse.jsx` |
| **Track H (Platform Integration, Routing & Tests)** | `src/web/Application.jsx`, `src/web/learning.js`, `src/web/breadcrumbPaths.js`, `src/web/academicDrafts.js`, `src/web/applicationTracks.js`, `src/web/academicCourse.test.js`, `scripts/application-render.test.mjs` |
