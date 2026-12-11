# 01. Codebase Audit & Foundational Research Synthesis (ARTICO TOEIC L&R Reconstruction)

> **Evidence Separation Policy:** Every specification and claim in this project distinguishes:
> 1. **[Official ETS / IIBC Japan Specifications]** (verified examination format, policies, CEFR mapping, official statistics)
> 2. **[Empirical SLA & Language-Testing Research]** (psycholinguistics, Japanese EFL phonology, eye-tracking, lexical coverage)
> 3. **[Practical Pedagogical Recommendations]** (instructional frameworks derived from SLA evidence; never presented as official rules or score guarantees)

---

## 1. Existing TOEIC Codebase Audit

Inspected in `/Users/kavi/Documents/kyoto/artico-web`:

| File | Current State | Reconstruction Action |
| :--- | :--- | :--- |
| `src/web/ToeicCourse.jsx` | 78-line outline-only placeholder importing `./ielts.css`. Zero audio, zero photographs, zero study lessons, zero practice sets, zero mocks. | Replace completely with independent TOEIC L&R course shell importing standalone `src/web/toeic/toeic.css`. |
| `src/web/Application.jsx` | Already lazy-loads `ToeicCourse` independently at line 12 and mounts it when `route.exam === 'toeic'` (line 82). | Keep untouched (zero interference with IELTS or other tracks). |
| `src/web/learning.js` (L211-216) | Whitelists `/application/tests/toeic/(home|overview|listening|reading|mocks)` and rejects 5-segment paths (verified by `ielts.test.js:36-50`). | Preserve exact 4-segment path whitelist; parse optional sanitized query parameters (`mode`, `part`, `lesson`, `task`, `form`) ONLY when present so all `ielts.test.js` assertions stay 100% green untouched. |
| `src/web/breadcrumbPaths.js` (L13-16) | Renders `Learn / Application / English Tests / TOEIC Listening & Reading / <Section>`. | Enhance cleanly for TOEIC query-param deep views while preserving exact top-level breadcrumb labels. |
| `src/web/Language.jsx` | Exports `useLanguage()` returning `{ language }` (`'en' | 'ja'`), safely defaulting to `'en'` in standalone SSR smoke tests. | Use `useLanguage()` across all TOEIC explanations, Japanese L1 trap callouts, and orientation guides while keeping all TOEIC stimuli, audio, passages, and answer choices 100% authentic English. |
| `scripts/application-render.test.mjs` (L47-58) | SSR smoke test renders `ToeicCourse` for `home`, `overview`, `listening`, `reading`, `mocks` and checks for `'TOEIC Listening'`, `'Everything about TOEIC'`, `'Part 4: Short Talks'`, `'Part 7: Reading Comprehension'`, `'Mock Tests'`, and `'English Tests'`. | Preserve all required headings and breadcrumb strings verbatim in default English SSR output. |
| **Strict Isolation Guarantee** | `IeltsCourse.jsx`, `ielts.css`, `ielts.test.js`, `ieltsStudy.test.js`, `ielts-study/`, `ielts-labs/`, `ielts-practice/`, `ielts-sim/` | **DO NOT MODIFY.** TOEIC uses isolated `src/web/toeic/`, `public/assets/toeic/`, `public/audio/toeic/`, `artico.toeic.workbook.v1`, and `src/web/toeic.test.js`. |

### Local Media Generation Capabilities Audited
- **Audio Synthesis (Multi-Accent):** macOS `/usr/bin/say` + `/usr/bin/afconvert` + Python `wave` (`ffmpeg` is not installed). Verified voices:
  - **United States (US):** `Samantha`, `Eddy (English (US))`, `Reed (English (US))`, `Flo (English (US))`, `Sandy (English (US))`, `Shelley (English (US))`
  - **United Kingdom (UK):** `Daniel`, `Eddy (English (UK))`, `Flo (English (UK))`, `Reed (English (UK))`, `Sandy (English (UK))`, `Shelley (English (UK))`
  - **Australia (AU):** `Karen`
  - **Canada / North America (CA):** General North American English voice pool (`Samantha`, `Reed`, `Shelley`, `Eddy`) paired with Canadian lexical/prosodic contexts (explicitly labeled cleanly in audio metadata).
- **Photorealistic Part 1 Imagery:** `image-generator` subagent produces authentic workplace and everyday scene photographs saved to `public/assets/toeic/part1/*.png`.

---

## 2. Official ETS & IIBC Japan Specifications (2025/2026 Verified)

**[Official ETS / IIBC Japan Specifications]**

