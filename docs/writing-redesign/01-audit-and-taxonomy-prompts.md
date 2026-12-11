# Writing Studio Redesign: Complete Audit, Expansion & Prompt Taxonomy

**Status:** Authoritative Blueprint for Artico Writing Studio Redesign
**Source Audited:** `/Users/kavi/Documents/kyoto/artico-web/src/web/writingPrompts.json` (215 legacy prompts across 14 categories)
**Redesigned Catalog:** **259 curated prompts** (**215 preserved legacy prompts** + **44 genuinely distinct expansion prompts**) across **13 Thematic Categories** (`t01` through `t13`), **46 Subcategories**, **11 Expressive Writing Styles**, **10 Worksheet Cognitive Archetypes**, and **8 Balanced Build Batches**.

---

## 1. Executive Summary & Compatibility Contract

### Core Preservation Guarantees
1. **Zero legacy prompts deleted:** All **215/215** legacy IDs (`c01-001` through `c14-001`) remain intact, mapped **once and only once** into the reorganized taxonomy. Every existing user draft saved in `localStorage` under `artico.web.writing.draft.v1.<id>` continues loading without migration risk.
2. **Strict ID schema compliance:** All 44 expansion prompts use stable IDs `x01-001` through `x12-008`, so every single one of the 259 prompt IDs strictly matches:
   ```js
   /^(?:c(?:0[1-9]|1[0-4])|x(?:0[1-9]|1[0-2]))-\d{3}$/
   ```
   *(Implementation note: update `validId` in `src/web/writingDrafts.js` line 5 from `/^c(?:0[1-9]|1[0-4])-\d{3}$/` to the unified pattern above, and add matching test assertions in `src/web/writingStudio.test.js`.)*
3. **Why 13 Categories with `x01`..`x12`:** Refining the catalog into **13 thematic categories** keeps every shelf tonally cohesive and evenly sized (15 to 27 prompts per category; median 19). Crucially, it avoids forcing warm family/friendship prompts (`t03`) to sit alongside spicy modern dating debates (`t04`), and avoids merging physical sleep/illness habits (`t06`) into personality profiles (`t01`). Because `t04` (*Love, Dating & Relationship Perspectives*) already holds **25 comprehensive legacy prompts** (`c03-009`..`c03-014` plus `c11-001`..`c11-019`), it receives **0 expansion prompts**, allowing all expansion series to stay cleanly within `x01`..`x12`.
4. **Zero em dashes:** Both legacy em-dash prompts (`c09-017`, `c13-006`) are cleaned, and zero em dashes appear anywhere in the redesigned catalog or this specification.

### Catalog Before vs After
| Metric | Legacy Catalog | Redesigned Catalog |
| --- | --- | --- |
| Total prompts | 215 | **259** (215 legacy + 44 expansion) |
| Top-level categories | 14 (skewed: 1 to 26 prompts) | **13** (balanced: 15 to 27 prompts) |
| Subcategories | 0 (except 2 ad-hoc sections in `c12`) | **46** (3 to 4 per category; 3 to 10 prompts each) |
| Descriptive craft prompts | 1 (`c14-001`) | **20** in `t08` (including 10 pure observation/sensory prompts) |
| Society, Ethics & Philosophy | 7 (`c10`) | **16** in `t11` (civic, AI/ethics, philosophy, hypotheticals) |
| Creative / Fiction / Lyric | 17 (`c13`) | **25** in `t13` (+ dialogue/subtext, POV, worldbuilding, poetry, CNF) |
| Truncated `...` titles | 13 broken sidebar titles | **0** (clean concise editorial titles across all 259 prompts) |
| Em dashes in prompts | 2 (`c09-017`, `c13-006`) | **0** |

---

## 2. Comprehensive Audit of the 215 Legacy Prompts

### 2.1 Structural Audit of the 14 Original Categories
| Legacy Cat | Original Title | Count | Diagnosed Issues |
| --- | --- | --- | --- |
| `c01` | Personal profile and self-reflection | 22 | Mixes personality with chronotype (`c01-012`), emotions (`c01-011`, `c01-016`), curiosity (`c01-017`), accomplishments/lessons (`c01-018`, `c01-020`), and yearly goals (`c01-019`). |
| `c02` | Everyday life, habits, and interests | 22 | Broad grab-bag mixing daily routines with productivity (`c02-008`), sensory weather/color (`c02-011`, `c02-013`), dreams (`c02-021`), and dream life (`c02-022`). |
| `c03` | Family, friends, and relationships | 18 | Split personality: 12 family/friendship/mentor prompts plus 6 romantic/heartbreak prompts (`c03-009`..`c03-014`) separated from `c11`. |
| `c04` | Memories, milestones, and personal challenges | 26 | Strong memoir core, but contains a place prompt (`c04-018`), a sensory trigger (`c04-021`), and a near-duplicate letter to younger self (`c04-023` vs `c12-008`). |
| `c05` | Home, places, travel, and culture | 13 | Cohesive place/travel shelf, except `c05-013` (five-senses outdoor exercise) belongs directly in the descriptive observation craft shelf. |
| `c06` | Food and drink | 9 | Only 9 prompts; pairs naturally with sensory & descriptive observation (`t08`). Two compound prompts (`c06-006`, `c06-007`) need smoother bridges. |
| `c07` | Emotions, health, and well-being | 13 | Solid emotional/health core, strengthened by pulling in `c01-011`, `c01-016`, and `c02-021`, plus separating physical routines from inner awareness. |
| `c08` | Work, learning, money, and the future | 10 | Thin (10 prompts); heavily skewed toward basic job/money facts with zero prompts on craft pride, work ethics, boundaries, ambition vs sufficiency, or adult learning. |
| `c09` | Books, film, music, entertainment, and technology | 17 | Title promises "technology" yet contains 0 tech prompts; `c09-016` (favorite school subject) is misplaced; `c09-017` contains an em dash; zero visual art or architecture. |
| `c10` | Opinions and social questions | 7 | Severely under-resourced (7 prompts): zero Philosophy, zero Everyday Ethics, zero Uncertainty, zero AI/Authorship, zero Thought Experiments. |
| `c11` | Dating and relationship opinions | 19 | Rich 19-prompt dating-debate set, disconnected from the 6 romance/heartbreak prompts in `c03`; minor gender-narrow framing in `c11-009`/`c11-010` and curly quotes. |
| `c12` | Letters | 21 | Good 21-prompt epistolary base (12 personal, 9 formal), but overlaps `c04-023` (`c12-008`) and lacks subtle internal differentiation (`c12-004`/`011`, `c12-005`/`015`) plus boundary-setting diplomacy. |
| `c13` | Creative writing prompts | 17 | Fun 17-prompt story-starter list, but lacks dialogue/subtext craft, unreliable narration, grounded worldbuilding, poetry/lyric prose, and creative nonfiction; `c13-006` has two em dashes. |
| `c14` | Descriptive writing exercises | 1 | Critical structural failure: literally **1 prompt** (`c14-001`), a 428-character list of 26 everyday objects trying to stand in for an entire craft category. |

### 2.2 Major Thematic Gaps Identified Across the Legacy 215
1. **Descriptive & Sensory Craft Deficit (`c14` = 1 prompt):** No soundscapes, light/time contrasts, adjective-free character portraits, physical transformations, sensory food craft, or object biographies.
2. **Philosophy, Ethics & Uncertainty Void (`c10` = 7 prompts):** Zero prompts exploring decision-making under uncertainty, competing visions of a good life, memory vs forgetting, everyday ethical gray areas, luck vs merit, or generative AI and authorship.
3. **Hypotheticals & Thought Experiments Deficit:** Aside from winning the lottery (`c08-009`), the catalog lacked civic/social thought experiments that cultivate second-order reasoning.
4. **Literary Craft Spectrum Gaps in Creative Writing (`c13`):** Zero dialogue-and-subtext scenes, zero unreliable-narrator voice workouts, zero grounded rule-shift worldbuilding, zero poetry/lyric prose, zero odes, and zero braided creative nonfiction.
5. **Work Ethics, Ambition & Mastery Gaps (`c08`):** Missing intrinsic craft pride, defining "enough," healthy work/identity boundaries, being a beginner again, and defending undervalued human skills.
6. **Modern Relational & Cultural Nuance Gaps:** Missing bittersweet/mixed emotions, envy as self-knowledge, adult friendship shifts, stranger/community weak ties, visual art/architecture, algorithmic taste vs accidental discovery, and polite boundary-setting correspondence.

### 2.3 Mechanical, Typography & Wording Refinements (Preserving Exact IDs)

#### A. Mandatory Em Dash Removals (2 Prompts)
- **`c09-017`:**
  - *Legacy:* `What did you read recently` + em dash + `a short story or an article? Summarize it in your own words and say what you thought of it.`
  - *Refined:* `What did you read recently: a short story, an essay, or an article? Summarize it in your own words and share what stayed with you.`
- **`c13-006`:**
  - *Legacy:* `You are offered the one thing you want most` + em dash + `a job, a person, or an ability` + em dash + `but accepting it will cause something terrible to happen. What is the consequence, and what do you choose?`
  - *Refined:* `You are offered the one thing you want most (a career, a relationship, or an extraordinary ability), but accepting it will cause something terrible to happen. What is the consequence, and what do you choose?`

#### B. 13 Truncated Sidebar Titles Fixed
In the legacy JSON, 13 `title` fields end mid-phrase with a mechanical ellipsis (`c01-012`, `c02-001`, `c03-008`, `c03-018`, `c04-012`, `c04-021`, `c05-001`, `c07-013`, `c11-009`, `c13-006`, `c13-012`, `c13-014`, `c13-015`). In the redesign, **all 259 prompts** receive crisp, non-truncated 3-to-8-word editorial `title` strings for effortless sidebar scanning while retaining the full inviting question in `prompt`. Every updated title is provided in Section 7.

#### C. Typography & Wording Polishes
- **Quote normalization:** Standardize curly quotes/apostrophes to straight ASCII quotes (`'`, `"`) in `c02-022`, `c11-008`, `c11-017`, `c11-019`, `c13-001`, and `c13-004` so browser search (`ws-search`) matches queries reliably regardless of keyboard input.
- **`c04-004`:** Polish `"crazy, naughty, or exciting"` -> `"bold, mischievous, or unforgettable"` (removes stiff ESL-textbook phrasing).
- **`c06-006`:** Smooth the abrupt join between allergies/dislikes and bad cooking: `"Write about a food you dislike, avoid, or have an allergy to, or a dish you have never managed to cook well. What is the story behind your complicated relationship with it?"`
- **`c06-007`:** Smooth the tonal jump between unusual food and desert-island food: `"What unusual food are you curious to try (or proud of having tasted)? Alternatively, if you were stranded on a desert island with only one food, what would you bring and why?"`
- **`c11-009`:** Broaden respectfully while keeping the classic angle intact: `"In your view, what is a thoughtful way to show romantic interest or make a genuine first impression on someone (for example, how a man might approach a woman, or anyone approaching someone they admire)?"`
- **`c11-010`:** Frame for nuance rather than stereotypes: `"Do you think men and women tend to define cheating differently, or does it vary more by individual? Where do you draw the line on breaking trust?"`
- **`c14-001`:** Tighten the 428-character 26-item wall into a focused flagship exercise: `"Choose one everyday object within reach (such as a cup of coffee, an apple, a key, a candle, headphones, or a worn chair) and describe it closely. Capture its shape, color, weight, texture, use, and the small sensory details most people overlook."`

### 2.4 Near-Sibling Differentiation Matrix (Zero Deletions!)
Every overlapping pair or triad keeps **all legacy IDs intact** while receiving a crisp, non-overlapping expressive angle:

| Near-Sibling Set | Distinct Expressive Angles |
| --- | --- |
| `c04-023` vs `c12-008` vs `c04-024` | **`c04-023`** (`t05-d`): Retrospective reflection addressed to your **teenage or crossroads self** right before a pivotal turn. **`c12-008`** (`t12-b`): Warm **epistolary craft letter** to your **childhood self**, using letter format and sensory reassurance a child would recognize. **`c04-024`** (`t05-d`): Present-day **imagined visit and conversation** with your younger self. |
| `c04-011` vs `c07-003` | **`c04-011`** (`t05-c`): Narrative memoir of a **specific dashed expectation** (before, turn, aftermath). **`c07-003`** (`t06-a`): Emotional anatomy of **how disappointment feels and behaves** in body and thought. |
| `c03-012` vs `c03-013` | **`c03-012`** (`t04-a`): Recovery philosophy and coping habits for **moving past a breakup**. **`c03-013`** (`t04-a`): A lived personal story of **a specific heartbreak** (romantic or otherwise). |
| `c01-014` vs `c01-015` | **`c01-014`** (`t01-c`): Macro **life direction, commitments, and priorities** to subtract or expand. **`c01-015`** (`t01-c`): Concrete **daily simplification and habit swaps** to remove everyday friction. |
| `c02-006` vs `c07-010` | **`c02-006`** (`t02-a`): Enjoyable **everyday wind-down rituals** after an ordinary busy day. **`c07-010`** (`t06-b`): Active **stress-management practices** during genuinely hard or demanding stretches. |
| `c02-015` vs `c07-004` | **`c02-015`** (`t02-b`): Experiential sensation of **one favorite exercise** before and after doing it. **`c07-004`** (`t06-c`): Holistic **overall physical health routine** (movement, food, rest, consistency). |
| `c02-001` vs `c13-017` | **`c02-001`** (`t02-a`): Authentic autobiographical rhythm of **a real typical day**. **`c13-017`** (`t13-a`): Imaginative **fiction launchpad** turning your first morning object into a story hook. |
| `c03-004` / `c03-005` / `c03-006` | **`c03-004`** (`t03-b`): Portrait of **best-friend camaraderie** and shared activities. **`c03-005`** (`t03-b`): Depth of **being uniquely understood**. **`c03-006`** (`t03-b`): Anatomy of **earned trust**. |
| `c03-008` vs `c12-009` | **`c03-008`** (`t03-c`): Third-person **profile/essay** about someone you admire. **`c12-009`** (`t12-b`): Direct second-person **letter addressed to** someone you admire. |
| `c03-015` vs `c12-005` vs `c12-015` | **`c03-015`** (`t03-c`): Reflective essay on **one piece of mentor advice** you applied. **`c12-005`** (`t12-a`): Warm **personal letter** updating a mentor on their lasting influence. **`c12-015`** (`t12-c`): Concise **formal academic thank-you note** for a specific course, reference, or favor. |
| `c12-004` vs `c12-011` | **`c12-004`** (`t12-a`): Thoughtful letter to a **parent, grandparent, or elder relative**. **`c12-011`** (`t12-a`): Casual, conversational **catch-up letter to a sibling** (or peer cousin). |
| `c12-003` vs `c12-006` | **`c12-003`** (`t12-a`): Nostalgic letter to a **childhood friend** anchored in shared early memories. **`c12-006`** (`t12-a`): Adult **reconnection letter** bridging years of distance with an old close friend. |
| `c08-002` vs `c08-003` | **`c08-002`** (`t09-d`): Aspirational **dream job or career role**. **`c08-003`** (`t09-a`): The **daily tasks and craft** you love doing more of, regardless of title. |
| `c05-004` vs `c05-005` | **`c05-004`** (`t07-a`): A **city, climate, or region** you want to live in. **`c05-005`** (`t07-a`): The **architecture, rooms, and interior atmosphere** of an ideal home. |
| `c05-008` vs `c05-010` | **`c05-008`** (`t07-c`): One **iconic destination or landmark** and its pull. **`c05-010`** (`t07-c`): Designing a complete **dream vacation experience** (companions, pace, itinerary). |
| `c02-018`/`019` vs `c10-002`/`004` | **`c02-018`, `c02-019`** (`t02-d`): Personal **daily digital habits and favorite gadgets**. **`c10-002`, `c10-004`** (`t11-a`/`t11-b`): Macro **societal and civic analysis** of platforms and technology. |

