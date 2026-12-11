# Artico Writing Studio Redesign - Dossier 04: Contextual Lexicons, Multi-Depth Sample Responses, Tailored Planning Worksheets, Distraction-Free Workspace, Honest Expressive Craft Check, and My Writing Portfolio

**Scope:** Requirements #3, #4, #5, #6, and #7 for the redesign of Artico's Expressive Writing Studio (`src/web/WritingStudio.jsx`, `src/web/writingPrompts.json`, `src/web/writingDrafts.js`, `src/web/writing-studio.css`, and new modular studio code under `src/web/writing/`).  
**Editorial Standard:** Grounded in verified second-language vocabulary acquisition, corpus phraseology, cognitive writing psychology, genre pedagogy, calm editorial typography, and Artico's existing local-first honesty architecture.  
**Typographic Hygiene:** Zero em dashes (`\u2014`) across all schemas, sample prose, craft prompts, UI strings, and documentation.

---

## Executive Summary: From Blank Textarea to Calm Expressive Studio

An audit of the existing `src/web/WritingStudio.jsx` (215 prompts across 14 categories `c01` through `c14`) reveals a clean minimal shell that currently provides only a single generic sentence of advice across every topic: *"Think of your main point, add a concrete detail, then revise for clarity."* While uncluttered, it offers none of the lexical, cognitive, stylistic, or revision scaffolding that intermediate-to-advanced non-native English writers need to move beyond repetitive general vocabulary and first-thought prose.

This dossier specifies five tightly integrated systems that transform Artico into a calm, literary-grade expressive writing studio while preserving every learner's autonomy and individual voice:

