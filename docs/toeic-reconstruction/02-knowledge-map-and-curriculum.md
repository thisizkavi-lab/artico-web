# 02. TOEIC Knowledge Map, Skill Taxonomy & Curriculum Blueprint

This document translates the verified ETS/IIBC specifications and Japanese SLA findings into a cohesive, scalable, non-repetitive TOEIC L&R curriculum from complete beginner (0) toward the aspirational 990/990 mastery ceiling.

---

## 1. Master TOEIC Skill Taxonomy (Mapped to Official ETS 10 Abilities Measured)

| Code | Domain | Core Subskills Trained | Official ETS Ability Mapping | Primary Japanese L1 Risk Addressed |
| :--- | :--- | :--- | :--- | :--- |
| **T-L0** | Auditory Decoding & Accents | Stress-timed rhythm, elision, linking, flapping, weak forms, `/l/-/r/` & `/æ/-/ʌ/` contrasts, US/UK/CA/AU phonetic calibration, staged overlapping/shadowing | Foundation for L1-L5 | Mora-timed segmentation, illusory katakana epenthesis, General American over-specialization |
| **T-L1** | Part 1: Visual-Auditory Precision | 1-person vs. group vs. 0-person scanning, dynamic (`is being`) vs. stative (`is/has been`) aspect, spatial prepositions, hypernym nouns, acoustic distractor rejection | L1, L3 | `~ている` progressive/stative merger, minimal-pair capture |
| **T-L2** | Part 2: Real-Time Pragmatic Response | Prompt opening lock (WH + auxiliary/tense), Alternative/Negative/Tag/Statement decoding, 7 indirect Gricean response patterns, echo/homophone immunity | L1, L3, L5 | Literal WH-to-noun matching, Japanese `hai/iie` polarity reversal on negative questions |
| **T-L3** | Part 3: Multi-Speaker & Multimodal Dialogue | Zero-mark look-ahead stem scanning, 2- & 3-speaker turn attribution, conversational paraphrase, 6 speaker-intention functions, cross-column graphic mapping | L2, L4, L5 | Fast 180-200 WPM turn drop-off, wrong-speaker traps, literal reading of quoted remarks |
| **T-L4** | Part 4: Extended Monologue & Revision Tracking | 7 workplace monologue genres, Opening/Pivot/Closing signposting, mid-talk schedule/gate revisions, speaker vs. listener role separation, graphic-update synthesis | L2, L4, L5 | Missing opening 5 seconds, clinging to outdated pre-pivot details |
| **T-R0** | Linear Chunk Reading & Workplace Lexicon | Left-to-right `チャンク読み` eliminating `返り読み`, NGSL+TSL 98.5% lexical sight speed, 20+ polysemous workplace words, high-yield verb-noun collocations | Foundation for R1-R5 | SOV-to-SVO eye regressions capping speed at ~90 WPM, school-English single-gloss traps |
| **T-R5** | Part 5: Structural & Lexical Clause Parsing | Left-to-right clause skeleton `[S][V][O][M]`, POS/word forms & compound nouns, verb tense/voice/agreement/subjunctive, prep/conj/conj-adv 3-way matrix, pronouns & confusables | R4, R5 | Blind +/-2-word blank traps, transitive/uncountable/participial garden-path errors |
| **T-R6** | Part 6: Paragraph Discourse & Bidirectional Insertion | Cross-sentence tense & reference tracking, discourse markers, Backward Anchoring + Forward Bridging lock for Sentence Insertion | R3, R4, R5 | Solving Part 6 blanks as isolated Part 5 sentences without paragraph coherence |
| **T-R7** | Part 7: Authentic Workplace Comprehension & Synthesis | All 13 authentic document genres, Paraphrase Detail, `NOT`, One-Step Inference, Polysemous Vocab-in-Context, Chat Writer Intention, `[1][2][3][4]` Insertion, Double/Triple cross-document synthesis, zero-mark 75-min pacing | R1, R2, R3, R4 | Keyword scanning failures, leaving 15-25 Triple Passage questions unread |

---

## 2. Primary Course Information Architecture

Clean, domain-native navigation under `/application/tests/toeic/*` (fully independent of IELTS):