### 2.5 Relocated Legacy Prompts Summary (22 Individual Relocations + Unifying `c06` & `c14` into `t08`)
Moving misplaced legacy prompts into their natural thematic homes solves years of category drift without altering a single prompt ID:
- **From `c01`:** `c01-011` -> `t06-a`; `c01-012` -> `t02-a`; `c01-016` -> `t06-b`; `c01-017` -> `t10-b`; `c01-018`, `c01-020` -> `t05-b`; `c01-019` -> `t09-d`.
- **From `c02`:** `c02-008` -> `t09-b`; `c02-011` -> `t08-d`; `c02-013` -> `t08-c`; `c02-021` -> `t06-d`; `c02-022` -> `t09-d`.
- **From `c03`:** `c03-009`..`c03-014` (all 6 romance/heartbreak prompts) -> `t04-a` (unified with `c11`).
- **From `c04`:** `c04-018` -> `t07-b`; `c04-021` -> `t08-c`.
- **From `c05`:** `c05-013` -> `t08-d`.
- **From `c06`:** `c06-001`..`c06-009` (all 9 culinary prompts) -> `t08-a` & `t08-b` (merged with descriptive observation).
- **From `c09`:** `c09-016` -> `t09-b`.
- **From `c14`:** `c14-001` -> `t08-c` (flagship anchor of the expanded sensory studio).

---

## 3. Expressive Writing Styles Taxonomy (11 Genuine Registers)

Every prompt in the redesigned studio offers **2 to 3 genuinely appropriate Writing Styles** chosen from its subcategory's allowed list. **Hard Rule:** Never force an irrelevant style onto a prompt (for instance, never attach `Persuasive` to a grief memory, never attach `Humorous` to a painful five-year hardship or mortality prompt, and never attach `Practical/Polite` to a speculative fiction scene).

| Style Key | Expressive Signature | Best Used When... |
| --- | --- | --- |
| `Personal` | Warm first-person intimacy, lived candor, and concrete individual details without academic stiffness. | Sharing identity, feelings, family bonds, personal habits, and honest letters. |
| `Conversational` | Natural spoken cadence, contractions, light transitions, direct reader warmth, and accessible idioms. | Everyday topics, pop culture, dating perspectives, friendly letters, and approachable explanations. |
| `Descriptive` | Sensory precision anchored in sight, sound, texture, scent, light, temperature, and exact verbs/nouns. | Places, food, objects, weather, physical portraits, and atmospheric scenes. |
| `Reflective` | Unrushed, pattern-seeking prose that steps back to examine change, tension, memory, or meaning. | Self-knowledge, milestones, emotions, values, regrets, and retrospective essays. |
| `Analytical` | Clear structure, logical comparison, cause-and-effect insight, and grounded examples. | Work systems, finance, media trends, social questions, reviews, and cultural comparisons. |
| `Persuasive` | Clear thesis, compelling reasons, vivid evidence, and fair engagement with counterarguments. | Social debates, relationship stances, cultural critiques, work norms, and civic advocacy. |
| `Philosophical` | First-principles curiosity comfortable with ambiguity, ethical collisions, and open human questions. | Uncertainty, meaning of a good life, AI/ethics, mortality, and thought experiments. |
| `Humorous` | Wry observation, comic timing, understatement, self-deprecation, or playful contrast. | Cringe memories, quirky habits, dating absurdities, comic superpowers, and playful odes. |
| `Narrative` | Scene-led temporal arc: setting, desire or tension, turning point, dialogue/action, and aftermath. | Childhood memories, turning points, travel episodes, and fictional story craft. |
| `Literary` | Heightened attention to rhythm, metaphor, subtext, point-of-view craft, compression, and resonance. | Lyric vignettes, poetry, unreliable narrators, bittersweet reflections, and sensory prose. |
| `Practical/Polite` | Audience-calibrated clarity, respectful diplomacy, crisp facts, and actionable next steps. | Job applications, complaints, landlord notes, boundary-setting, formal thanks, and civic letters. |

---

## 4. Worksheet Cognitive Archetypes (10 Tailored Thinking Scaffolds)

Instead of repeating one generic "main point + 3 details" template across all 259 prompts, each subcategory uses the **Worksheet Cognitive Archetype** that matches its true intellectual demand:

| Archetype | Cognitive Demand | Core 4-Step Worksheet Moves |
| --- | --- | --- |
| `A01: Self-Inventory & Contrast` | Naming habits, character traits, priorities, or values truthfully by contrasting surface vs depth, ideal vs actual, or before vs after. | (1) Core anchor (trait, habit, or goal); (2) Concrete behavioral proof ("how it looks on an ordinary day"); (3) Productive tension, limit, or counterpoint; (4) Honest takeaway or next adjustment. |
| `A02: Sensory & Spatial Observation` | Slowing perception down to gather exact physical details, atmosphere, and subtle change before reaching for abstract evaluations. | (1) Vantage point and frame; (2) Multi-sensory inventory (exact sound, light, texture, scent, movement; avoid vague praise); (3) One overlooked or surprising detail; (4) Mood or shift across time. |
| `A03: Portrait & Relational Lens` | Rendering another person or relationship with fairness, warmth, and concrete specificity rather than flat clichés. | (1) Defining detail, habit, or shared ritual; (2) One vivid mini-scene showing the dynamic in action; (3) Complexity or evolution (what makes the bond distinct); (4) What you carry from it. |
| `A04: Narrative Arc & Turning Point (Memoir)` | Shaping a lived memory into a compelling autobiographical arc with real temporal distance and earned perspective. | (1) The "before" state (expectation or worldview); (2) Grounded hinge scene (place, sensory anchor, turning point); (3) Immediate reaction or aftermath; (4) Perspective with time (what it means now). |
| `A05: Emotional Anatomy & Mindful Mapping` | Translating foggy inner states into granular vocabulary, bodily signals, underlying triggers, and realistic care. | (1) Precise naming of the feeling or state; (2) Physical and mental signals; (3) Underlying trigger, pattern, or unspoken need; (4) Grounding response or honest unresolved edge. |
| `A06: Critique, Taste & Clear Explanation` | Moving past "I liked it" into clear criteria, specific craft evidence, and infectious explanation for an outsider. | (1) Crisp framing of the work, art, or topic; (2) Specific craft detail, mechanism, or moment that works (or falters); (3) Personal or cultural resonance; (4) Nuanced verdict or why a curious reader should care. |
| `A07: Position, Nuance & Counterargument` | Staking a clear viewpoint on a debated social, workplace, cultural, or dating question while fairly testing the opposing side. | (1) Clear thesis or guiding principle; (2) Two grounded reasons with real-world examples; (3) Strongest counterargument or edge case; (4) Balanced synthesis or practical implication. |
| `A08: Philosophical Inquiry & Thought Experiment` | Reasoning from first principles through ambiguity, colliding ethics, or hypothetical worlds and tracing second-order effects. | (1) Framing the core tension or hypothetical rule; (2) First-order human effects or competing values; (3) Second-order unintended consequences and stress tests; (4) Earned, honest conclusion (even if provisional). |
| `A09: Epistolary Framing` *(Variants: `A09-Personal`, `A09-Practical`)* | Calibrating voice, warmth, structure, and clarity directly to a specific recipient and occasion. | *A09-Personal:* (1) Recipient & occasion; (2) Warm opening bridge; (3) Heart of the message (news, gratitude, apology, or unspoken truth); (4) Authentic sign-off. *A09-Practical:* (1) Recipient, register & single purpose; (2) Essential facts/context; (3) Clear request or gracious boundary; (4) Courteous closing & next step. |
| `A10: Fiction Scene, Worldbuilding & Lyric Craft` *(Variants: `A10-Scene`, `A10-World`, `A10-Lyric`)* | Dramatizing desire, subtext, speculative rules, unreliable voice, or lyric imagery directly on the page. | *A10-Scene:* (1) Character desire vs hidden obstacle/subtext; (2) Grounded opening beat; (3) Escalation or turn; (4) Resonant final beat. *A10-World:* (1) Single altered rule; (2) Ordinary Tuesday ripple; (3) Focal character navigating constraint; (4) Widening ending image. *A10-Lyric:* (1) Anchor image, voice mask, or thread A; (2) Sonic rhythm or braided thread B; (3) Emotional turn (*volta* or reveal); (4) Lingering resonance. |

---

## 5. The 44 Curated Expansion Prompts (`x01-001` through `x12-008`)

Every expansion prompt fills a verified thematic or craft gap identified in Section 2.2 without duplicating any legacy prompt.

