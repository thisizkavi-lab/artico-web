# Artico IELTS Reconstruction: Phase 1 Research Synthesis, Provenance Registry & Existing Codebase Audit

Last updated: 2026-11-25
Branch: `feat/social-fluency-v5` (workspace: `/Users/kavi/Documents/kyoto/artico-web`)

## 1. Authoritative Source Registry & Epistemic Boundaries

Every curriculum rule, interface behavior, and assessment claim in Artico IELTS is categorized strictly into three tiers:
1. **Verified Official Specifications** (IELTS.org, British Council, IDP IELTS, Cambridge University Press & Assessment).
2. **Peer-Reviewed SLA & Language-Testing Evidence** (Field, Vandergrift & Goh, Cauldwell, Cutler, Khalifa & Weir, Bax, Hu & Nation, Perfetti, Shaw & Weir, Crossley/Kyle/McNamara, Tavakoli et al., Munro & Derwing, Hahn, Nakatsuhara et al.).
3. **Original Pedagogical Material & Uncalibrated Practice** (Artico-authored passages, recordings, illustrative essays/spoken models, and indicative raw-score estimates; NEVER labelled as official IELTS questions or authoritative examiner bands).

### Verified 2025/2026 Computer-Delivered IELTS (CD-IELTS) Rules
- **Global delivery status**: IELTS on Computer is the primary global delivery format following the mid-2026 phase-out of traditional paper-based tests. A hybrid *Writing on Paper* option exists in selected markets using a test-centre-supplied pen (never personal pencil/stationery) and is NOT available for IELTS for UKVI.
- **Listening (~30 min audio + 2 min review)**: 40 questions across **Parts 1 to 4** (renamed from Sections in Jan 2020; Part 1 spoken example permanently removed). Audio plays **once only**; Part 4 has **no mid-part pause**. CD-IELTS provides **2 minutes** final review time (never the legacy 10-minute paper transfer time). Case-insensitive on computer; strict word/number limits; hyphenated compounds count as 1 word; both BrE and AmE spellings accepted; spelling or plural errors = 0.
- **Reading (60 min, 40 questions, no transfer time)**: Split-screen layout (independently scrollable passage on left, questions on right), built-in Highlight & Notes, copy/paste, drag-and-drop, radio/checkbox/text inputs, bottom question navigator with review flags. Academic: 3 long passages (2,150 to 2,750 words). General Training: 3 escalating sections (Social Survival, Workplace Survival, General Interest).
- **Writing (60 min shared clock)**: Task 1 (1/3 weight, >=150 words, recommended 20 min; Academic visual reporting vs. GT formal/semi-formal/informal letters) and Task 2 (2/3 weight, >=250 words, recommended 40 min; essay). CD-IELTS includes live word counter and cut/copy/paste, with **no spellcheck and no autocomplete**. Under the **May 2023 public Band Descriptors**, there is no mechanical arithmetic under-length penalty; short scripts lose marks organically under TA/TR, LR, and GRA (<=20 words capped at Band 1; copied prompt text discounted).
- **Speaking (11 to 14 min)**: Always an interactive interview with a certified **human examiner** (face-to-face or live two-way Video-Call Speaking at an official centre; NEVER an AI-recorded monologue). Four equally weighted criteria: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, Pronunciation. Any clear global accent can earn Band 9; intelligibility, thought-group chunking, nuclear stress, rhythm, and intonation drive upper bands.
- **One Skill Retake (OSR)**: Available for CD-IELTS within 60 calendar days of original sitting (1 retake per sitting, same ID). Widely accepted (2,000+ organisations, AU/NZ universities, AU Home Affairs), but NOT accepted by Canada IRCC Express Entry; candidates must verify with receiving bodies.
- **Explicit Epistemic Caveats**:
  - Raw-to-band tables for Listening/Reading are **illustrative averages only** because official IELTS forms undergo psychometric equating (+/-1 to 2 marks per form).
  - Official Overall Band rounding (`.25 -> .5`, `.75 -> next whole band`) is public, whereas internal sub-criterion tie-breaking in Writing/Speaking is not publicly disclosed by IELTS.org. Artico never claims to compute an official IELTS band score.

## 2. Existing Codebase Audit Summary (Preserve vs. Fix vs. Rebuild)

### Preserve (High-Value Foundations)
- `src/web/ieltsState.js`: Isolated storage (`artico.ielts.workbook.v1`), wall-clock deadline persistence, unpausable mock enforcement, post-deadline mutation blocking, immutable submitted attempts separated from `revision-*` and `reflection`, and exposure tracking.
- `src/web/ielts-study/`: 85 structured Study units (`overview`: 21, `listening`: 11, `reading`: 14, `writing`: 29, `speaking`: 10), 8 complete reference banks (`wordBanks.js`), 40+ glossary entries, 23 vector diagrams, and strict zero-gamification/ASE quality tests (`ieltsStudy.test.js`).
- Clean route structure (`ieltsNavigation.js`) and TOEIC isolation.

### 12 Blocking Defects in Existing Study Content & Diagrams (Fixed in Phase 3A)
1. `speaking.js:756`: Falsely claimed examiners penalize "Task Response" in Speaking (Speaking assesses FC/LR/GRA/P, not Task Response).
2. `writing-gt-task1.js:237`: Obsolete pre-2023 claim of automatic mathematical word-count penalties.
3. `overview-basics.js:381`: Incorrectly stated Writing on Paper uses pencil (official rule: test-centre-supplied pen; unavailable for UKVI).
4. `overview-basics.js:291, 323`: Obsolete paper-based `2h 45m` framing and contradictory `"3 minutes transferring answers"` Reading advice.
5. `speaking.js:23`: Broken prerequisite edge pointing to a Writing unit instead of `ov-format-and-timing`.
6. `diag-raw-to-band` vs `overview-basics.js`/`reading.js`: SVG showed GT Band 5=18, Band 6=27 contradicting official tables (23 & 30).
7. `diag-task1-line-phases`: SVG years (2010 to 2025) contradicted unit caption (2010 to 2022).
8. `diag-task1-pie-pair`: SVG percentages (2014/2024, Coal 48->22, Renewables 12->37) contradicted caption (2015/2025, 48->26, 22->41).
9. `diag-task1-dual-visual`: SVG (Museum visitors + Cafe spend) contradicted caption (National parks + tourist expenditure).
10. `diag-task1-map-before-after`: SVG (Car park/warehouse -> plaza/library) contradicted caption (woodland/lake -> sports complex).
11. `diag-task1-process-cycle`: SVG (7-stage glass loop) contradicted caption (8-stage plastic pelletizing loop).
12. `diag-task2-essay-structures` & `diag-listening-map-bellford` mismatches, plus leaked internal authoring text (`"all 39 detailed source syntheses"`, `"421 video archive entries"`, `"caption error 'datam'"`), non-keyboard-accessible `AnnotatedSpecimenBlock`, and 8 unrecorded `status: 'reserved'` audio slots in `mediaManifest.js`.

### Critical Capability Voids (Rebuilt in Phases 3 to 8)
- **Study interactivity**: Only 4 of 85 units had interactive checks; zero skill-native audio/reading/writing/speaking interactive labs.
- **Practice bank & question engine**: Only 1 Listening MCQ clip and 1 Reading TFNG passage; `<select>`-only UI lacking text-gap word-limit checking, multi-select, matching, visual charts/maps/processes, GT letters, and Speaking Part 1/3.
- **Guided Tests**: Only 4 short recycled sets with identical unenforced coaching behavior.
- **Simulated Tests**: Completely unbuilt placeholder (`"No complete simulation set is released yet"`).