```
TOEIC Listening & Reading (/application/tests/toeic/home)
├── Everything about TOEIC (/application/tests/toeic/overview)
│   [No Study/Practice tabs - interactive orientation manual for complete beginners to 990 planners]
│   ├── 1. What TOEIC L&R Is & Interactive 7-Part Blueprint (live clickable mini-samples of Parts 1-7)
│   ├── 2. Scoring, IRT Equating, CEFR & Japanese Career/IIBC Benchmarks Explorer
│   ├── 3. Public Paper Test vs. IP Paper vs. IP Online (CAT) Interactive Comparison
│   ├── 4. Japan Test-Day Rules (IIBC Zero-Writing Rule, 2025/2026 Digital Cert & ID Checklist)
│   ├── 5. Target-Score 75-Min Reading Pacing Simulator & Band Roadmap (0 -> 600 -> 730 -> 860 -> 990)
│   └── 6. Evidence-Based Prep vs. Common TOEIC Myths
│
├── Listening (/application/tests/toeic/listening?mode=study|practice)
│   ├── Study Tab: Complete Listening Curriculum (Foundations + Parts 1, 2, 3, 4)
│   └── Practice Tab: Targeted Listening Drill Bank (Untimed Learning / Timed Performance)
│
├── Reading (/application/tests/toeic/reading?mode=study|practice)
│   ├── Study Tab: Complete Reading Curriculum (Chunk Fluency + Parts 5, 6, 7)
│   └── Practice Tab: Targeted Reading Drill Bank (Untimed Learning / Timed Performance)
│
└── Mock Tests (/application/tests/toeic/mocks)
    [No Study/Practice tabs - authentic Japanese Public Test exam runner & diagnostic suite]
    ├── Full-Length 200-Question TOEIC L&R Mock Examination (~45m Listening + 75m Reading)
    ├── Complete 100-Question Listening Section Mock (~45m, Parts 1-4)
    └── Complete 100-Question Reading Section Mock (75m, Parts 5-7)
```

---

## 3. Complete Study Curriculum Map

### 3.1 Listening Study Curriculum (`src/web/toeic/study/listeningStudy.js`)

12 deep, specialized Study lessons organized cleanly across Foundations + Parts 1-4 (each with bilingual EN/JA pedagogy, authentic multi-accent `.m4a` audio, Part-native interactive lab, Japanese L1 trap analysis, and exit mastery check):

| Lesson ID | Module / Part | Title | Flagship Phase 4? | Interactive Pedagogy & Media |
| :--- | :--- | :--- | :---: | :--- |
| `l0-connected-speech` | Foundations | Connected Speech, Weak Forms & 4 Accents (US / UK / CA / AU) | - | Multi-accent comparison lab (`schedule`, `quarter`, `today`, `can/can't`, elision/flapping) + 5-step Kadota shadowing ladder |
| `l1-photo-aspect` | Part 1 | Active Action vs. Stative State & the `is being` Empty-Scene Trap | **YES** | Real generated workplace photographs + 4-statement Audio Photo Studio + dynamic/stative/passive X-Ray |
| `l1-spatial-hypernyms` | Part 1 | Spatial Geometry, Group Focus & Hypernym Paraphrasing | - | Real generated group & outdoor photographs + background-focus scanner + hypernym matcher (`produce`, `equipment`, `merchandise`) |
| `l2-prompt-openers` | Part 2 | Locking Prompt Openers: WH, Alternative, Negative & Tag Traps | - | Audio-Only Response Lab covering `A or B` Yes/No traps and Japanese `hai/iie` negative-question polarity flip |
| `l2-indirect-responses` | Part 2 | Mastering Indirect & Pragmatic Responses (All 7 Gricean Patterns) | **YES** | Audio-Only Response Lab (3 options A-C, zero text until reveal) + echo/homophone distractor X-Ray (`leave/live`, `book`, `mail/male`) |
| `l2-statements-echo` | Part 2 | Declarative Statements, Homophones & Lexical-Field Distractors | - | Audio-Only Statement Continuation Lab + homophone/polysemy acoustic discrimination drill |
| `l3-lookahead-speakers` | Part 3 | Zero-Mark Look-Ahead Rhythm & 2-/3-Speaker Turn Attribution | - | 3-speaker multi-accent dialogue console + chronological Q1/Q2/Q3 turn mapper + rejected-proposal tracker |
| `l3-intention-graphics` | Part 3 | Speaker Intention Implicatures & Cross-Column Graphic Mapping | **YES** | Split Conversation Audio Console + Live Interactive Table/Schedule Graphic + Quoted Intention Decoder |
| `l3-paraphrase-traps` | Part 3 | Spoken Idiom to Printed Formal Paraphrase & Distractor Immunity | - | Live spoken-to-printed paraphrase side-by-side matrix + wrong-speaker trap lab |
| `l4-monologue-zones` | Part 4 | The 7 Monologue Genres & Opening / Pivot / Closing Signposts | - | Monologue Discourse Console with color-coded Zone highlighter (Opening -> Pivot -> Action) + outdated-detail trap detector |
| `l4-graphic-intention` | Part 4 | Mid-Talk Graphic Revisions & Solo-Speaker Intention | **YES** | Split Monologue Audio Console + Live Bar Chart / Departure Board Graphic + Updated-Detail & Intention Lab |
| `l4-stamina-accents` | Part 4 | 45-Minute Concentration Protocol & UK/AU Fast Briefing Decoding | - | Multi-accent UK/AU tour & staff briefing console + speaker-vs-listener role-swap detector |