| ID | Target | Editorial Title (EN) / Japanese Label | Full Prompt Text (EN) | Gap Filled |
| --- | --- | --- | --- | --- |
| `x01-001` | `t01` / `t01-b` | **A belief or opinion you changed your mind about** <br> 考えを改めた思い込みや意見 | Write about an assumption, habit of thinking, or opinion you once held firmly and later changed your mind about. What caused you to reconsider, and what did letting go of the old view feel like? | Intellectual humility & evolving self-knowledge (absent from legacy c01). |
| `x02-001` | `t02` / `t02-d` | **An unhurried hour without screens or errands** <br> 画面も用事もない穏やかな一時間 | Imagine setting aside one quiet hour with no phone, notifications, or errands to check off. How would you spend it, and how easily do you sit with unstructured stillness? | Modern solitude, boredom, and analog attention as counterbalance to app/gadget habits. |
| `x03-001` | `t03` / `t03-a` | **An unspoken family rule or generational difference** <br> 家族の暗黙のルールや世代差 | Describe a quiet expectation, shared habit, or generational difference in your family that nobody formally announced, yet everyone understands. | Subtle family dynamics beyond basic descriptions of family members. |
| `x03-002` | `t03` / `t03-b` | **How friendship changes across chapters of life** <br> 人生の節目で変わる友情のかたち | Reflect on how friendships evolve as life moves on. Why do some bonds fade naturally while others survive distance and change, and what does keeping a friendship alive take now? | Adult friendship maintenance and drifting (absent from legacy c03). |
| `x03-003` | `t03` / `t03-c` | **A brief encounter with a stranger that stayed with you** <br> 見知らぬ人との心に残る一瞬 | Write about a small moment of kindness, humor, or unexpected understanding with a stranger, neighbor, or passerby that quietly lingered in your memory. | Community weak ties and everyday human grace outside inner circles. |
| `x04-001` | `t05` / `t05-b` | **A small choice that quietly redirected your life** <br> 人生の向きを静かに変えた小さな選択 | Write about a minor decision, detour, or chance conversation that seemed ordinary at the time, yet gradually redirected the course of your life. | Subtle "sliding doors" memoir turning point beyond dramatic crises. |
| `x05-001` | `t06` / `t06-a` | **A bittersweet or mixed emotion** <br> ほろ苦い、相反するふたつの感情 | Describe a moment when two contrasting feelings arrived at once (such as pride mixed with grief, relief tangled with guilt, or excitement edged with fear). How did they coexist? | Emotional granularity and bittersweet ambivalence (legacy c07 only covers single emotions). |
| `x05-002` | `t06` / `t06-a` | **Envy or comparison as a quiet mirror** <br> 嫉妬や比較が映し出す本音 | Write about a time you caught yourself comparing your life to someone else's. Beneath the sting, what unspoken wish, standard, or fear was that reaction pointing toward? | Unflattering but universal inner emotion examined with maturity and insight. |
| `x06-001` | `t07` / `t07-b` | **A public or transit space shared with strangers** <br> 見知らぬ人と静かに共有する公共空間 | Describe a "third place" or transit space (such as a commuter train, airport gate, quiet library table, or late-night counter) and the unspoken choreography of sharing it with strangers. | Urban/shared public space observation and subtle social choreography. |
| `x06-002` | `t07` / `t07-b` | **A place transformed by time** <br> 時間とともに姿を変えた場所 | Write about a street, town, park, or building that looks very different from how you first remember it. What changed, and what feelings sit between the old version and the new? | Intersection of place, urban/natural change, and memory. |
| `x06-003` | `t07` / `t07-c` | **Explaining a local custom or ritual to an outsider** <br> 地元の習慣や所作を外の人に説明する | Choose a social gesture, seasonal ritual, or everyday custom from your culture or city and explain the unspoken meaning behind it to someone encountering it for the first time. | Cultural translation and explanatory clarity for global/bilingual writers. |
| `x07-001` | `t08` / `t08-d` | **A soundscape without sight** <br> 視覚を使わずに描く音の風景 | Describe a familiar room, street, or season using only sounds, rhythms, and silences, without mentioning anything you can see. | Targeted sensory-constraint craft expanding the 1-prompt legacy c14 shelf. |
| `x07-002` | `t08` / `t08-d` | **One place in two kinds of light** <br> ふたつの光で描き分ける同じ場所 | Describe the same room, window, or street corner at two contrasting hours (or in two kinds of weather), showing how shifting light transforms its mood. | Atmospheric contrast and visual precision in descriptive writing. |
| `x07-003` | `t08` / `t08-d` | **A character portrait without personality adjectives** <br> 性格を表す形容詞を使わない人物描写 | Describe a real or observed person purely through their hands, posture, cadence, clothing, and small habits, letting the reader infer who they are without labels like "kind," "strict," or "nervous." | Classic "show, do not tell" observational craft. |
| `x07-004` | `t08` / `t08-d` | **Watching a small physical change unfold** <br> 小さな物理的変化をじっくり観察する | Observe and narrate a brief physical transformation over a few minutes (such as rain starting on dry pavement, tea steeping, shadows stretching across a floor, or a crowded platform emptying). | Temporal pacing and active verbs in descriptive prose. |
| `x07-005` | `t08` / `t08-b` | **A kitchen or market through heat, aroma, and texture** <br> 熱気・香り・手触りで描く台所や市場 | Capture a cooking, dining, or market scene entirely through heat, aroma, sound, and texture, without once calling the food "good," "tasty," or "delicious." | Sensory food-writing craft bridging c06 culinary topics and c14 descriptive discipline. |
| `x07-006` | `t08` / `t08-c` | **Reading a worn object's quiet history** <br> 使い込まれたモノの傷や跡から歴史を読む | Choose a worn, scratched, or repaired object (such as scuffed shoes, a chipped mug, a creased notebook, or a park bench) and describe the physical marks that reveal how it has been used. | Material storytelling and physical detail complementing legacy c14-001. |
| `x08-001` | `t09` / `t09-a` | **Doing careful work when nobody is watching** <br> 誰も見ていないときの丁寧な仕事 | What does doing genuinely careful work look like to you, especially on small details that no manager, client, or audience may ever notice? | Intrinsic work ethics and craft pride (absent from legacy c08). |
| `x08-002` | `t09` / `t09-d` | **Ambition and knowing what is "enough"** <br> 野心と「これで十分」の境界線 | Where is the line between healthy ambition and restless dissatisfaction? How would you recognize "enough" in your own work, income, or pace of life? | Reflective ambition, sufficiency, and purpose. |
| `x08-003` | `t09` / `t09-b` | **Being a beginner again** <br> もう一度初心者になって学ぶこと | Write about learning a challenging skill from scratch as an adult (or unlearning an outdated habit). What did the awkward early stage teach you about patience, ego, and mastery? | Lifelong learning, unlearning, and beginner's mind. |
| `x08-004` | `t09` / `t09-a` | **Work ethic, identity, and healthy boundaries** <br> 仕事への誇りと健やかな境界線 | How much of your identity should belong to your job, and where should dedication to work stop when it collides with rest, family, or personal principles? | Modern work-life ethics and identity boundaries. |
| `x08-005` | `t09` / `t09-b` | **An undervalued skill that deserves more respect** <br> もっと評価されるべき静かなスキル | Make the case for a quiet practical, creative, or interpersonal skill (such as repairing things, listening closely, staying calm in chaos, or explaining clearly) that rarely gets celebrated on resumes. | Articulating non-credentialed mastery and persuasive explanation. |
| `x09-001` | `t10` / `t10-b` | **A work of visual art, photography, or architecture** <br> 心をつかまれた美術・写真・建築 | Describe a painting, photograph, building, or piece of everyday design that stayed with you, and explain how its form, light, or space creates its effect. | Visual art, design, and architecture (legacy c09 covered only books, film, TV, music). |
| `x09-002` | `t10` / `t10-b` | **A rabbit hole worth sharing** <br> 思わず夢中になったニッチな探究 | Explain a specialized topic, historical curiosity, scientific puzzle, or craft obsession you once fell down a rabbit hole researching, making a total beginner care about it too. | Explanatory essay craft and intellectual enthusiasm. |
| `x09-003` | `t10` / `t10-a` | **Taste, algorithms, and accidental discovery** <br> アルゴリズムと偶然の出会いが生む感性 | Compare discovering books, music, or films through recommendation feeds versus stumbling across them by chance. Describe one work you love that no algorithm would have predicted for you. | Contemporary cultural curation and personal taste. |
| `x10-001` | `t11` / `t11-c` | **Making wise decisions under uncertainty** <br> 不確実さの中で賢く選ぶということ | How do you judge whether a decision is wise when you cannot predict or control the outcome? When does waiting for certainty cost more than acting without it? | Philosophy of uncertainty and practical wisdom (zero coverage in legacy catalog). |
| `x10-002` | `t11` / `t11-c` | **Competing visions of a good life** <br> 「よい人生」をめぐるふたつの理想 | Weigh two worthy ideals that often pull in opposite directions (such as security versus adventure, freedom versus duty, or depth versus breadth), and defend the balance you value most. | Philosophical reflection on competing human goods. |
| `x10-003` | `t11` / `t11-c` | **Memory, forgetting, and human identity** <br> 記憶と忘却が形づくるアイデンティティ | If you had to choose between selectively erasing painful memories or remembering every day with total precision, which would alter human identity more profoundly, and why? | Philosophical thought experiment connecting memory, pain, and selfhood. |
| `x10-004` | `t11` / `t11-b` | **AI, authorship, and the value of human craft** <br> AI時代の表現と人間の手仕事の意味 | As generative AI grows fluent in writing, drawing, and music, what remains uniquely valuable about human effort, imperfection, and authorship? | Modern AI & creative ethics (major contemporary omission in legacy c10). |
| `x10-005` | `t11` / `t11-b` | **An everyday ethical gray area** <br> ふたつの正しさがぶつかる日常の倫理 | Examine a realistic moral gray area where two genuine values collide (such as kindness versus blunt honesty, convenience versus sustainability, or loyalty versus fairness), and explain how you navigate it. | Applied everyday ethics beyond headline policy debates. |
| `x10-006` | `t11` / `t11-b` | **Luck, effort, and fairness in society** <br> 運と努力、そして公正な社会のあり方 | How much of a person's success comes from effort and choice versus luck and circumstance? How should that belief shape the way a society treats winners and strugglers? | Moral philosophy of merit, fortune, and civic solidarity. |
| `x10-007` | `t11` / `t11-d` | **One realistic public reform and its side effects** <br> 現実的な社会提案と予期せぬ副作用 | Propose one realistic law, public norm, or neighborhood institution that could improve daily life over the next ten years, and honestly trace the unintended side effects you would need to guard against. | Constructive civic hypothetical training second-order reasoning. |
| `x10-008` | `t11` / `t11-d` | **Field notes for a historian 100 years from now** <br> 100年後の歴史家へ残す現代の観察記録 | Suppose historians a century from now try to understand ordinary life in the 2020s from a single essay. Explain one everyday habit, object, or phrase they would easily misread without your context. | Defamiliarizing cultural thought experiment blending wit and analysis. |
| `x10-009` | `t11` / `t11-d` | **The week of radical transparency** <br> すべてが透明になる一週間の思考実験 | Imagine that one hidden layer of modern life (such as private incomes, platform algorithms, or unspoken polite thoughts) became completely visible for seven days. Trace how people and society would adapt. | Classic philosophical/social hypothetical examining privacy and trust. |
| `x11-001` | `t12` / `t12-b` | **A letter never meant to be sent** <br> 送らないと決めて書く手紙 | Write an honest letter to someone you can no longer speak with (or choose not to contact anymore), saying what remains unfinished without needing or expecting a reply. | Expressive closure and unfiltered epistolary honesty. |
| `x11-002` | `t12` / `t12-c` | **Politely declining a request or setting a boundary** <br> 丁寧に断り、健やかな境界線を伝える文面 | Write a clear, courteous message turning down an invitation, extra project, or personal favor that does not fit your capacity right now, while preserving warmth and respect. | One of the highest-utility real-world English diplomacy tasks (missing from legacy c12). |
| `x12-001` | `t13` / `t13-a` | **Dialogue and subtext: the unspoken argument** <br> 会話と行間：本当の問題に触れない対話 | Write a scene in which two people talk politely about an ordinary chore (such as packing a box, cooking dinner, or splitting a bill) while carefully avoiding the real conflict between them. | Dialogue & subtext craft (completely absent from legacy c13). |
| `x12-002` | `t13` / `t13-a` | **A scene sparked by one overheard line** <br> ふと耳にした一言から始まるシーン | Open a short scene with a single intriguing sentence overheard in a public place, using pauses, interruptions, and physical gestures to reveal what is at stake. | In-medias-res dialogue entry and scenic pacing. |
| `x12-003` | `t13` / `t13-d` | **The unreliable narrator** <br> 信頼できない語り手の弁明 | Write a short first-person account of an argument, mishap, or small triumph in which the narrator insists they did nothing wrong, while subtle clues let the reader piece together the truth. | Voice control and dramatic irony (absent from legacy c13). |
| `x12-004` | `t13` / `t13-c` | **Worldbuilding: one quiet rule changed** <br> 日常のルールがひとつだけ違う世界 | Build a believable world where a single quiet rule of nature or custom works differently (for example, people trade hours of sleep, cities move with the seasons, or every promise leaves a faint trace), and depict an ordinary afternoon inside it. | Disciplined speculative worldbuilding grounded in daily life. |
| `x12-005` | `t13` / `t13-c` | **Story of a future or alternate-history artifact** <br> 未来あるいは別世界の遺物が語る物語 | Write a brief story or field log centered on an everyday object from a distant future or alternate past, revealing its world through how one person uses or misunderstands it. | Speculative storytelling via physical artifact and indirect exposition. |
| `x12-006` | `t13` / `t13-d` | **Poem or lyric prose around one recurring image** <br> ひとつの心象で編む詩または散文詩 | Write a short poem (free verse or structured) or a piece of lyric prose anchored to a single sensory image (rain on glass, a doorway, a train timetable, or hands at work), letting rhythm and imagery carry the feeling. | Poetry & lyric prose craft (zero coverage in legacy 215 prompts). |
| `x12-007` | `t13` / `t13-d` | **An ode to something overlooked** <br> 見過ごされがちなものへの賛歌 | Write a playful or tender lyrical tribute to an unglamorous everyday thing (such as a late-night convenience store, a worn staircase, an old kettle, or a pocket notebook). | Lyric form, elevated attention, and playful musicality. |
| `x12-008` | `t13` / `t13-d` | **A braided creative nonfiction vignette** <br> ふたつの糸を織り合わせる小さなエッセイ | Weave together one vivid real-life observation from your recent week and an older memory or lingering question, letting the two threads illuminate each other without spelling out a neat moral. | Creative nonfiction / literary vignette form bridging memoir and artful prose. |

---

## 6. Master Reorganized Taxonomy (13 Categories, 46 Subcategories, 259 Prompts)

### Directory Overview
| Cat ID | Thematic Category (EN) | Japanese Label (JA) | Legacy | Expansion | Total | Subcats | Build Batch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `t01` | Identity, Personality & Self-Knowledge | アイデンティティ・性格・自己理解 | 15 | 1 | **16** | 3 | Batch 1 |
| `t02` | Everyday Life, Routines & Simple Pleasures | 日常の暮らし・習慣・ささやかな喜び | 18 | 1 | **19** | 4 | Batch 2 |
| `t03` | Family, Friendship & Human Connection | 家族・友情・人とのつながり | 12 | 3 | **15** | 3 | Batch 3 |
| `t04` | Love, Dating & Relationship Perspectives | 恋愛・パートナーシップ・人間関係観 | 25 | 0 | **25** | 3 | Batch 4 |
| `t05` | Memories, Milestones & Turning Points | 思い出・人生の節目・転機 | 26 | 1 | **27** | 4 | Batch 5 |
| `t06` | Emotions, Inner Life & Well-Being | 感情・内面世界・心と体のケア | 16 | 2 | **18** | 4 | Batch 1 |
| `t07` | Home, Places, Nature & Culture | 住まい・場所・旅・自然と文化 | 13 | 3 | **16** | 3 | Batch 6 |
| `t08` | Food, Senses & Descriptive Observation | 食・五感・描写のクラフト | 14 | 6 | **20** | 4 | Batch 6 |
| `t09` | Work, Learning, Money & Ambitions | 仕事・学び・お金・志 | 14 | 5 | **19** | 4 | Batch 2 |
| `t10` | Books, Art, Media & Curiosity | 本・芸術・メディア・知的好奇心 | 17 | 3 | **20** | 3 | Batch 7 |
| `t11` | Society, Ethics, Philosophy & Hypotheticals | 社会・倫理・哲学・思考実験 | 7 | 9 | **16** | 4 | Batch 7 |
| `t12` | Personal & Practical Letters | 手紙・実用的な通信文 | 21 | 2 | **23** | 3 | Batch 3 |
| `t13` | Fiction, Imagination & Storytelling | 物語・想像力・創作表現 | 17 | 8 | **25** | 4 | Batch 8 |
| **Total** | **13 Thematic Categories** | **全13カテゴリー** | **215** | **44** | **259** | **46** | **8 Batches** |

### `t01`: Identity, Personality & Self-Knowledge (アイデンティティ・性格・自己理解)
- **Counts:** 16 total (15 legacy + 1 expansion) | **Build Batch:** Batch 1
- **Editorial Purpose:** Ground writers in honest self-portraiture, core values, personal blind spots, and evolving self-awareness.

