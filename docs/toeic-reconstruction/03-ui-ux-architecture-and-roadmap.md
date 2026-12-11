# 03. Educational UI/UX Architecture, Component System & Phase 1-9 Execution Roadmap

## 1. Independent TOEIC Visual Identity (Strict Separation from IELTS)

TOEIC must look, feel, and function like a calm, editorial, modern international workplace learning desk built specifically for Japanese and global professionals preparing for TOEIC L&R. It must NOT import `ielts.css` or recycle IELTS's visual identity.

| Design Token | TOEIC Value | Rationale |
| :--- | :--- | :--- |
| **CSS Namespace** | `.tc-*` exclusively (`src/web/toeic/toeic.css`) | Zero class or style collision with `.ie-*` (IELTS) or other Artico tracks |
| **Surface Palette** | Crisp editorial paper `#f9fafb` / `#ffffff`, soft slate border `#d8e0ea` | Calm, crisp business-editorial clarity suitable for 120-minute focus without eye strain |
| **Primary Accent** | Deep International Navy `#1b3a6b` (hover `#142c52`, tint `#edf3fb`) | Distinct professional identity signaling business/workplace mastery |
| **Secondary Accent** | Clean Teal `#176963` (tint `#eaf6f5`) | Used for verified evidence, cross-document links, and active listening focus |
| **Semantic Feedback** | Correct `#186a46`, Distractor/Error `#b4322a`, L1 Trap Caution `#9a5b13` | High-contrast WCAG AA legible badges and borders |
| **Typography** | Clean geometric/editorial sans for UI & business documents + crisp monospace for timestamps, OMR numbers, invoice tables, and clocks | Mirrors real workplace emails, schedules, invoices, and chat threads |
| **Anti-Gamification Rule** | Zero XP, streaks, confetti, coins, mascots, or fake timers | Respects adult and university learners with serious, calm progress clarity |
| **Accessibility** | Full keyboard navigation, explicit `:focus-visible` outlines, `aria-pressed` / `aria-current`, live timer announcements, responsive desktop (`1280px+`) and mobile (`390px`) layouts | Zero horizontal overflow, >= 44px touch targets on primary controls |

---

## 2. Part-Native Interactive Component Blueprints (`src/web/toeic/components/`)

Different TOEIC parts demand fundamentally different cognitive tasks. Never force all 7 parts into a generic quiz card:

1. **`ToeicAudioConsole.jsx` (Parts 1, 2, 3, 4):**
   - Native HTML5 `<audio preload="metadata">` with custom editorial controls (Play/Pause, Replay -5s in Study/Review, speed selector `0.85x / 1.0x / 1.15x` in Study/Review, **strict Single-Play Lock** in Mock Exam Mode).
   - Regional accent badges (`US`, `UK`, `CA`, `AU`) per speaker/track.
   - Collapsible **Turn-Synced Transcript** (hidden by default in Practice/Exam; unlocked in Study/Review) with click-to-jump timestamps, Connected Speech markers (`linking`, `elision`, `flapping`, `non-rhotic`), and Distractor X-Ray annotations.
2. **`Part1PhotoStudio.jsx` (Part 1):**
   - Crisp photorealistic workplace photograph viewport with optional **Visual Pre-Scan Overlay** in Study Mode (Scene Type badge: `1-Person`, `Group`, `0-Person Empty Scene` + Background-Detail Radar toggle).
   - Audio-only option cards (`(A)`, `(B)`, `(C)`, `(D)`) that keep spoken transcripts hidden until the learner chooses or explicitly unlocks Study X-Ray, preventing premature reading.
3. **`Part2ResponseLab.jsx` (Part 2):**
   - Authentic **Audio-Only 3-Option (`A`, `B`, `C`) Console** mimicking Part 2's zero-printed-text test experience.
   - Reveal panel shows: Prompt Opening Anchor (`WH + Aux` / `Negative` / `Statement`), Indirect Pragmatic Pattern badge (1 of 7 Gricean classes), and acoustic/echo trap tag on each wrong option.
4. **`ToeicGraphicCard.jsx` (Parts 3 & 4 Graphic Sets):**
   - Renders clean, crisp workplace visuals: data tables (conference rooms, price lists, flight boards, schedules), SVG bar/column charts (quarterly metrics), floor-plan grids/maps, and coupon/voucher cards.
   - In Study/Review Mode, clicking the revealed answer highlights the exact **Audio Clue -> Graphic Row/Column -> Printed Answer** bridge!
5. **`Part5SentenceParser.jsx` (Part 5):**
   - Renders incomplete sentences with interactive left-to-right **Clause Skeleton Blocks** (`[Subject]`, `[Verb]`, `[Object / Complement]`, `[Post-Modifier]`, `[Connector]`) that visually eliminate `返り読み` and expose long-distance agreement / garden-path reduced relatives.
   - 4-option strip with per-option morphological/syntactic elimination notes.
6. **`Part6CohesionDesk.jsx` (Part 6):**
   - Authentic full-document business text with inline clickable numbered blanks `[131]`..`[134]`.
   - For Sentence-Insertion blanks, Study/Review Mode toggles the **Bidirectional Cohesion Lock**, visually highlighting the **Backward Anchor** (preceding sentence) in navy and the **Forward Bridge** (following sentence) in teal!