### 2.1 Post-2016 Public Paper-Based TOEIC L&R Blueprint (Active in 2025/2026)
- **Total Questions:** 200 multiple-choice items (zero guessing penalty; no pass/fail).
- **Total Testing Time:** Approximately 120 minutes (~45 minutes audio-paced Listening + 75 minutes self-paced Reading).
- **Score Scale:** Listening 5-495 + Reading 5-495 = Combined 10-990 (5-point increments), computed via Item Response Theory (IRT) statistical equating across forms (raw counts do NOT map to a fixed single score).
- **Exact Part Allocation:**
  - **Part 1 (Photographs):** 6 Qs (Q1-Q6), 4 spoken options (A-D), audio-only.
  - **Part 2 (Question-Response):** 25 Qs (Q7-Q31), 1 spoken prompt + **3 spoken options (A-C)**, audio-only.
  - **Part 3 (Conversations):** 39 Qs (Q32-Q70; 13 sets x 3 Qs), 2- and 3-speaker dialogues, printed questions/options (A-D), includes graphic-integrated sets and speaker-intention items.
  - **Part 4 (Short Talks):** 30 Qs (Q71-Q100; 10 sets x 3 Qs), single-speaker monologues, printed questions/options (A-D), includes graphic-integrated sets and speaker-intention items.
  - **Part 5 (Incomplete Sentences):** 30 Qs (Q101-Q130), single-sentence grammar and vocabulary completion (A-D).
  - **Part 6 (Text Completion):** 16 Qs (Q131-Q146; 4 passages x 4 blanks), includes exactly 1 full-sentence insertion per passage (4 total).
  - **Part 7 (Reading Comprehension):** 54 Qs (Q147-Q200): 29 Single-Passage Qs across 10 texts (including text-message chains, writer-intention items, and `[1][2][3][4]` sentence-insertion items) + 10 Double-Passage Qs (2 sets x 5 Qs) + 15 Triple-Passage Qs (3 sets x 5 Qs).
- **Official Voice Accents:** 4 regional varieties rotated across Listening: United States, United Kingdom, Canada, and Australia/New Zealand. Audio plays **once only**.
- **Strict Section Isolation:** Candidates may NOT open or answer Reading pages during the Listening section, and may NOT return to Listening after Reading begins.

### 2.2 Critical Japanese Public Test Rules & 2025/2026 Operational Policies (IIBC Japan)
- **Strict Prohibition on Writing in the Test Booklet (`問題用紙への書き込み禁止`):** In Japan's Public Paper-Based Test, candidates are strictly prohibited from underlining, circling, crossing out options, taking notes, or making ANY marks on the question booklet. Only oval bubbling on the mark sheet (with an HB pencil and plastic eraser) is permitted.
  - *Direct Design Implication:* Artico's **Study** and **Post-Exam Review** modes provide visual clause parsing and evidence highlights to teach deeply, while **Mock Exam Mode** intentionally disables highlighting and scratchpads to train authentic Japanese test-day zero-mark visual tracking!
- **Public Test vs. IP Paper vs. IP Online (MST-CAT):**
  - **Public Test (`公開テスト`):** Full 200 Qs (~120 min), official score certificate (digital standard from April 2025: 7,700 JPY digital / 7,810 JPY with opt-in paper; online score in ~17 days, digital cert in ~19 days), AM (`10:20-12:20`) and PM (`15:00-17:00`) sittings, full Abilities Measured breakdown.
  - **IP Paper Test:** Same 200-Q paper format administered by corporations/universities; institutional score report only (not an Official Score Certificate).
  - **IP Online Test (Multi-Stage Adaptive / CAT):** ~62 minutes, **90 Qs total** (45 L across Unit 1 [25 Qs: P1=3, P2=4, P3=9, P4=9] + adaptive Unit 2 [20 Qs: P1=0, P2=5, P3=9, P4=6]; 45 R in 37 min across Unit 1 [25 Qs, 23 min] + adaptive Unit 2 [20 Qs, 14 min]). Unused Unit 1 time does NOT roll over; no returning to Unit 1; no Abilities Measured; immediate on-screen score.