#### `t01-a` Self-Portrait & Personality (自己像と性格) - 6 prompts (6 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c01-001`, `c01-002`, `c01-003`, `c01-004`, `c01-005`, `c01-006`
- **Primary Writing Styles:** `Personal`, `Conversational`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Descriptive (for c01-005 mirror portrait); Humorous (light self-deprecation on quirks)
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Push writers past generic adjective lists ("kind, hardworking") into concrete behaviors, tensions, and specific self-observations.

#### `t01-b` Inner Honesty, Doubts & Changing Your Mind (本音・迷い・考えの変化) - 5 prompts (4 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c01-007`, `c01-008`, `c01-010`, `c01-013`, `x01-001`
- **Primary Writing Styles:** `Personal`, `Reflective`, `Analytical`
- **Optional / Prompt-Dependent Styles:** Philosophical (on intellectual humility in x01-001)
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Normalize privacy boundaries while modeling candid, non-melodramatic self-examination and intellectual humility.

#### `t01-c` Core Values, Change & Purpose (価値観・暮らしの見直し・目的) - 5 prompts (5 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c01-009`, `c01-014`, `c01-015`, `c01-021`, `c01-022`
- **Primary Writing Styles:** `Reflective`, `Personal`, `Analytical`
- **Optional / Prompt-Dependent Styles:** Philosophical (for c01-009 values, c01-021, c01-022)
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Differentiate broad life direction (c01-014) from concrete daily habit swaps (c01-015), and ground values in observable choices.

### `t02`: Everyday Life, Routines & Simple Pleasures (日常の暮らし・習慣・ささやかな喜び)
- **Counts:** 19 total (18 legacy + 1 expansion) | **Build Batch:** Batch 2
- **Editorial Purpose:** Build fluency, rhythmic natural English, and warmth around ordinary days, rituals, leisure, and digital habits.

#### `t02-a` Daily Rhythms & Unwinding (一日のリズムとくつろぎ) - 5 prompts (5 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c01-012`, `c02-001`, `c02-002`, `c02-006`, `c02-009`
- **Primary Writing Styles:** `Personal`, `Conversational`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Reflective (energy patterns in c01-012, c02-009)
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Use time transitions, recurring verbs, and contrast between busy hours and calm transitions.

#### `t02-b` Hobbies, Play & Movement (趣味・遊び・運動) - 5 prompts (5 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c02-003`, `c02-005`, `c02-007`, `c02-015`, `c02-016`
- **Primary Writing Styles:** `Conversational`, `Personal`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Humorous (enthusiasm or beginner mishaps); Analytical (solo vs group energy)
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Distinguish sensory joy of one movement (c02-015) from broader fitness systems (c07-004); highlight motivation and flow.

#### `t02-c` Simple Pleasures, Seasons & Personal Style (小さな楽しみ・季節・お気に入り) - 5 prompts (5 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c02-004`, `c02-010`, `c02-012`, `c02-014`, `c02-020`
- **Primary Writing Styles:** `Descriptive`, `Personal`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Reflective (tradition and nostalgia in c02-004); Humorous (pet antics in c02-014)
- **Worksheet Cognitive Archetype:** `A02: Sensory & Spatial Observation`
- **Authoring Craft Note:** Anchor warmth and charm in physical specifics: textures of fabric, seasonal air, rituals, and animal quirks.

#### `t02-d` Everyday Tools & Digital Habits (身近なツールとデジタル習慣) - 4 prompts (3 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c02-017`, `c02-018`, `c02-019`, `x02-001`
- **Primary Writing Styles:** `Conversational`, `Analytical`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Personal; Humorous (screen habits)
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Contrast personal utility and friction (t02-d) against macro civic/societal analysis (t11-a, t11-b).

### `t03`: Family, Friendship & Human Connection (家族・友情・人とのつながり)
- **Counts:** 15 total (12 legacy + 3 expansion) | **Build Batch:** Batch 3
- **Editorial Purpose:** Explore non-romantic bonds, generational ties, mentorship, loyalty, social friction, and community grace.

#### `t03-a` Family & Generational Ties (家族と世代のつながり) - 4 prompts (3 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c03-001`, `c03-002`, `c03-003`, `x03-001`
- **Primary Writing Styles:** `Personal`, `Reflective`, `Narrative`
- **Optional / Prompt-Dependent Styles:** Descriptive (family rituals); Humorous (family quirks)
- **Worksheet Cognitive Archetype:** `A03: Portrait & Relational Lens`
- **Authoring Craft Note:** Move beyond biographical lists ("I have one brother") to relational dynamics, shared rituals, and unspoken norms.

#### `t03-b` Friendship, Trust & Being Known (友情・信頼・理解されること) - 5 prompts (4 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c03-004`, `c03-005`, `c03-006`, `c03-017`, `x03-002`
- **Primary Writing Styles:** `Personal`, `Reflective`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Narrative (anecdotes in c03-004, c03-017); Humorous (silly slips in c03-017)
- **Worksheet Cognitive Archetype:** `A03: Portrait & Relational Lens`
- **Authoring Craft Note:** Keep c03-004 (shared joy), c03-005 (being deeply understood), and c03-006 (anatomy of trust) sharply differentiated.

#### `t03-c` Mentors, Admiration & Everyday Kindness (恩師・尊敬・日常の優しさ) - 6 prompts (5 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c03-007`, `c03-008`, `c03-015`, `c03-016`, `c03-018`, `x03-003`
- **Primary Writing Styles:** `Reflective`, `Personal`, `Narrative`
- **Optional / Prompt-Dependent Styles:** Conversational (encouraging tone in c03-018)
- **Worksheet Cognitive Archetype:** `A03: Portrait & Relational Lens`
- **Authoring Craft Note:** Show influence through specific moments and decisions rather than abstract praise; keep c03-008 essayistic vs c12-009 epistolary.

### `t04`: Love, Dating & Relationship Perspectives (恋愛・パートナーシップ・人間関係観)
- **Counts:** 25 total (25 legacy + 0 expansion) | **Build Batch:** Batch 4
- **Editorial Purpose:** Unify all romantic reflection, heartbreak memoir, commitment values, and modern dating debates into one cohesive shelf.

#### `t04-a` Love, Partnership & Heartbreak (愛・パートナーシップ・失恋) - 8 prompts (8 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c03-009`, `c03-010`, `c03-011`, `c03-012`, `c03-013`, `c03-014`, `c11-001`, `c11-008`
- **Primary Writing Styles:** `Personal`, `Reflective`, `Narrative`
- **Optional / Prompt-Dependent Styles:** Conversational (c11-001, c11-008); Literary (first love or heartbreak)
- **Worksheet Cognitive Archetype:** `A03: Portrait & Relational Lens`
- **Authoring Craft Note:** Separate coping philosophy (c03-012) from lived heartbreak narrative (c03-013); invite nuance over clichés.

#### `t04-b` Compatibility, Boundaries & Commitment (相性・境界線・長期的な関係) - 8 prompts (8 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c11-003`, `c11-004`, `c11-006`, `c11-007`, `c11-010`, `c11-012`, `c11-013`, `c11-018`
- **Primary Writing Styles:** `Reflective`, `Analytical`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Persuasive (clear personal stance); Personal
- **Worksheet Cognitive Archetype:** `A07: Position, Nuance & Counterargument`
- **Authoring Craft Note:** Model respectful, non-dogmatic opinion writing that weighs real trade-offs, cultural differences, and personal boundaries.

#### `t04-c` Modern Dating Culture & Unwritten Rules (現代の恋愛文化と暗黙のルール) - 9 prompts (9 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c11-002`, `c11-005`, `c11-009`, `c11-011`, `c11-014`, `c11-015`, `c11-016`, `c11-017`, `c11-019`
- **Primary Writing Styles:** `Conversational`, `Analytical`, `Persuasive`
- **Optional / Prompt-Dependent Styles:** Humorous (wry observation on dating norms and texting); Personal
- **Worksheet Cognitive Archetype:** `A07: Position, Nuance & Counterargument`
- **Authoring Craft Note:** Invite playful, observant cultural commentary while avoiding rigid gender stereotypes; honor diverse viewpoints.

### `t05`: Memories, Milestones & Turning Points (思い出・人生の節目・転機)
- **Counts:** 27 total (26 legacy + 1 expansion) | **Build Batch:** Batch 5
- **Editorial Purpose:** Develop autobiographical storytelling, temporal reflection, resilience arcs, and memoir perspective.

#### `t05-a` Childhood, Youth & Firsts (子ども時代・青春・初めての記憶) - 6 prompts (6 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c04-002`, `c04-003`, `c04-004`, `c04-005`, `c04-006`, `c04-007`
- **Primary Writing Styles:** `Narrative`, `Personal`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Reflective; Humorous (mischievous youth in c04-004)
- **Worksheet Cognitive Archetype:** `A04: Narrative Arc & Turning Point (Memoir)`
- **Authoring Craft Note:** Ground nostalgia in specific sensory objects, rooms, and voices rather than broad summaries of "when I was young."

#### `t05-b` Milestones, Gratitude & Turning Points (節目・感謝・人生の分岐点) - 7 prompts (6 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c01-018`, `c01-020`, `c04-001`, `c04-017`, `c04-019`, `c04-020`, `x04-001`
- **Primary Writing Styles:** `Narrative`, `Reflective`, `Personal`
- **Optional / Prompt-Dependent Styles:** Descriptive (keepsakes and gifts); Literary (sliding-doors arc in x04-001)
- **Worksheet Cognitive Archetype:** `A04: Narrative Arc & Turning Point (Memoir)`
- **Authoring Craft Note:** Highlight the hinge between "before" and "after" so accomplishments, gratitude, and quiet choices feel earned.

#### `t05-c` Setbacks, Risk & Resilience (失敗・挑戦・立ち直り) - 8 prompts (8 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c04-009`, `c04-010`, `c04-011`, `c04-012`, `c04-013`, `c04-014`, `c04-015`, `c04-016`
- **Primary Writing Styles:** `Narrative`, `Reflective`, `Personal`
- **Optional / Prompt-Dependent Styles:** Humorous (ONLY for c04-010 cringe/embarrassment; never for c04-015); Analytical (risk evaluation in c04-016)
- **Worksheet Cognitive Archetype:** `A04: Narrative Arc & Turning Point (Memoir)`
- **Authoring Craft Note:** Avoid forced "happy ending" moralizing; differentiate c04-011 (narrative setback) from c07-003 (emotional anatomy).

#### `t05-d` Looking Across Time & Legacy (時間を越える視点と人生の総括) - 6 prompts (6 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c04-008`, `c04-022`, `c04-023`, `c04-024`, `c04-025`, `c04-026`
- **Primary Writing Styles:** `Reflective`, `Personal`, `Literary`
- **Optional / Prompt-Dependent Styles:** Philosophical (mortality and meaning in c04-025, c04-026); Narrative (imagined visit in c04-024)
- **Worksheet Cognitive Archetype:** `A04: Narrative Arc & Turning Point (Memoir)`
- **Authoring Craft Note:** Anchor c04-023 specifically to a teenage/crossroads turning point so it stands cleanly apart from epistolary c12-008.

### `t06`: Emotions, Inner Life & Well-Being (感情・内面世界・心と体のケア)
- **Counts:** 18 total (16 legacy + 2 expansion) | **Build Batch:** Batch 1
- **Editorial Purpose:** Cultivate emotional granularity, somatic awareness, self-compassion, physical health habits, and mindful introspection.

#### `t06-a` Emotional Landscapes & Nuance (感情のグラデーションと解像度) - 6 prompts (4 legacy, 2 expansion)
- **Mapped Prompt IDs:** `c01-011`, `c07-001`, `c07-002`, `c07-003`, `x05-001`, `x05-002`
- **Primary Writing Styles:** `Reflective`, `Personal`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Literary (metaphors for feeling); Analytical (diagnostic envy in x05-002)
- **Worksheet Cognitive Archetype:** `A05: Emotional Anatomy & Mindful Mapping`
- **Authoring Craft Note:** Build rich English emotional vocabulary beyond "happy/sad/angry"; explore mixed feelings and somatic cues.

#### `t06-b` Stress, Anxiety & Emotional Care (ストレス・不安・心のセルフケア) - 4 prompts (4 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c01-016`, `c07-007`, `c07-009`, `c07-010`
- **Primary Writing Styles:** `Personal`, `Reflective`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Analytical (coping frameworks in c07-007, c07-009, c07-010)
- **Worksheet Cognitive Archetype:** `A05: Emotional Anatomy & Mindful Mapping`
- **Authoring Craft Note:** Keep tone grounded and compassionate, never clinical or preachy; focus on realistic practices that actually steady the writer.

#### `t06-c` Body, Sleep & Physical Well-Being (体・睡眠・健やかな習慣) - 4 prompts (4 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c07-004`, `c07-005`, `c07-006`, `c07-008`
- **Primary Writing Styles:** `Personal`, `Conversational`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Reflective; Analytical (sleep and health habits)
- **Worksheet Cognitive Archetype:** `A05: Emotional Anatomy & Mindful Mapping`
- **Authoring Craft Note:** Differentiate holistic health routine (c07-004) from single-exercise joy (c02-015); notice physical details of rest and recovery.

#### `t06-d` Inner Voice, Dreams & Present Awareness (内なる声・夢・いまここへの気づき) - 4 prompts (4 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c02-021`, `c07-011`, `c07-012`, `c07-013`
- **Primary Writing Styles:** `Reflective`, `Personal`, `Literary`
- **Optional / Prompt-Dependent Styles:** Descriptive (dream imagery in c02-021, triggers in c07-011); Analytical (metacognitive playback in c07-013)
- **Worksheet Cognitive Archetype:** `A05: Emotional Anatomy & Mindful Mapping`
- **Authoring Craft Note:** Invite quiet, unhurried noticing: dream textures, emotional triggers, present-moment check-ins, and voice-to-page awareness.

### `t07`: Home, Places, Nature & Culture (住まい・場所・旅・自然と文化)
- **Counts:** 16 total (13 legacy + 3 expansion) | **Build Batch:** Batch 6
- **Editorial Purpose:** Practice spatial writing, sense of place, travel narrative, nature appreciation, and cross-cultural translation.