### 3.2 Reading Study Curriculum (`src/web/toeic/study/readingStudy.js`)

13 deep, specialized Study lessons organized cleanly across Linear Fluency + Parts 5-7 (each with bilingual EN/JA pedagogy, Part-native interactive lab, zero-mark strategies, and exit mastery check):

| Lesson ID | Module / Part | Title | Flagship Phase 4? | Interactive Pedagogy & Media |
| :--- | :--- | :--- | :---: | :--- |
| `r0-chunk-reading` | Foundations | Eliminating `返り読み`: Left-to-Right Chunk Reading (`チャンク読み`) & 180 WPM | - | Interactive Chunk-by-Chunk Paced Reader + live WPM calculator + post-nominal modifier linear decoder |
| `r0-polysemy-collocations` | Foundations | High-Yield Business Collocations & the 20 Polysemous Word Traps | - | School-English vs. Workplace-Sense interactive flipper (`address`, `charge`, `cover`, `issue`, `minutes`, `plant`, `subject`) |
| `r5-clause-skeleton` | Part 5 | Visual Clause Skeletons, Word Forms & Breaking Blank-Only Traps | **YES** | Interactive `Part5SentenceParser` (`[S] [V] [O] [M]` visual blocks) + compound nouns & derivational suffix lab |
| `r5-verbs-participles` | Part 5 | Verb Architecture: Tense, Passive, Participial Clauses & Subjunctive | - | Visual Clause Parser targeting garden-path reduced relatives (`The report submitted yesterday contains...`) & mandative subjunctive |
| `r5-prep-conj-matrix` | Part 5 | The 3-Way Matrix: Prepositions vs. Conjunctions vs. Conjunctive Adverbs | - | Interactive clause-count diagnostic (`despite` vs. `although` vs. `however`; `during` vs. `while`) + Japanese gloss de-tangler |
| `r5-transitivity-nouns` | Part 5 | Japanese L1 Grammar Traps: Transitivity, Uncountables, Pronouns & Confusables | - | Contrastive L1 trap lab (`discuss [X]`, `equipment`, `assure/ensure/insure`, `economic/economical`, `another/other`) |
| `r6-bidirectional-insertion` | Part 6 | Discourse Cohesion & the Bidirectional Lock for Sentence Insertion | **YES** | Interactive Document-in-Context Editor displaying Backward Anchoring + Forward Bridging connectors across full workplace emails/notices |
| `r6-tense-lexical-flow` | Part 6 | Cross-Sentence Tense Consistency, Reference Chains & Discourse Connectors | - | Full-memo coherence lab showing why isolated Part 5 habits break on Part 6 blanks |
| `r7-genre-scanning` | Part 7 | Navigating All 13 Authentic Workplace Genres Without Marking the Booklet | - | Authentic `RealisticDocumentCard` anatomy explorer (Header -> Purpose -> Policy/Detail -> Fine Print) + Zero-Mark visual anchor drill |
| `r7-paraphrase-not-inference` | Part 7 | Paraphrase Detail, `NOT` Questions, One-Step Inference & Vocab-in-Context | - | Evidence-linked Document Desk highlighting exact paraphrase spans, `NOT` elimination order, and secondary polysemous meanings |
| `r7-chat-and-insertion` | Part 7 | Timestamped Chat Writer Intention & `[1][2][3][4]` Sentence Insertion | **YES** | Authentic Chat/SMS Thread UI with timestamps + pragmatic tone decoder + interactive `[1][2][3][4]` slot tester |
| `r7-double-triple-synthesis` | Part 7 | Cross-Document Synthesis: The 4 Double & Triple Passage Link Patterns | **YES** | Tabbed & Side-by-Side 3-Document Desk (Email + Rate Schedule + Invoice/Review) with color-coded cross-document proof linking |
| `r7-75min-pacing` | Part 7 | The 75-Minute Reading Architecture & Target-Score Time Strategy | - | Target-band (600 / 730 / 860 / 990) pacing planner + strategic triage protocol for finishing Q200 cleanly |