1. **Contextual Prompt Lexicons (Requirement #3):** Individualized, prompt-specific thematic fields (3 to 4 groups per prompt across all ~250 prompts) built around collocations, phrasal verbs, idioms, natural sentence openers, plain-English definitions, General American contextual sentences, `core`/`nuanced` depth tiers, and 1 to 2 *Subtle Distinctions* micro-comparisons.
2. **Multi-Depth, Non-Formulaic Sample Responses (Requirement #4):** Two to three genuinely distinct human responses per prompt tagged along two axes: **Depth** (`Foundational`, `Developing`, `Advanced`) and **Stylistic Angle** (e.g., *Personal & Warm*, *Quietly Humorous*, *Reflective*, *Sensory & Descriptive*, *Analytical*), accompanied by brief editorial craft notes and optional **Reusable Structure & Tone Guides** for practical correspondence (`c12-013` through `c12-021`).
3. **Tailored Planning Worksheets (Requirement #5):** Six distinct cognitive archetypes grounded in Knowledge-Transforming writing psychology, instantiated with custom prompt-specific questions for every single prompt rather than recycled boilerplate.
4. **Distraction-Free Workspace & Honest Expressive Craft Check (Requirement #6):** A warm, book-like single-column writing sheet (`68ch` measure, `1.85` line-height, user-selectable Artico fonts `Literata`, `Newsreader`, and `Lexend`), a collapsible right-hand Support Rail showing at most one drawer at a time (`Lexicon` | `Samples` | `Worksheet` | `Craft Check`), true Focus Mode, clean mobile bottom sheets, and a transparent, deterministic client-side reflection module (`expressiveDiagnostics.js`) that never rewrites prose or fabricates quality scores.
5. **My Writing Portfolio & Local Revision Snapshots (Requirement #7):** A unified local-first writing archive aggregating prompt drafts (backward-compatible with `artico.web.writing.draft.v1.*`), free-writing entries, Art of Expression exercises, and longitudinal creative projects, complete with labeled revision snapshots, pure-JS word-level diffs, non-destructive restore, search/filter, Copy, `.md`/`.txt` downloads, JSON archive backup, and clean Print/PDF export.

---

## 1. Contextual Lexicon Pedagogy & Individualized Prompt Lexicon Schema (Requirement #3)

### 1.1 Empirical Foundations in L2 Vocabulary Depth & Phraseology

Traditional ESL writing apps treat vocabulary as a flat sidebar glossary of isolated single words paired with L1 translations. Four decades of applied linguistics and corpus lexicography demonstrate why that model stalls expressive writing and how a prompt-specific contextual lexicon unlocks fluency:

- **Word Knowledge Is Multidimensional and Productive Knowledge Lags Receptive Knowledge (Nation, 2001, 2013, 2022):** In *Learning Vocabulary in Another Language* (Cambridge University Press, 1st ed. 2001; 2nd ed. 2013; 3rd ed. 2022), I.S.P. Nation maps knowing a word across three overarching dimensions (**Form**, **Meaning**, and **Use**), nine specific aspects, and two modes (**Receptive** vs. **Productive**), yielding 18 incremental components. For expressive writers, the decisive bottleneck sits inside **Use** in the **Productive** mode: knowing *Grammatical Functions* (what syntactic patterns a word requires), *Collocations* (what words habitually accompany it, such as *carry quiet pride* or *walk on eggshells* rather than unnatural literal combinations), and *Constraints on Use* (register, warmth, formality, and connotation). Showing a bare word and a gloss feeds only receptive Form-Meaning recognition; it does not equip a writer to deploy the word accurately in a sentence.
- **Language Production Runs Primarily on Prefabricated Chunks (Sinclair, 1991; Lewis, 1993; Wray, 2002):** Corpus pioneer John Sinclair (*Corpus, Concordance, Collocation*, Oxford University Press, 1991) contrasted the **Open-Choice Principle** (assembling sentences slot by slot from abstract grammar rules and individual words) with the **Idiom Principle** (drawing on a vast mental store of semi-preconstructed multi-word phrases that act as single lexical choices). Sinclair showed that ordinary natural English runs predominantly on the Idiom Principle. Michael Lewis (*The Lexical Approach*, Language Teaching Publications, 1993) distilled this insight for language pedagogy in his well-known maxim: *"Language consists of grammaticalised lexis, not lexicalised grammar."* Alison Wray (*Formulaic Language and the Lexicon*, Cambridge University Press, 2002) and Douglas Biber, Susan Conrad, and Viviana Cortes (2004, *Applied Linguistics*, 25(3), 371-405) further demonstrated that formulaic multi-word sequences (collocations, phrasal verbs, stance expressions, and discourse organizers) dramatically lower real-time processing load during communication.
- **Vocabulary Depth and Formulaic Control Govern L2 Writing Quality (Schmitt, 2010, 2014):** In *Researching Vocabulary* (Palgrave Macmillan, 2010) and his synthesis *"Size and Depth of Vocabulary Knowledge: What the Research Shows"* (*Language Learning*, 2014, 64(4), 913-951), Norbert Schmitt demonstrates that while vocabulary breadth (size) correlates strongly with reading comprehension, productive writing quality depends heavily on **vocabulary depth** (collocational accuracy, syntactic complementation, semantic precision, and register fit). Writers with high breadth but shallow depth produce prose that is grammatically intelligible yet stiff, repetitive, or slightly "off-key" (e.g., *do a strong relationship* instead of *build a close bond*).
- **Thematic/Situational Clustering Beats Raw Semantic-Set Clustering (Tinkham, 1993, 1997; Waring, 1997; Nation, 2000):** A pivotal yet widely ignored empirical finding governs how Artico groups vocabulary. Thomas Tinkham (*System*, 1993, 21(3), 371-380; *Second Language Research*, 1997, 13(2), 138-163) and Robert Waring (*System*, 1997, 25(2), 261-274) demonstrated that presenting unfamiliar L2 words in tight **semantic sets** (lists of near-synonyms or co-hyponyms sharing the same part of speech, such as *angry, furious, irritated, resentful, indignant*) creates proactive and retroactive memory interference, making words significantly harder to retain and causing learners to confuse them during production. By contrast, **thematic clustering** (grouping cross-part-of-speech nouns, verbs, adjectives, collocations, and phrases around a coherent lived scenario or narrative facet) aligns with human episodic and schema memory and accelerates productive retrieval.
- **Resolving Near-Synonym Confusion Intentionally:** Nation (2000/2001) observed that while raw clusters of unfamiliar near-synonyms trigger interference, explicit **focused micro-contrasts** between two nuanced words *with concrete differentiating contexts* build precision once a learner needs to choose between overlapping meanings. Artico therefore combines **3 to 4 thematic/situational groups** (mixed parts of speech organized around dimensions of the prompt's real human experience) with **1 to 2 dedicated "Subtle Distinctions" micro-comparisons** per prompt.

### 1.2 Why Isolated Single-Word Lists Fail Expressive Writers

| Failure Mode of Isolated Word Lists | What Happens in the Learner's Draft | Artico Contextual Lexicon Cure |
| :--- | :--- | :--- |
| **Collocational Vacuum** | Writer learns `pride` or `boundary` alone and writes *"hold big pride"* or *"do strict boundaries"*. | Teach habitual chunks directly: `carry quiet pride`, `set a firm boundary`, `cross a line`. |
| **Syntactic Helplessness** | Writer knows `confide` means "share secrets" but writes *"I confided my sister my feelings"*. | Include natural syntactic complementation in both entry and example: `confide in (someone)` -> *"I usually confide in my older sister before I tell my parents anything."* |
| **Semantic-Set Interference** | Dumping 8 adjectives for "strict" or "close" causes learners to treat `close-knit` and `overbearing` as interchangeable. | Group by **experiential facet** (mixed POS) and isolate 1 to 2 tricky pairs inside **Subtle Distinctions**. |
| **Register & Tone Blindness** | Learner drops formal or archaic words (`estranged`, `aforementioned`, `beseech`) into a warm note to a cousin. | Tag every entry with `core` vs. `nuanced`, supply natural General American examples, and include crisp register notes when tone shifts. |
| **Blank-Page Clause Paralysis** | Learner has 12 vocabulary words on screen but cannot bridge from thought to opening clause. | Supply 2 to 3 open-ended **Natural Sentence Patterns** that model rhythmic framing without turning into rigid exam templates. |
| **Dictionary-Dump Overload** | Showing 50 words at once splits attention and turns writing into vocabulary ticking. | Curate **16 to 22 high-leverage items** per prompt across 3 to 4 themed groups inside a collapsible drawer with `Core` / `Nuanced` filtering. |

### 1.3 Individualized Prompt Lexicon Schema (All ~250 Prompts)

Every prompt in Artico's redesigned ~250-prompt library carries an individualized `lexicon` object. Generic buckets (such as `"Nouns"`, `"Verbs"`, `"Adjectives"`, `"Useful Words"`, `"Positive Words"`, or `"Negative Words"`) are **strictly forbidden** and rejected by build-time schema validation.

#### Data Contract (JSON / ES Module Schema)

```js
/**
 * Individualized Prompt Lexicon Schema (attached per prompt ID, e.g. 'c03-001')
 */
const PromptLexiconSchema = {
  promptId: 'c03-001',
  orientationNote: 'Optional 1-sentence invitation (<= 110 chars) framing how to browse these expressions.',
  groups: [
    // REQUIRED: 3 to 4 prompt-specific thematic/experiential semantic groups.
    // NEVER generic POS labels or generic Good/Bad buckets.
    {
      id: 'closeness-affection',
      title: 'Closeness & Affection',
      jaTitle: '親密さと愛情',          // Subtle Japanese scaffold shown only in JP UI mode
      focus: 'Everyday warmth, quiet loyalty, and ways families show care without big speeches.',
      items: [
        // 4 to 6 mixed-POS items per group (total 16 to 22 items across 3-4 groups)
        {
          phrase: 'close-knit',
          kind: 'adjective',            // 'noun' | 'verb' | 'adjective' | 'adverb' | 'collocation' | 'phrasal-verb' | 'idiom'
          depth: 'core',                // 'core' (everyday accessible) | 'nuanced' (more emotionally/stylistically precise)
          definition: 'Connected by strong loyalty, shared habits, and frequent contact.',
          example: 'Even after we moved to different cities, we stayed a surprisingly close-knit family.',
          jaHint: '結びつきの強い',       // Optional concise JP gloss (muted, never dominant)
          usageNote: 'Usually placed before a noun ("a close-knit family") or after "stay/remain".',
        },
      ],
    },
  ],
  sentencePatterns: [
    // REQUIRED: 2 to 3 open-ended, natural sentence openers or clause rhythms.
    // Must invite original personal thought; NEVER rigid IELTS/TOEFL exam templates.
    {
      pattern: 'On the surface, [person/group] might seem ___, but ___',
      purpose: 'Reveal a quieter truth underneath a first impression.',
      depth: 'core',
      example: 'On the surface, my father seems reserved, but he notices the moment anyone is having a rough week.',
    },
  ],
  subtleDistinctions: [
    // REQUIRED: 1 to 2 micro-comparisons isolating near-synonyms or tone boundaries relevant to THIS prompt.
    {
      left: 'close-knit',
      right: 'overbearing',
      sharedCore: 'Both describe families or people who are deeply involved in each other\'s lives.',
      difference: 'Close-knit implies mutual warmth and voluntary support; overbearing suggests control that leaves little breathing room.',
      leftExample: 'My cousins and I are close-knit enough to drop by unannounced on a Sunday.',
      rightExample: 'Her parents meant well, but their constant advice started to feel overbearing.',
    },
  ],
}
```

#### Strict Authoring & Build-Time Validation Invariants (CI Checks)

1. **Group Count & Specificity:** Every prompt MUST have `3 <= groups.length <= 4`. Group titles are checked against a deny-list of generic titles (`nouns`, `verbs`, `adjectives`, `adverbs`, `useful words`, `key vocabulary`, `positive`, `negative`, `expressions`, `phrases`, `general`).
2. **Item Budget & Mixed-POS Rule:** Total items per prompt = `16 to 22` (`4 to 6` items per group). Across a prompt's lexicon, at least **4 distinct `kind` values** must appear, including at least **4 collocations**, **2 phrasal verbs or idioms**, and a healthy blend of nouns, verbs, adjectives, and adverbs.
3. **Depth Calibration:** Roughly **50% to 60% `core`** (clear, high-utility expressions accessible to developing writers) and **40% to 50% `nuanced`** (evocative, emotionally exact, or stylistically sharp expressions). Neither tier may include archaic thesaurus filler (`aforementioned`, `plethora`, `myriad of`, `delve into`).
4. **Definition & General American Example Standard:** Every `definition` must be plain, non-circular English (<= 18 words, COBUILD-style functional clarity). Every `example` must be a natural, complete General American sentence (`color`, `neighborhood`, `favorite`, `apartment`, `mom`) directly echoing the prompt's human world, never an abstract textbook shell like *"This word means..."*.
5. **Sentence Patterns (2 to 3):** Must be genuinely productive frames that hold open space for the writer's own content (e.g., `"What changed between us was not one big argument, but..."`), never formulaic filler (`"In conclusion, it is undeniable that..."`).
6. **Subtle Distinctions (1 to 2):** Every prompt must include 1 to 2 crisp micro-contrasts tailored to its exact domain (e.g., `close-knit` vs. `overbearing` for family; `lonely` vs. `solitary` for living alone; `stubborn` vs. `resolute` for personality/challenges; `nostalgic` vs. `sentimental` for childhood memories; `frugal` vs. `stingy` for money habits; `firm` vs. `hostile` for complaint letters).
7. **Zero Em Dashes:** Automated regex check ensures `\u2014` never appears in any lexicon string.

### 1.4 Worked Gold-Standard Prompt Lexicons

#### Exemplar A: `c03-001` (*"Describe your family and the relationships between its members."*)

- **Group 1: Closeness & Affection (`親密さと愛情`)**
  - `close-knit` (`adjective`, `core`): Connected by strong loyalty, shared habits, and regular contact. *Example:* "We are a close-knit family, even though we live in three different time zones."
  - `carry quiet pride` (`collocation`, `nuanced`): Feel deep, understated admiration for someone without bragging loudly. *Example:* "My mother carries quiet pride in how patiently my brother built his bakery from scratch."
  - `confide in` (`phrasal-verb`, `core`): Trust someone enough to share private worries or honest feelings. *Example:* "When work overwhelms me, my younger sister is still the first person I confide in."
  - `unspoken warmth` (`collocation`, `nuanced`): Affection shown through small everyday actions rather than explicit words. *Example:* "In my dad's house, unspoken warmth looks like sliced fruit left quietly beside your desk."
  - `show up for (someone)` (`phrasal-verb`, `core`): Be reliably present when a person genuinely needs support. *Example:* "We do not talk every day, yet everyone shows up for one another when something really matters."
- **Group 2: Tension & Boundaries (`緊張と距離感`)**
  - `walk on eggshells` (`idiom`, `core`): Speak or act very carefully to avoid upsetting someone sensitive or unpredictable. *Example:* "During holidays, we used to walk on eggshells whenever money or politics came up."
  - `butt heads` (`idiom`, `core`): Disagree sharply because two people share strong wills or opposing habits. *Example:* "My father and I butt heads mostly because we inherited the exact same stubborn streak."
  - `keep the peace` (`collocation`, `core`): Stay calm or soften conflict so a gathering remains comfortable. *Example:* "My mom spent years trying to keep the peace between my grandfather and my uncle."
  - `unspoken rule` (`collocation`, `nuanced`): A shared expectation nobody states aloud, yet everyone quietly obeys. *Example:* "There was an unspoken rule in our kitchen that nobody brought up grades during dinner."
  - `draw a line` (`collocation`, `nuanced`): Establish a clear personal boundary about what you will or will not accept. *Example:* "Moving into my own apartment taught me how to draw a gentle line without starting a fight."
- **Group 3: Roles & Expectations (`役割と期待`)**
  - `peacemaker` (`noun`, `core`): The family member who calms arguments and bridges misunderstandings. *Example:* "As the middle child, I naturally slipped into the role of family peacemaker."
  - `live up to` (`phrasal-verb`, `core`): Match the standards or hopes that others hold for you. *Example:* "For a long time, I worried I could never live up to my older brother's steady career path."
  - `shoulder responsibility` (`collocation`, `nuanced`): Quietly take on a heavy duty or burden for the household. *Example:* "After my father retired early, my sister began to shoulder responsibility for our parents' medical appointments."
  - `tease affectionately` (`collocation`, `core`): Joke playfully with someone in a way that signals fondness rather than cruelty. *Example:* "My uncles still tease me affectionately about the summer I tried to cut my own hair."
  - `protective` (`adjective`, `core`): Quick to defend or look out for someone's safety and well-being. *Example:* "My grandfather could be fiercely protective, even when we insisted we were fine on our own."
- **Group 4: How Relationships Shift Over Time (`時間とともに変わる関係`)**
  - `grow apart` (`phrasal-verb`, `core`): Gradually become less emotionally close as lives take different paths. *Example:* "My cousins and I grew apart in our twenties, mostly from busy schedules rather than any disagreement."
  - `find a new footing` (`idiom`, `nuanced`): Discover a fresh, healthier way to relate after a major life change. *Example:* "Once I stopped needing my parents' permission for every decision, we found a new footing as adults."
  - `mellow out` (`phrasal-verb`, `core`): Become gentler, calmer, and less quick to judge with age. *Example:* "My dad has mellowed out considerably since retiring; he listens twice as much as he used to."
  - `bridge the gap` (`collocation`, `nuanced`): Overcome a generational, cultural, or emotional distance between people. *Example:* "Cooking my grandmother's recipes together helped bridge the gap between her world and mine."
- **Natural Sentence Patterns (3):**
  1. `On the surface, [my family / my brother] might seem ___, but in private ___` (*Reveal quiet depth beneath an outward habit.*)
  2. `Growing up, I used to see [person] as ___; only later did I realize ___` (*Trace how perspective matured over time.*)
  3. `Our affection rarely sounds like ___; instead, it shows up when ___` (*Anchor emotion in concrete lived behavior.*)
- **Subtle Distinctions (2):**
  1. **`close-knit` vs. `overbearing`**: Both describe deep family involvement. `close-knit` conveys mutual warmth and chosen loyalty; `overbearing` conveys smothering control that crowds out independence.
  2. **`distant` vs. `estranged`**: Both describe a lack of closeness. `distant` can mean quiet, polite, or simply out of touch (`"My uncle is a little distant, though kind"`); `estranged` signals a serious, lasting rupture where contact has effectively ended.

#### Exemplar B: `c12-017` (*"Write to your landlord about a problem or repair request."*)

This second exemplar illustrates how the exact same schema adapts effortlessly from intimate reflection to practical correspondence without changing data shape:

- **Group 1: Naming the Problem Clearly (`問題を明確に伝える`)**: `persistent leak` (`collocation`, `core`), `wear and tear` (`noun`, `core`), `malfunction` (`verb`, `nuanced`), `water damage` (`collocation`, `core`), `noticeably worse` (`collocation`, `core`).
- **Group 2: Urgency, Safety & Impact (`緊急性・安全・影響`)**: `pose a safety hazard` (`collocation`, `nuanced`), `render (something) unusable` (`collocation`, `nuanced`), `prompt attention` (`collocation`, `core`), `prevent further damage` (`collocation`, `core`), `disrupt daily use` (`collocation`, `nuanced`).
- **Group 3: Requesting Action & Access (`対応と立ち入りの調整`)**: `schedule a repair` (`collocation`, `core`), `grant access` (`collocation`, `nuanced`), `written notice` (`collocation`, `core`), `follow up on` (`phrasal-verb`, `core`), `work around (a schedule)` (`phrasal-verb`, `core`).
- **Group 4: Polite Follow-Through (`丁寧なやり取りの維持`)**: `in writing` (`collocation`, `core`), `at your earliest convenience` (`collocation`, `core`), `keep a record of` (`collocation`, `core`), `appreciate your prompt response` (`collocation`, `core`).
- **Natural Sentence Patterns (2):**
  1. `I am writing to report [issue] in [location], which I first noticed on [date].`
  2. `To prevent [secondary damage/risk], could we arrange for a technician to inspect it by [day]?`
- **Subtle Distinctions (2):**
  1. **`urgent` vs. `inconvenient`**: `urgent` applies to active leaks, broken locks, heat failure, or electrical hazards requiring rapid repair; `inconvenient` fits minor wear (a squeaky closet hinge) where flexible scheduling is reasonable.
  2. **`firm` vs. `hostile`**: `firm` states dates, facts, and lease expectations calmly (`"Please confirm a repair date by Friday"`); `hostile` uses accusation or sarcasm, which often slows cooperation and weakens your written record.

### 1.5 Non-Intrusive Lexicon Drawer UX (Anti-Dictionary-Dump Design)

Grounded in Chandler & Sweller's (1992) split-attention research and Peter Elbow's (1973) separation of drafting and searching:

- **Closed Until Needed:** The Lexicon lives inside the collapsible Right-Hand Support Rail (`Lexicon` tab). When the writer opens a prompt, the writing sheet has full visual priority.
- **Depth Filtering Without Jargon:** Compact top pills let the writer toggle `All` | `Core` | `Nuanced` (avoiding intimidating CEFR labels like `C2` while gently adapting lexical reach).
- **Scannable, Layered Cards:** Each thematic group displays its title and 4 to 6 expression chips/rows. Clicking a row expands its plain-English definition, General American contextual example, and optional usage note (keeping the collapsed rail clean and uncrowded; one "Expand all" toggle supports browsing).
- **Subtle Distinctions Card at Bottom of Drawer:** Styled as a calm two-column contrast card (`close-knit` | `overbearing`) with muted divider hairlines rather than loud warning badges.
- **Zero Disruptive Auto-Injection:** Clicking a subtle `Copy` icon copies the phrase cleanly, OR clicking `Pin` tucks up to 5 chosen expressions into a tiny quiet **"Words in Mind"** whisper bar directly above the editor (preventing split-attention tab-flipping while letting the writer weave phrases into their own syntax naturally rather than jamming raw strings into mid-sentence!).

---

## 2. Multi-Depth, Non-Formulaic Sample Response Guidelines (Requirement #4)

### 2.1 Pedagogical Rationale: Scaffolding Without the "Template Trap"

Ken Hyland (*Second Language Writing*, Cambridge University Press, 2003, 2nd ed. 2019; *Genre and Second Language Writing*, University of Michigan Press, 2004) argues that authentic model texts demystify communicative choices for L2 writers, yet warns sharply against the **"template trap"** where a single idealized model becomes a rigid fill-in-the-blank script. Hyland's explicit remedy is **exposure to variation** combined with **purpose-over-pattern commentary**: learners must see *multiple* valid realizations of the same communicative prompt and notice *why* each writer made specific structural, rhythmic, and lexical choices.

Similarly, Roz Ivanič and David Camps (*Journal of Second Language Writing*, 2001, 10(1-2), 3-33) and Paul Kei Matsuda and Christine M. Tardy (*English for Specific Purposes*, 2007, 26(2), 235-249) establish that **voice** is not an optional decorative flourish; every text projects an authorial identity through syntax, vocabulary, stance, and rhythm. Showing only one "model answer" secretly teaches L2 writers that good English has only one personality. Showing **2 to 3 genuinely distinct human voices at progressive depths** teaches the opposite truth: clear, moving English belongs to many temperaments.

### 2.2 The Three Depth Bands: Strict Editorial Standards & Anti-Patterns

Every prompt provides **2 to 3 sample responses** spanning progressive craft depth (typically all 3 bands for flagship/core prompts; at minimum 2 contrasting bands such as `Foundational` + `Developing` or `Developing` + `Advanced` across all ~250 prompts, with a project target of 3 samples on the primary reflective, narrative, opinion, and correspondence prompts):

| Depth Band | Editorial Standard (What It MUST Be) | Word Target | Strict Anti-Patterns (REJECT in Review) |
| :--- | :--- | :--- | :--- |
| **Foundational** (`foundational`) | Dignified, perceptive adult thought expressed through clear, everyday vocabulary, crisp clause boundaries, and clean paragraphing. Uses core collocations naturally (`close-knit`, `keep the peace`). Has a real point of view and at least one concrete detail. | ~110-165 words (2-3 short paragraphs) | Childish or patronizing simplicity (*"My family has four people. My father is tall. We eat dinner together. I love my family very much."*). Artificial textbook dialogue tone. Fragmented subject-verb-object monotony. |
| **Developing** (`developing`) | Greater concrete specificity (names a habit, object, sound, or moment), natural phrasal verbs and idiomatic phrasing (`walk on eggshells`, `mellow out`), deliberate sentence-length variation (mixing brief punchy sentences with longer reflective ones), and a subtle shift or realization across paragraphs. | ~160-235 words (3 paragraphs) | Cramming in 10 idioms per paragraph so it reads like an idiom worksheet. Generic five-paragraph essay transitions (*"Firstly... Secondly... In conclusion..."*). |
| **Advanced** (`advanced`) | Emotional, sensory, or intellectual precision; structural subtlety (e.g., an opening image that returns transformed at the close, or an unresolved human tension held with grace); fresh figurative restraint; unmistakable personal voice and ear for prose cadence. | ~195-290 words (3-4 paragraphs) | Bloated Latinate thesaurus words (*"my familial unit exemplifies an intricate tapestry of multifaceted bonds"*). LLM excess vocabulary (Kobak et al., 2025: *delve, tapestry, testament, underscores, pivotal*). Overwrought 500-word melodrama. |

### 2.3 Style Pluralism Matrix: Dual-Tagging Every Sample

Every sample carries **both** a `depth` tag AND a **stylistic angle** tag drawn from a clean, reader-friendly 10-angle palette:

1. `Personal & Warm` (affectionate, grounded in everyday intimacy and gratitude)
2. `Quietly Humorous` (self-aware wit, affectionate irony, lively domestic or social observation)
3. `Sensory & Descriptive` (anchored in light, sound, texture, smell, and physical atmosphere)
4. `Reflective` (traces change over time, memory, nuance, and quiet self-discovery)
5. `Analytical` (unpacks causes, trade-offs, patterns, and concrete real-world evidence)
6. `Philosophical` (probes assumptions, draws careful distinctions, embraces productive uncertainty)
7. `Narrative` (scene-driven storytelling with momentum, dialogue or action beats, and a turning point)
8. `Practical & Direct` (clear, respectful, well-structured real-world communication focused on action)
9. `Wry & Observational` (sharp, slightly detached social eye noticing small telling contradictions)
10. `Candid & Grounded` (unvarnished honesty about ambivalence, difficulty, or imperfect progress)

**Style Pluralism Rule:** Within any single prompt, NO two sample responses may share the same `angle` tag, and NO two samples may share the same opening move or biographical premise. On opinion or hypothetical prompts (`c10`, `c11`, philosophical prompts), the samples must also represent **distinct substantive positions or tensions** so learners never feel steered toward a single "approved opinion".

### 2.4 Sample Response Data Schema

```js
const SampleResponseSchema = {
  id: 'c03-001-s1',
  depth: 'foundational',          // 'foundational' | 'developing' | 'advanced'
  angle: 'Personal & Warm',       // One of the 10 controlled stylistic angles
  title: 'Love Shown Through Small Habits',
  paragraphs: [
    '...',
    '...',
  ],
  craftNotes: [
    // 2 to 3 brief craft observations teaching transferable technique (NEVER "memorize this sentence")
    'Opens by contrasting quiet speech with everyday actions, giving the short piece an immediate focal idea.',
    'Anchors affection in two specific habits (extra groceries, late-night text check-ins) instead of repeating "we love each other".',
  ],
  lexiconHighlights: ['close-knit', 'show up for', 'unspoken warmth'],
}
```

### 2.5 Full Publication-Grade 3-Sample Worked Exemplar (`c03-001`)

**Prompt (`c03-001`):** *"Describe your family and the relationships between its members."*

#### Sample 1 - `Foundational` | `Personal & Warm` (*"Quiet Care in an Ordinary Week"*) - 141 words
> My family is small, just my parents, my younger brother, and me, and none of us are very loud about our feelings. We rarely give big speeches or say sentimental things at the dinner table. Still, we are a close-knit group in quieter ways.
>
> My mother shows care through food. Whenever I visit, she sends me home with labeled containers of soup and an extra bag of fruit I did not ask for. My father talks less, yet he always checks my tires before a long drive and texts me to make sure I arrived safely. My brother and I used to argue over everything as teenagers, especially who had to wash the dishes. Now he is the person I call first when I need honest advice. We are not a dramatic family, but we reliably show up for one another.

- **Craft Notes:**
  - *Dignified accessibility:* Uses clear, everyday General American vocabulary and crisp sentences while expressing a mature adult observation about understated affection.
  - *Concrete proof over abstract claims:* Replaces vague praise ("my parents are very kind") with three vivid habits (labeled soup, checking tires, calling a brother for advice).

#### Sample 2 - `Developing` | `Quietly Humorous` (*"A Loud Kitchen and a Firm Treaty"*) - 178 words
> If you walked into my family's kitchen on a Sunday afternoon, you might assume an argument was halfway through. In reality, that is just our normal volume when five people try to cook one meal in a room built for two. My parents and my two sisters all have strong opinions about garlic, timing, and the proper way to load a dishwasher, so we butt heads constantly over tiny details.
>
> Over the years, everyone fell into a predictable role. My older sister runs the stove like an impatient head chef, my dad offers commentary from the doorway without picking up a knife, and my mom plays peacemaker by quietly handing everyone a glass of iced tea. For a long time, I used to walk on eggshells when the teasing got sharp, taking every joke too personally. Moving out changed that. Once I got some breathing room, I realized the teasing was actually our clumsy version of affection. We still talk over each other and debate nonsense for an hour, but underneath the noise, nobody stays angry past dessert.

- **Craft Notes:**
  - *Immediate scene entry:* Drops the reader straight into a Sunday kitchen instead of opening with "There are five people in my family."
  - *Natural phraseology & rhythmic lift:* Integrates `butt heads`, `peacemaker`, and `walk on eggshells` organically, balancing lively lists with a short turning sentence ("Moving out changed that.").

#### Sample 3 - `Advanced` | `Reflective` (*"Learning Each Other Again as Adults"*) - 221 words
> Families rarely stay the shape they were in childhood, though it took me until my late twenties to accept that. Growing up, I imagined my parents as fixed figures: my father steady and impenetrable, my mother endlessly patient, holding the household together without ever seeming tired. Between my brother and me sat a polite distance that neither of us quite knew how to cross. We were never estranged, only busy becoming very different people under the same roof.
>
> What shifted our relationships was not a single dramatic conversation, but a series of small, ordinary fractures: my father's knee surgery, my brother's sudden move abroad, and the quiet year my mother finally admitted she hated hosting big holiday dinners. Seeing my parents as finite, slightly fallible adults felt unsettling at first. Yet that honesty stripped away the unspoken rules that used to keep our conversations shallow.
>
> Today, we relate on much more equal footing. My father has mellowed out enough to ask for help without disguising it as a favor, and my brother and I trade voice memos every Sunday night that wander from rent prices to old memories we remember differently. We are still imperfect at saying what we mean directly, but we have traded the neat roles of childhood for something looser, more candid, and far easier to breathe inside.

- **Craft Notes:**
  - *Structural arc without formula:* Moves chronologically and emotionally from static childhood roles, through ordinary fractures, to adult reciprocity.
  - *Restraint over thesaurus bloat:* Achieves depth through exact, human word choices (`finite`, `unspoken rules`, `equal footing`, `easier to breathe inside`) rather than inflated Latinate abstractions.

### 2.6 Practical Correspondence Scaffolding (`c12-013` through `c12-021`)

For the 9 formal and practical letter prompts in Category `c12`, expressive craft includes **pragmatic clarity, proportional tone, and courteous firmness**. Alongside 2 to 3 contrasting sample responses, each practical letter prompt includes an optional, toggleable **Reusable Structure & Tone Guide** (`correspondenceGuide`) explaining *why* each move works (respecting Hyland's purpose-over-pattern rule rather than handing over a robotic copy-paste form letter).

#### Complete Map of Practical Correspondence Prompts (`c12-013`..`c12-021`)

| Prompt ID | Real-World Task | Reader & Power Dynamic | Calibrated Tone | Core Moves | Common L2 Pitfall to Avoid |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `c12-013` | Job-application letter | Hiring manager (busy peer/decision-maker) | Confident, grounded, specific | Role + hook -> 2 concrete evidence stories -> fit with team -> clean call to interview | Repeating the entire resume verbatim or opening with stiff Victorian phrasing (*"I am writing to humbly apply"*). |
| `c12-014` | Complaint letter to a company | Customer support / resolution specialist | Calm, factual, firm | Order/date + problem -> brief impact -> clear requested remedy -> reasonable deadline | Venting anger or sarcasm, or forgetting to state the exact outcome wanted (refund, replacement, credit). |
| `c12-015` | Thank-you letter to a professor or teacher | Educator / mentor | Warm, respectful, concrete | Direct thanks -> 1 specific class moment or advice that stuck -> how you still use it -> warm closing | Generic flattery (*"You are the best teacher in the world"*) with zero specific detail. |
| `c12-016` | Letter of recommendation | Admissions or hiring committee | Credible, specific, authoritative | How you know them + capacity -> 2 observable strengths backed by brief examples -> clear endorsement -> contact offer | Empty superlatives (*"hardworking, smart, nice"*) without behavioral evidence. |
| `c12-017` | Landlord repair request | Landlord or property manager | Courteous, documented, firm | Unit + exact issue + date noticed -> safety/damage impact -> repair request + access windows -> polite confirmation request | Over-apologizing (*"So sorry to bother you"*) for a legitimate habitability issue, or omitting photos/dates. |
| `c12-018` | Business product/service inquiry | Small business or vendor | Crisp, polite, easy to answer | Brief context -> 2-3 numbered/bulleted specific questions (availability, price, timeline) -> simple reply prompt | Writing a long backstory before asking whether the item is actually in stock. |
| `c12-019` | Letter to a government official | City councilor / local representative | Civic, constructive, grounded | Local resident identity + specific issue -> concrete lived impact on neighborhood -> 1-2 realistic requests -> request for update | Broad ideological rants disconnected from the official's actual local jurisdiction. |
| `c12-020` | Meeting or appointment request | Colleague, advisor, or client | Considerate, concise, organized | Clear purpose in line 1 -> estimated duration + 2-3 proposed time slots (with time zone) -> easy opt-out/alternative | Asking *"Are you free sometime next week?"* without stating purpose, duration, or concrete options. |
| `c12-021` | Subscription cancellation | Billing/account team | Direct, polite, unmistakable | Account info + explicit cancellation request + effective date -> brief optional reason -> request for written confirmation & no further billing | Hedging the request (*"I was thinking maybe I might pause..."*) so billing keeps renewing. |

#### Reusable Structure & Tone Guide Schema + Worked Exemplar (`c12-017` Landlord Repair Request)

```js
const CorrespondenceGuideSchema = {
  promptId: 'c12-017',
  audience: 'Landlord or property manager (business relationship governed by a lease)',
  toneSpectrum: {
    aimFor: 'Calm, factual, courteous, and easy to act on (creating a clear paper trail).',
    avoid: 'Over-apologizing for normal maintenance duties, or escalating into anger before giving a fair chance to fix the issue.',
  },
  subjectLineExamples: [
    'Repair Request: Kitchen Sink Leak - Apt. 4B',
    'Maintenance Needed: Heating Not Working in Apt. 204 (Noticed Nov 12)',
  ],
  moves: [
    {
      step: 1,
      move: 'Identify unit & state the issue in sentence one',
      why: 'Busy managers triage maintenance by address and urgency immediately.',
      exampleOpener: 'I am writing to report a steady leak under the kitchen sink in Apartment 4B, which I first noticed yesterday evening.',
    },
    {
      step: 2,
      move: 'State concrete impact & any temporary step you took',
      why: 'Shows urgency objectively and demonstrates you are protecting the property.',
      exampleOpener: 'I placed a bucket underneath and turned off the local valve as far as it goes, but water is still dripping onto the cabinet floor.',
    },
    {
      step: 3,
      move: 'Propose clear repair timing & entry permission',
      why: 'Removes back-and-forth scheduling delays.',
      exampleOpener: 'Could we schedule a plumber within the next two days? I am home after 3:00 p.m. on Tuesday and Thursday, or you may enter with a spare key if you let me know in advance.',
    },
    {
      step: 4,
      move: 'Close politely with a written confirmation nudge',
      why: 'Keeps goodwill intact while creating a dated record.',
      exampleOpener: 'Thank you for your help. Please reply to confirm when someone will be able to take a look.',
    },
  ],
  salutationAndSignoff: {
    openings: ['Dear Ms. Alvarez,', 'Hello David, (if you already correspond by first name)'],
    closings: ['Best regards,', 'Thank you,', 'Sincerely,'],
  },
}
```

### 2.7 Samples Drawer UX: Spoiler-Guarded Inspiration

Reading a polished sample before thinking can prematurely anchor a writer's ideas (producing unconscious paraphrasing instead of original reflection). The `Samples` tab in the Support Rail mitigates this calmly:

1. **Gentle Framing Whisper:** Top micro-copy reads *"Tip: Jot a few of your own thoughts first, or open one angle below to see how another writer approached this prompt."*
2. **Collapsed Preview Cards by Default:** Each sample displays ONLY its **Depth badge** (`Foundational` / `Developing` / `Advanced`), **Stylistic Angle badge** (`Quietly Humorous`), editorial title, and word count until clicked.
3. **One-Sample Focus & Craft Notes Toggle:** Expanding a sample reveals clean serif prose; beneath it sits an optional collapsed `"What makes this work?"` drawer revealing the 2 to 3 Craft Notes and subtle dotted underlines (toggleable) for any expressions shared with the prompt's Lexicon.
4. **No Copy-to-Editor Button:** Learners can read, compare angles, and study craft, but there is deliberately no button that dumps sample prose into their draft textarea.

---

## 3. Tailored Planning Worksheet Cognitive Archetypes (Requirement #5)

### 3.1 Cognitive Foundations: Offloading Working Memory & Knowledge Transforming

Why do capable L2 speakers frequently write flat, predictable first drafts? Two foundational cognitive models explain the mechanism:

- **Recursive Processes Under Working-Memory Bottleneck (Flower & Hayes, 1981; Kellogg, 1996):** Linda Flower and John R. Hayes (*College Composition and Communication*, 1981, 32(4), 365-387) showed that writing recursively coordinates **Planning** (generating, organizing, goal-setting), **Translating** (putting thoughts into English prose), and **Reviewing**. Ronald T. Kellogg (*"A model of working memory in writing"*, in Levy & Ransdell, *The Science of Writing*, Lawrence Erlbaum Associates, 1996, pp. 57-72) demonstrated that all three processes compete for the brain's strictly limited central executive and phonological loop. For an L2 writer, **Translating** into English already consumes heavy working memory; trying to *invent deep ideas* and *formulate idiomatic English sentences* simultaneously overloads the system, causing the writer to fall back on safe clichés and shallow generalities.
- **Moving From Knowledge Telling to Knowledge Transforming (Bereiter & Scardamalia, 1987):** In *The Psychology of Written Composition* (1987), Carl Bereiter and Marlene Scardamalia distinguished novice **Knowledge Telling** (treating a prompt as a cue to dump whatever facts sit on top of memory in conversational order) from mature **Knowledge Transforming** (actively engaging both a *Content Space* of ideas/truths and a *Rhetorical Space* of audience, tension, and structure so that writing reshapes and deepens the writer's own understanding).

A **Tailored Planning Worksheet** works because it separates *thinking* from *English sentence formulation* for 2 to 3 minutes. Short bullet fragments (even half-English, half-notes) offload idea generation out of working memory and guide the writer past first-thought Knowledge Telling into genuine Knowledge Transforming.

### 3.2 The Six Cognitive Archetypes & Prompt Library Mapping

Every prompt in Artico's ~250-prompt library is assigned one of **6 distinct cognitive archetypes** matched to its psychological task (with per-prompt assignment rather than blind category-only assignment, because categories contain diverse rhetorical moves):

| # | Archetype ID & Name | 4-Step Cognitive Sequence | Primary Category Coverage (with Per-Prompt Overrides) |
| :--- | :--- | :--- | :--- |
| **1** | `reflection` - **Personal Reflection & Growth** | 1. Recall a concrete moment -> 2. Name the layered feelings -> 3. Notice what changed over time -> 4. Find one honest realization | `c01` Self-reflection, `c02` Habits/life, `c03` Family/friends, `c04` Memories/milestones, `c07` Emotions/well-being (personal), `c08` Work/learning/future |
| **2** | `sensory` - **Sensory & Scene Observation** | 1. Anchor 3 senses -> 2. Capture one unexpected small detail -> 3. Choose a mood/angle -> 4. Craft the opening image | `c14` Descriptive exercises, `c05` Home/places/travel, `c06` Food & drink, `c02-001` morning routine, `c07-012` present-moment awareness |
| **3** | `opinion` - **Opinion & Nuanced Position** | 1. Clarify your actual stance -> 2. Concrete real-world example -> 3. Strongest counter-perspective -> 4. Where you remain uncertain | `c10` Opinions & social questions, `c11` Dating & relationship opinions, `c09` Media/technology critiques, `c08-008` cultural attitudes to money |
| **4** | `philosophical` - **Philosophical & Hypothetical Inquiry** | 1. Question a hidden assumption -> 2. Draw a key distinction -> 3. Trace an unexpected consequence -> 4. State your own tentative view | `c07-001` meaning of happiness, `c04-024` younger self visit, `c08-009` lottery hypothetical, `c13-006`/`c13-007` moral dilemmas, expanded philosophical prompts |
| **5** | `correspondence` - **Practical & Personal Correspondence** | 1. Recipient & relationship -> 2. Core purpose in one line -> 3. Essential facts/requests -> 4. Desired tone & closing | `c12-001`..`c12-012` Personal letters & `c12-013`..`c12-021` Formal/practical letters (customized per prompt for personal warmth vs. civic/professional precision) |
| **6** | `fiction` - **Fiction & Creative Scene** | 1. Character desire + flaw -> 2. Sensory setting -> 3. Spark of tension/change -> 4. Opening beat & ending image | `c13` Creative writing prompts (`c13-001` ghost POV, `c13-002` flying, `c13-004` wedding invite, `c13-016` dual-POV collision, `c13-017` object story) |

### 3.3 Prompt-Customized Worksheet Data Schema & Anti-Generic Rule

**Non-Negotiable Authoring Rule:** The 6 archetypes define the *underlying cognitive architecture*, NEVER reusable boilerplate labels. Every individual prompt customizes the actual 4 questions, hints, and placeholders inside its worksheet specifically to THAT prompt.

```js
const PromptWorksheetSchema = {
  promptId: 'c10-001',
  archetype: 'opinion',           // 'reflection' | 'sensory' | 'opinion' | 'philosophical' | 'correspondence' | 'fiction'
  archetypeLabel: 'Opinion & Nuanced Position',
  jaArchetypeLabel: '意見と多角的な視点',
  estimatedMinutes: 3,
  steps: [
    // ALWAYS 4 prompt-specific steps mapping 1-to-1 to the archetype's 4 cognitive moves
    {
      id: 'step-1',
      cognitiveMove: 'Clarify your actual stance',
      question: 'Beyond "we should do more," which single lever matters most to you on climate change (policy, grid energy, local transit, corporate rules, or daily habits)?',
      jaQuestion: '「もっと対策すべき」を超えて、気候変動で最も重要だと思う具体的な軸は何ですか？',
      placeholder: 'e.g., Clean public transit and building standards matter more than guilting individuals over plastic straws...',
    },
  ],
}
```

### 3.4 Six Complete Prompt-Customized Worked Worksheets (Real Artico Prompt IDs)

#### Archetype 1: *Personal Reflection & Growth* -> `c04-001` (*"Write about a memorable day or a major moment in your life. What made it stand out?"*)
1. **Recall a concrete moment:** Which exact hour or ten-minute scene inside that day still plays back clearly in your head? *(Placeholder: "Waiting outside the station in a borrowed coat while the rain drummed on the awning...")*
2. **Name the layered feelings:** What two emotions showed up together that day, even if they seemed to contradict each other? *(Placeholder: "Relief that the exam was over, mixed with a strange emptiness...")*
3. **Notice what changed over time:** Looking back now, what part of that day matters differently than it did in the moment? *(Placeholder: "At the time I cared about the result; now I remember who drove me home...")*
4. **Find one honest realization:** In one plain sentence, what did that day quietly teach you about yourself or other people? *(Placeholder: "I realized courage usually feels awkward rather than heroic.")*

#### Archetype 2: *Sensory & Scene Observation* -> `c14-001` (*"Choose an everyday object and describe it in detail..."*)
1. **Anchor 3 senses:** Name your chosen object, then jot one exact detail each for sight/light, touch/weight, and sound or smell. *(Placeholder: "Ceramic mug: hairline glaze cracks, warm rough ring at the bottom, faint roasted smell...")*
2. **Capture one unexpected small detail:** What tiny wear mark, flaw, or quirk would someone miss if they only glanced at it for two seconds? *(Placeholder: "A tiny chip on the rim right where my thumb always rests...")*
3. **Choose a mood or angle:** Does this object feel comforting, worn-out, comical, stubborn, or quietly nostalgic? *(Placeholder: "Quietly loyal, like a colleague who never asks for credit...")*
4. **Craft the opening image:** Draft one concrete first sentence that lets the reader see or touch the object before naming its history. *(Placeholder: "Every morning at six, the chipped blue mug warms my palms before I am awake enough to speak.")*

#### Archetype 3: *Opinion & Nuanced Position* -> `c10-001` (*"What do you think should be done about climate change? Explain your view and what actions you consider useful."*)
1. **Clarify your actual stance:** Beyond "everyone should care," what specific level of action (infrastructure, regulation, research, local cities, or personal shifts) do you think deserves top priority? *(Placeholder: "Making clean electricity and rail the default convenient choice, not a luxury...")*
2. **Concrete real-world example:** Name one specific place, policy, technology, or everyday habit you have actually seen work (or fail). *(Placeholder: "When our town added sheltered bike lanes and frequent buses, commuters switched without lectures...")*
3. **Strongest counter-perspective:** What is the most reasonable concern someone who disagrees with your priority might raise (cost, jobs, fairness across countries, speed)? *(Placeholder: "Working families cannot absorb sudden fuel or heating hikes without real transition support...")*
4. **Where you remain uncertain:** Which piece of the climate debate still feels genuinely complicated or unresolved to you? *(Placeholder: "How fast heavy industry can decarbonize without widening inequality...")*

#### Archetype 4: *Philosophical & Hypothetical Inquiry* -> `c07-001` (*"Describe how happiness feels to you. What makes you smile, and what does happiness mean in your life?"*)
1. **Question a hidden assumption:** What common cultural picture of "happiness" (constant cheerfulness, big milestones, luxury) does NOT actually match your lived experience? *(Placeholder: "The idea that happiness is loud excitement you can photograph...")*
2. **Draw a key distinction:** How would you separate two closely linked states, such as *happiness vs. relief*, *pleasure vs. contentment*, or *joy vs. peace*? *(Placeholder: "Pleasure fades the minute the cake is gone; contentment lingers into Tuesday morning...")*
3. **Trace an unexpected consequence:** If you chased happiness directly every day, what unintended side effect might follow? *(Placeholder: "Monitoring my mood every hour actually makes ordinary moments feel like a test...")*
4. **State your own tentative view:** What provisional, honest definition of happiness fits your life right now, knowing it might evolve? *(Placeholder: "For me right now, happiness is feeling unhurried in good company, or absorbed in honest work.")*

#### Archetype 5: *Practical & Personal Correspondence* -> `c12-017` (*"Write to your landlord about a problem or repair request."*)
1. **Recipient & relationship:** Who are you writing to (individual landlord vs. management office), and how formal or cordial is your usual history? *(Placeholder: "Ms. Park at Oakview Management; polite, businesslike email history...")*
2. **Core purpose in one line:** State the exact problem, apartment/unit, and date noticed in a single crisp line. *(Placeholder: "Unit 3C bathroom exhaust fan stopped working on Oct 14 and moisture is building up...")*
3. **Essential facts & requests:** List 2 to 3 concrete details (photos attached, temporary steps taken, preferred repair window, entry permission). *(Placeholder: "Photos attached; home Mon/Wed mornings; okay to enter with 24h notice...")*
4. **Desired tone & closing:** What impression do you want left after they close your email (cooperative yet documented), and what exact next step should they confirm? *(Placeholder: "Warm and reasonable, asking them to reply with a technician date by Thursday.")*

#### Archetype 6: *Fiction & Creative Scene* -> `c13-001` (*"Tell a ghost story from the ghost's point of view."*)
1. **Character desire + flaw:** What small, stubborn thing does your ghost still want, and what blind spot or quirk gets in their way? *(Placeholder: "Wants the new tenants to stop putting wet mugs on the oak table; too shy to actually scare anyone...")*
2. **Sensory setting:** Anchor the room or hour where the scene unfolds: what sounds, light, or temperatures can a ghost notice that living people ignore? *(Placeholder: "2:00 a.m. radiator ticks, cold blue Wi-Fi router glow, smell of burnt toast...")*
3. **Spark of tension or change:** What happens tonight that breaks the ghost's usual quiet routine? *(Placeholder: "The tenant's seven-year-old daughter looks directly at the hallway mirror and says hello...")*
4. **Opening beat & ending image:** What small action opens the scene, and what lingering image could close it? *(Placeholder: "Open: trying for the tenth time to straighten a crooked picture frame. End: a coaster quietly slid under a mug.")*

### 3.5 Worksheet Interaction & Split-Attention Prevention

- **Zero Friction, Always Optional:** Every worksheet field is optional; writers who prefer jumping straight to the blank sheet can ignore the `Worksheet` tab completely.
- **Persistent Local Scratchpad:** Inputs autosave locally per prompt under `artico.web.writing.worksheet.v1.<promptId>`.
- **"Pin Notes Above Draft" Toggle:** Once a learner jots 2 to 4 bullet notes in the Worksheet drawer, a single calm button (`Pin notes above draft`) collapses the right-hand Support Rail and renders a quiet, low-contrast 2-to-3-line summary strip right above the textarea. This directly satisfies Chandler & Sweller's (1992) spatial integration principle: the writer keeps their own planning sparks in peripheral sight while dedicating 100% of their writing column to formulation.

---

## 4. Distraction-Free Writing Workspace & Calm Editorial UX (Requirement #6)

### 4.1 Research Synthesis: Calm Editorial Studios & Ergonomic Typography

Benchmarking revered calm writing applications (**iA Writer**, **Ulysses**, **Bear**, **Substack**, **Medium**, and **Notion**) alongside empirical reading-ergonomics and cognitive-load scholarship yields five non-negotiable workspace principles:

1. **Constrained Optimal Measure (Bringhurst; WCAG 2.1 SC 1.4.8):** In *The Elements of Typographic Style*, Robert Bringhurst establishes **45 to 75 characters per line** (with **66 characters** as the ideal measure) for comfortable single-column prose; WCAG 2.1 Success Criterion 1.4.8 (*Visual Presentation*, Level AAA) likewise sets **<= 80 characters per line** and forbids full justification (which creates visual "rivers" that disrupt eye tracking). Full-bleed textareas stretching across 1440px monitors cause eye-tracking fatigue during the return sweep. Artico constrains the writing column to **`max-width: 68ch`** (~660-700px) with generous surrounding quiet paper margins.
2. **Generous Vertical Rhythm (`line-height: 1.85`):** WCAG 2.1 SC 1.4.8 specifies a minimum line spacing of `1.5`. Artico's existing `writing-studio.css` already chose `line-height: 1.85`, which excels for L2 writers who pause mid-sentence to re-read clause structure and check collocations. Paragraph breathing room and `17px-18px` body sizing give the textarea the feel of fine book paper rather than a cramped form input.
3. **Invisible Chrome & Progressive Disclosure (Sweller, 1988; Chandler & Sweller, 1992; Medium/Substack/iA Writer):** Extraneous cognitive load spikes when prompt lists, vocabulary glossaries, model essays, planning boxes, and diagnostics compete on screen simultaneously. Artico enforces **strict single-drawer disclosure**: the Right-Hand Support Rail renders **at most one panel** (`Lexicon` | `Samples` | `Worksheet` | `Craft Check`) and starts **collapsed** when a user enters the writing sheet, leaving the prompt and blank page calm and uninterrupted.
4. **Typography as Calm Focus Tool (iA Writer & Artico Font Assets):** Artico's `index.html` *already loads* three superb editorial typefaces at zero additional network cost:
   - **`Literata`** (optical size `7..72`, Google's variable book serif engineered specifically for long-form digital reading and writing) -> **Default Writing Canvas Serif**.
   - **`Newsreader`** (optical size `6..72`, Artico's editorial display serif) -> **Literary Serif option**.
   - **`Lexend`** (humanist sans-serif designed to reduce visual crowding and improve reading fluency) -> **Calm Sans option** (with `Hanken Grotesk` fallback and `Noto Sans JP` for bilingual chrome).
   A subtle 3-pill font toggle (`Serif` | `Book` | `Sans`) in the quiet editor preferences lets writers choose their preferred reading comfort without cluttering the interface with a Microsoft Word toolbar.
5. **Strict Separation of Drafting and Revising (Elbow, 1973, 1981):** Just as Medium and Substack isolate publishing controls behind an intentional action, Artico keeps `Craft Check` strictly on-demand inside the Support Rail. While the writer is drafting, there are **zero live warning badges, zero flashing counters, zero countdown clocks** (timers exist only inside optional Free-Writing Sprint mode), and **zero inline red squiggles generated by Artico**.

### 4.2 Design Tokens & Quiet Editorial Surface Palette

Building harmoniously on Artico's existing `#fbfaf7` warm paper theme (`index.html`) and calm slate-blue editorial ink (`src/web/writing-studio.css` and `src/web/academic/academic.css`):

```css
/* Proposed custom properties scoped under .ws2-studio */
.ws2-studio {
  --ws-paper-outer: #fbfaf7;        /* Warm book-paper ambient canvas */
  --ws-paper-sheet: #fffefc;        /* Crisp warm writing sheet */
  --ws-paper-subtle: #f4f2ec;       /* Support Rail & calm callout surface */
  --ws-border-quiet: #e3e0d6;       /* Hairline editorial border */
  --ws-border-focus: #6b88b8;       /* Gentle slate-blue focus ring */
  --ws-ink-heading: #1c2a3e;        /* Deep slate ink for prompt titles */
  --ws-ink-prose: #223044;          /* Comfortable high-contrast body ink (~12:1 on paper) */
  --ws-ink-muted: #64748b;          /* Quiet metadata, word count, autosave whisper */
  --ws-accent: #395c94;             /* Calm editorial cobalt for active tab & links */
  --ws-accent-soft: #edf3fc;        /* Soft highlight for selected item / core badge */
  --ws-nuanced-bg: #f5efe6;         /* Warm parchment badge for 'nuanced' depth */
  --ws-nuanced-ink: #6d4c2f;
  --ws-measure: 68ch;               /* Bringhurst optimal single-column measure */
  --ws-leading: 1.85;               /* Generous L2 drafting & revision line-height */
  --ws-font-editorial: 'Literata', Georgia, serif;
  --ws-font-literary: 'Newsreader', Georgia, serif;
  --ws-font-sans: 'Lexend', 'Hanken Grotesk', system-ui, sans-serif;
}
```

### 4.3 Responsive Layout State Machine (Desktop, Focus Mode, Tablet, Mobile)

#### State A: Desktop Writing Workspace (`>= 1100px`) - Support Rail Collapsed (Default)

```text
+---------------------------------------------------------------------------------------------------+
| <- Writing Hub    [ Prompts Drawer (toggle) ]       [ Focus Mode ]   [ Lexicon | Samples | Plan | Craft ] |
+-----------------------+---------------------------------------------------------------------------+
| PROMPTS (collapsible) |                                                                           |
| [ Category Select   ] |                   Category: Family & Relationships   01 / 18              |
| [ Search ~250...    ] |                                                                           |
|                       |       Describe your family and the relationships between its members.     |
| > 01 Family bonds   * |       Write in your own words. Skip any topic that feels too personal.    |
|   02 Parents & sibs   |                                                                           |
|   03 Family activity  |       [ Optional pinned planning notes strip - collapsed unless pinned ]  |
|   04 Best friend      |       [ Optional "Words in Mind" whisper pills - max 5 pinned phrases ]   |
|   ...                 |       +---------------------------------------------------------------+   |
|                       |       |  (Centered 68ch quiet writing column, Literata 17px, 1.85 lh) |   |
|                       |       |                                                               |   |
|                       |       |  Start writing in English...                                  |   |
|                       |       |                                                               |   |
|                       |       |                                                               |   |
|                       |       +---------------------------------------------------------------+   |
|                       |       142 words · ~1 min read · Saved on this device                      |
|                       |       [ Save Snapshot ]  [ Copy ]  [ Export ]       [ Prev ]   [ Next ]   |
+-----------------------+---------------------------------------------------------------------------+
```

#### State B: Desktop Workspace With One Support Rail Tab Open (e.g., `Lexicon`)

- Opening any Support Rail tab (`Lexicon`, `Samples`, `Worksheet`, or `Craft Check`) smoothly docks a `360px` to `400px` right-hand rail.
- If viewport width `< 1340px`, opening the right Support Rail **automatically collapses the left Prompt Browser** into a compact `Prompts` toggle button so the central writing sheet NEVER gets crushed below `56ch`!
- Clicking the active tab again (or pressing `Esc` inside the rail) closes the Support Rail cleanly and returns focus to the writing column.

#### State C: True Focus Mode (`F` button or `Cmd/Ctrl+Shift+F`, exit via `Esc`)

- Hides site breadcrumb, left Prompt Browser, and right Support Rail; expands ambient warm paper (`#fbfaf7`) to 100% viewport.
- Centers the prompt title (muted, quiet size) and `66ch` borderless/hairline writing sheet cleanly in the middle of the screen.
- Footer whispers only `142 words · Saved` (fade-dimmed during active keystrokes, softly brightening on pointer move or pause, inspired by iA Writer's calm chrome decay).
- Top-right retains two ultra-quiet ghost controls: `Tools` (summons Support Rail temporarily) and `Exit Focus`.

#### State D: Mobile & Narrow Tablet (`< 800px`) - Textarea Always Central

In the existing `WritingStudio.jsx`, narrow viewports stacked the entire prompt browser (`285px` list + selects + search) *above* the editor, forcing mobile users to scroll past controls before reaching their draft. In the redesigned workspace:

```text
+------------------------------------------+
| <- Hub   [ c03-001: Family v ]   [ ... ] |  <- Compact prompt switcher opens slide-over list
+------------------------------------------+
| Describe your family and the             |
| relationships between its members.       |
|                                          |
| +--------------------------------------+ |
| |                                      | |
| |  Full-width calm writing canvas      | |  <- Immediate above-the-fold drafting!
| |  (16px Literata, 1.82 line-height)   | |     Never pushed down by prompt lists or tools.
| |                                      | |
| +--------------------------------------+ |
| 142 words · Saved        [ Snapshot ]    |
+------------------------------------------+
| [ Lexicon ] [ Samples ] [ Plan ] [Craft] |  <- Sticky quiet bottom bar opens dismissible sheet
+------------------------------------------+
```

- Tapping `Lexicon`, `Samples`, `Plan`, or `Craft` slides up a clean modal bottom sheet (`max-height: 74vh`, rounded top sheet, swipe/button dismiss, `aria-modal="true"`). Closing the sheet restores exact textarea focus and scroll offset with zero lost keystrokes.

### 4.4 Accessibility, Reduced Motion & Bilingual Integrity

- **Keyboard Navigation:** All Support Rail tabs implement WAI-ARIA `role="tablist"` / `role="tab"` / `aria-selected` / `aria-controls` with arrow-key switching; `Esc` closes the active drawer or exits Focus Mode.
- **Screen-Reader Politeness:** Autosave and snapshot confirmations use `role="status"` and `aria-live="polite"`, debounced so screen readers are never spammed on every keystroke.
- **Reduced Motion:** Any rail transition or focus-mode fade disables animation cleanly under `@media (prefers-reduced-motion: reduce)`.
- **Bilingual Calm (`EN` / `JA`):** Following Artico's existing `useLanguage()` hook, UI chrome, archetype labels, craft-check reflection questions, and subtle lexicon hints adapt cleanly between English and Japanese, while the writing prompt (`lang="en"`), sample responses (`lang="en"`), and textarea (`lang="en"`) stay purely in authentic English.

---

## 5. Honest Client-Side Expressive Craft Reflection (`expressiveDiagnostics.js`) (Requirement #6B)

### 5.1 Honesty Contract & Voice-Preservation Manifesto

Consistent with Artico's existing `src/web/academic/writingDiagnostics.js`, Artico's expressive reflection engine (`src/web/writing/expressiveDiagnostics.js`) operates under a strict **Honesty and Voice-Preservation Guarantee**:

- **100% Client-Side & Deterministic:** Runs purely in browser JavaScript with zero external API calls, zero server logging of private drafts, and predictable unit-tested behavior.
- **ZERO Fake Scores or Automated Grades:** Never displays a `78/100`, `B+`, `C1`, or `Creativity Score`. Numerical surface counts cannot measure truth, humor, emotional resonance, or lived insight.
- **ZERO Automatic AI Rewriting:** Artico intentionally omits "Polish with AI" or "Rewrite this paragraph" buttons. Empirical evidence from Kobak, González-Márquez, Horvát, & Lause (*Science Advances*, 2025, 11(27): eadt3813) demonstrates how LLM rewriting homogenizes human prose into recognizable prestige clichés (*delve*, *tapestry*, *underscores*, *testament*). Worse, per Ivanič & Camps (2001) and Matsuda & Tardy (2007), outsourcing formulation erodes the L2 writer's self-representation and authorial confidence.
- **Embedded Transparency Notice (displayed quietly in the `Craft Check` tab):**
  > *"Craft Check is a transparent surface mirror, not an automatic grader or rewriter. It measures sentence rhythm, spots common clichés, vague fillers, and repeated words, notices sensory anchors, and guides your own revision checklist. Your voice, quirks, and meaning belong entirely to you."*

### 5.2 Complete Architecture of `src/web/writing/expressiveDiagnostics.js`

#### Function Signature & Context Inputs

```js
/**
 * @param {string} text - Raw draft prose from the editor
 * @param {object} [options]
 * @param {string[]} [options.promptKeywords] - Topic nouns/stems from the prompt (excluded from Echo Radar!)
 * @param {'reflection'|'sensory'|'opinion'|'philosophical'|'correspondence'|'fiction'} [options.archetype]
 * @returns {ExpressiveDiagnosticsReport}
 */
export function analyzeExpressiveDraft(text, options = {})
```

#### Dimension 1: Clarity & Rhythm

Grounded in Gary Provost (*100 Ways to Improve Your Writing*, 1985), William Zinsser (*On Writing Well*, 1976), and Marc Brysbaert's 190-study reading-speed meta-analysis (*Journal of Memory and Language*, 2019, 109, 104047: **238 wpm** silent non-fiction, **260 wpm** silent fiction, **183 wpm** reading aloud):

- **Abbreviation-Safe Sentence Segmentation:** Protects common titles and everyday abbreviations (`Mr.`, `Mrs.`, `Ms.`, `Dr.`, `Prof.`, `St.`, `U.S.`, `U.K.`, `a.m.`, `p.m.`, `e.g.`, `i.e.`, `vs.`, `etc.`), decimals (`3.5`), and ellipses (`...`) before splitting on terminal punctuation or double line breaks.
- **Metrics Computed:**
  - `words`, `paragraphs`, `sentences`, `avgSentenceLength` (1 decimal place), `sentenceLengthStdDev`.
  - `readingTimeSilentSec` = `Math.ceil((words / 238) * 60)` (formatted quietly as `< 1 min` or `~2 min read`).
  - `readingTimeAloudSec` = `Math.ceil((words / 183) * 60)` (useful when prompting writers to read their draft aloud during revision!).
- **Sentence-Length Distribution & Rhythm Spark-Bars:**
  - Buckets: `short` (`1-8 words`), `medium` (`9-20 words`), `long` (`21-32 words`), `sprawl` (`33+ words`).
  - Returns ordered `sentenceLengths: number[]` so the UI renders a clean horizontal **Rhythm Strip** (tiny quiet slate bars whose width mirrors each sentence's word count). Writers can *visually see* whether their prose sings with varied cadence or marches in identical flat blocks!
- **Monotony Run Detector:**
  - Scans sliding windows of **4 or more consecutive sentences** (`n >= 4`, total sentences `>= 5`).
  - Flags a **monotonous run** when `max(window) - min(window) <= 3` words across 4+ consecutive sentences (e.g., `[13, 14, 12, 15]` or `[6, 7, 5, 6]`), outputting exact sentence indices and a gentle suggestion: *"Sentences 3-6 all run 12 to 15 words. Try pairing one crisp short sentence with a longer flowing sentence to vary the ear's rhythm."*
  - Also detects **long sprawl alerts** (`>= 35 words`) with the same nuanced caveat used in Artico's academic studio: long sentences are not wrong when clauses branch cleanly, only worth checking aloud for breath and clarity.

#### Dimension 2: Naturalness & Cliché / Filler Radar

Three cleanly separated deterministic rule lists so feedback stays specific and respectful:

1. **Tired Clichés (`CLICHE_RULES`, ~36 curated expressions):**
   - `at the end of the day`, `since the dawn of time`, `in today's fast-paced world`, `in this day and age`, `needless to say`, `each and every`, `think outside the box`, `double-edged sword`, `easier said than done`, `last but not least`, `in a nutshell`, `beyond a shadow of a doubt`, `time will tell`, `pros and cons`, `broaden my horizons`, `crystal clear`, `silver lining`, `blessings in disguise`, `the tip of the iceberg`, `leave no stone unturned`, `rollercoaster of emotions`, `a breath of fresh air`, `every coin has two sides`, `from the bottom of my heart`, `at the end of my rope`, `in the blink of an eye`, `stand the test of time`, `walk down memory lane`, `light at the end of the tunnel`, `a wake-up call`, `open my eyes to`, `changed my life forever`, `words cannot describe`, `live life to the fullest`, `only time will tell`, `when all is said and done`.
   - *UI Note Style:* Never scolding. *"Familiar phrase spotted (`at the end of the day`). Ask: what specific truth or plainer words would sound more freshly yours?"*
2. **Vague Intensifiers & Placeholder Nouns (`FILLER_INTENSIFIER_RULES`):**
   - Intensifiers: `very`, `really`, `totally`, `literally`, `basically`, `actually`, `definitely`, `extremely`, `super`, `kind of`, `sort of`.
   - Placeholder nouns / catch-alls: `stuff`, `things`, `thing`, `a lot of`, `lots of`, `nice`, `good`, `bad`.
   - **False-Positive Guardrail (Density Threshold):** Natural human English uses `really`, `things`, and `good` occasionally! Craft Check counts them transparently, yet ONLY surfaces a gentle reflection hint when (a) a single filler appears `>= 3` times in a draft under 250 words, OR (b) combined vague intensifier/placeholder density exceeds **`3.0%` of total words** (with a minimum draft length of 40 words). That prevents nagging a writer who naturally wrote `"a good friend"` once.
3. **Artificial, Inflated & LLM-Excess Phrasing (`INFLATED_PHRASING_RULES`):**
   - Bureaucratic/archaic inflation: `utilize`, `commence`, `aforementioned`, `heretofore`, `hereby`, `therein`, `whilst` (flagged as non-General-American/formal), `endeavor to`, `in order to`, `due to the fact that`, `at this point in time`, `for the purpose of`, `with regard to`.
   - Empirical LLM-excess style markers documented in Kobak et al. (2025, *Science Advances*): `delve`, `delves`, `delving`, `delve into`, `tapestry`, `tapestry of`, `testament to`, `intricate`, `meticulous`, `meticulously`, `underscores`, `pivotal`, `realm`, `in the realm of`, `multifaceted`, `ever-evolving`, `embark on a journey`, `fostering`, `showcasing`, `boasts`, `vibrant tapestry`.
   - *UI Note Style:* Suggests plain, grounded alternatives (`utilize` -> `use`; `commence` -> `start/begin`; `delve into` -> `look closely at / explore`) and reminds writers that ordinary exact words carry far more emotional force than ornate ones.

#### Dimension 3: Vocabulary Precision & Sensory Grounding

Grounded in Marc Brysbaert, Amy Beth Warriner, & Victor Kuperman (*Behavior Research Methods*, 2014, 46(3), 904-911, DOI `10.3758/s13428-013-0403-5`), Dermot Lynott, Louise Connell, Marc Brysbaert, James Brand, & James Carney (*Behavior Research Methods*, 2020, 52(3), 1271-1291, Lancaster Sensorimotor Norms), and Scott Crossley, Kristopher Kyle, & Danielle McNamara's TAACO cohesion findings (local lexical echo vs. deeper semantic cohesion):

1. **Echo Radar (Repeated Content Words):**
   - Tokenizes words, removes ~130 standard English function stopwords (`the`, `and`, `that`, `with`, `would`, `have`, etc.), applies a clean lightweight morphological stemmer/normalizer (handling `-s/-es/-ies`, `-ed/-ied`, `-ing` carefully via a curated safe suffix rule so `quietly`/`quiet` or `walked`/`walking` link cleanly without mangling irregular stems).
   - **Prompt-Keyword Exemption:** Automatically extracts non-stopword stems from the current prompt's title/text (passed via `options.promptKeywords`) so repeating `"family"` in `c03-001` or `"happiness"` in `c07-001` is treated as natural thematic continuity rather than an accidental echo!
   - Flags two distinct echo patterns:
     - **Close-Proximity Echo:** Same content stem appearing twice within **<= 25 words** (e.g., *"I felt a sudden sense of calm in the calm room"*), displaying the exact word and snippet.
     - **Frequent Echo:** Same content stem appearing **`>= 4` times** (or `>= 3` times in a draft under 140 words) with density `>= 2.5%`.
   - *Rhetorical Exemption Note:* Explicitly reminds the writer: *"Repetition can be intentional rhythm or emphasis. Change an echo only when it feels accidental."*
2. **Sensory & Concrete Grounding vs. Vague Abstractions:**
   - **6 Perceptual Channels (adapted from Lynott et al., 2020 Lancaster Sensorimotor modalities):** Compact, hand-curated client-side word banks (~35-55 high-frequency English stems per channel, ~260 stems total, keeping JS bundle weight under 4 KB!) covering:
     - `sight` (light, shadow, glare, dim, pale, bright, rust, amber, neon, cracked, crooked, steam, silhouette, flicker, glint, smudge, faded...)
     - `sound` (hum, buzz, clatter, whisper, click, rattle, drum, echo, hush, sigh, creak, murmur, chime, slam, static, hiss, crunch...)
     - `touch` (rough, smooth, damp, crisp, heavy, warm, chilled, stiff, slick, grit, sticky, sharp, soft, tight, scratchy, lukewarm, brass, wool...)
     - `smell` (roasted, sharp, earthy, smoky, stale, pine, citrus, garlic, bleach, mildew, damp, cedar, sweet, bitter, metallic, soapy...)
     - `taste` (salty, tangy, bitter, crisp, tart, savory, burnt, metallic, sweet, rich, sour, peppery, buttery, bland, smoky...)
     - `body` (interoception: breath, pulse, chest, shoulders, jaw, throat, stomach, palms, ache, shiver, knot, tense, flush, dizzy, steady...)
   - **Concrete Specificity Signals:** Counts capitalized mid-sentence proper nouns (real places, names, days, months), numeric specifics (`6:15`, `three years`, `Apt. 4B`, `$40`), and concrete time/place anchors.
   - **Vague Abstraction Bank (~35 common high-abstraction nouns):** `aspect`, `factor`, `situation`, `experience`, `issue`, `matter`, `concept`, `reality`, `element`, `quality`, `society`, `nature`, `process`, `system`, `environment`, `circumstance`, `context`, `impact`, `perspective`, `approach`, `condition`, `characteristic`, `phenomenon`, `value`, `lifestyle`.
   - **Archetype-Calibrated Reflection (No One-Size-Fits-All Rule!):**
     - For `sensory` and `fiction`: celebrates sensory channels covered (`e.g., "3 of 6 sensory channels anchored: sight, sound, touch"`) and gently nudges if `0` sensory anchors appear in a 60+ word draft.
     - For `reflection`: checks for at least a few concrete/sensory anchors balancing abstract emotion nouns.
     - For `opinion` and `philosophical`: explicitly acknowledges that conceptual nouns are natural here, and checks only whether the writer grounded abstract claims in at least **1 concrete real-world example or specific anchor**.
     - For `correspondence`: highlights factual specificity markers (dates, times, item/unit numbers) instead of pushing poetic imagery!

#### Dimension 4: Interactive Coherence & Voice Reflection Checklist

Because mechanical heuristics cannot evaluate argument logic, emotional honesty, or subtle grammar-in-context, the bottom half of the `Craft Check` tab pairs automated surface mirrors with a structured, interactive **6-Dimension Self-Reflection Checklist** saved locally per draft (`artico.web.writing.checklist.v1.<entryId>`):

| Dimension | Concrete Self-Audit Questions (Actionable, Never Vague) | 3-State Toggle |
| :--- | :--- | :--- |
| **1. Grammatical Accuracy** | Read your draft aloud once slowly. Did you catch any unintended tense shift, subject-verb mismatch, missing article (`a/the`), or tangled clause? | `Not checked` / `Feels solid` / `Revisit` |
| **2. Naturalness** | Do your verb-noun pairings and phrasal verbs sound like real English someone would speak or publish, rather than literal word-by-word translations? | `Not checked` / `Feels solid` / `Revisit` |
| **3. Clarity & Coherence** | Does each paragraph carry one clear center of gravity, and can a reader follow every pronoun (`it`, `this`, `they`) and transition without re-reading? | `Not checked` / `Feels solid` / `Revisit` |
| **4. Vocabulary Precision** | Where you used a general word (`nice`, `thing`, `very`, `aspect`), would one concrete verb or exact distinction say what you truly meant? | `Not checked` / `Feels solid` / `Revisit` |
| **5. Depth of Development** | Did you move past your very first predictable thought into a concrete example, honest complication, sensory detail, or quiet shift in perspective? | `Not checked` / `Feels solid` / `Revisit` |
| **6. Personal Voice** | If your name were removed, would this still sound recognizably like *your* humor, pacing, honesty, and point of view rather than a generic textbook essay? | `Not checked` / `Feels solid` / `Revisit` |

Each dimension supports an optional 1-line personal revision note (e.g., *"Paragraph 2 shifts from past to present tense - fix after tea"*), reinforcing metacognitive self-regulation (Bereiter & Scardamalia, 1987).

#### Complete Output Contract of `analyzeExpressiveDraft`

```js
const ExpressiveDiagnosticsReport = {
  transparencyNote: DIAGNOSTIC_TRANSPARENCY_NOTE,
  isEmpty: false,
  stats: {
    words: 178,
    paragraphs: 2,
    sentences: 9,
    avgSentenceLength: 19.8,
    sentenceLengthStdDev: 9.2,
    readingTimeSilentSec: 45,
    readingTimeAloudSec: 59,
  },
  rhythm: {
    sentenceLengths: [19, 22, 29, 9, 37, 20, 4, 17, 21],
    buckets: { short: 1, medium: 4, long: 3, sprawl: 1 },
    monotonyRuns: [],              // [{ startSentence, endSentence, minWords, maxWords }]
    longSentences: [{ index: 5, wordCount: 37, preview: 'My older sister runs the stove like an impatient head chef, my dad offers commentary...' }],
    rhythmHint: 'Strong variety across short, medium, and long sentences (including a crisp 4-word turn in sentence 7).',
  },
  naturalness: {
    clicheHits: [],                // [{ phrase, count, note }]
    fillerHits: [],                // [{ phrase, count }]
    fillerDensityPct: 1.1,
    fillerAlert: false,
    inflatedHits: [],              // [{ phrase, count, suggestion, source }]
  },
  precisionAndGrounding: {
    proximityEchoes: [],           // [{ stem, forms, distanceWords, snippet }]
    frequentEchoes: [],            // [{ stem, forms, count, densityPct }]
    sensoryChannels: {
      sight: ['doorway'],
      sound: ['volume', 'noise'],
      touch: ['iced'],
      smell: ['garlic'],
      taste: [],
      body: [],
    },
    activeSensoryCount: 4,
    concreteAnchorsCount: 5,       // Proper nouns, times/numbers, named specifics
    abstractionHits: [],           // [{ word, count }]
    abstractionDensityPct: 0.5,
    groundingHint: 'Grounded in 4 sensory channels (sight, sound, touch, smell) and specific domestic details.',
  },
  reflectionPrompts: [             // Max 4 prioritized, calm, non-judgmental takeaways
    { level: 'positive' | 'notice' | 'info', title: '...', detail: '...' },
  ],
}
```

---

## 6. My Writing Portfolio, Local Revision Snapshots & Export Architecture (Requirement #7)

### 6.1 Unified Portfolio Aggregation Across Four Writing Streams

Currently, `WritingStudio.jsx` surfaces drafts only as a dropdown filter (`My drafts`) limited strictly to the 215 prompt IDs matching `/^c(?:0[1-9]|1[0-4])-\d{3}$/`. The redesigned **My Writing Portfolio** (`#/application/writing/portfolio` or dedicated top-level studio view) unifies ALL learner writing across Artico's expanded writing ecosystem into a single, searchable personal archive:

| Stream Key | Source in Artico Writing Studio | Entry ID Format | Default Metadata Captured |
| :--- | :--- | :--- | :--- |
| `prompt` | ~250 Expressive Prompt Library | `c01-001`..`c14-xxx` (100% legacy-compatible!) | Prompt ID, category, prompt text, archetype, worksheet status |
| `freewrite` | Free-Writing Studio (open journal & optional timed sprint) | `free-<yyyymmdd>-<4char>` | Custom title, optional seed/theme, sprint duration (if used) |
| `craft` | Art of Expression exercises (rhythm, imagery, voice, revision drills) | `craft-<moduleId>-<exId>` | Craft lesson title, exercise target, before/after comparison |
| `project` | Longitudinal Creative Projects (multi-stage personal essays, short stories, correspondence arcs) | `proj-<slug>-<stage>` | Project title, stage (`outline`, `draft-1`, `revision`, `final`), linked chapters/entries |

### 6.2 Local-First Storage Architecture & Backward Compatibility

All prose stays **100% private on the learner's own device** (`window.localStorage`), maintaining Artico's zero-account privacy promise while adding structured portfolio indexing and revision history without breaking any existing saved drafts.

#### Exact `localStorage` Namespace Contract (`src/web/writing/writingPortfolio.js`)

| Storage Key | Payload Structure | Compatibility & Role |
| :--- | :--- | :--- |
| `artico.web.writing.draft.v1.<promptId>` | Raw UTF-8 string (existing `WRITING_DRAFT_LIMIT` expanded cleanly to `32000` chars while still reading any legacy `<= 16000` draft) | **Preserved verbatim** for all prompt IDs! Reading legacy drafts works seamlessly on first load; writing prompt drafts continues syncing here so older code/tests never break. |
| `artico.web.writing.entry.v2.<entryId>` | Raw UTF-8 string (up to `48000` chars for longitudinal projects) | Stores live prose body for `freewrite`, `craft`, and `project` entries. |
| `artico.web.writing.portfolio.index.v2` | JSON map keyed by `entryId`: `{ id, stream, title, subtitle, categoryId, status, tags, wordCount, createdAt, updatedAt, snapshotCount, pinned }` | Fast O(1) portfolio table rendering, search, sort, and filtering without hydrating every draft body at mount time. Auto-discovers any existing `v1` prompt drafts on first boot! |
| `artico.web.writing.snapshots.v2.<entryId>` | JSON array (max 15 snapshots per entry): `[{ snapshotId, createdAt, label, autoReason, wordCount, text, avgSentenceLength }]` | Local revision timeline for compare & restore. |
| `artico.web.writing.worksheet.v1.<entryId>` | JSON object `{ step1: '...', step2: '...', step3: '...', step4: '...', pinned: boolean, pinnedLexicon: string[] }` | Saves tailored planning notes and pinned lexicon phrases per piece. |
| `artico.web.writing.checklist.v1.<entryId>` | JSON object `{ grammaticalAccuracy: { state, note }, ... }` | Saves self-reflection checklist state across sessions. |

#### Storage Quota Safety & Honest Backup Design
- Browser `localStorage` typically caps around `5 MB` per origin. A dedicated helper `estimateWritingStorageBytes(storage)` calculates total usage across `artico.web.writing.*` keys and renders a calm, non-intrusive indicator in the Portfolio footer ONLY if usage exceeds 65% of the `4 MB` safe ceiling (e.g., *"Using 2.8 MB of local browser space - export a JSON backup anytime"*).
- Snapshot creation enforces a clean cap (default 15 snapshots per entry; if full, invites the user to delete an older snapshot or replace the oldest auto-snapshot).
- If `setItem` ever throws `QuotaExceededError`, the editor never silently drops text: it keeps the full text in React state, surfaces a clear amber notice, and offers immediate one-click `Copy` and `Download .md` recovery buttons.

### 6.3 Revision Snapshots, Pure-JS Word Diff & Non-Destructive Restore

Revision is where real writing happens, yet learners hesitate to cut paragraphs or experiment with a bolder opening out of fear of ruining a working draft. Local Revision Snapshots solve this cleanly:

1. **Save Snapshot (`Save Snapshot` button or `Cmd/Ctrl+S`):**
   - Opens a lightweight inline popover with an optional short label (defaults cleanly to `"Revision 2 · Nov 25, 2:14 PM"` or user text like `"Raw first draft"`, `"Trimmed clichés & sharpened opening"`).
   - Appends an immutable snapshot storing full text, word count, timestamp, and average sentence length.
2. **Compare Snapshots (Pure-JS Word-Level LCS Diff):**
   - Selecting any snapshot opens a calm **Compare View** (`Inline Diff` or `Side-by-Side` on wide screens) comparing the chosen snapshot against the current live draft (or comparing any two snapshots!).
   - Implemented via a tiny (~60-line) deterministic **token-level Longest Common Subsequence (LCS)** diff in `src/web/writing/textDiff.js` operating on word + whitespace tokens (zero external dependencies, instant execution on drafts up to 5,000 words).
   - Visual styling stays gentle and literary:
     - Additions: soft sage tint (`#e8f4ec`, subtle underline) with `<ins>` semantics for screen readers.
     - Removals: soft muted rose tint (`#fbeaea`, delicate strikethrough) with `<del>` semantics.
     - Displays delta summary: `"+42 words added · -68 words trimmed (net -26 words)"`.
3. **Non-Destructive Restore Guarantee:**
   - Clicking `Restore this version` NEVER destroys the writer's current live text.
   - Before replacing the editor buffer with Snapshot `k`, the storage layer **automatically saves the current live draft** as an auto-labeled safety snapshot (`"Auto-saved before restoring [label]"`). The writer can immediately undo or jump back at any moment.

### 6.4 Portfolio Search, Filtering & Export Suite

#### Portfolio Library View Controls
- **Stream Tabs:** `All Writing` | `Prompts` | `Free-Writing` | `Art of Expression` | `Projects`.
- **Search Input:** Instant case-insensitive search across custom title, prompt question, tags, category name, and full draft body (debounced 150ms for smoothness).
- **Filter Chips & Sort:** Filter by `Status` (`Drafting` | `Revised` | `Finished`), `Category` (`c01`..`c14`), `Has Snapshots`, or `Pinned`. Sort by `Last Edited` (default), `Word Count`, `Date Created`, or `Title`.
- **Card Row Density:** Quiet editorial table/list (never cluttered dashboard tiles): shows title, stream badge, concise 1-line opening snippet, word count, snapshot count badge (`3 snapshots`), relative updated timestamp, and quick actions (`Open`, `Snapshots`, `Export`).

#### Complete Export & Print Suite (`src/web/writing/writingExport.js`)

| Export Action | Scope | Output Specification |
| :--- | :--- | :--- |
| **Copy Plain Text** | Single piece | Clean prose body copied via `navigator.clipboard.writeText` with polite status confirmation. |
| **Download `.md`** | Single piece or filtered selection | Clean UTF-8 Markdown file (`slug-YYYY-MM-DD.md`) containing `# Title`, metadata block (`Stream`, `Category`, `Date`, `Word Count`), optional `> Prompt:` blockquote, prose body, and an optional toggle to include planning notes or revision timeline log. |
| **Download `.txt`** | Single piece | Clean universal plain-text document with crisp ASCII title underline, prompt header, and double-spaced paragraphs. |
| **Print / Save as PDF** | Single piece or Portfolio Anthology | Triggers `window.print()` backed by a dedicated `@media print` editorial stylesheet: sets `Literata` / Georgia `11pt` with `1.65` leading, `1in` margins, clean `@page` page numbering, subtle rule under the title and prompt, `page-break-inside: avoid` on short sections, and hides ALL navigation chrome, sidebars, buttons, and rails. Looks like a printed chapbook or literary submission sheet! |
| **Export / Import Full Archive (`.json`)** | Entire local portfolio | Exports every draft, free-write, exercise, project, worksheet, checklist, and snapshot into one dated JSON archive (`artico-writing-portfolio-YYYY-MM-DD.json`) with schema version `2`. Import merges safely by `entryId` + `updatedAt` (never silently overwriting newer drafts; prompts merge or keep-both on conflict). |

---

## 7. Implementation Blueprint, Modular File Plan & Verification Criteria

### 7.1 Target File Architecture (Harmonized With Existing Artico Codebase)

```text
src/web/
├── WritingStudio.jsx                    # Refactored calm editorial shell + view switcher (Hub / Workspace / Portfolio)
├── writing-studio.css                   # Updated with .ws2-* warm paper tokens, 68ch measure, Support Rail, mobile sheets, @media print
├── writingDrafts.js                     # Preserved v1 API (backward-compatible) delegating cleanly to writingPortfolio.js
├── writingPrompts.json                  # Expanded ~250 prompts with archetype & promptKeywords metadata
└── writing/
    ├── promptLexicons/                  # Lazy-loaded by category (c01.js .. c14.js) so initial bundle stays tiny!
    ├── promptSamples/                   # Lazy-loaded by category (c01.js .. c14.js), including c12 correspondenceGuides
    ├── promptWorksheets/                # Lazy-loaded by category (c01.js .. c14.js) with 4 tailored questions per prompt
    ├── expressiveDiagnostics.js         # Pure deterministic Craft Check engine (Rhythm, Cliché/Filler, Echo/Sensory, Reflection)
    ├── textDiff.js                      # Pure-JS word-token LCS diff for Snapshot comparison
    ├── writingPortfolio.js              # Unified localStorage v1+v2 storage, snapshots, safe restore, quota meter, JSON backup
    ├── writingExport.js                 # Clean .md, .txt, clipboard, and print-document builders
    ├── SupportRail.jsx                  # Single-active-tab desktop rail & mobile bottom sheet (Lexicon | Samples | Plan | Craft)
    ├── LexiconPanel.jsx                 # Thematic groups, Core/Nuanced filter, Pin-to-Words-in-Mind, Subtle Distinctions
    ├── SamplesPanel.jsx                 # Spoiler-guarded Depth x Angle cards, Craft Notes, Practical Structure & Tone Guide
    ├── WorksheetPanel.jsx               # 4-step prompt-customized scratchpad + Pin Notes Above Draft toggle
    ├── CraftCheckPanel.jsx              # Rhythm spark-bars, Cliché/Filler/Echo/Sensory mirrors + 6-Dimension Reflection Checklist
    ├── PortfolioView.jsx                # Unified 4-stream portfolio, search/filter, Snapshot Diff & Restore modal, Exports
    └── writingStudioV2.test.js          # Comprehensive Vitest suite for schemas, diagnostics, diff, snapshots, & v1 migration
```

**Bundle Performance Note:** Because 250 prompts x (full contextual lexicon + 2-3 sample responses + tailored 4-step worksheet) represents rich literary prose (~1.5 to 2.5 MB raw JSON if eagerly bundled), partitioning lexicons, samples, and worksheets by category module (`import('./writing/promptLexicons/' + categoryId + '.js')`) via Vite dynamic imports keeps the initial Writing Studio bundle lightweight (< 40 KB gzipped) while making per-category drawer switching instantaneous!

### 7.2 Automated Verification & QA Checklist

1. **Lexicon Schema Integrity Test:** Verifies across all ~250 prompts: 3 to 4 groups per prompt, zero forbidden generic group names, 16 to 22 items, >= 4 collocations, >= 2 phrasal verbs/idioms, both `core` and `nuanced` entries present, 2 to 3 sentence patterns, 1 to 2 Subtle Distinctions, General American spelling, and zero em dashes (`\u2014`).
2. **Sample Response Pluralism Test:** Verifies 2 to 3 samples per prompt, distinct `depth` and distinct `angle` tags per prompt, word counts within editorial bounds (no 40-word stubs, no 500-word walls), zero LLM-excess buzzwords (`delve`, `tapestry`, `testament`), zero em dashes, and presence of `correspondenceGuide` on all 9 prompts `c12-013` through `c12-021`.
3. **Worksheet Customization Test:** Verifies every prompt assigns one of the 6 valid archetypes, provides 4 non-empty questions, and passes a duplicate-string check ensuring no two prompts share identical boilerplate worksheet questions.
4. **Expressive Diagnostics Accuracy & Restraint Tests (`expressiveDiagnostics.js`):**
   - Correctly protects abbreviations (`Mr.`, `e.g.`, `3.5`, `a.m.`) during sentence splitting.
   - Flags 4-sentence monotonous runs (`[12, 13, 12, 14]`) and clears varied rhythms (`[6, 18, 9, 25, 11]`).
   - Detects clichés (`at the end of the day`, `since the dawn of time`) and Kobak et al. (2025) excess words (`delve into`, `tapestry of`).
   - Suppresses false-positive filler warnings when `really` or `good` appears only once in a 150-word piece, while alerting above the 3.0% density threshold.
   - Exempts `promptKeywords` (e.g., `"family"` on `c03-001`) from Echo Radar while catching true proximity echoes within 25 words.
   - Accurately detects sensory channels across all 6 modalities and calibrates abstraction feedback by archetype.
   - Guarantees ZERO numeric "quality score" fields exist anywhere in the returned payload.
5. **Portfolio, Snapshots & Backward-Compatibility Tests:**
   - Legacy drafts saved under `artico.web.writing.draft.v1.c03-001` automatically appear in the new Portfolio with zero data loss.
   - Saving a snapshot, editing text, comparing via `textDiff.js`, and restoring guarantees an automatic safety snapshot of the pre-restore draft is created first.
   - Export builders produce valid Markdown, plain text, and JSON archives with zero corrupted characters, and JSON re-import handles conflicts safely.
6. **Responsive & Accessibility Checks:** Verify `<= 80ch` writing measure on 1440px desktop, single-tab Support Rail mutual exclusion, Focus Mode `Esc` exit, mobile above-the-fold textarea visibility (`375px` viewport), WCAG AA/AAA text contrast, and clean Print/PDF output with chrome hidden.

---

## 8. Verified Scholarly, Psycholinguistic & Editorial UX References

1. **Bereiter, C., & Scardamalia, M. (1987).** *The Psychology of Written Composition*. Lawrence Erlbaum Associates. (Knowledge Telling vs. Knowledge Transforming cognitive models.)
2. **Biber, D., Conrad, S., & Cortes, V. (2004).** If you look at...: Lexical bundles in university teaching and textbooks. *Applied Linguistics*, 25(3), 371-405. (Functional taxonomy of multi-word discourse chunks: stance, discourse organizers, referential expressions.)
3. **Bringhurst, R. (1992 / 2012).** *The Elements of Typographic Style*. Hartley & Marks. (Single-column reading measure of 45 to 75 characters per line, with 66 characters ideal.)
4. **Brysbaert, M. (2019).** How many words do we read per minute? A review and meta-analysis of reading rate. *Journal of Memory and Language*, 109, 104047. (Empirical adult reading baselines: ~238 wpm silent non-fiction, ~260 wpm silent fiction, ~183 wpm oral reading aloud.)
5. **Brysbaert, M., Warriner, A. B., & Kuperman, V. (2014).** Concreteness ratings for 40 thousand generally known English word lemmas. *Behavior Research Methods*, 46(3), 904-911. DOI: `10.3758/s13428-013-0403-5`.
6. **Chandler, P., & Sweller, J. (1992).** The split-attention effect as a factor in the design of instruction. *British Journal of Educational Psychology*, 62(2), 233-246.
7. **Elbow, P. (1973).** *Writing Without Teachers*. Oxford University Press. (Freewriting and strict separation of generating/drafting from evaluating/revising.)
8. **Elbow, P. (1981).** *Writing With Power: Techniques for Mastering the Writing Process*. Oxford University Press. (Vernacular voice and staged revision.)
9. **Flower, L., & Hayes, J. R. (1981).** A Cognitive Process Theory of Writing. *College Composition and Communication*, 32(4), 365-387.
10. **Hyland, K. (2003; 2nd ed. 2019).** *Second Language Writing*. Cambridge University Press.
11. **Hyland, K. (2004).** *Genre and Second Language Writing*. University of Michigan Press. (Explicit genre scaffolding and avoiding formulaic "template trap" through stylistic variation and purpose-focused analysis.)
12. **Ivanič, R., & Camps, D. (2001).** I am how I sound: Voice as self-representation in L2 writing. *Journal of Second Language Writing*, 10(1-2), 3-33. DOI: `10.1016/S1060-3743(01)00034-0`.
13. **Kellogg, R. T. (1996).** A model of working memory in writing. In C. M. Levy & S. Ransdell (Eds.), *The Science of Writing: Theories, Methods, Individual Differences, and Applications* (pp. 57-72). Lawrence Erlbaum Associates.
14. **Kobak, D., González-Márquez, R., Horvát, E.-A., & Lause, J. (2025).** Delving into LLM-assisted writing in biomedical publications through excess vocabulary. *Science Advances*, 11(27), eadt3813. DOI: `10.1126/sciadv.adt3813`.
15. **Lewis, M. (1993).** *The Lexical Approach: The State of ELT and a Way Forward*. Language Teaching Publications.
16. **Lynott, D., Connell, L., Brysbaert, M., Brand, J., & Carney, J. (2020).** The Lancaster Sensorimotor Norms: Multidimensional measures of perceptual and action strength for 40,000 English words. *Behavior Research Methods*, 52(3), 1271-1291.
17. **Matsuda, P. K., & Tardy, C. M. (2007).** Voice in academic writing: The rhetorical construction of author identity in blind manuscript review. *English for Specific Purposes*, 26(2), 235-249.
18. **Nation, I. S. P. (2001; 2nd ed. 2013; 3rd ed. 2022).** *Learning Vocabulary in Another Language*. Cambridge University Press. (9-aspect x 2-mode Form/Meaning/Use word knowledge matrix; productive collocations and constraints on use.)
19. **Provost, G. (1985).** *100 Ways to Improve Your Writing*. Mentor / Penguin. (Sentence-length variation and prose rhythm.)
20. **Schmitt, N. (2010).** *Researching Vocabulary: A Vocabulary Research Manual*. Palgrave Macmillan.
21. **Schmitt, N. (2014).** Size and depth of vocabulary knowledge: What the research shows. *Language Learning*, 64(4), 913-951. DOI: `10.1111/lang.12077`.
22. **Sinclair, J. (1991).** *Corpus, Concordance, Collocation*. Oxford University Press. (Idiom Principle vs. Open-Choice Principle.)
23. **Sweller, J. (1988).** Cognitive load during problem solving: Effects on learning. *Cognitive Science*, 12(2), 257-285.
24. **Tinkham, T. (1993).** The effect of semantic clustering on the learning of second language vocabulary. *System*, 21(3), 371-380.
25. **Tinkham, T. (1997).** The effects of semantic and thematic clustering on the learning of second language vocabulary. *Second Language Research*, 13(2), 138-163.
26. **W3C Web Accessibility Initiative (WAI).** Web Content Accessibility Guidelines (WCAG) 2.1, Success Criterion 1.4.8: Visual Presentation (`<= 80` characters per line, line spacing `>= 1.5`, unjustified text blocks).
27. **Waring, R. (1997).** The negative effects of learning words in semantic sets: A replication. *System*, 25(2), 261-274.
28. **Wray, A. (2002).** *Formulaic Language and the Lexicon*. Cambridge University Press.
29. **Zinsser, W. (1976).** *On Writing Well*. Harper & Row. (Clarity, clutter removal, and sentence-length variety.)