#### `t07-a` Home, Neighborhood & Belonging (住まい・近所・居場所の感覚) - 6 prompts (6 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c05-001`, `c05-002`, `c05-003`, `c05-004`, `c05-005`, `c05-006`
- **Primary Writing Styles:** `Descriptive`, `Personal`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Conversational (neighborhood tour in c05-002)
- **Worksheet Cognitive Archetype:** `A02: Sensory & Spatial Observation`
- **Authoring Craft Note:** Distinguish geographic place to live (c05-004) from interior architecture of a dream house (c05-005); respect privacy in c05-006.

#### `t07-b` Everyday Spaces, Nature & Changing Landscapes (身近な空間・自然・移り変わる風景) - 5 prompts (3 legacy, 2 expansion)
- **Mapped Prompt IDs:** `c04-018`, `c05-007`, `c05-012`, `x06-001`, `x06-002`
- **Primary Writing Styles:** `Descriptive`, `Reflective`, `Literary`
- **Optional / Prompt-Dependent Styles:** Personal; Conversational (favorite cafe/shop in c05-007)
- **Worksheet Cognitive Archetype:** `A02: Sensory & Spatial Observation`
- **Authoring Craft Note:** Blend physical observation with atmosphere, public etiquette (x06-001), and the passage of time across places (x06-002).

#### `t07-c` Travel, Horizons & Cultural Encounters (旅・憧れの地・異文化との出会い) - 5 prompts (4 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c05-008`, `c05-009`, `c05-010`, `c05-011`, `x06-003`
- **Primary Writing Styles:** `Narrative`, `Descriptive`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Conversational (dream trip planning); Analytical (unpacking cultural customs in x06-003)
- **Worksheet Cognitive Archetype:** `A04: Narrative Arc & Turning Point (Memoir)`
- **Authoring Craft Note:** Distinguish one landmark/destination pull (c05-008) from designing an entire trip (c05-010); treat cultural customs with insider curiosity.

### `t08`: Food, Senses & Descriptive Observation (食・五感・描写のクラフト)
- **Counts:** 20 total (14 legacy + 6 expansion) | **Build Batch:** Batch 6
- **Editorial Purpose:** Transform the 1-prompt legacy c14 category into a dedicated sensory-craft studio pairing culinary life with disciplined close observation.

#### `t08-a` Flavor, Cooking & Food Culture (味覚・料理・食文化) - 5 prompts (5 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c06-001`, `c06-002`, `c06-003`, `c06-008`, `c06-009`
- **Primary Writing Styles:** `Descriptive`, `Personal`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Narrative (cooking for someone or recipe lineage in c06-002, c06-009)
- **Worksheet Cognitive Archetype:** `A02: Sensory & Spatial Observation`
- **Authoring Craft Note:** Replace empty taste words ("yummy, delicious") with aroma, crunch, heat, acidity, preparation rhythm, and cultural context.

#### `t08-b` Everyday Meals, Cravings & Sensory Kitchens (日々の食卓・味への好奇心・台所の五感) - 5 prompts (4 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c06-004`, `c06-005`, `c06-006`, `c06-007`, `x07-005`
- **Primary Writing Styles:** `Descriptive`, `Conversational`, `Personal`
- **Optional / Prompt-Dependent Styles:** Humorous (kitchen disasters or picky dislikes in c06-006, c06-007); Literary (constraint craft in x07-005)
- **Worksheet Cognitive Archetype:** `A02: Sensory & Spatial Observation`
- **Authoring Craft Note:** Use x07-005 as a deliberate craft constraint ("describe without calling food delicious") alongside relatable everyday food prompts.

#### `t08-c` Objects, Color & Sensory Memory (モノの細部・色・五感と記憶) - 4 prompts (3 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c02-013`, `c04-021`, `c14-001`, `x07-006`
- **Primary Writing Styles:** `Descriptive`, `Reflective`, `Literary`
- **Optional / Prompt-Dependent Styles:** Personal (Proustian trigger in c04-021)
- **Worksheet Cognitive Archetype:** `A02: Sensory & Spatial Observation`
- **Authoring Craft Note:** Showcase c14-001 (cleaned and tightened) beside x07-006 (worn object history), c02-013 (color), and c04-021 (sensory trigger).

#### `t08-d` Atmosphere, Sound, Light & Close Observation (空気感・音・光・緻密な観察) - 6 prompts (2 legacy, 4 expansion)
- **Mapped Prompt IDs:** `c02-011`, `c05-013`, `x07-001`, `x07-002`, `x07-003`, `x07-004`
- **Primary Writing Styles:** `Descriptive`, `Literary`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Personal (weather mood in c02-011)
- **Worksheet Cognitive Archetype:** `A02: Sensory & Spatial Observation`
- **Authoring Craft Note:** Pure descriptive-craft workouts: banning sight (x07-001), contrasting light (x07-002), showing character without adjectives (x07-003), tracking change (x07-004).

### `t09`: Work, Learning, Money & Ambitions (仕事・学び・お金・志)
- **Counts:** 19 total (14 legacy + 5 expansion) | **Build Batch:** Batch 2
- **Editorial Purpose:** Equip writers to articulate career craft, work ethics, lifelong learning, personal finance, and honest ambition.

#### `t09-a` Career, Craft & Work Ethics (キャリア・仕事の流儀・職業倫理) - 5 prompts (3 legacy, 2 expansion)
- **Mapped Prompt IDs:** `c08-001`, `c08-003`, `c08-010`, `x08-001`, `x08-004`
- **Primary Writing Styles:** `Reflective`, `Analytical`, `Personal`
- **Optional / Prompt-Dependent Styles:** Persuasive (remote vs office in c08-010, boundaries in x08-004); Conversational
- **Worksheet Cognitive Archetype:** `A07: Position, Nuance & Counterargument`
- **Authoring Craft Note:** Elevate workplace writing from resume bullet points into nuanced reflection on craft, boundaries, and meaningful effort.

#### `t09-b` Learning, Productivity & Mastery (学び・生産性・習熟のプロセス) - 5 prompts (3 legacy, 2 expansion)
- **Mapped Prompt IDs:** `c02-008`, `c08-004`, `c09-016`, `x08-003`, `x08-005`
- **Primary Writing Styles:** `Analytical`, `Reflective`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Personal (language journey in c08-004); Persuasive (case for undervalued skill in x08-005)
- **Worksheet Cognitive Archetype:** `A06: Critique, Taste & Clear Explanation`
- **Authoring Craft Note:** Practice clear explanation of methods, learning arcs, and intellectual hooks so a reader can immediately grasp how a skill works.

#### `t09-c` Money, Value & Financial Life (お金・価値観・暮らしの現実) - 5 prompts (5 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c08-005`, `c08-006`, `c08-007`, `c08-008`, `c08-009`
- **Primary Writing Styles:** `Analytical`, `Personal`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Conversational; Humorous (lottery fantasy in c08-009)
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Pair practical economic vocabulary (budgets, cost of living, trade-offs) with cultural attitudes toward money (c08-008).

#### `t09-d` Goals, Ambition & Future Vision (目標・野心・未来のビジョン) - 4 prompts (3 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c01-019`, `c02-022`, `c08-002`, `x08-002`
- **Primary Writing Styles:** `Reflective`, `Personal`, `Philosophical`
- **Optional / Prompt-Dependent Styles:** Descriptive (dream life in c02-022); Analytical
- **Worksheet Cognitive Archetype:** `A01: Self-Inventory & Contrast`
- **Authoring Craft Note:** Place dream job (c08-002) and dream life (c02-022) in healthy dialogue with "enough" (x08-002) and concrete yearly aims (c01-019).

### `t10`: Books, Art, Media & Curiosity (本・芸術・メディア・知的好奇心)
- **Counts:** 20 total (17 legacy + 3 expansion) | **Build Batch:** Batch 7
- **Editorial Purpose:** Develop cultural criticism, review craft, aesthetic articulation, and infectious explanatory writing.

#### `t10-a` Books, Film, Music & Personal Taste (本・映画・音楽と個人の感性) - 7 prompts (6 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c09-001`, `c09-002`, `c09-003`, `c09-004`, `c09-008`, `c09-009`, `x09-003`
- **Primary Writing Styles:** `Conversational`, `Personal`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Reflective (life soundtrack in c09-009); Analytical (algorithms vs taste in x09-003)
- **Worksheet Cognitive Archetype:** `A06: Critique, Taste & Clear Explanation`
- **Authoring Craft Note:** Help writers articulate WHY a song, film, or book lands emotionally instead of stopping at plot summary.

#### `t10-b` Reviews, Art & Intellectual Curiosity (批評・アート・知的な探究心) - 7 prompts (5 legacy, 2 expansion)
- **Mapped Prompt IDs:** `c01-017`, `c09-005`, `c09-006`, `c09-007`, `c09-017`, `x09-001`, `x09-002`
- **Primary Writing Styles:** `Analytical`, `Reflective`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Persuasive (overrated take in c09-006); Descriptive (visual art/architecture in x09-001)
- **Worksheet Cognitive Archetype:** `A06: Critique, Taste & Clear Explanation`
- **Authoring Craft Note:** Teach synthesis and critique: summarizing cleanly (c09-017, em dash removed), comparing mediums (c09-007), and making niche obsessions vivid (x09-002).

#### `t10-c` Media, Entertainment & Cultural Impact (メディア・大衆文化・社会への影響) - 6 prompts (6 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c09-010`, `c09-011`, `c09-012`, `c09-013`, `c09-014`, `c09-015`
- **Primary Writing Styles:** `Analytical`, `Persuasive`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Reflective; Humorous (superhero saturation in c09-014)
- **Worksheet Cognitive Archetype:** `A07: Position, Nuance & Counterargument`
- **Authoring Craft Note:** Move from personal entertainment preferences to broader cultural analysis with concrete examples and fair counterpoints.

### `t11`: Society, Ethics, Philosophy & Hypotheticals (社会・倫理・哲学・思考実験)
- **Counts:** 16 total (7 legacy + 9 expansion) | **Build Batch:** Batch 7
- **Editorial Purpose:** Expand the thin 7-prompt legacy c10 shelf into an intellectually rigorous home for civic argument, modern AI/ethics, philosophy, and thought experiments.

#### `t11-a` Civic Life & Social Questions (市民社会と公共のテーマ) - 6 prompts (6 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c10-001`, `c10-002`, `c10-003`, `c10-005`, `c10-006`, `c10-007`
- **Primary Writing Styles:** `Analytical`, `Persuasive`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Conversational (accessible public commentary)
- **Worksheet Cognitive Archetype:** `A07: Position, Nuance & Counterargument`
- **Authoring Craft Note:** Model steel-manning opposing perspectives, distinguishing evidence from slogans, and writing clear civic prose.

#### `t11-b` Ethics, Fairness & Modern Technology (倫理・公正さ・現代テクノロジーとAI) - 4 prompts (1 legacy, 3 expansion)
- **Mapped Prompt IDs:** `c10-004`, `x10-004`, `x10-005`, `x10-006`
- **Primary Writing Styles:** `Philosophical`, `Analytical`, `Persuasive`
- **Optional / Prompt-Dependent Styles:** Reflective (everyday moral gray areas in x10-005)
- **Worksheet Cognitive Archetype:** `A08: Philosophical Inquiry & Thought Experiment`
- **Authoring Craft Note:** Focus on competing legitimate values rather than easy heroes vs villains; confront AI authorship, luck vs merit, and daily trade-offs.

#### `t11-c` Philosophy, Uncertainty & the Good Life (哲学・不確実性・よい生き方) - 3 prompts (0 legacy, 3 expansion)
- **Mapped Prompt IDs:** `x10-001`, `x10-002`, `x10-003`
- **Primary Writing Styles:** `Philosophical`, `Reflective`, `Analytical`
- **Optional / Prompt-Dependent Styles:** Personal; Literary (essayistic voice)
- **Worksheet Cognitive Archetype:** `A08: Philosophical Inquiry & Thought Experiment`
- **Authoring Craft Note:** Give writers permission to think carefully in prose without pretending every deep human question has a neat formula.

#### `t11-d` Hypotheticals & Thought Experiments (思考実験と仮説の探究) - 3 prompts (0 legacy, 3 expansion)
- **Mapped Prompt IDs:** `x10-007`, `x10-008`, `x10-009`
- **Primary Writing Styles:** `Analytical`, `Philosophical`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Persuasive (civic reform in x10-007); Humorous (wry future anthropology in x10-008)
- **Worksheet Cognitive Archetype:** `A08: Philosophical Inquiry & Thought Experiment`
- **Authoring Craft Note:** Train second-order thinking: push past first impulses to trace unintended consequences, incentives, and human adaptation.

### `t12`: Personal & Practical Letters (手紙・実用的な通信文)
- **Counts:** 23 total (21 legacy + 2 expansion) | **Build Batch:** Batch 3
- **Editorial Purpose:** Master audience-calibrated second-person writing across intimate personal letters, reflective/unsent epistles, and practical real-world correspondence.

#### `t12-a` Letters to Friends, Family & Mentors (友人・家族・恩師への手紙) - 8 prompts (8 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c12-001`, `c12-003`, `c12-004`, `c12-005`, `c12-006`, `c12-007`, `c12-010`, `c12-011`
- **Primary Writing Styles:** `Personal`, `Conversational`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Practical/Polite (respectful warmth to a mentor in c12-005); Humorous (sibling banter in c12-011)
- **Worksheet Cognitive Archetype:** `A09: Epistolary Framing (A09-Personal)`
- **Authoring Craft Note:** Sharply separate c12-004 (parent/elder) vs c12-011 (sibling catch-up), c12-003 (childhood memory) vs c12-006 (years-apart catch-up), and c12-005 (warm mentorship update) vs c12-015 (formal academic thank-you).