7. **`RealisticDocumentCard.jsx` (Part 7 Single / Double / Triple Passages):**
   - Format-native visual renderers so texts look like real documents instead of uniform plain prose:
     - **Email:** From / To / Date / Subject header bar + signature block
     - **Memo / Notice / Press Release:** Official letterhead banner + metadata strip
     - **Text-Message / Chat Thread:** Timestamped speech bubbles with speaker names + avatars (authentically showing chat timestamps for Writer-Intention items!)
     - **Invoice / Receipt / Order Form / Schedule / Rate Table:** Structured business grid with totals & footnotes
     - **Article / Web Page / Review / Job Posting:** Editorial headline, byline/star rating, and callout boxes
   - Supports **Single View**, **Double/Triple Tabbed View**, and desktop **Side-by-Side Split Desk** (Documents left, Questions right).
   - In Study/Review Mode, toggles **Cross-Document Evidence Links** (Doc 1 clue + Doc 2 clue -> Answer). In **Mock Exam Mode**, deliberately disables text highlighting/annotations to enforce IIBC Japan's zero-mark rule!
8. **`ToeicOmrSheet.jsx` (Mock Examination Engine):**
   - Clean digital OMR answer-sheet drawer/panel showing Q1-Q100 (Listening) or Q101-Q200 (Reading), strictly displaying **3 bubbles `(A)(B)(C)` for Q7-Q31** and **4 bubbles `(A)(B)(C)(D)`** for all other items, plus completion count and jump navigation (locked to current item during Listening; free jump across Q101-Q200 during Reading).

---

## 3. Isolated Storage & Routing Contract

- **Storage Key:** `artico.toeic.workbook.v1` (`src/web/toeic/toeicState.js`)
  - Tracks completed Study lesson IDs, Practice set history (untimed/timed accuracy, elapsed seconds, per-error-tag counts), and Mock Exam attempts (saved OMR answers, per-Part Reading timing ledger, completed diagnostic reports).
- **Routing (`src/web/learning.js`):**
  - Keeps `/application/tests/toeic/(home|overview|listening|reading|mocks)` 100% compatible with `src/web/ielts.test.js:36-50`!
  - Adds clean optional query parameters ONLY when present:
    - `?mode=study|practice` (on `listening` and `reading`)
    - `?part=0..7` (optional part filter)
    - `?lesson=<slug>` (direct Study lesson link)
    - `?task=<slug>` (direct Practice set link)
    - `?form=<slug>` (direct Mock exam form link)
  - When no query parameters exist, `route.path` remains `/application/tests/toeic/<area>`.

---

## 4. Phase 1-9 Milestone & Independent QA Gate Tracker

| Phase | Scope | Status | Verification Gate |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Existing codebase audit + 4 parallel research streams (ETS/IIBC, Japanese SLA, Parts 1-4, Parts 5-7) | **DONE** | All 4 research syntheses received and cross-checked |
| **Phase 2** | Persistent project docs (`01`, `02`, `03`) in `docs/toeic-reconstruction/` | **DONE** | Complete taxonomy, blueprint, and UI/UX spec recorded |
| **Phase 3** | Routing query support, isolated `toeicState.js`, standalone `toeic.css`, and all Part-native reusable components | **DONE** | Clean SSR render + zero regression in `ielts.test.js` |
| **Phase 4** | Interactive `Everything about TOEIC` + flagship Study & Practice lessons (Parts 1-7) + Part 1 visual plates/photos + synthesized multi-accent `.m4a` audio | **DONE** | All 7 parts interactive with photos & multi-accent audio |
| **Phase 5** | Independent `toeic-qa-reviewer` audit + live desktop/mobile browser inspection of Phase 4 flagship experience + full remediation | **DONE** | All 8 blocking QA defects & browser polish findings resolved |
| **Phase 6** | Full 25-lesson Listening (12) & Reading (13) Study curriculum + full multi-accent Study audio & Part 1 scenes | **DONE** | 25 Study lessons validated & 28 Study tracks synced |
| **Phase 7** | Extensive 22-set targeted Practice bank across all 7 Parts (untimed + timed, option-by-option explanations, remedial links) + audio/photo assets | **DONE** | 22 Practice sets single-key validated & 15 Practice tracks synced |
| **Phase 8** | Japanese-Public-Test-faithful Mock Exam Engine + validated Full-Length 200-Q Mock Form 01 (100 L + 100 R, 54 audio tracks, zero-mark mode, OMR, set-grouped review) + standalone 100-Q L & 100-Q R launchers | **DONE** | Exact 200-Q blueprint verified (P1:6, P2:25 A-C, P3:39, P4:30, P5:30, P6:16, P7:54) |
| **Phase 9** | Independent final `toeic-qa-reviewer` audit, dedicated `src/web/toeic.test.js` wired in `package.json`, full repo test suite, clean `vite build`, live desktop/mobile browser screenshot inspection | **DONE** | All Phase 9 blocking QA fixes applied, 100% tests green, clean build, 0 browser errors |