---

## 4. Targeted Practice Bank Blueprint (`src/web/toeic/practice/`)

- **Two Distinct Practice Modes:**
  1. **Untimed Learning Mode:** Reveals diagnostic hints, skill tags, audio transcript/X-Ray, and full 4-way option explanations after every question.
  2. **Timed Performance Mode:** Enforces realistic per-item pace targets (Part 5: 20s/Q, Part 6: 30s/Q, Part 7: 60s/Q; Listening: single-play auto-pace) and holds feedback until set submission, reporting speed + accuracy diagnostics.
- **Filter Dimensions:** Filter by **Part (1-4 or 5-7)**, **Target Band / Difficulty (`500-650`, `650-800`, `800-990`)**, and **Skill / Error Mechanism** (e.g., `Indirect Response`, `3-Speaker Graphic`, `Prep vs. Conj`, `Triple Synthesis`).
- **Complete 4-Way Feedback Schema (Required on Every Practice & Mock Item):**
  - Correct option key & exact text
  - Concise explanation of why the key is right (EN + JA)
  - Exact mechanism explaining why EACH wrong option fails (tagged with distractor taxonomy code)
  - Direct evidence quote / audio turn timestamp / cross-document link
  - Japanese L1 trap note (where relevant)
  - Direct clickable **Remedial Study Link** back to the exact Study lesson ID (`#application/tests/toeic/...`)!

---

## 5. Mock Examination Blueprint (`src/web/toeic/mocks/`)

- **Authentic Full-Length 200-Question TOEIC L&R Mock Form 01 (`mock-full-01`):**
  - **Listening Section (100 Qs, ~45 min):**
    - Part 1: 6 Qs (Q1-Q6) with 6 unique generated photorealistic scenes + synthesized audio (`A-D` audio-only)
    - Part 2: 25 Qs (Q7-Q31) with synthesized multi-accent prompt + **3 spoken options (`A-C`)**, audio-only
    - Part 3: 39 Qs (Q32-Q70, 13 sets x 3 Qs) including 3 three-speaker dialogues, 3 graphic-integrated sets, and 3 speaker-intention items + synthesized multi-accent `.m4a` tracks
    - Part 4: 30 Qs (Q71-Q100, 10 sets x 3 Qs) across all 7 monologue genres including 3 graphic-integrated sets and 2 speaker-intention items + synthesized multi-accent `.m4a` tracks
  - **Reading Section (100 Qs, 75:00 countdown):**
    - Part 5: 30 Qs (Q101-Q130) covering all 5 grammar/lexis categories proportionally
    - Part 6: 16 Qs (Q131-Q146, 4 authentic texts x 4 blanks, exactly 1 sentence insertion per text)
    - Part 7: 54 Qs (Q147-Q200): 29 Single-Passage Qs across 10 texts (including 2 text-message chains, writer-intention items, and 2 `[1][2][3][4]` insertion items) + 10 Double-Passage Qs (2 sets x 5 Qs) + 15 Triple-Passage Qs (3 sets x 5 Qs)
- **Standalone Section Mock Launchers (Built cleanly over full 100-Q section slices + dedicated focused timing):**
  - **Full-Length 200-Question Mock Exam** (~120 min: full L + full R with strict section isolation)
  - **Complete 100-Question Listening Section Mock** (~45 min, Q1-Q100)
  - **Complete 100-Question Reading Section Mock** (75 min, Q101-Q200)
- **Japanese Public Test Fidelity Guarantees:**
  - Single-play locked audio in Listening (no scrub, no replay, no transcript during Exam Mode)
  - **Zero highlighting, zero underlining, zero scratchpads** in Reading Exam Mode (explicitly modeling IIBC Japan's `問題用紙への書き込み禁止`, clearly explained in the pre-exam briefing)
  - **Digital OMR Answer Sheet Navigator** enforcing 3-bubble `(A)(B)(C)` rows on Q7-Q31 and 4-bubble `(A)(B)(C)(D)` rows elsewhere
  - **Transparent Post-Exam Diagnostic Report:** Raw accuracy (`/100 L`, `/100 R`, `/200 Total`), per-Part breakdown (Parts 1-7), Reading **Time Spent per Part (P5 / P6 / P7)** vs. target pacing benchmarks, clearly caveated **Indicative Equated Score Range** (explicitly explaining ETS IRT equating and never claiming an official score), full transcript + audio replay + highlighted reading evidence, and ranked Study/Practice remedial links!