#### `t12-b` Reflective, Imagined & Unsent Letters (内省・想像・出さない手紙) - 5 prompts (4 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c12-002`, `c12-008`, `c12-009`, `c12-012`, `x11-001`
- **Primary Writing Styles:** `Reflective`, `Personal`, `Literary`
- **Optional / Prompt-Dependent Styles:** Philosophical (letter to historical figure in c12-012); Conversational
- **Worksheet Cognitive Archetype:** `A09: Epistolary Framing (A09-Personal)`
- **Authoring Craft Note:** Frame c12-008 as a tender epistolary letter to your childhood self (distinct from crossroads memoir c04-023); use x11-001 for candid closure.

#### `t12-c` Practical, Civic & Professional Correspondence (実用・ビジネス・公的なレターとメール) - 10 prompts (9 legacy, 1 expansion)
- **Mapped Prompt IDs:** `c12-013`, `c12-014`, `c12-015`, `c12-016`, `c12-017`, `c12-018`, `c12-019`, `c12-020`, `c12-021`, `x11-002`
- **Primary Writing Styles:** `Practical/Polite`, `Analytical`, `Persuasive`
- **Optional / Prompt-Dependent Styles:** Conversational (warm modern email in c12-020, x11-002)
- **Worksheet Cognitive Archetype:** `A09: Epistolary Framing (A09-Practical)`
- **Authoring Craft Note:** Provide optional clean structural scaffolding (salutation, clear ask, factual context, courteous sign-off) without rigid corporate templates; highlight boundary diplomacy in x11-002.

### `t13`: Fiction, Imagination & Storytelling (物語・想像力・創作表現)
- **Counts:** 25 total (17 legacy + 8 expansion) | **Build Batch:** Batch 8
- **Editorial Purpose:** Expand legacy c13 story starters into a full creative craft studio covering scene craft, dialogue/subtext, moral drama, worldbuilding, speculative fiction, lyric poetry, and creative nonfiction.

#### `t13-a` Scene Craft, Dialogue & Point of View (シーン構成・会話と行間・視点の技法) - 7 prompts (5 legacy, 2 expansion)
- **Mapped Prompt IDs:** `c13-008`, `c13-009`, `c13-013`, `c13-016`, `c13-017`, `x12-001`, `x12-002`
- **Primary Writing Styles:** `Narrative`, `Literary`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Conversational (natural spoken dialogue in x12-001, x12-002); Humorous (sharp dual-POV friction in c13-016)
- **Worksheet Cognitive Archetype:** `A10: Fiction Scene, Worldbuilding & Lyric Craft (A10-Scene)`
- **Authoring Craft Note:** Focus on dramatization over summary: subtext beneath ordinary chores (x12-001), entering mid-scene (x12-002), contrasting POVs (c13-016), and quiet emotional turns (c13-008, c13-013).

#### `t13-b` Moral Dilemmas, Twists & Human Drama (倫理的ジレンマ・意外な展開・人間ドラマ) - 7 prompts (7 legacy, 0 expansion)
- **Mapped Prompt IDs:** `c13-004`, `c13-005`, `c13-006`, `c13-007`, `c13-011`, `c13-014`, `c13-015`
- **Primary Writing Styles:** `Narrative`, `Literary`, `Conversational`
- **Optional / Prompt-Dependent Styles:** Humorous (c13-014 scheme backfiring, c13-015 playful mystery); Reflective (inner conflict in c13-005, c13-007)
- **Worksheet Cognitive Archetype:** `A10: Fiction Scene, Worldbuilding & Lyric Craft (A10-Scene)`
- **Authoring Craft Note:** Keep stakes grounded in character desire and costly choice (c13-006 em dashes removed); dramatize tension rather than lecturing a moral.

#### `t13-c` Speculative Worlds, Supernatural & What-Ifs (異世界・超常現象・もしもの物語) - 7 prompts (5 legacy, 2 expansion)
- **Mapped Prompt IDs:** `c13-001`, `c13-002`, `c13-003`, `c13-010`, `c13-012`, `x12-004`, `x12-005`
- **Primary Writing Styles:** `Narrative`, `Literary`, `Descriptive`
- **Optional / Prompt-Dependent Styles:** Humorous (inconvenient superpower in c13-010, ghost irony in c13-001); Philosophical (solitude in c13-012, social rules in x12-004)
- **Worksheet Cognitive Archetype:** `A10: Fiction Scene, Worldbuilding & Lyric Craft (A10-World)`
- **Authoring Craft Note:** Teach grounded worldbuilding: make the extraordinary feel tactile through one specific ordinary afternoon or physical artifact.

#### `t13-d` Voice, Lyric Poetry & Creative Nonfiction (語りの声・詩的表現・クリエイティブノンフィクション) - 4 prompts (0 legacy, 4 expansion)
- **Mapped Prompt IDs:** `x12-003`, `x12-006`, `x12-007`, `x12-008`
- **Primary Writing Styles:** `Literary`, `Descriptive`, `Reflective`
- **Optional / Prompt-Dependent Styles:** Humorous (unreliable narrator irony in x12-003, playful ode in x12-007); Personal (braided essay in x12-008)
- **Worksheet Cognitive Archetype:** `A10: Fiction Scene, Worldbuilding & Lyric Craft (A10-Lyric)`
- **Authoring Craft Note:** Open expressive horizons beyond standard prose paragraphs: dramatic irony, rhythm, line breaks or prose poetry, lyrical odes, and braided nonfiction.

---

## 7. Complete 215-Row Legacy Migration Lookup Table (`c01-001` through `c14-001`)

Every single prompt from `/Users/kavi/Documents/kyoto/artico-web/src/web/writingPrompts.json` is mapped below in canonical ID order with 100% ID preservation.