- **2026 Japan Eligibility & ID Updates:**
  - From January 2026: Japan residency eligibility applies to IIBC Japan Public Tests.
  - From April 2026: Original photo ID requirements differentiate by nationality (non-Japanese nationals must present a valid Residence Card, Special Permanent Resident Certificate, Passport, or My Number Card; driver's license and student ID are no longer accepted for non-Japanese candidates). Always advise verifying current rules on `iibc-global.org` before test day.
- **Related Tests (Explicit Scope Distinction):** TOEIC Speaking & Writing (0-200 each) and TOEIC Bridge L&R (15-50 each) are separate examinations. TOEIC L&R measures receptive workplace/everyday comprehension ONLY and does NOT directly assess speaking or writing production.

### 2.3 Official Benchmarks, CEFR Cutoffs, and Abilities Measured
- **IIBC Japan `DATA & ANALYSIS` Public Test Mean:** 616 (FY2025: Listening mean **337** vs. Reading mean **279**, a persistent **58-point Reading deficit**; IP mean ~492).
- **IIBC Proficiency Scale (Levels E to A):**
  - Level E: 10-215 | Level D: 220-465 | Level C: 470-725 | Level B: 730-855 | Level A: 860-990.
- **Official ETS CEFR Section Cut Scores** (TOEIC L&R maps up to C1; no C2 mapping):
  - **A1:** L >= 60, R >= 60 (~120)
  - **A2:** L >= 110, R >= 115 (~225)
  - **B1:** L >= 275, R >= 275 (~550)
  - **B2:** L >= 400, R >= 385 (~785)
  - **C1:** L >= 490, R >= 455 (~945; near-zero Listening error tolerance)
- **Official 10 Abilities Measured Categories:**
  - *Listening:* (L1) Infer gist/purpose in short texts; (L2) Infer gist/purpose in extended texts; (L3) Understand details in short texts; (L4) Understand details in extended texts; (L5) Understand speaker purpose or implied meaning.
  - *Reading:* (R1) Infer gist/purpose; (R2) Locate specific information; (R3) Connect information across sentences or multiple passages; (R4) Vocabulary in context; (R5) Grammar and sentence structure.

---

## 3. Empirical Japanese SLA & Psycholinguistic Bottlenecks

**[Empirical SLA & Language-Testing Research]**

### 3.1 Why Japanese Learners Hit Two Predictable Plateaus
1. **500-600 Plateau (Declarative Knowledge vs. Real-Time Automaticity):** Secondary school *yakudoku* (grammar-translation) supplies declarative rules and ~2,500-3,000 orthographic words, but fails under stress-timed audio (~150-200 WPM) and Reading's 75-minute ceiling because backward translation (`返り読み`) caps reading speed at ~80-110 WPM, causing 15-25 unread Part 7 questions (`塗り絵` / blind bubbling).
2. **730-800 Plateau (Surface Matching vs. Pragmatic & Cross-Document Synthesis):** Learners who automate basic grammar and keyword scanning hit a hard ceiling because ETS engineers high-difficulty items specifically to defeat literal matching: Part 2 indirect responses (Gricean implicature), Parts 3-4 speaker intention (L5) and graphic cross-column mapping, Part 6 bidirectional cohesion, Part 7 cross-document triple synthesis (R3), and secondary workplace senses of polysemous words (R4).

### 3.2 Phonological & Connected-Speech Interference
- **Mora-Timed Transfer & Perceptual Epenthesis (Dupoux et al., 1999; Cutler & Otake, 1994):** Japanese listeners segment speech by uniform CV(N) morae and perceptually insert illusory vowels inside consonant clusters (`strike` -> 5-mora katakana), breaking spoken-word recognition under English stress-timed compression.
- **Core Connected-Speech Breakers:** Linking (`check_it_out`), palatalization (`did_you` -> `/dɪdʒə/`), alveolar elision (`next_day`, `asked_to`), American flapping (`quarter`, `write_it`), weak function words (`should've`, `being` vs. `been`), and US `can` (`[kən]`) vs. `can't` (`[kæʔ]`) vowel/rhythm polarity.
- **Segmental Minimal-Pair Magnets (PAM-L2 / SLM):** `/l/` vs. `/r/` (`collect/correct`), `/b/` vs. `/v/` (`vest/best`), `/s/` vs. `/θ/` (`force/fourth`), low-central vowels `/æ/` vs. `/ʌ/` vs. `/ɑː/` (`staff/stuff`, `lack/luck/lock`).
- **4-Accent Friction:** UK/AU non-rhoticity (`order`, `quarter`, `clerk`), UK `schedule` (`[ˈʃɛdjuːl]`) and `can't` (`[kɑːnt]`), Australian FACE diphthong lowering (`today` sounding like *to die*, `mail` like *mile*), and Canadian raising (`out`, `about`).

### 3.3 Reading Speed Math (`返り読み` vs. 150-180+ WPM Target)
- Total Reading booklet volume averages **~5,200-6,000 printed words** (passages + stems + 400 answer choices; ~80% in Part 7).
- Subtracting ~3 min OMR bubbling, ~18 min Parts 5-6 (10 min P5 + 8 min P6), and ~22 min Part 7 decision/verification leaves **~32-35 min of active reading**. Accounting for a realistic **1.3x-1.5x verification pass**, finishing all 100 Reading questions accurately requires **150-180 WPM** (185-210+ WPM for a 990-level review buffer), nearly double the ~85-100 WPM Japanese baseline.

### 3.4 Six High-Frequency Japanese L1 Grammar Traps
1. **Dynamic Passive (`is/are being + p.p.`) vs. Stative Passive (`is/are + p.p.`)** (`~ている` conflation in Part 1).
2. **Transitive vs. Intransitive Argument Structure** (Japanese postposition transfer: `*discuss about`, `*reach to`, `*attend to [a meeting]`, `*explain me`).
3. **Countable vs. Uncountable Business Nouns** (`equipment`, `information`, `luggage`, `furniture`, `merchandise`, `feedback`, `access`, `staff`).
4. **Prepositions (`+ NP`) vs. Subordinating Conjunctions (`+ S+V`) vs. Conjunctive Adverbs (`; adv, S+V`)** (`despite` vs. `although` vs. `however`; `during` vs. `while`).
5. **Post-Nominal Participial & Reduced Relative Clauses** (garden-path misparse mistaking `submitted` in *"The report submitted yesterday contains errors"* for the main finite verb).
6. **Mandative Subjunctive** (`recommend / suggest / request / insist + that + S + bare infinitive`).

### 3.5 Lexical Coverage & Polysemy (Nation; Browne & Culligan)
- **NGSL (~2,800 words)** covers ~94% of TOEIC (below Nation's 95% minimal threshold).
- **NGSL + TSL (~1,200 TOEIC business words)** reaches **~98.5%** coverage (crossing Nation's 98% optimal fluency threshold).
- **Polysemy Depth:** 20+ critical everyday words appear primarily in secondary workplace senses (`address` = resolve/speak to, `charge` = fee/responsibility, `cover` = reimburse/fill in, `issue` = distribute/magazine edition, `post` = display/job role, `reserve` = retain right, `run` = operate/schedule, `branch` = office, `account` = client, `board` = directors/embark, `figure` = sales metric, `minutes` = meeting notes, `order` = working condition, `plant` = factory, `subject to` = contingent on).

---

## 4. Complete 7-Part Item & Distractor Architecture Summary

- **Part 1 (Photographs, 6 Qs):** 1-person action, group/background scene, and 0-person static scenery. Key traps: `is being + p.p.` on empty scenes, action-phase confusion (`putting on` vs. `wearing`), minimal pairs (`copy/coffee`), associated-object assumptions, and tail-end falsification. Keys often use superordinate hypernyms (`equipment`, `produce`, `merchandise`, `vessels`).
- **Part 2 (Question-Response, 25 Qs, A-C):** WH, Yes/No, Alternative (`A or B`), Tag, Negative, and Declarative Statements. ~40-50% indirect keys across 7 pragmatic classes (deflection, counter-question, epistemic uncertainty, implied refusal, conditional/partial pivot, proactive workaround, presupposition correction). Traps: exact-word/polysemous echo, homophones (`leave/live`, `mail/male`), WH/polarity mismatch, pronoun/tense shift, topic-field association, and L1 negative-question polarity flip.
- **Part 3 (Conversations, 39 Qs / 13x3):** 2- and 3-speaker turns (~170-200 WPM), chronological Q1 (opening context) -> Q2 (mid constraint/intention/graphic) -> Q3 (closing next action). Includes 6 Speaker-Intention pragmatic patterns and 3 Graphic cross-column/update/spatial mapping archetypes. Traps: wrong-speaker attribution, rejected early proposal, surface echo, literal-meaning intention trap, and echoed-column graphic trap.
- **Part 4 (Short Talks, 30 Qs / 10x3):** 7 official monologue genres (voicemail, announcement, broadcast/ad, staff briefing, guided tour, speaker intro, event logistics) structured across Opening -> Pivot/Detail -> Future Action zones, plus mid-talk graphic updates and solo-speaker intention items. Traps: outdated pre-pivot detail, secondary-detail elevation, speaker-vs-listener role swap, dropped negation.
- **Part 5 (Incomplete Sentences, 30 Qs):** 5 core testing buckets (POS/word forms & compound nouns, verb architecture & subjunctive, 3-way prep/conj/conj-adv matrix, pronouns/determiners, contextual collocations & confusables) with explicit defense against 6 "blind blank-only" shortcut traps.
- **Part 6 (Text Completion, 16 Qs / 4x4):** Cross-sentence discourse tense/lexis + **Bidirectional Cohesion Lock** (Backward Anchoring + Forward Bridging) for the 4 mandatory Sentence-Insertion items.
- **Part 7 (Reading Comprehension, 54 Qs):** 13 workplace document genres (emails, memos, notices, ads, articles, letters, forms/invoices, schedules, web pages, text-message chains, reviews, press releases, job postings) testing all 8 official question archetypes (Overview, Paraphrase Detail, `NOT`, One-Step Inference, Polysemous Vocabulary-in-Context, Timestamped Chat Writer Intention, `[1][2][3][4]` Sentence Insertion, and 4 Canonical Cross-Document Synthesis patterns across 2 Double + 3 Triple sets).
