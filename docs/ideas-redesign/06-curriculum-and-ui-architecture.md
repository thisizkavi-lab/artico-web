# Artico Ideas & Expression: Curriculum, Schema & UI Architecture Specification

**Course Route Base:** `/application/ideas`
**Workspace Target:** `/Users/kavi/Documents/kyoto/artico-web/src/web/ideas/` + `/Users/kavi/Documents/kyoto/artico-web/src/web/IdeasCourse.jsx`
**Design Language:** Calm editorial intellectual atelier (inspired by high-craft literary/philosophical publications and Artico's warm paper, ink, and restrained ochre/slate/sage tokens). Standalone `.id2-*` stylesheet with zero dependency on `ielts.css` or legacy `ideas.css`.
**Hard Constraints:**
- Zero em dashes (`\u2014`) anywhere in code, prose, data, or docs.
- Zero gamification (no streaks, XP, badges, scores, or fake AI grades).
- Zero fake AI rewriting, fake scoring, or opaque "AI feedback" simulations. All diagnostics are transparent, deterministic local surface observations clearly labeled as heuristic craft checks.
- Zero `window.open()`, zero `window.confirm()`, zero intra-page `<a href="#section">`, zero nested `<main>` tags.
- Strict backward compatibility with `artico.ideas.workbook.v1` localStorage data and legacy routes (`/application/ideas`, `/application/ideas/home/study`, `/application/ideas/01..08/(study|practice)?task=08-c`).
- Full `useLanguage()` support (EN + JA navigation, labels, instructions, and study scaffolding, keeping authentic English quotes, examples, and expressions clearly marked `lang="en"`).
- Strict separation of rhetorical/communicative craft from epistemic soundness and intellectual neutrality across all thinkers.

---

## 1. Information Architecture & Route Contract (`src/web/learning.js`)

All routes under `/application/ideas` map cleanly in `parseRoute`:

1. `/application/ideas` -> Hub (`section: 'home'`, `lesson: undefined`)
2. `/application/ideas/home/study` and `/application/ideas/home/practice` -> Legacy Hub routes preserved cleanly (`lesson: 'home'`, `mode: 'study' | 'practice'`)
3. `/application/ideas/:lessonId/:mode` -> Progressive Curriculum Lesson (`lessonId` matching `^(?:0[1-9]|[12]\d|30)$`, `mode` in `['study', 'practice']`), optional validated `?task=${lessonId}-[a-z]` when `mode === 'practice'`.
4. `/application/ideas/lab` -> Part XI: The Ideas Laboratory (10-Stage Optional Idea Development Incubator + 8 Cross-Domain Starter Seeds + Local Archive + Export)
5. `/application/ideas/speak` -> Part XI: Spontaneous Spoken Thought Studio (Timer + 5s Prep + 4 Cognitive Scaffolds + MediaRecorder Audio Capture/Speed Playback/Download + Progressive Web Speech API Transcript + First-Class Manual Fallback + Spoken-to-Refined Revision Diff + Take 1 -> Take 2 Loop)
6. `/application/ideas/language` -> The Language of Clear Thought Studio (12 Functional General American Modules across Conversational/Analytical/Crisp registers + Misuse Trap Spotter + 16 High-Value Conceptual Distinctions Matrix)
7. `/application/ideas/thinkers` -> Verified Thinkers, Podcasts & Interviews Archive (36 live-verified YouTube segments filterable by Part, Intellectual Move, Show/Format, Verification Level, and Search Query, with inline `IdeasVideoPlayer` + 8-point pedagogical and critical soundness breakdown)

**URL Query Sync Rule (Critical):**
Do NOT edit `ArticoWeb.jsx`'s `<LearningBoundary key={route.exam === 'ielts' ? 'ielts' : route.path} t={t}>` (`ielts.test.js` asserts that exact string!). For intra-studio filter/stage/seed selections inside `/lab`, `/speak`, `/language`, and `/thinkers`, read initial URL query params on mount and sync changes via `window.history.replaceState` without changing the route hash path in a way that remounts `IdeasCourse`.

---

## 2. Progressive 10-Part, 30-Lesson Curriculum Map (Parts I-X)

Every lesson follows the core learning arc:
**Understand Principle -> Observe Authentic Verified Example -> Decode Intellectual Mechanism -> Analyze Language -> Evaluate Soundness -> Apply Independently (Interactive Lab + Deliberate Practice).**

| Part | ID | Lesson Title | Primary Video IDs | Domain-Adapted Lab (`labKind`) |
| :--- | :--- | :--- | :--- | :--- |
| **Part I: Nature of Ideas & Expression** | `01` | What Is an Idea? The Epistemological Spectrum | `iv-01` (Feynman) | `epistemic-ladder` |
| **Part I** | `02` | Inner Speech, Tacit Knowledge & the Explanatory Illusion | `iv-03` (Callard) | `mechanism-probe` |
| **Part I** | `03` | Fluency, Eloquence, Intelligence & Hard-to-Vary Ideas | `iv-02` (Deutsch) | `idea-quality-matrix` |
| **Part II: Learning to Think Clearly** | `04` | Active Observation, Curiosity & Fertile Questions | `iv-07` (Cowen) | `question-refiner` |
| **Part II** | `05` | Definitions, Conceptual Boundaries & Hidden Assumptions | `iv-04` (Galef), `iv-06` (McKenzie) | `assumption-xray` |
| **Part II** | `06` | First Principles, Inference Modes & Reasoning Flaws | `iv-05` (Duke) | `reasoning-flaw-lab` |
| **Part III: Developing Ideas** | `07` | Following Implications & Climbing Abstraction | `iv-09` (Carroll), `iv-10` (Epstein) | `implication-chain` |
| **Part III** | `08` | Thought Experiments & Turning the Knobs | `iv-08` (Dennett) | `thought-experiment` |
| **Part III** | `09` | Counterexamples, Rival Hypotheses & Problem Reframing | `iv-11` (Asparouhova) | `reframing-studio` |
| **Part IV: Translating Thought into Language** | `10` | Discovery Over Transcription & Claim Surgery | `iv-12` (C. Thi Nguyen) | `claim-surgery` |
| **Part IV** | `11` | Organizing Incomplete Thoughts & Load-Bearing Logic | `iv-14` (Sandel) | `removal-test` |
| **Part IV** | `12` | Subtle Intellectual Stances & Emotional Granularity | `iv-13` (Appiah), `iv-15` (Dan Wang) | `distinction-matrix` |
| **Part V: Precision, Concision & Clarity** | `13` | Exact Words, Grammatical Framing & Verbal Fog | `iv-17` (Pinker), `iv-18` (Boroditsky) | `precision-surgery` |
| **Part V** | `14` | Progressive Compression & the Over-Compression Trap | `iv-16` (Ravikant) | `compression-studio` |
| **Part V** | `15` | Earned Simplicity, Shallowness & 16 Core Distinctions | `iv-16`, `iv-12` | `distinction-matrix` |
| **Part VI: The Art of Explanation** | `16` | Escaping the Curse of Knowledge & Listener Diagnosis | `iv-22` (Derek Muller) | `audience-diagnosis` |
| **Part VI** | `17` | Intuition Before Formalism & Concreteness Fading | `iv-19` (Sanderson), `iv-21` (Hannah Fry) | `concreteness-fading` |
| **Part VI** | `18` | Analogies, Breakdown Boundaries & 3-Depth Scaling | `iv-20` (Strogatz) | `analogy-boundary-map` |
| **Part VII: Rhetoric & Memorable Expression** | `19` | Rhetorical Figures & Their Explicit Failure Modes | `iv-25` (Hitchens), `iv-26` (Sagan) | `rhetoric-guardrail` |
| **Part VII** | `20` | Aphorisms, Wit & Cross-Tradition Compression Audits | `iv-23` (Sutherland), `iv-24` (S. Fry) | `aphorism-stress-test` |
| **Part VII** | `21` | False Profundity, Bullshit & Persuasion vs. Soundness | `iv-12`, `iv-24` | `soundness-quadrant` |
| **Part VIII: Argumentation & Integrity** | `22` | Toulmin Architecture, Steelmanning & Rapoport's Rules | `iv-28` (Hossenfelder), `iv-30` (Sapolsky) | `argument-steelman-map` |
| **Part VIII** | `23` | The Scout Mindset & Four-Way Anatomy of Disagreement | `iv-27` (Nussbaum), `iv-29` (Sharot) | `disagreement-classifier` |
| **Part VIII** | `24` | Calibrated Uncertainty, Strong Scoping & Public Updating | `iv-05`, `iv-28` | `calibration-lab` |
| **Part IX: Thinking in Real Time** | `25` | Four Lightweight Spoken Scaffolds Under Live Pressure | `iv-32` (Roberts & McRaney) | `realtime-response-lab` |
| **Part IX** | `26` | Buying Time Cleanly & Live Conversational Repair | `iv-33` (Vervaeke) | `realtime-response-lab` |
| **Part IX** | `27` | High-Leverage Follow-Up Questions & Collaborative Inquiry | `iv-31` (Patel & Cowen) | `followup-inquiry-lab` |
| **Part X: Individual Intellectual Voice** | `28` | Extract the Mechanism, Leave the Persona | `iv-36` (Eugenia Cheng) | `voice-comparison-lab` |
| **Part X** | `29` | Clarity, Warmth, Humor & Vernacular Eloquence | `iv-34` (Tim Urban), `iv-35` (de Botton) | `voice-comparison-lab` |
| **Part X** | `30` | Deliberate Practice Loops & Your Intellectual Compass | `iv-31`, `iv-34` | `voice-comparison-lab` |

**Compatibility Verification for Legacy Tasks:**
- Lessons `01` through `08` keep task IDs `${lessonId}-a`, `${lessonId}-b` (and `08-c` on Lesson `08`!), matching every deep-link assertion in `ideas.test.js` (`01-a`, `02-b`, `08-c`, etc.) while elevating every prompt, worked approach, and diagnostic check to the redesigned intellectual standard.

---

## 3. File Layout & Exact Module Data Contracts (`src/web/ideas/`)

```text
src/web/ideas/
  ideas.css                  # Standalone calm editorial stylesheet (.id2-* prefix)
  ideasStorage.js            # Backward-compatible artico.ideas.workbook.v1 persistence + multi-idea Lab threads + Spoken sessions + Markdown/Text export
  clarityDiagnostics.js      # Pure-JS deterministic surface analyzer + word-level Myers/LCS diff (zero fake AI scores!)
  videoRegistry.js           # All 36 live-verified YouTube segments (iv-01..iv-36) with 8-point analysis & soundness evaluation
  languageData.js            # 12 Language of Clear Thought functions + 16 Conceptual Distinctions + 8 Cross-Domain Starter Seeds + 10 Incubator Stages + 4 Spoken Scaffolds
  curriculum/
    parts1to3.js             # Lessons 01-09 (Parts I, II, III)
    parts4to6.js             # Lessons 10-18 (Parts IV, V, VI)
    parts7to10.js            # Lessons 19-30 (Parts VII, VIII, IX, X)
    index.js                 # Unified IDEAS_PARTS (10 parts), IDEAS_LESSONS (30 lessons), lookup helpers & path builders
  IdeasVideoPlayer.jsx       # Official youtube-nocookie.com privacy-enhanced player with start/end replay, captions, verified transcript/summary badge, 8-point analysis tabs & critical soundness lens
  IdeasLabWidgets.jsx        # Domain-adapted interactive lab widgets mapped cleanly by lesson.lab.kind
  IdeasLessonStudio.jsx      # Progressive Study & Practice experience (Principle -> Video Demo -> Annotated Analysis -> Interactive Lab -> Deliberate Practice w/ multiple valid worked approaches + honest surface diagnostics)
  IdeasLabIncubator.jsx      # Part XI: Non-linear 10-Stage Idea Incubator, 8 Starter Seeds, multi-idea local archive, Markdown/Print export, one-click Spoken Studio launch
  IdeasSpokenStudio.jsx      # Part XI: Spontaneous Spoken Thought Studio (45/90/180s timer, 5s prep, 4 scaffolds, MediaRecorder audio/speed/download, progressive SpeechRecognition + manual fallback, Spoken-to-Refined Diff, Take 1->2 loop)
  IdeasLanguageStudio.jsx    # 12-Function Language of Clear Thought + Misuse Trap Spotter + 16 Conceptual Distinctions Explorer
  IdeasThinkersArchive.jsx   # 36-segment Verified Thinkers, Podcasts & Interviews Archive with filters & inline player
src/web/IdeasCourse.jsx      # Clean top-level Hub & router connecting Curriculum, Lab, Speak, Language, and Thinkers Archive
```

### Canonical Lesson Object Schema (`curriculum/*.js`)

```js
{
  id: '01',                        // '01'..'30'
  partId: 'part-1',                // 'part-1'..'part-10'
  partNum: 'I',                    // 'I'..'X'
  title: '...',                    // English title
  titleJa: '...',                  // Concise Japanese title
  summary: '...',                  // 1-sentence core focus (EN)
  summaryJa: '...',                // 1-sentence core focus (JA)
  goal: '...',                     // Core cognitive shift
  goalJa: '...',
  estimatedMinutes: 20,
  videoIds: ['iv-01'],             // Verified IDs from videoRegistry.js
  languageFunctionIds: ['fn-01'],  // Cross-links into languageData.js (1..12)
  distinctionIds: ['dist-09'],     // Optional cross-links into 16 distinctions
  intro: '...',
  principles: [
    {
      title: '...',
      body: '...',
      scholarlyAnchor: '...',      // Verified scholar/year (no fabricated DOIs)
      misconception: '...',        // Common mental trap dismantled
    }
  ],
  beforeAfter: {
    question: '...',
    weak: '...',                   // Vague, bloated, or rhetorically misleading draft
    weakDiagnosis: '...',          // Exact intellectual/linguistic flaw
    steps: [                       // Watch a thought transform step-by-step
      { name: '...', text: '...', why: '...' }
    ],
    strong: '...',                 // Clear, scoped, honest expression
    soundnessCheck: '...',         // Explicit boundary / what could falsify or limit this
  },
  lab: {
    kind: 'epistemic-ladder',      // Maps to interactive widget in IdeasLabWidgets.jsx
    title: '...',
    instructions: '...',
    data: { ... },                 // Clean widget-specific payload
  },
  frames: ['...', '...', '...'],   // Flexible General American discourse openings (anti-memorization)
  tasks: [                         // 2-3 deliberate practice tasks per lesson
    {
      id: '01-a',                  // Strictly `${lesson.id}-${letter}`
      title: '...',
      kind: 'write' | 'speak',
      seconds: 60,                 // Required >= 30 when kind === 'speak'
      prompt: '...',
      starting: '...',             // Optional non-prescriptive nudge
      checks: ['...', '...', '...'], // 3-4 self-audit criteria
      workedApproaches: [          // Multiple valid ways to think/express (NOT one memorized answer!)
        { label: 'Approach A (...)', text: '...', note: '...' },
        { label: 'Approach B (...)', text: '...', note: '...' },
      ],
    }
  ],
}
```

### Canonical `IdeasLabWidgets.jsx` Widget Kinds (All 13+ Covered Cleanly)
To guarantee zero dead or generic fallbacks, `IdeasLabWidgets.jsx` renders specialized domain-adapted interfaces for:
1. `epistemic-ladder` & `mechanism-probe` & `idea-quality-matrix` -> Interactive 6-Rung Epistemic Classifier / IOED Self-Rating + Causal Unpacking Probe / 4-Way Fluency-Eloquence-Intelligence-Articulation Profiler.
2. `question-refiner` & `assumption-xray` & `reasoning-flaw-lab` -> Fertile-vs-Loaded Question Transformer / 4-Layer Ladder-of-Inference & Chalmers Taboo X-Ray / Interactive Flaw & Inference Classifier (with instant explanation of mechanism + countermeasure).
3. `implication-chain` & `thought-experiment` & `reframing-studio` -> 5-Step Follow-the-Implication Explorer / Dennett "Turn the Knobs" Thought Experiment Lab (toggle scenario knobs and observe which premise flips!) / Premise-Flip Problem Reframing Workbench.
4. `claim-surgery` & `removal-test` & `distinction-matrix` -> 4-Question Claim Audit & ASM Builder / Interactive Sentence Removal Test (toggle sentences off to see whether logic collapses or merely gets leaner!) / Interactive Side-by-Side Conceptual Distinction Matrix.
5. `precision-surgery` & `compression-studio` -> Zombie-Noun & Framing Minimal-Pair Inspector / 4-Stage Progressive Compression Stepper (`Draft 0` -> `Pass 1` -> `Pass 2` -> `Pass 3 Earned Simplicity` -> **`Stage 4 Over-Compression Warning`** with exact word-count bars and distortion highlight!).
6. `audience-diagnosis` & `concreteness-fading` & `analogy-boundary-map` -> Missing Mental Model Diagnoser / 3-Stage Concreteness Fading Stepper (Concrete -> Schematic -> Abstract) / Analogy Positive vs. Negative Breakdown Boundary Map + 3-Depth Audience Calibration Switcher (Beginner / Generalist / Domain Peer).
7. `rhetoric-guardrail` & `aphorism-stress-test` & `soundness-quadrant` -> Rhetorical Tool + Failure Mode Flip Cards / 6-Item Aphorism & Bullshit Stress-Tester (reveal Decompressed Claim, Hidden Failure Mode, Falsification Test, Verdict) / 2x2 Persuasive Force vs. Logical Soundness Twin-Pair Comparator.
8. `argument-steelman-map` & `disagreement-classifier` & `calibration-lab` -> Interactive Toulmin 6-Part + Rapoport Steelman Builder / 4-Way Disagreement Layer Unpacker + Galef 5-Test Switcher / Weak-Hedging vs. Strong-Scoping & Probability Calibration Toggle.
9. `realtime-response-lab` & `followup-inquiry-lab` & `voice-comparison-lab` -> Live Cognitive Scaffold Selector (PMEB / Two-Bucket / Zoom-Out / Honest Uncertainty) with sample live beats / High-Leverage Follow-Up Move Simulator / Borrowed-Persona Stripper & Multi-Domain Voice Comparator.

---

## 4. Visual & Accessibility Standards (`src/web/ideas/ideas.css`)

- **Palette & Typography:** Inherits Artico's warm paper ground (`#FAF8F4` / `var(--bg)`), crisp surface cards (`#FFFFFF`), deep editorial ink (`#191715`), muted secondary slate (`#524E48`, WCAG AA >= 5.5:1), warm editorial brass/ochre accent (`#8A5A1E` / `#A16207` on light, `#FFFFFF` text on primary fills >= 4.7:1), calm sage green (`#1E6244`) for sound/clear/added states, and muted terracotta crimson (`#9B2C2C`) for failure modes / over-compression warnings / deleted diff tokens.
- **Responsive Hygiene (Lessons Applied Upfront):**
  - Every grid child uses `min-width: 0`.
  - Every `<select>` uses `max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`.
  - Mobile (`<= 760px`): Horizontal pill scrollers with generous tap targets (`>= 40px` height), bottom spacing >= `96px` so nothing ever collides with Artico's fixed `.aw-mobile-nav` (`65px`), `0px` horizontal overflow across `390px`, `768px`, and `1280px`.
  - Print styles (`@media print`) cleanly format exported Ideas Lab dossiers while hiding nav chrome.