| Legacy ID | Legacy Cat | New Cat / Subcat | Batch | New Concise Editorial Title | Refinement / Migration Note |
| --- | --- | --- | --- | --- | --- |
| `c01-001` | `c01` | `t01` / `t01-a` | B1 | A short introduction to yourself | Keep prompt; tighten display title |
| `c01-002` | `c01` | `t01` / `t01-a` | B1 | Your personality: strengths and edges | Keep prompt; tighten display title |
| `c01-003` | `c01` | `t01` / `t01-a` | B1 | Describe yourself in one word | Keep prompt; tighten display title |
| `c01-004` | `c01` | `t01` / `t01-a` | B1 | How others see you vs how you see yourself | Keep prompt; tighten display title |
| `c01-005` | `c01` | `t01` / `t01-a` | B1 | Mirror portrait: face and expression | Keep prompt; bridges self-reflection and close description |
| `c01-006` | `c01` | `t01` / `t01-a` | B1 | A quality you appreciate in yourself | Keep prompt; tighten display title |
| `c01-007` | `c01` | `t01` / `t01-b` | B1 | Something newly discovered and still unknown | Keep prompt; tighten display title |
| `c01-008` | `c01` | `t01` / `t01-b` | B1 | Self-consciousness and harsh self-judgment | Keep prompt; tighten display title |
| `c01-009` | `c01` | `t01` / `t01-c` | B1 | Your core values and guiding foundation | Keep prompt; tighten display title |
| `c01-010` | `c01` | `t01` / `t01-b` | B1 | Longstanding fears and recurring doubts | Keep prompt; tighten display title |
| `c01-011` | `c01` | `t06` / `t06-a` | B1 | The emotions you experience most often | Relocated c01 -> t06-a (Emotions & Inner Life) |
| `c01-012` | `c01` | `t02` / `t02-a` | B2 | Your chronotype and peak alert hours | Fix truncated title; relocated c01 -> t02-a (Daily Rhythms) |
| `c01-013` | `c01` | `t01` / `t01-b` | B1 | Something you prefer to keep private | Keep prompt; emphasize optional privacy framing |
| `c01-014` | `c01` | `t01` / `t01-c` | B1 | Parts of your life you want to reshape | Differentiate vs c01-015: macro life priorities & commitments |
| `c01-015` | `c01` | `t01` / `t01-c` | B1 | Daily habits and actions to simplify life | Differentiate vs c01-014: tactical friction & daily habit swaps |
| `c01-016` | `c01` | `t06` / `t06-b` | B1 | Words of comfort written to yourself | Relocated c01 -> t06-b (Emotional Care) |
| `c01-017` | `c01` | `t10` / `t10-b` | B7 | What you are curious about these days | Relocated c01 -> t10-b (Intellectual Curiosity) |
| `c01-018` | `c01` | `t05` / `t05-b` | B5 | One of your greatest accomplishments | Relocated c01 -> t05-b (Milestones & Turning Points) |
| `c01-019` | `c01` | `t09` / `t09-d` | B2 | What you hope to achieve this year | Relocated c01 -> t09-d (Goals & Ambitions) |
| `c01-020` | `c01` | `t05` / `t05-b` | B5 | An important life lesson you learned | Relocated c01 -> t05-b (Milestones & Turning Points) |
| `c01-021` | `c01` | `t01` / `t01-c` | B1 | Something to teach the next generation | Keep prompt; tighten display title |
| `c01-022` | `c01` | `t01` / `t01-c` | B1 | One way you hope to make a difference | Keep prompt; tighten display title |
| `c02-001` | `c02` | `t02` / `t02-a` | B2 | A typical day and morning routine | Fix truncated title; differentiate vs c13-017 (real rhythm vs fiction hook) |
| `c02-002` | `c02` | `t02` / `t02-a` | B2 | A typical weekend and favorite ritual | Keep prompt; tighten display title |
| `c02-003` | `c02` | `t02` / `t02-b` | B2 | Your hobbies: solo and shared | Keep prompt; tighten display title |
| `c02-004` | `c02` | `t02` / `t02-c` | B2 | How you celebrate birthdays or New Year | Keep prompt; tighten display title |
| `c02-005` | `c02` | `t02` / `t02-b` | B2 | A hobby or skill you want to try | Keep prompt; tighten display title |
| `c02-006` | `c02` | `t02` / `t02-a` | B2 | How you unwind after a busy day | Differentiate vs c07-010: everyday calm rituals vs high-stress coping |
| `c02-007` | `c02` | `t02` / `t02-b` | B2 | How you would spend extra free time | Keep prompt; tighten display title |
| `c02-008` | `c02` | `t09` / `t09-b` | B2 | Systems that keep you organized | Relocated c02 -> t09-b (Learning & Productivity) |
| `c02-009` | `c02` | `t02` / `t02-a` | B2 | Your favorite hour, day, or time of year | Keep prompt; tighten display title |
| `c02-010` | `c02` | `t02` / `t02-c` | B2 | Your favorite season and weather | Keep prompt; tighten display title |
| `c02-011` | `c02` | `t08` / `t08-d` | B6 | Observing today's weather and mood | Relocated c02 -> t08-d (Atmosphere & Close Observation) |
| `c02-012` | `c02` | `t02` / `t02-c` | B2 | Your favorite outfit or piece of clothing | Keep prompt; tighten display title |
| `c02-013` | `c02` | `t08` / `t08-c` | B6 | Your favorite color and where it lives | Relocated c02 -> t08-c (Objects, Color & Sensory Memory) |
| `c02-014` | `c02` | `t02` / `t02-c` | B2 | A favorite animal or companion pet | Keep prompt; tighten display title |
| `c02-015` | `c02` | `t02` / `t02-b` | B2 | Your favorite exercise: before and after | Differentiate vs c07-004: sensory feel of one movement vs full health routine |
| `c02-016` | `c02` | `t02` / `t02-b` | B2 | A sport you love to play or watch | Keep prompt; tighten display title |
| `c02-017` | `c02` | `t02` / `t02-d` | B2 | The app you rely on most | Keep prompt; tighten display title |
| `c02-018` | `c02` | `t02` / `t02-d` | B2 | Your relationship with social media | Differentiate vs c10-002: personal daily habit vs societal impact |
| `c02-019` | `c02` | `t02` / `t02-d` | B2 | A gadget or tool you genuinely appreciate | Differentiate vs c10-004: single personal tool vs macro tech critique |
| `c02-020` | `c02` | `t02` / `t02-c` | B2 | A simple pleasure you indulge in | Keep prompt; tighten display title |
| `c02-021` | `c02` | `t06` / `t06-d` | B1 | A vivid recent or recurring dream | Relocated c02 -> t06-d (Inner Voice & Dreams) |
| `c02-022` | `c02` | `t09` / `t09-d` | B2 | What your ideal "dream life" looks like | Normalize quotes; relocated c02 -> t09-d (Goals & Future Vision) |
| `c03-001` | `c03` | `t03` / `t03-a` | B3 | Your family and its dynamics | Keep prompt; tighten display title |
| `c03-002` | `c03` | `t03` / `t03-a` | B3 | Your relationship with parents and siblings | Keep prompt; tighten display title |
| `c03-003` | `c03` | `t03` / `t03-a` | B3 | A favorite activity with your family | Keep prompt; tighten display title |
| `c03-004` | `c03` | `t03` / `t03-b` | B3 | A portrait of your best friend | Differentiate vs c03-005/006: shared joy & friendship portrait |
| `c03-005` | `c03` | `t03` / `t03-b` | B3 | The person who knows you best | Differentiate vs c03-004/006: depth of being understood |
| `c03-006` | `c03` | `t03` / `t03-b` | B3 | The person you trust most | Differentiate vs c03-004/005: anatomy of earned trust |
| `c03-007` | `c03` | `t03` / `t03-c` | B3 | Someone who shaped your path | Keep prompt; tighten display title |
| `c03-008` | `c03` | `t03` / `t03-c` | B3 | Someone you admire, openly or quietly | Fix truncated title; differentiate vs c12-009 (essay vs letter) |
| `c03-009` | `c03` | `t04` / `t04-a` | B4 | Your love language: giving and receiving | Relocated c03 -> t04-a (Love & Partnership) |
| `c03-010` | `c03` | `t04` / `t04-a` | B4 | What makes a genuinely good partner | Relocated c03 -> t04-a (Love & Partnership) |
| `c03-011` | `c03` | `t04` / `t04-a` | B4 | How your ideal partner changed with age | Relocated c03 -> t04-a (Love & Partnership) |
| `c03-012` | `c03` | `t04` / `t04-a` | B4 | How you navigate and heal from a breakup | Relocated c03 -> t04-a; differentiate vs c03-013 (approach vs story) |
| `c03-013` | `c03` | `t04` / `t04-a` | B4 | A time you experienced heartbreak | Relocated c03 -> t04-a; differentiate vs c03-012 (lived scene vs philosophy) |
| `c03-014` | `c03` | `t04` / `t04-a` | B4 | Your first crush or first love | Relocated c03 -> t04-a (Love & Partnership) |
| `c03-015` | `c03` | `t03` / `t03-c` | B3 | The best advice a mentor gave you | Differentiate vs c12-005/c12-015 (essay on advice vs letters) |
| `c03-016` | `c03` | `t03` / `t03-c` | B3 | Your most selfless and most selfish acts | Keep prompt; tighten display title |
| `c03-017` | `c03` | `t03` / `t03-b` | B3 | The most regrettable or silly thing you said | Keep prompt; tighten display title |
| `c03-018` | `c03` | `t03` / `t03-c` | B3 | Encouraging words for someone younger | Fix truncated title |
| `c04-001` | `c04` | `t05` / `t05-b` | B5 | A memorable day or defining moment | Keep prompt; tighten display title |
| `c04-002` | `c04` | `t05` / `t05-a` | B5 | A childhood or teenage memory still vivid | Keep prompt; tighten display title |
| `c04-003` | `c04` | `t05` / `t05-a` | B5 | Activities you loved most as a child | Keep prompt; tighten display title |
| `c04-004` | `c04` | `t05` / `t05-a` | B5 | Something bold or mischievous from youth | Polish wording: replace "crazy, naughty, or exciting" with "bold, mischievous, or unforgettable" |
| `c04-005` | `c04` | `t05` / `t05-a` | B5 | A favorite cultural touchstone from growing up | Keep prompt; tighten display title |
| `c04-006` | `c04` | `t05` / `t05-a` | B5 | The first time you felt truly independent | Keep prompt; tighten display title |
| `c04-007` | `c04` | `t05` / `t05-a` | B5 | Your earliest memory of school | Keep prompt; tighten display title |
| `c04-008` | `c04` | `t05` / `t05-d` | B5 | Comparing your past and present selves | Keep prompt; tighten display title |
| `c04-009` | `c04` | `t05` / `t05-c` | B5 | A mistake and what it taught you | Keep prompt; tighten display title |
| `c04-010` | `c04` | `t05` / `t05-c` | B5 | A moment that still makes you cringe | Keep prompt; tighten display title |
| `c04-011` | `c04` | `t05` / `t05-c` | B5 | A specific time you felt disappointed | Differentiate vs c07-003: narrative of a dashed hope vs emotional anatomy |
| `c04-012` | `c04` | `t05` / `t05-c` | B5 | A failure that taught you something lasting | Fix truncated title |
| `c04-013` | `c04` | `t05` / `t05-c` | B5 | A moment you nearly gave up | Keep prompt; tighten display title |
| `c04-014` | `c04` | `t05` / `t05-c` | B5 | Facing down a real fear | Keep prompt; tighten display title |
| `c04-015` | `c04` | `t05` / `t05-c` | B5 | One of your hardest experiences in five years | Keep prompt; emphasize optional privacy & emotional safety |
| `c04-016` | `c04` | `t05` / `t05-c` | B5 | A risk you chose to take | Keep prompt; tighten display title |
| `c04-017` | `c04` | `t05` / `t05-b` | B5 | A moment of genuine gratitude | Keep prompt; tighten display title |
| `c04-018` | `c04` | `t07` / `t07-b` | B6 | The most beautiful place you have seen | Relocated c04 -> t07-b (Places & Nature) |
| `c04-019` | `c04` | `t05` / `t05-b` | B5 | A recent compliment that stayed with you | Keep prompt; tighten display title |
| `c04-020` | `c04` | `t05` / `t05-b` | B5 | The most meaningful gift you ever received | Keep prompt; tighten display title |
| `c04-021` | `c04` | `t08` / `t08-c` | B6 | A sensory trigger that brings back the past | Fix truncated title; relocated c04 -> t08-c (Objects & Sensory Memory) |
| `c04-022` | `c04` | `t05` / `t05-d` | B5 | A written time capsule of your memories | Keep prompt; tighten display title |
| `c04-023` | `c04` | `t05` / `t05-d` | B5 | Advice to your teenage or crossroads self | Differentiate vs c12-008: retrospective turning-point reflection vs childhood epistle |
| `c04-024` | `c04` | `t05` / `t05-d` | B5 | If your younger self visited you today | Differentiate vs c04-023/c12-008: imagined present-day encounter |
| `c04-025` | `c04` | `t05` / `t05-d` | B5 | What you would want on your epitaph | Keep prompt; tighten display title |
| `c04-026` | `c04` | `t05` / `t05-d` | B5 | How you would spend your last day | Keep prompt; tighten display title |
| `c05-001` | `c05` | `t07` / `t07-a` | B6 | Where you live right now | Fix truncated title |
| `c05-002` | `c05` | `t07` / `t07-a` | B6 | Portrait of your neighborhood | Keep prompt; tighten display title |
| `c05-003` | `c05` | `t07` / `t07-a` | B6 | The place that truly feels like home | Keep prompt; tighten display title |
| `c05-004` | `c05` | `t07` / `t07-a` | B6 | A city or region you would love to live in | Differentiate vs c05-005: geography/culture vs home architecture |
| `c05-005` | `c05` | `t07` / `t07-a` | B6 | Designing your ideal house or home | Differentiate vs c05-004: interior rooms, light & atmosphere |
| `c05-006` | `c05` | `t07` / `t07-a` | B6 | A place you avoid because of memory | Keep prompt; preserve privacy guidance |
| `c05-007` | `c05` | `t07` / `t07-b` | B6 | A local spot you return to often | Keep prompt; tighten display title |
| `c05-008` | `c05` | `t07` / `t07-c` | B6 | A landmark or destination calling to you | Differentiate vs c05-010: single destination vs full trip design |
| `c05-009` | `c05` | `t07` / `t07-c` | B6 | Your most memorable vacation | Keep prompt; tighten display title |
| `c05-010` | `c05` | `t07` / `t07-c` | B6 | Designing your dream vacation | Differentiate vs c05-008: companions, pace & itinerary |
| `c05-011` | `c05` | `t07` / `t07-c` | B6 | Your first encounter with a new culture | Keep prompt; tighten display title |
| `c05-012` | `c05` | `t07` / `t07-b` | B6 | Something you love about the natural world | Keep prompt; tighten display title |
| `c05-013` | `c05` | `t08` / `t08-d` | B6 | Five-senses observation of the world outside | Relocated c05 -> t08-d (Close Observation) |
| `c06-001` | `c06` | `t08` / `t08-a` | B6 | A favorite food, drink, or eating spot | Relocated c06 -> t08-a (Food & Senses) |
| `c06-002` | `c06` | `t08` / `t08-a` | B6 | A simple recipe and who taught you | Relocated c06 -> t08-a (Food & Senses) |
| `c06-003` | `c06` | `t08` / `t08-a` | B6 | A traditional dish from your culture | Relocated c06 -> t08-a (Food & Senses) |
| `c06-004` | `c06` | `t08` / `t08-b` | B6 | Your ideal breakfast on an unhurried morning | Relocated c06 -> t08-b (Food & Senses) |
| `c06-005` | `c06` | `t08` / `t08-b` | B6 | A simple healthy meal or favorite snack | Relocated c06 -> t08-b (Food & Senses) |
| `c06-006` | `c06` | `t08` / `t08-b` | B6 | A food you avoid or cannot cook well | Relocated c06 -> t08-b; smooth compound prompt wording |
| `c06-007` | `c06` | `t08` / `t08-b` | B6 | Unusual flavors or one desert-island food | Relocated c06 -> t08-b; smooth two-option bridge |
| `c06-008` | `c06` | `t08` / `t08-a` | B6 | Your take on street food and spice | Relocated c06 -> t08-a (Food & Senses) |
| `c06-009` | `c06` | `t08` / `t08-a` | B6 | A meal you would cook for someone special | Relocated c06 -> t08-a (Food & Senses) |
| `c07-001` | `c07` | `t06` / `t06-a` | B1 | What happiness feels like to you | Keep prompt; tighten display title |
| `c07-002` | `c07` | `t06` / `t06-a` | B1 | A time you felt unmistakable excitement | Keep prompt; tighten display title |
| `c07-003` | `c07` | `t06` / `t06-a` | B1 | The anatomy of disappointment | Differentiate vs c04-011: emotional phenomenology vs narrative memory |
| `c07-004` | `c07` | `t06` / `t06-c` | B1 | Your overall health and fitness routine | Differentiate vs c02-015: holistic system vs joy of one exercise |
| `c07-005` | `c07` | `t06` / `t06-c` | B1 | A healthy habit you want to build | Keep prompt; tighten display title |
| `c07-006` | `c07` | `t06` / `t06-c` | B1 | Your sleep routine and what disrupts it | Keep prompt; tighten display title |
| `c07-007` | `c07` | `t06` / `t06-b` | B1 | How you care for your mental health | Keep prompt; tighten display title |
| `c07-008` | `c07` | `t06` / `t06-c` | B1 | How you feel and cope when you are sick | Keep prompt; tighten display title |
| `c07-009` | `c07` | `t06` / `t06-b` | B1 | Steadying yourself through anxiety or uncertainty | Keep prompt; tighten display title |
| `c07-010` | `c07` | `t06` / `t06-b` | B1 | Managing stress during demanding periods | Differentiate vs c02-006: active stress coping vs casual relaxation |
| `c07-011` | `c07` | `t06` / `t06-d` | B1 | Sensory or situational emotional triggers | Keep prompt; tighten display title |
| `c07-012` | `c07` | `t06` / `t06-d` | B1 | Close your eyes: what you feel right now | Keep prompt; tighten display title |
| `c07-013` | `c07` | `t06` / `t06-d` | B1 | Speak freely, listen back, then write | Fix truncated title; spotlight as metacognitive voice exercise |
| `c08-001` | `c08` | `t09` / `t09-a` | B2 | Your current job and its real challenges | Keep prompt; tighten display title |
| `c08-002` | `c08` | `t09` / `t09-d` | B2 | What your dream job would look like | Differentiate vs c08-003: aspirational career role vs daily energizing craft |
| `c08-003` | `c08` | `t09` / `t09-a` | B2 | The kind of work you want more of | Differentiate vs c08-002: tasks & contribution regardless of title |
| `c08-004` | `c08` | `t09` / `t09-b` | B2 | Your language-learning journey so far | Keep prompt; tighten display title |
| `c08-005` | `c08` | `t09` / `t09-c` | B2 | How you earn, spend, and save money | Keep prompt; tighten display title |
| `c08-006` | `c08` | `t09` / `t09-c` | B2 | The cost of living where you live | Keep prompt; tighten display title |
| `c08-007` | `c08` | `t09` / `t09-c` | B2 | Your financial goals for the future | Keep prompt; tighten display title |
| `c08-008` | `c08` | `t09` / `t09-c` | B2 | How money is viewed in your culture or family | Keep prompt; tighten display title |
| `c08-009` | `c08` | `t09` / `t09-c` | B2 | If you suddenly won the lottery | Keep prompt; tighten display title |
| `c08-010` | `c08` | `t09` / `t09-a` | B2 | Remote work versus working in an office | Keep prompt; tighten display title |
| `c09-001` | `c09` | `t10` / `t10-a` | B7 | A book, film, show, or song you recommend | Keep prompt; tighten display title |
| `c09-002` | `c09` | `t10` / `t10-a` | B7 | The movie you watched most recently | Keep prompt; tighten display title |
| `c09-003` | `c09` | `t10` / `t10-a` | B7 | A TV series that kept you watching | Keep prompt; tighten display title |
| `c09-004` | `c09` | `t10` / `t10-a` | B7 | Music you play on repeat | Keep prompt; tighten display title |
| `c09-005` | `c09` | `t10` / `t10-b` | B7 | A book or film that changed how you think | Keep prompt; tighten display title |
| `c09-006` | `c09` | `t10` / `t10-b` | B7 | The most overrated book or movie you know | Keep prompt; tighten display title |
| `c09-007` | `c09` | `t10` / `t10-b` | B7 | The best book-to-movie adaptation | Keep prompt; tighten display title |
| `c09-008` | `c09` | `t10` / `t10-a` | B7 | A concert or live event you hope to attend | Keep prompt; tighten display title |
| `c09-009` | `c09` | `t10` / `t10-a` | B7 | The soundtrack of your life | Keep prompt; tighten display title |
| `c09-010` | `c09` | `t10` / `t10-c` | B7 | How streaming reshaped television | Keep prompt; tighten display title |
| `c09-011` | `c09` | `t10` / `t10-c` | B7 | How movies shape society | Keep prompt; tighten display title |
| `c09-012` | `c09` | `t10` / `t10-c` | B7 | How books shape culture | Keep prompt; tighten display title |
| `c09-013` | `c09` | `t10` / `t10-c` | B7 | Why diversity and representation matter on screen | Keep prompt; tighten display title |
| `c09-014` | `c09` | `t10` / `t10-c` | B7 | The rise and saturation of superhero films | Keep prompt; tighten display title |
| `c09-015` | `c09` | `t10` / `t10-c` | B7 | How celebrity culture influences young people | Keep prompt; tighten display title |
| `c09-016` | `c09` | `t09` / `t09-b` | B2 | Your favorite school subject and why it hooked you | Relocated c09 -> t09-b (Learning & Mastery) |
| `c09-017` | `c09` | `t10` / `t10-b` | B7 | Summarizing and responding to a recent read | FIX EM DASH: replace em dash with colon in title and prompt |
| `c10-001` | `c10` | `t11` / `t11-a` | B7 | Meaningful action on climate change | Keep prompt; tighten display title |
| `c10-002` | `c10` | `t11` / `t11-a` | B7 | Social media's impact on public opinion | Differentiate vs c02-018: civic/public sphere vs personal app habit |
| `c10-003` | `c10` | `t11` / `t11-a` | B7 | Why voting matters and why people abstain | Keep prompt; tighten display title |
| `c10-004` | `c10` | `t11` / `t11-b` | B7 | How technology reshapes modern life | Differentiate vs c02-019: macro society vs personal gadget; placed in t11-b |
| `c10-005` | `c10` | `t11` / `t11-a` | B7 | Your stance on legalizing marijuana | Keep prompt; emphasize reasoned policy trade-offs |
| `c10-006` | `c10` | `t11` / `t11-a` | B7 | Why mental-health awareness matters to communities | Keep prompt; tighten display title |
| `c10-007` | `c10` | `t11` / `t11-a` | B7 | Progress and remaining barriers in gender equality | Keep prompt; tighten display title |
| `c11-001` | `c11` | `t04` / `t04-a` | B4 | Do you believe in love at first sight? | Keep prompt; placed in t04-a (Love & Partnership) |
| `c11-002` | `c11` | `t04` / `t04-c` | B4 | Your ideal date: casual, fancy, or original | Keep prompt; tighten display title |
| `c11-003` | `c11` | `t04` / `t04-b` | B4 | Dating someone who is already your best friend | Keep prompt; tighten display title |
| `c11-004` | `c11` | `t04` / `t04-b` | B4 | Looks versus personality in a relationship | Keep prompt; tighten display title |
| `c11-005` | `c11` | `t04` / `t04-c` | B4 | Pursuing someone versus being pursued | Keep prompt; tighten display title |
| `c11-006` | `c11` | `t04` / `t04-b` | B4 | Your view on long-distance relationships | Keep prompt; tighten display title |
| `c11-007` | `c11` | `t04` / `t04-b` | B4 | Marriage or children as a dealbreaker | Keep prompt; tighten display title |
| `c11-008` | `c11` | `t04` / `t04-a` | B4 | How soon is too soon to say "I love you"? | Normalize quotes; placed in t04-a |
| `c11-009` | `c11` | `t04` / `t04-c` | B4 | Showing genuine romantic interest well | Fix truncated title; broaden wording gracefully for inclusive readership |
| `c11-010` | `c11` | `t04` / `t04-b` | B4 | Where to draw the line on infidelity | Polish wording to invite nuanced trust definitions over rigid stereotypes |
| `c11-011` | `c11` | `t04` / `t04-c` | B4 | Who should pay on a first date? | Keep prompt; tighten display title |
| `c11-012` | `c11` | `t04` / `t04-b` | B4 | Dating across different cultures or backgrounds | Keep prompt; tighten display title |
| `c11-013` | `c11` | `t04` / `t04-b` | B4 | How much shared hobbies matter to couples | Keep prompt; tighten display title |
| `c11-014` | `c11` | `t04` / `t04-c` | B4 | Online dating: passing trend or lasting norm? | Keep prompt; tighten display title |
| `c11-015` | `c11` | `t04` / `t04-c` | B4 | Your perspective on friends with benefits | Keep prompt; tighten display title |
| `c11-016` | `c11` | `t04` / `t04-c` | B4 | Frequent texting before a first date | Keep prompt; tighten display title |
| `c11-017` | `c11` | `t04` / `t04-c` | B4 | Is "playing hard to get" charm or a game? | Normalize quotes |
| `c11-018` | `c11` | `t04` / `t04-b` | B4 | Staying in touch with an ex | Keep prompt; tighten display title |
| `c11-019` | `c11` | `t04` / `t04-c` | B4 | How much someone's social media matters in dating | Normalize curly apostrophe |
| `c12-001` | `c12` | `t12` / `t12-a` | B3 | Letter to a friend describing your day | Keep prompt; warm personal letter |
| `c12-002` | `c12` | `t12` / `t12-b` | B3 | Letter to your future self | Keep prompt; reflective time-capsule letter |
| `c12-003` | `c12` | `t12` / `t12-a` | B3 | Letter to a childhood friend | Differentiate vs c12-006: shared childhood nostalgia vs adult catch-up |
| `c12-004` | `c12` | `t12` / `t12-a` | B3 | Letter to a parent or elder family member | Differentiate vs c12-011: parent/elder warmth vs casual sibling update |
| `c12-005` | `c12` | `t12` / `t12-a` | B3 | Personal letter to a mentor or teacher | Differentiate vs c12-015/c03-015: personal life update vs formal academic thank-you |
| `c12-006` | `c12` | `t12` / `t12-a` | B3 | Catching up with an old close friend | Differentiate vs c12-003: bridging years of adult change |
| `c12-007` | `c12` | `t12` / `t12-a` | B3 | Letter of gratitude to a loved one | Keep prompt; tighten display title |
| `c12-008` | `c12` | `t12` / `t12-b` | B3 | Warm letter to your childhood self | Differentiate vs c04-023: epistolary reassurance to childhood self vs teenage crossroads memoir |
| `c12-009` | `c12` | `t12` / `t12-b` | B3 | Letter to someone you deeply admire | Differentiate vs c03-008: direct second-person letter vs third-person portrait |
| `c12-010` | `c12` | `t12` / `t12-a` | B3 | Letter apologizing for a misunderstanding | Keep prompt; tighten display title |
| `c12-011` | `c12` | `t12` / `t12-a` | B3 | Casual catch-up letter to a sibling | Differentiate vs c12-004: peer/sibling tone and shared news |
| `c12-012` | `c12` | `t12` / `t12-b` | B3 | Letter to a historical figure | Keep prompt; reflective & imaginative epistle |
| `c12-013` | `c12` | `t12` / `t12-c` | B3 | Job-application cover letter | Keep prompt; practical correspondence with optional structure |
| `c12-014` | `c12` | `t12` / `t12-c` | B3 | Polite complaint letter to a company | Keep prompt; calm factual resolution tone |
| `c12-015` | `c12` | `t12` / `t12-c` | B3 | Formal thank-you note to a professor or teacher | Differentiate vs c12-005: concise formal thanks for a specific course or favor |
| `c12-016` | `c12` | `t12` / `t12-c` | B3 | Letter of recommendation for someone you know | Keep prompt; concrete evidence of strengths |
| `c12-017` | `c12` | `t12` / `t12-c` | B3 | Repair request letter to your landlord | Keep prompt; clear dates, issue, and polite next step |
| `c12-018` | `c12` | `t12` / `t12-c` | B3 | Product or service inquiry to a business | Keep prompt; concise practical questions |
| `c12-019` | `c12` | `t12` / `t12-c` | B3 | Civic letter to a government official | Keep prompt; community issue and constructive ask |
| `c12-020` | `c12` | `t12` / `t12-c` | B3 | Requesting a meeting or appointment | Keep prompt; clear purpose and scheduling options |
| `c12-021` | `c12` | `t12` / `t12-c` | B3 | Requesting to cancel a subscription | Keep prompt; crisp polite confirmation request |
| `c13-001` | `c13` | `t13` / `t13-c` | B8 | A ghost story from the ghost's perspective | Normalize curly apostrophe |
| `c13-002` | `c13` | `t13` / `t13-c` | B8 | Discovering by accident that you can fly | Keep prompt; grounded opening scene |
| `c13-003` | `c13` | `t13` / `t13-c` | B8 | Trapped inside your favorite game or app | Keep prompt; tighten display title |
| `c13-004` | `c13` | `t13` / `t13-b` | B8 | A troubling name on a wedding invitation | Normalize curly apostrophe |
| `c13-005` | `c13` | `t13` / `t13-b` | B8 | Discovering your star student cheated | Keep prompt; moral dilemma drama |
| `c13-006` | `c13` | `t13` / `t13-b` | B8 | Your greatest wish at a terrible cost | FIX EM DASH & TRUNCATED TITLE: replace both em dashes with parentheses |
| `c13-007` | `c13` | `t13` / `t13-b` | B8 | Receiving an award someone else earned | Keep prompt; moral crossroads |
| `c13-008` | `c13` | `t13` / `t13-a` | B8 | When someone important forgets your birthday | Keep prompt; quiet emotional scene craft |
| `c13-009` | `c13` | `t13` / `t13-a` | B8 | "I wish you had come sooner" | Keep prompt; slow-burn dramatic tension |
| `c13-010` | `c13` | `t13` / `t13-c` | B8 | An inconvenient or embarrassing superpower | Keep prompt; comic speculative premise |
| `c13-011` | `c13` | `t13` / `t13-b` | B8 | A misdelivered ransom note in your mailbox | Keep prompt; suspense dilemma |
| `c13-012` | `c13` | `t13` / `t13-c` | B8 | The morning everyone else vanished | Fix truncated title |
| `c13-013` | `c13` | `t13` / `t13-a` | B8 | Someone's first encounter with death | Keep prompt; quiet literary fiction scene |
| `c13-014` | `c13` | `t13` / `t13-b` | B8 | Trying to pass off an unwanted task | Fix truncated title |
| `c13-015` | `c13` | `t13` / `t13-b` | B8 | The unexpected bouquet on Valentine's Day | Fix truncated title |
| `c13-016` | `c13` | `t13` / `t13-a` | B8 | Two points of view at a stoplight crash | Keep prompt; dual-POV craft showcase |
| `c13-017` | `c13` | `t13` / `t13-a` | B8 | Opening a story with your first morning object | Differentiate vs c02-001: imaginative story launchpad vs real routine |
| `c14-001` | `c14` | `t08` / `t08-c` | B6 | Close-up of an everyday object | Relocated c14 -> t08-c; tighten 428-char item wall into crisp flagship prompt |

---

## 8. Eight Balanced Parallel Build Batches (Engineering Plan)

The 13 categories partition cleanly into **8 whole-category build batches** with **zero split categories** (preventing merge conflicts across parallel engineers) and **effort-weighted sizing** (high-craft Fiction, Memoir, and Relationship-Debate standalone batches carry 25 to 27 prompts, while paired batches with shared archetypes carry 34 to 38 prompts).

| Batch | Batch Name | Categories Owned | Legacy | Exp | Total | Dominant Archetypes | Authoring Focus |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Batch 1** | Self, Identity & Inner Weather | `t01` (Identity & Self-Knowledge) + `t06` (Emotions & Well-Being) | 31 | 3 | **34** | A01, A05 | Reflective/Personal self-knowledge paired with emotional nuance and physical/mental well-being. |
| **Batch 2** | Daily Rhythm, Craft & Ambition | `t02` (Everyday Life & Routines) + `t09` (Work, Learning & Money) | 32 | 6 | **38** | A01, A02, A07, A06 | Everyday routines, habits, and digital life paired with work ethics, learning, money, and future vision. |
| **Batch 3** | Connection, Mentorship & Epistolary Voice | `t03` (Family & Friendship) + `t12` (Personal & Practical Letters) | 33 | 5 | **38** | A03, A09 | Family, friendship, and human kindness paired directly with personal, reflective, and practical letters. |
| **Batch 4** | Love, Intimacy & Relationship Perspectives | `t04` (Love & Dating) | 25 | 0 | **25** | A03, A07 | Standalone deep batch balancing personal heartbreak/partnership with nuanced modern dating debates. |
| **Batch 5** | Memoir, Turning Points & Time | `t05` (Memories & Milestones) | 26 | 1 | **27** | A04 | Standalone memoir batch spanning childhood firsts, setbacks, resilience arcs, and looking across time. |
| **Batch 6** | Place, Culture, Food & Sensory Craft | `t07` (Home, Places & Culture) + `t08` (Food, Senses & Observation) | 27 | 9 | **36** | A02, A04 | Home, nature, and travel paired seamlessly with culinary writing and the expanded sensory-observation studio. |
| **Batch 7** | Culture, Criticism, Ethics & Big Ideas | `t10` (Books, Art & Media) + `t11` (Society, Ethics & Philosophy) | 24 | 12 | **36** | A06, A07, A08 | Books, art, media criticism, and curiosity paired with civic debate, AI ethics, philosophy, and thought experiments. |
| **Batch 8** | Fiction, Scene Craft, Worldbuilding & Lyric | `t13` (Fiction & Storytelling) | 17 | 8 | **25** | A10 | Standalone high-craft creative batch covering dialogue/subtext, moral drama, worldbuilding, unreliable POV, poetry, and braided nonfiction. |
| **Total** | **All 8 Parallel Batches** | **All 13 Categories (`t01`..`t13`)** | **215** | **44** | **259** | **A01 through A10** | **100% coverage, zero category splits** |

### Parallel Engineer Handoff Rules
1. **File modularity:** Author each category as an independent data module (or batch fragment merged by a deterministic build/index step) so all 8 batch engineers work in parallel with zero merge conflicts.
2. **ID immutability:** Never alter a legacy ID (`c01-001`..`c14-001`) or invent any expansion prefix beyond `x12`. All IDs must pass `/^(?:c(?:0[1-9]|1[0-4])|x(?:0[1-9]|1[0-2]))-\d{3}$/`.
3. **Style discipline:** Pick 2 to 3 styles per prompt strictly from the subcategory's approved styles in Section 6; never force irrelevant styles onto sensitive or mismatched prompts.
4. **Zero em dashes:** Run an automated check rejecting `\u2014` across all generated JSON/JS modules before merge.
5. **Backward-compatible `writingDrafts.js` & tests:** Update `validId` in `src/web/writingDrafts.js` to accept both `c01..c14` and `x01..x12`, while keeping `WRITING_DRAFT_PREFIX = 'artico.web.writing.draft.v1.'` unchanged so every existing user draft persists seamlessly.

---

## 9. Programmatic Verification Log

Verified directly against `/Users/kavi/Documents/kyoto/artico-web/src/web/writingPrompts.json` and the generated dossier:
- **Legacy IDs accounted for:** `215 / 215` (0 missing, 0 duplicates, 0 extra)
- **Expansion IDs accounted for:** `44 / 44` (`x01-001` through `x12-008`, 0 duplicates)
- **Total catalog size:** `259` curated prompts across `13` categories and `46` subcategories
- **Regex check (`/^(?:c(?:0[1-9]|1[0-4])|x(?:0[1-9]|1[0-2]))-\d{3}$/`):** `259 / 259` PASS
- **Batch coverage check:** `8 / 8` batches sum to `259` prompts across all `13` unique categories
- **Em dash hygiene check (`\u2014`):** `0` occurrences in the entire output file
