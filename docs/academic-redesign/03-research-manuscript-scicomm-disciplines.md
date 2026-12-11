# Academic & Research Writing Redesign: Research Dossier for Parts VI, VII, and VIII

**Scope:** Full Manuscript Development (Part VI), Scientific & Technical Communication (Part VII), and Live-Verified Open-Access Published Paper Excerpts Across 7 Disciplinary Families (Part VIII).  
**Target Audience:** Artico curriculum authors, EAP/scientific-communication lesson designers, and frontend/UI engineers building interactive manuscript-annotation, statistical-reporting, and disciplinary-switching tools.  
**Verification Standard:** Every scholarly framework, DOI, publication date, reporting guideline, official URL, open license, and verbatim excerpt in this dossier was live-verified via Crossref API, OpenAlex API, NCBI PubMed Central (PMC) JATS XML, SpringerLink/Nature Open Access HTML, and arXiv HTML. All 14 disciplinary exemplar articles in Part VIII carry explicit **Creative Commons Attribution 4.0 International (CC BY 4.0)** licenses permitting educational reuse and adaptation with proper attribution.

---

## PART VI: Writing a Research Paper (Full Manuscript Development)

### 6.1 Historical Context and the Macro-Architecture of IMRaD

The modern empirical research article is not a natural chronicle of laboratory work; it is a tightly engineered rhetorical genre designed for selective reading by peer specialists. Sollaci and Pereira (2004, *Journal of the Medical Library Association* 92(3):364-367; PMID 15243643; PMCID PMC442179) documented that the **IMRaD** structure (Introduction, Methods, Results, and Discussion) grew from roughly 10% of original biomedical articles in the 1940s to near-universal adoption by the 1980s. Its dominance rests on modular retrievability: readers rarely read research papers linearly from page 1 to page 15; instead, they triangulate Title -> Abstract -> Figures/Tables -> Results/Discussion -> Methods.

To unify macro-structure with paragraph-level and sentence-level craft, Artico's Part VI should combine **John M. Swales's genre-move pedagogy** (Swales 1990; Swales 2004, DOI `10.1017/CBO9781139524827`; Swales & Feak 2012, *Academic Writing for Graduate Students*, 3rd ed., University of Michigan Press, ISBN `978-0472034758`) with **Mensh and Kording's (2017) Context-Content-Conclusion (CCC) principle** (*PLOS Computational Biology* 13(9):e1005619, DOI `10.1371/journal.pcbi.1005619`):

- **Macro-scale CCC:** Introduction supplies Context; Methods and Results supply Content; Discussion supplies Conclusion.
- **Meso-scale CCC (Section):** Each Results subsection opens with a brief question/rationale (Context), reports the experiment and measurements (Content), and states the immediate takeaway (Conclusion).
- **Micro-scale CCC (Paragraph):** Topic sentence orients the reader to known information (Context), middle sentences deliver new data or reasoning (Content), and the closing sentence crystallizes significance or bridges to the next move (Conclusion).

---

### 6.2 Section-by-Section Rhetorical Moves and Curriculum Blueprints

#### 1. Titles: Typology, Indexing, and Avoiding Hype

Empirical bibliometric and corpus studies (Soler 2007, *English for Specific Purposes* 26(1):90-102, DOI `10.1016/j.esp.2006.08.001`; Jamali & Nikzad 2011, *Scientometrics* 88(2):653-661, DOI `10.1007/s11192-011-0412-z`) classify research article titles into four canonical syntactic types:

| Title Type | Syntactic Pattern | Disciplinary Distribution | Pedagogical Trade-Offs (Searchability vs. Hype) | Verified Live Example (from Part VIII) |
| :--- | :--- | :--- | :--- | :--- |
| **Descriptive (Nominal / Indicative)** | Noun phrase naming topic, method, or object without stating the verdict | Dominant across Chemistry, Engineering, Mathematics, Physics, Social Sciences | High precision, low risk of overclaiming, strong keyword indexing; lower immediate salience if overly generic | *Acid anion electrolyte effects on platinum for oxygen and hydrogen electrocatalysis* (Kamat et al. 2022) |
| **Declarative (Full-Sentence / Claim-Stating)** | Finite clause declaring the main empirical finding | Common in Molecular Biology, Neuroscience, Genetics (*PLOS Biology*, *eLife*, *Cell*) | Maximizes scannability and claim visibility; high risk of overclaiming if study is observational or preliminary (discouraged in clinical RCTs) | *Gender inequality and self-publication are common among academic editors* (Liu et al. 2023, *Nature Human Behaviour*, DOI `10.1038/s41562-022-01498-1`) |
| **Compound (Colon / Hanging)** | `General Topic / Catchphrase: Specific Scope, Method, or Study Design` | Very common in Medicine (CONSORT/STROBE require study design in title), AI/CS, Humanities, Social Sciences | Best balance of conceptual hooks + metadata/searchability (front-loads core terms, appends design/acronym) | *Evaluating systematic targeted universal testing for tuberculosis in primary care clinics of South Africa: A cluster-randomized trial (The TUTT Trial)* (Martinson et al. 2023) |
| **Interrogative (Question)** | Direct question, often paired with a colon subtitle | Frequent in Psychology replications, Philosophy, and Humanities; rare in Chemistry/Engineering | Signals genuine epistemic openness (ideal for null/mixed replications); Jamali & Nikzad (2011) found question titles received more downloads but slightly fewer citations than descriptive titles in PLOS journals | *Are control processes domain-general? A replication of 'To adapt or not to adapt? The question of domain-general cognitive control' (Kan et al. 2013)* (Dudschig 2022) |

**Artico Teaching Rules for Titles:**
1. **Front-load high-value search terms** within the first 50-65 characters (search engines, PubMed, Google Scholar, and journal TOCs truncate long titles).
2. **Enforce design disclosure where required:** CONSORT 2010/2025, STROBE, and PRISMA 2020 explicitly require identifying the study design (e.g., "a randomized controlled trial", "a systematic review and meta-analysis") in the title.
3. **Eliminate hype and deadwood:** Cut throat-clearing phrases (*"A study of..."*, *"An investigation into..."*), unstandardized acronyms, and novelty adjectives (*"Novel"*, *"Groundbreaking"*, *"Revolutionary"*) unless referring to a genuinely distinct technical construct.

---

#### 2. Abstracts: Structured, Unstructured, and the *Nature* Summary Paragraph

Swales and Feak (2012) identify a core five-move sequence across research article abstracts:
1. **Background / Situation** (1-2 sentences: why the topic matters now)
2. **Present Research / Purpose** (1 sentence: gap or objective)
3. **Methods / Approach** (1-2 sentences: design, sample/system, analytical tools)
4. **Principal Results / Findings** (2-3 sentences: quantitative or analytical core outcomes)
5. **Conclusions / Implications** (1 sentence: what the findings change)

Three distinct publication formats must be taught explicitly in Artico:

1. **Structured Abstracts (Biomedical & Clinical Sciences; Health Policy):** Mandated by ICMJE Recommendations (`https://www.icmje.org/recommendations/`), CONSORT 2025 (Hopewell et al. 2025, *BMJ* 389:e081123, DOI `10.1136/bmj-2024-081123`), and PRISMA 2020 (Page et al. 2021, *PLOS Medicine* 18(3):e1003583, DOI `10.1371/journal.pmed.1003583`). Standard headings: *Background*, *Methods and Findings* (or *Methods* + *Results*), *Conclusions*, and *Trial Registration* (when applicable). Every primary outcome must include point estimate, 95% confidence interval, and exact p-value; limitations must appear inside the abstract (see Martinson et al. 2023 in Part VIII).
2. **Unstructured Single-Paragraph Abstracts (Physical Sciences, Engineering, CS, Social Sciences, Humanities):** Typically 150-250 words without subheadings, yet still internally organized by the 5 Swales & Feak moves. In Mathematics and Philosophy, the "Methods" move shrinks into a brief proof-strategy or argument-strategy clause ("For the proof, we establish...", "First, we argue... Second, we argue...").
3. **The *Nature* Bold-First-Sentence Summary Paragraph Model:** Verified directly from *Nature*'s official author specification (`https://www.nature.com/documents/nature-summary-paragraph.pdf` and `https://www.nature.com/nature/for-authors/formatting-guide`). Unlike conventional abstracts, *Nature*'s opening summary paragraph serves simultaneously as the abstract and the opening paragraph of the paper, runs ~150-200 words (up to ~300 words if a final broader perspective is added), **includes numbered references**, avoids opaque jargon/acronyms, and follows a strict 7-slot rhetorical funnel:
   - **Slot 1 (1-2 sentences):** Basic introduction to the field, comprehensible to a scientist in *any* discipline.
   - **Slot 2 (2-3 sentences):** More detailed background comprehensible to scientists in *related* disciplines.
   - **Slot 3 (1 sentence):** Clearly stated general problem or specific knowledge gap addressed by the study.
   - **Slot 4 (1 sentence):** Main result introduced by the canonical turn **"Here we show..."** (or **"Here we provide..."**, as in Jumper et al. 2021 AlphaFold in Part VIII).
   - **Slot 5 (2-3 sentences):** Explanation of what the main result reveals in direct comparison with prior knowledge, or how it advances the field.
   - **Slot 6 (1-2 sentences):** General context placing the conclusions in the wider discipline.
   - **Slot 7 (2-3 sentences, optional):** Broader perspective intelligible to any scientist.

**Keywords, MeSH, and Abstract-Text Parity:**
- **Keywords & Indexing:** Teach learners not to waste keyword slots repeating words already in the title verbatim. In biomedical manuscripts, map keywords to controlled **Medical Subject Headings (MeSH)**; in CS/AI, map to ACM Computing Classification System (CCS) concepts; in Economics, include JEL codes.
- **Abstract-Text Parity Audit:** A top peer-review rejection trigger is mismatch between numbers, sample sizes, or causal strength in the abstract vs. the main text (a documented vector of biomedical spin; Boutron et al. 2010). Artico should require learners to verify every numeric claim and hedge in their abstract against the Results section.

---

#### 3. Introductions: Swales's CARS Model (1990 vs. 2004 Revision)

John Swales introduced the **Create a Research Space (CARS)** model in *Genre Analysis* (1990) and substantially revised it in *Research Genres: Explorations and Applications* (2004, DOI `10.1017/CBO9781139524827`) to account for cross-disciplinary variation, cyclical literature reviews, and non-adversarial niche-building. Curriculum authors should explicitly teach the **2004 revision** while noting its evolution from 1990:

| Move | Swales (1990) Original Steps | Swales (2004) Revised Steps | Pedagogical Guidance for Artico |
| :--- | :--- | :--- | :--- |
| **Move 1: Establishing a Territory** | Step 1: Claiming centrality<br>Step 2: Making topic generalizations<br>Step 3: Reviewing items of previous research | **Topic generalizations of increasing specificity** *(citations required throughout)* | Move from broad problem significance to specific technical context in a controlled funnel. Integrate citations synthetically by theme, not author-by-author chronological summaries. |
| **Move 2: Establishing a Niche** | Step 1A: Counter-claiming<br>Step 1B: Indicating a gap<br>Step 1C: Question-raising<br>Step 1D: Continuing a tradition | **Step 1A: Indicating a gap** *OR*<br>**Step 1B: Adding to what is known**<br>**Step 2 (optional): Presenting positive justification** *(citations possible)* | Crucially, Swales (2004) recognized that niches need not be purely negative: writers can justify a study positively (e.g., new dataset, new algorithm, new geographic scope, timely practical need) without attacking prior scholars. |
| **Move 3: Occupying the Niche (1990) -> Presenting the Present Work (2004)** | Step 1A: Outlining purposes *or* Step 1B: Announcing present research<br>Step 2: Announcing principal findings<br>Step 3: Indicating RA structure | **Step 1 (obligatory):** Announcing present research descriptively and/or purposively<br>**Step 2 (optional):** Presenting RQs or hypotheses<br>**Step 3 (optional):** Definitional clarifications<br>**Step 4 (optional):** Summarizing methods<br>**Step 5 (PISF):** Announcing principal outcomes<br>**Step 6 (PISF):** Stating the value of the present research<br>**Step 7 (PISF):** Outlining the structure of the paper | **PISF = "Probable in Some Fields, but Unlikely in Others."** Steps 5-6 are standard in *Nature*/Biology/CS/Physics; Step 7 (roadmap paragraph) is obligatory in Mathematics, Economics, Engineering, and Philosophy, yet rare in clinical Medicine. |

**Cyclical Patterning (Move 1 <-> Move 2 Loops):** Long introductions in Social Sciences, Engineering, and Biology rarely execute Move 1 -> Move 2 -> Move 3 once. Instead, they cycle (`M1 -> M2 -> M1 -> M2 -> M3`), identifying a theoretical gap in loop 1 and an empirical or methodological gap in loop 2 before converging on Move 3.

**Gap Construction Without Disparaging Prior Work (Collegial Niche-Building):**
Novice graduate writers frequently commit two opposite errors in Move 2: either omitting the gap entirely (leaving reviewers asking "So what?") or attacking prior authors rudely (*"Smith (2019) completely failed to account for..."*). Teach the **Concession + Scope-Limitation Pivot** formula:
- *Hostile:* "Hoffmann et al. (2022) made a serious mistake by ignoring inference costs."
- *Collegial (verified model from Touvron et al. 2023, LLaMA):* "The objective of the scaling laws from Hoffmann et al. (2022) is to determine how to best scale the dataset and model sizes for a particular training compute budget. However, this objective disregards the inference budget, which becomes critical when serving a language model at scale."
Notice the mechanism: **first credit the prior work accurately on its own stated objective, then pivot via `However` / `Yet` / `While` to the unmet boundary condition.**

**Research Questions and Hypotheses (Move 3, Step 2):**
- **Hypotheses** belong where prior theory supports a directional, falsifiable prediction ("We hypothesized that targeting high-risk groups for universal TB testing, irrespective of whether they report symptoms or not, would identify additional patients with TB" - Martinson et al. 2023).
- **Research Questions** belong in exploratory, descriptive, comparative, or qualitative/humanistic inquiries where forcing an artificial directional hypothesis creates post-hoc HARKing (Hypothesizing After the Results are Known).

---

#### 4. Methods: Reproducibility, Voice, Operationalization, and Reporting Standards

The Methods section has one overriding epistemic test: **Could a competent peer in a different laboratory or institution reproduce the exact workflow, inclusion decisions, and statistical estimates without emailing the authors?**

1. **Ordering Principle (Functional vs. Chronological):**
   - Simple single-experiment studies use **chronological order** (Sampling/Recruitment -> Materials/Apparatus -> Experimental Procedure -> Outcome Measurement -> Statistical Analysis).
   - Complex multi-method studies use **functional modular subheadings** (e.g., *Ethics statement*, *Study design and setting*, *Eligibility*, *Interventions*, *Outcome definitions*, *Sample size / power calculation*, *Statistical analysis*, *Sensitivity analyses*).
2. **Voice and Tense (Past Passive vs. Active "We"):**
   - **Tense:** Simple past tense for actions performed specifically in this study (*"We prepared 0.1 M electrolyte solutions..."*, *"Sixty-two clinics were randomized..."*); simple present tense for enduring properties of instruments, software, equations, or standard definitions (*"Controlled data is defined as a dataset..."*).
   - **Voice:** Contrary to outdated 1970s myths banning first-person pronouns, modern top-tier journals (*Nature*, *PLOS*, *Communications Chemistry*, *Communications Engineering*, *Nature Human Behaviour*) freely use **active "we" for consequential methodological choices** (model specification, exclusion rules, experimental preparation) and **past passive when the object/apparatus is the grammatical theme** (*"All glassware was piranha-cleaned..."*, *"Electrochemical measurements were performed..."*). Mixing both intentionally keeps the topic-stress flow smooth (Swales & Feak 2012).
3. **Operational Definitions:** Abstract constructs ("controlled crowdsourced data", "treatment adherence", "within-job pay gap", "toxicity score") must be explicitly mapped to concrete measurable variables, thresholds, and instrument tolerances (e.g., Matarazzo et al. 2022 defining 7 controllability dimensions; Kamat et al. 2022 reporting exact chemical purity 99.999% trace metals basis and electrode roughness factor 1.002).
4. **Statistical Software, Packages, and Reproducible Pipelines:** Specify exact software name, major/minor version, specific packages/functions, random seeds (where applicable), model equations, missing-data handling (e.g., multiple imputation vs. complete-case), and multiple-comparison corrections.
5. **Reporting Guidelines, Ethics/IRB, and Data/Code Availability:**
   - Anchor learners in the **EQUATOR Network** (`https://www.equator-network.org/`):
     * **CONSORT 2010** (Schulz, Altman & Moher 2010, *BMC Medicine* 8:18, DOI `10.1186/1741-7015-8-18`) and **CONSORT 2025** (Hopewell et al. 2025, *BMJ* 389:e081123, DOI `10.1136/bmj-2024-081123`) for randomized controlled trials.
     * **STROBE** (von Elm et al. 2007, *Bull World Health Organ* 85(11):867-872, DOI `10.2471/blt.07.045120`) for observational cohort, case-control, and cross-sectional studies.
     * **PRISMA 2020** (Page et al. 2021, *PLOS Medicine* 18(3):e1003583, DOI `10.1371/journal.pmed.1003583`) for systematic reviews and meta-analyses.
     * **ARRIVE 2.0** (Percie du Sert et al. 2020, *PLOS Biology* 18(7):e3000410, DOI `10.1371/journal.pbio.3000410`) for in vivo animal research.
   - **Mandatory Compliance Blocks:** Institutional Review Board (IRB) / ethics committee name and protocol reference number, informed consent procedure, prospective trial or OSF preregistration ID and date, Data Safety Monitoring Board (DSMB) oversight where relevant, and persistent FAIR data/code repository DOIs (Zenodo, Dryad, OSF, Figshare, GitLab/GitHub release tags), explicitly distinguishing open data from restricted third-party data.

---

#### 5. Results: Storyline Order and the 3-Element Results Paragraph

The single most common novice mistake in Results sections is **lab-notebook chronology** ("First we ran assay 1, then in March we tried assay 2, which failed, so we switched to assay 3..."). Published Results sections instead follow **storyline (claim-driven) order**, presenting the primary hypothesis or central benchmark first, followed by mechanistic decomposition, robustness/sensitivity checks, and boundary conditions.

**Swales & Feak (2012) 3-Element Results Move Architecture:**
1. **Element 1: Locating the Finding (Metatextual Pointer):** Direct the reader to the visual evidence cleanly. Prefer **parenthetical pointers attached to the substantive claim** (*"Platinum ORR activity was fourfold higher in HNO3 than in H2SO4 at 0.9 V_RHE (Fig. 3a)"*) over low-information meta-openers (*"Figure 3a shows the results of the ORR activity experiment"*).
2. **Element 2: Highlighting Core Patterns and Quantitative Comparisons:** Synthesize trends, direction, magnitude, and precision (means/medians, effect sizes, 95% CIs, exact p-values) **without narrating every cell of a table**. Rule of thumb: prose states the *pattern* and key anchor numbers; tables hold the *lookup matrix*.
3. **Element 3: Noting Exceptions, Anomalies, and Null Sub-Results:** Immediately report outliers, non-replicated subsets, failure modes, or unpredicted deviations (*"However, this is not the case in the three Central and Eastern European countries..."* - Penner et al. 2023; *"Two outlying facilities with a change of -8.9 and -13.2... We were unable to identify a reason..."* - Martinson et al. 2023).

**Verb Tense Discipline in Results:**
- Use **simple past tense** for observed outcomes and analyses performed (*"Intervention clinics diagnosed 6,777 patients..."*, *"Accuracy decreased substantially..."*).
- Use **simple present tense** when describing what a figure, table, or model structurally displays (*"Figure 1 depicts how the within-job and overall gender gaps have changed..."*).
- Use **declarative claim subheadings** in biology/experimental fields (*"Protein G2 of phage H70 is an active anti-CRISPR of the family AcrIF7"* - Figueroa et al. 2023) vs. **descriptive topic subheadings** in medicine/economics/mathematics (*"Primary comparison: Contemporaneous TUTT versus control clinics"* - Martinson et al. 2023).

---

#### 6. Figure Legends and Table Captions: The Self-Contained Stand-Alone Rule

Grounded in Rougier, Droettboom, and Bourne (2014, *Ten Simple Rules for Better Figures*, *PLOS Computational Biology* 10(9):e1003833, DOI `10.1371/journal.pcbi.1003833`) and editorial guidelines of *Nature* and *PLOS*, every figure legend and table caption must satisfy the **Stand-Alone Rule**: a specialist reading *only* the figure and its legend (without flipping back to Methods or Results prose) must understand what was tested, what each visual mark encodes, and how uncertainty was quantified.

**Four Mandatory Components of a Publication-Grade Legend:**
1. **Concise Title Phrase (Bold First Sentence):** Declarative or descriptive headline summarizing the entire multi-panel figure (*"Accuracy of AlphaFold on recent PDB structures."* - Jumper et al. 2021, Fig. 2).
2. **Brief Experimental/Analytical Context:** Only the essential conditions needed to interpret the axes (e.g., electrolyte molarity, temperature, inclusion filter, time window), without pasting full Methods paragraphs.
3. **Complete Visual Encoding Key:** Explicitly define every panel label (`a`, `b`, `c`), line style, color, shaded band, symbol shape, scale bar, **exact sample size `n` and unit of analysis** (e.g., `n = 3,144 protein chains`, not just `n = 3`), and **exact definition of error bars** (never leave error bars undefined: state whether bars represent SD, SEM, IQR, 95% confidence interval, or 95% bootstrap percentile interval with number of resamples).
4. **Statistical Test Specification:** Name the exact statistical test, whether two-sided or one-sided, multiple-testing adjustment, and exact p-value or interval method (e.g., *"Points correspond to the mean accuracy; error bars are 95% confidence intervals (Student t-test) of the mean on a per-residue basis."* - Jumper et al. 2021, Fig. 2b).

*Table Caption Specifics:* Table titles sit **above** the table; footnotes sit **below** the table explaining every abbreviation, unit, missing-data code (`NA`), imputation rule, and statistical superscript.

---

#### 7. Discussion: Synthesizing Hopkins & Dudley-Evans (1988), Swales & Feak (2012), and Yang & Allison (2003)

Hopkins and Dudley-Evans (1988, *English for Specific Purposes* 7(2):113-121, DOI `10.1016/0889-4906(88)90029-4`) identified **11 cyclical rhetorical moves** in Discussion sections (Background information; Statement of results [the **sole obligatory move**]; Expected/unexpected outcome; Reference to previous research for comparison; Explanation of unexpected outcome; Exemplification; Deduction; Hypothesis; Reference to previous research for support; Recommendation for further research; Justification). Yang and Allison (2003, *English for Specific Purposes* 22(4):365-385, DOI `10.1016/s0889-4906(02)00026-1`) refined how Discussions cycle from specific findings outward toward broader theoretical and applied claims.

For Artico's curriculum, distill these research findings into a **5-Stage Inverted-Funnel Discussion Blueprint** (moving from narrow study-specific verdict outward to field-level significance):

1. **Stage 1 - Direct Answer to the Research Question (Opening Paragraph):** Open immediately with the central answer or headline verdict in plain prose (no throat-clearing rehash of Introduction background!). If the primary target was missed, state it candidly in sentence 1 (see Martinson et al. 2023 in Part VIII).
2. **Stage 2 - Comparison with Prior Literature (Cycles of Convergence & Divergence):** Interpret *why* your numbers agree with or diverge from landmark prior studies (differences in sample frame, measurement instrument, baseline period, operationalization, or historical context).
3. **Stage 3 - Mechanistic or Theoretical Explanation:** Propose plausible physical, biological, cognitive, or institutional mechanisms linking cause and effect, clearly distinguishing what your data *demonstrated* from what remains a *testable hypothesis* (*"One such possibility... Rigorous operando studies... would help probe this hypothesis"* - Kamat et al. 2022).
4. **Stage 4 - Honest Limitations and Alternative Explanations:** Devote an explicit paragraph or subsection to methodological constraints, potential confounders, measurement error, scope boundaries, and sensitivity checks. Teach learners to avoid two failure modes:
   - *Defensive dismissal:* Claiming limitations do not matter.
   - *Self-sabotage:* Ending the manuscript on a weak list of flaws without explaining what inferences *still remain robust* despite the constraints (see Penner et al. 2023 Limitations subsection in Part VIII).
5. **Stage 5 - Calibrated Broader Significance (Without Overclaiming):** Connect the findings to theoretical frameworks, clinical/engineering practice, or policy, strictly bounded by the study's external validity and design tier.

---

#### 8. Conclusions and Future Directions: Synthesis vs. Abstract Copy-Paste

Yang and Allison (2003, DOI `10.1016/s0889-4906(02)00026-1`) showed that standalone Conclusion sections execute three distinct moves: **(1) Summarizing the study** (at a higher conceptual altitude than Results), **(2) Evaluating the study** (contribution + scope boundaries), and **(3) Deductions/Recommendations** (theoretical, methodological, or practical forward paths).

**Three Anti-Patterns Artico Must Train Out of Learners:**
1. **Abstract Copy-Paste:** Pasting reworded Abstract sentences into Conclusions wastes the reader's time; the Abstract *previews* a paper the reader has not read, whereas the Conclusion *synthesizes* what the reader now knows after seeing the evidence and limitations.
2. **New Data Ambush:** Never introduce new statistics, citations, or unanalyzed findings in the Conclusion.
3. **Vacuous Future Directions ("More research is needed"):** Replace empty filler with **falsifiable next-step questions** specifying the exact missing variable, population, or apparatus (e.g., *"The key questions that remain are whether this approach provides a morbidity, mortality, and transmission benefit, and whether it is possible for TUTT to be implemented in a sustainable way, especially in settings with fewer resources or lower HIV prevalence than South Africa."* - Martinson et al. 2023).

---

### 6.3 Non-IMRaD Manuscript Structures Across Disciplines

A major limitation of generic academic writing courses is pretending that IMRaD governs all scholarship. Artico must explicitly teach **five major non-IMRaD architectures** alongside IMRaD:

| Architecture | Canonical Disciplines & Flagship Venues | Canonical Section Sequence | Critical Writing Mechanics Unique to This Structure |
| :--- | :--- | :--- | :--- |
| **1. IRDaM (Methods-Last)** | Molecular Biology, Physics, Chemistry, Interdisciplinary Science (*Nature*, *Science*, *Cell*, *PLOS Biology*, *Nature Communications*, *Nature Human Behaviour*) | Summary Paragraph -> Introduction/Main -> Results (often with sub-headers) -> Discussion -> **Methods** -> Extended Data / Supplementary | Because readers encounter Results *before* Methods, every Results paragraph must embed **1-2 sentences of micro-methodological signposting** (key assay, sample size, control condition) so the data remain intelligible without flipping to the back. |
| **2. Definition-Theorem-Proof-Example / Counterexample** | Pure & Applied Mathematics, Theoretical CS, Mathematical Statistics (*Inventiones mathematicae*, *Mathematische Annalen*, *Discrete & Computational Geometry*, *Forum of Mathematics*) | Abstract -> 1. Introduction (history, gap, **Main Theorems stated up front**, paper roadmap) -> 2. Preliminaries & Notation -> 3-N. Technical Lemmas, Propositions, Main Proof(s) -> Counterexamples / Sharpness / Open Problems | Follows Halmos's (1970) "spiral plan" and Higham (2020, DOI `10.1137/1.9781611976106`): motivate *before* formalizing, state the Main Theorem in Section 1 before 20 pages of lemmas, open every section with a 2-sentence signposting roadmap, and use counterexamples to prove optimality of bounds (see Cavalletti & Milman 2021; Bakke Bjerkevik 2021). |
| **3. Problem-Related Work-Architecture-Evaluation** | Computer Science, Systems, AI/ML, Robotics, HCI (NeurIPS, ICML, ACL, SOSP, OSDI, IEEE/ACM Transactions) | Abstract -> 1. Introduction (problem, gap, bulleted **Contributions** list) -> 2. System/Model Architecture & Approach -> 3. Experimental Setup & Main Benchmarks -> 4. Ablations / Error Analysis / Ethics & Compute Footprint -> 5. **Related Work** (often placed near the end in AI/ML, or Section 2 in Systems) -> 6. Limitations & Conclusion | Explicit bulleted "Our contributions are threefold..." block in Intro; **ablation studies** isolating each architectural component's gain; dedicated **Bias/Safety/Threats to Validity** and compute/carbon accounting sections (see Touvron et al. 2023; Jumper et al. 2021). |
| **4. Thesis-Evidence-Counterargument-Objection-Reply** | Analytic Philosophy, Literary Studies, History, Law, Rhetoric, Film/Media Studies (*Philosophical Studies*, *Synthese*, *Philosophers' Imprint*, *PMLA*, *Humanities and Social Sciences Communications*) | Abstract -> 1. Introduction (orthodoxy/problem, **explicit thesis**, numbered roadmap) -> 2. Exegesis / Conceptual Distinctions -> 3. Positive Argument or Close Textual/Archival Evidence -> 4. **Objections and Replies** (steel-manning strongest rival views) -> 5. Broader Implications / Conclusion | Relies on conceptual precision, charitable reconstruction ("steel-manning") of rival positions before refutation, first-person argumentative agency (*"I argue..."* / *"We defend..."*), and rich explanatory footnotes/endnotes (see Flores & Woodard 2023; Beguš 2024). |
| **5. Theoretical-Empirical-Policy** | Economics, Political Science, Quantitative Sociology, Public Policy (*AER*, *QJE*, *APSR*, *Nature Human Behaviour*) | Abstract -> 1. Introduction (puzzle, identification strategy, preview of magnitudes, contribution to literature) -> 2. Theoretical Framework / Institutional Background -> 3. Data & Empirical Strategy (identification assumptions) -> 4. Main Empirical Results -> 5. Mechanisms, Heterogeneity & Robustness/Sensitivity Checks -> 6. Policy Implications & Conclusion | Introductions routinely run 3-5 pages and preview the full identification strategy and headline elasticities; sharp separation between **reduced-form estimates**, **robustness/placebo checks**, and **external validity limits** for policy recommendations (see Penner et al. 2023). |

---

### 6.4 Actionable Curriculum and UI Engineering Specifications for Part VI

- **Interactive Widget 1 - "CARS Move X-Ray" (Highlighter & Gap-Builder):** Learners inspect real CC BY 4.0 Introductions (Part VIII), tag text spans as `M1: Territory`, `M2: Niche (Gap / Positive Justification)`, or `M3: Present Work (Step 1-7 / PISF)`, and then practice rewriting hostile gap statements into collegial Concession + Pivot sentences.
- **Interactive Widget 2 - "Title & Abstract Calibrator":** Side-by-side editor that flags missing CONSORT/STROBE study-design terms, measures character count for indexing visibility, audits hype words, and scores a learner's draft against the 7-slot *Nature* Summary Paragraph or 5-move Swales & Feak template.
- **Interactive Widget 3 - "Figure Legend Completeness Checker":** Presents a published chart with a stripped-down defective caption; learners interactively add the 4 missing slots (title, experimental context, error-bar definition + exact `n`, statistical test) until all 4 stand-alone audit checks turn green.
- **Interactive Widget 4 - "Manuscript Skeleton Switcher":** Allows learners to toggle the *same* research scenario across IMRaD, IRDaM, CS Architecture-Evaluation, Math Theorem-Proof, and Humanities Thesis-Objection-Reply, highlighting how signposting shifts when Methods or Related Work relocate.

---

## PART VII: Scientific & Technical Communication

### 7.1 Quantitative and Statistical Reporting (Post-2016/2019 Standards)

Modern scientific writing instruction must explicitly retire outdated "bright-line `p < 0.05` = true / `p >= 0.05` = no effect" rhetoric. Three landmark methodological statements anchor Artico's Part VII:

#### A. The 2016 ASA Statement on *p*-Values (Wasserstein & Lazar 2016)
Published in *The American Statistician* 70(2):129-133 (DOI `10.1080/00031305.2016.1154108`), the American Statistical Association established **six binding principles** that translate directly into prose rules for Artico:

| ASA Principle (Wasserstein & Lazar 2016) | Prohibited Novice Prose (Error Pattern) | Rigorous Post-2016 Scientific Prose |
| :--- | :--- | :--- |
| **1. *p*-values indicate how incompatible data are with a specified statistical model.** | "The *p*-value proves the drug works." | "The observed difference is poorly compatible with the null model of zero treatment effect (`p = 0.008`)." |
| **2. *p*-values do NOT measure the probability that the studied hypothesis is true, or that data arose by random chance alone.** | "There is a 97% chance our hypothesis is true (`p = 0.03`)." | "Assuming the null model and all auxiliary modeling assumptions hold, data as extreme as or more extreme than observed would occur with probability `0.03`." |
| **3. Scientific conclusions and policy decisions should NOT be based only on whether a *p*-value passes a specific threshold.** | "Because `p = 0.048`, the policy succeeded; because `p = 0.062` in Site B, it failed." | Compare effect estimates and 95% intervals across both sites jointly with study design, cost, and prior evidence. |
| **4. Proper inference requires full reporting and transparency.** | Reporting only the 2 of 18 subgroup comparisons that had `p < 0.05`. | Disclose all planned primary, secondary, and exploratory analyses, exact sample exclusions, and multiplicity adjustments. |
| **5. A *p*-value, or statistical significance, does NOT measure the size of an effect or the importance of a result.** | "The intervention had a highly significant impact (`p < 0.0001`)." *(actual effect: 0.4 mmHg blood pressure drop in n = 80,000)* | "Although precisely estimated (`-0.4 mmHg`, 95% CI `-0.6` to `-0.2`, `p < 0.001`), the magnitude falls well below the clinically meaningful threshold of `5 mmHg`." |
| **6. By itself, a *p*-value does NOT provide a good measure of evidence regarding a model or hypothesis.** | Reporting `p = 0.02` alone without point estimate, CI, or design context. | Pair exact *p*-value with effect size, 95% confidence/compatibility interval, baseline rate, and study-design limitations. |

#### B. Moving Beyond `p < 0.05` (ATOM) and Retiring "Dichotomania" (2019)
- **Wasserstein, Schirm & Lazar (2019)** (*The American Statistician* 73(sup1):1-19, DOI `10.1080/00031305.2019.1583913`) introduced the **ATOM** ethic for scientific prose: **A**ccept uncertainty, be **T**houghtful, **O**pen, and **M**odest. They explicitly advised authors to stop using the phrase *"statistically significant"* (and its cognates *"significantly different"*, *"p < 0.05"*, and *"nonsignificant"*) as a binary truth filter.
- **Amrhein, Greenland & McShane (2019)** (*Nature* 567(7748):305-307, DOI `10.1038/d41586-019-00857-9`, endorsed by **more than 800 signatories** across scientific disciplines) coined a critique of **"dichotomania"** (splitting continuous statistical evidence into "significant" vs. "non-significant"). They highlighted two pervasive errors in published manuscripts:
  1. **The "No-Difference" Fallacy:** Treating `p > 0.05` as proof of zero effect (e.g., declaring two studies "contradictory" when both estimate a relative risk of `1.20`, merely because Study A's 95% CI is `1.01-1.43` and Study B's 95% CI is `0.97-1.48`).
  2. **Compatibility Intervals:** Recasting 95% confidence intervals as **compatibility intervals** and explicitly discussing *both* the lower and upper bounds in prose: *"The estimated IRR was 1.14 (95% CI 0.94 to 1.38, p = 0.46), meaning the data are compatible with effects ranging from a 6% decrease to a 38% increase in monthly TB diagnoses."*

#### C. The Four-Pillar Quantitative Precision Rules (SAMPL & Health Numeracy Standards)
Anchored in the **SAMPL Guidelines** (Lang & Altman 2015 [epub 2014], *International Journal of Nursing Studies* 52(1):5-9, DOI `10.1016/j.ijnurstu.2014.09.006`) and Gigerenzer et al. (2007, *Psychological Science in the Public Interest* 8(2):53-96, DOI `10.1111/j.1539-6053.2008.00033.x`):

1. **Report Exact *p*-Values:** Write `p = 0.034` or `p = 0.46` (to two or three decimal places; use `p < 0.001` for very small values). Never write `p = NS`, `p < 0.05` (when exact value is known), or `p = 0.000` (software truncation artifact).
2. **Always Pair Absolute and Relative Magnitudes (Plus Baseline & Denominator):**
   - *Misleading:* "Screening reduced mortality by 50%."
   - *Rigorous:* "Screening reduced 10-year disease-specific mortality from 4 per 1,000 to 2 per 1,000 (absolute risk reduction: 2 per 1,000, or 0.2 percentage points; relative risk reduction: 50%, 95% CI 22% to 68%)."
3. **Never Confuse Percentage Points with Relative Percent Change:**
   - Moving from `10%` to `15%` is an increase of **5 percentage points** (`+5 pp`) and a **50% relative increase** (`(15 - 10)/10 = +50%`). Writing *"increased by 5%"* is strictly ambiguous and mathematically wrong if a reader interprets it relatively.
4. **Match Summary Statistics to Distributions and Always State Units & Denominators:**
   - Symmetric/approximately normal distributions: `mean (SD)`.
   - Skewed distributions: `median (IQR)` or `median (min, max)`.
   - Proportions: always report numerator and denominator alongside percentage (`28/106 [26.4%]`), especially when `n < 100` or denominators vary due to missing follow-up.
   - Standardize SI units with a space between number and unit (`20 mV s^-1`, `60 °C`, `1550 nm`), and avoid false precision (do not report `34.7824%` when `n = 23`).

---

### 7.2 Describing Graphs, Tables, Diagrams, and Equations in Prose

#### A. Visual-Prose Integration
- **Rule 1 (Foreground Evidence, Not Graphics):** Make the scientific phenomenon the grammatical subject and cite the visual in parentheses at the end of the clause.
  - *Weak:* "Table 2 shows the performance of LLaMA-13B and GPT-3 on MMLU."
  - *Strong:* "LLaMA-13B outperforms GPT-3 on most benchmarks despite having 10x fewer parameters (Table 2)."
- **Rule 2 (Walk the Reader Through Complex Multi-Panel Visuals Sequentially):** Orient the reader to axes and encoding first only when the visual representation is novel (e.g., Penner et al. 2023: *"The x axis plots the average annual change in the within-job gender gap for each country, and the y axis plots each country's average annual change in overall gender gap over this period."*), then immediately extract the quadrant pattern and key exceptions.
- **Rule 3 (Cross-Check Visual-Text Parity):** Every value mentioned in Results prose must match the corresponding table cell or plotted datum to the exact decimal place and rounding rule.

#### B. Integrating Equations Grammatically into Prose
Drawing on Paul R. Halmos (1970, *"How to Write Mathematics"*, *L'Enseignement Mathématique* 16(2):123-152) and Nicholas J. Higham (2020, *Handbook of Writing for the Mathematical Sciences*, 3rd ed., SIAM, DOI `10.1137/1.9781611976106`):

1. **Equations Are Grammatical Clauses or Noun Phrases:** Every displayed or inline equation functions as part of an English sentence and takes normal punctuation (a comma if followed by `where...`, a period if ending the sentence).
   - *Correct (from Somhorst et al. 2023):* `...giving measurements of the form μ ↦ P(μ) with`
     $$P(\mu) = \langle n_1, \ldots, n_m \mid U(V)\rho U(V)^{\dagger} \mid n_1, \ldots, n_m \rangle,$$
     `where μ = (n_1, ..., n_m) is a given pattern of detection events.`
2. **Never Begin a Sentence with a Mathematical Symbol:** Starting with `$f(x)$ is continuous` collides visually with the previous sentence's period. Insert a noun classifier: *"The function $f(x)$ is continuous"* or *"For every $x \in X$, the map..."*.
3. **Define Every Symbol Upon First Appearance (with Domain and Units):** Never drop undefined variables into a displayed equation. Follow displayed equations with a crisp `where` clause defining every new symbol in order of appearance, specifying its set/domain (mathematics/CS) or physical unit (physics/chemistry/engineering).
4. **Separate Adjacent Formulas with Words:** Avoid colliding notation like *"For $n \ge 2$, $x_n > 0$."* Write *"For every integer $n \ge 2$, the sequence satisfies $x_n > 0$."*
5. **Use Words Over Shorthand Quantifiers in Prose:** Do not write logical quantifiers (`∀`, `∃`, `⇒`, `s.t.`) inside running English sentences; write *"for all"*, *"there exists"*, *"implies"*, and *"such that"*.

---

### 7.3 Describing Mechanisms, Causal Pathways, and Causation vs. Correlation vs. Association

Empirical meta-research demonstrates widespread mismatch between study designs and causal language. **Haber et al. (2022)** (*American Journal of Epidemiology* 191(12):2084-2097, DOI `10.1093/aje/kwac137`) systematically evaluated observational health studies and found frequent misalignment between the causal strength implied in titles/abstracts/recommendations and the associational limits of the underlying methods. Complementing this finding, **Hernán (2018)** (*American Journal of Public Health* 108(5):616-619, DOI `10.2105/ajph.2018.304337`, *"The C-Word: Scientific Euphemisms Do Not Improve Causal Inference From Observational Data"*) warned against the opposite pathology: using evasive euphemisms (*"is linked to"*, *"is associated with"*) in the Results while issuing explicitly causal policy advice in the Discussion without stating the identifying causal assumptions (confounding control, exchangeability, positivity).

**Artico's Design-to-Verb Alignment Ladder:**

| Epistemic Level / Study Design | Legitimate Verbs & Phrases | Prohibited / Mismatched Verbs | Required Disclosure in Prose |
| :--- | :--- | :--- | :--- |
| **Level 1: Descriptive / Cross-Sectional Observational** | *was associated with, co-occurred with, correlated with, varied across, differed between, was higher among* | *caused, reduced, drove, led to, prevented, improved, resulted in* | Explicitly acknowledge potential confounding, reverse causality, and selection bias; do not smuggle causal policy prescriptions into the Conclusion. |
| **Level 2: Longitudinal / Predictive Modeling / ML** | *predicted, forecasted, was prospectively associated with, explained variance in, preceded* | *triggered, induced, determined, caused* | Distinguish predictive accuracy (out-of-sample AUC/RMSE) from causal intervention effect (a strong predictor can be a non-causal proxy). |
| **Level 3: Quasi-Experimental / Explicit Causal Inference (DiD, IV, RDD, Target Trial Emulation)** | *was estimated to increase/reduce [under parallel-trends / exclusion assumptions], appeared to shift* | Unqualified deterministic causal assertions ignoring identifying assumptions | State the causal estimand and core identifying assumption transparently (following Hernán 2018), and report placebo/sensitivity tests. |
| **Level 4: Randomized Controlled Trial / Controlled Physical-Biological Perturbation** | *increased, reduced, caused, blocked, shifted, modulated, demonstrated that X led to Y* | Overgeneralizing beyond tested population, dose, apparatus, or boundary conditions | Bound causal claims to the intervention protocol, comparator arm, follow-up duration, and tested regime (e.g., Kamat et al. 2022 bounding anion effects to pH 1 at 0.9 V_RHE). |

**Writing Mechanistic Pathways Cleanly:** Strong mechanistic prose chains four explicit links: **(1) Agent/Perturbation -> (2) Intermediate Physical/Biological/Cognitive Interaction -> (3) Measurable System State Change -> (4) Boundary Condition/Falsification Test.** Example (Somhorst et al. 2023): global unitary evolution `U` builds photon-photon entanglement -> local reduced density matrices relax to a maximum-entropy thermal state -> applying the inverse unitary `U†` restores the pure non-Gaussian initial state (`U†U = I`) -> verifying that equilibration arose from internal entanglement rather than environmental decoherence.

---

### 7.4 Communicating Uncertainty, Assumptions, Sensitivity Analyses, and Null/Inconclusive Results Without Spin

#### A. The Boutron Spin Taxonomy
**Boutron et al. (2010)** (*JAMA* 303(20):2058-2064, DOI `10.1001/jama.2010.651`), **Chiu, Grundy & Bero (2017)** (*PLOS Biology* 15(9):e2002173, DOI `10.1371/journal.pbio.2002173`), and **Boutron & Ravaud (2018)** (*PNAS* 115(11):2613-2619, DOI `10.1073/pnas.1710755115`) define **"spin"** as specific reporting practices that intentionally or unintentionally distort the interpretation of results so they appear more favorable than the data justify. Artico learners must master recognizing and eliminating all **five core spin mechanisms**:

1. **Outcome / Population Switching:** Burying a null primary intention-to-treat (ITT) endpoint while headlining a statistically significant secondary outcome, post-hoc subgroup analysis, within-group pre-to-post comparison, or modified per-protocol subset.
2. **Equivalence Fallacy on Non-Significant Trials:** Concluding that a new treatment is "as effective as" or "comparable to" standard care merely because a superiority test yielded `p > 0.05` (without a prespecified non-inferiority margin and adequate power).
3. **Linguistic Spin ("Marginally Significant" Euphemisms):** Describing `0.05 < p <= 0.10` as *"trending toward significance"*, *"marginally significant"*, *"approached significance"*, or *"borderline significant"*. **Olsson-Collentine, van Assen & Hartgerink (2019)** (*Psychological Science* 30(4):576-586, DOI `10.1177/0956797619830326`) documented widespread use of "marginally significant" phrasing across psychology journals despite its logical incoherence (a static *p*-value is not "moving" or "trending" toward anything).
4. **Abstract-vs.-Body Amplification:** Presenting hedged, nuanced caveats in the Discussion while omitting the null primary outcome or inflating causal certainty in the Title and Abstract.
5. **Unreported Analytic Flexibility / Cherry-Picked Sensitivity Checks:** Presenting a single favorable model specification without disclosing whether results shift under alternative exclusions, covariate sets, or trace-positive coding rules (contrast this with Martinson et al. 2023 in Part VIII, who transparently report four sensitivity specifications with exact IRRs, 95% CIs, and p-values ranging from `p = 0.46` to `p = 0.02`).

#### B. Actionable Protocol for Reporting Negative, Null, and Inconclusive Findings
Train learners to structure null/mixed results with four crisp sentences (exemplified live by Martinson et al. 2023 and Dudschig 2022 in Part VIII):
1. **Direct Verdict First:** State plainly that the data did not support the primary hypothesis or prespecified target.
2. **Precision & Compatibility Range:** Report the point estimate, 95% confidence/compatibility interval, exact *p*-value (or Bayes Factor), and whether the interval rules out practically important effects (distinguishing a *precisely null* result from an *underpowered inconclusive* result).
3. **Transparent Exploratory / Secondary Caveating:** If a secondary or subset analysis showed an apparent pattern, label it explicitly as exploratory/secondary, note its inconsistency with the combined or primary analysis, and refuse to elevate it into the headline conclusion.
4. **Constructive Diagnostic Value:** Explain *what the null result teaches the field* (boundary conditions of a theory, measurement sensitivity, feasibility constraints, or needed sample size for definitive follow-up).

#### C. Transparent Reporting of Assumptions and Sensitivity Analyses
Every empirical or computational manuscript should explicitly state:
- **Core Modeling/Experimental Assumptions:** e.g., parallel trends (DiD), proportional hazards (Cox regression), explicit vs. implicit solvent (DFT/AIMD, as transparently noted in Kamat et al. 2022 Methods), or controlled vs. uncontrolled sensor dimensions (Matarazzo et al. 2022).
- **Sensitivity / Robustness Reporting Pattern:** State the baseline estimate first, specify the exact perturbation tested (alternative outcome coding, outlier removal, variable harmonization, trace results included/excluded), and state quantitatively whether direction and magnitude remained stable.

---

### 7.5 Actionable Curriculum and UI Engineering Specifications for Part VII

- **Interactive Widget 1 - "Spin Detector Audit Lab":** Displays 6 realistic Results/Abstract drafts infected with Boutron spin patterns (subgroup switching, "approaching significance", equivalence fallacy, relative-only risk hype). Learners click offending spans, classify the spin category, and choose or compose an ATOM-compliant rewrite.
- **Interactive Widget 2 - "Percentage-Point vs. Relative-% Precision Sandbox":** Interactive numeric sliders (Baseline Rate `p1`, Treatment Rate `p2`, Sample Size `N`) that live-render the Absolute Difference (`pp`), Relative Change (`%`), NNT, and 95% CI, paired with sentence-completion checks forcing learners to state all three cleanly.
- **Interactive Widget 3 - "Design-to-Verb Alignment Gate":** Given a study-design card (e.g., "Cross-sectional survey of 1,400 undergraduates" vs. "Cluster-randomized trial of 62 clinics"), learners drag verbs along the 4-tier epistemic ladder; causal verbs on observational cards trigger immediate Haber (2022) / Hernán (2018) diagnostic feedback.
- **Interactive Widget 4 - "Equation-in-Prose Linter":** Checks learner-written technical paragraphs containing LaTeX math for 5 deterministic rules (no sentence-initial raw symbol, proper comma/period after displayed equations, every variable defined in a `where` clause, no bare quantifiers in prose, SI unit spacing).

---

## PART VIII: Authentic Open-Access Published Paper Excerpts Across All 7 Disciplinary Families

### 8.0 Live-Verification Audit Summary

All **14 peer-reviewed / landmark open-access papers** below (exactly **2 papers per disciplinary family** across all 7 required groups) were live-verified during dossier compilation against NCBI PMC JATS XML, SpringerLink/Nature OA HTML, arXiv HTML, Crossref, and OpenAlex APIs:
- **License Guarantee:** Every single one of the 14 selected papers is explicitly licensed under **CC BY 4.0** (`https://creativecommons.org/licenses/by/4.0/`), enabling Artico to display verbatim brief excerpts with full citation, DOI link, and CC BY 4.0 attribution footer cleanly and legally. (During screening, candidate chemistry articles under `CC BY-NC-ND 4.0` and `CC BY-NC 3.0` were deliberately rejected in favor of pure `CC BY 4.0` exemplars.)
- **Verbatim Guarantee:** Every single one of the **28 excerpts** (2 per paper) was programmatically verified character-for-character against the live retrieved full text.

---

### 8.1 Biology & Medicine

#### Paper 1 (Biology): Molecular Evolution & CRISPR-Cas Systems
- **Authors:** Wendy Figueroa, Adrian Cazares, Daniel Cazares, Yi Wu, Ana de la Cruz, Martin Welch, Luis Kameyama, Franklin L. Nobrega, Gabriel Guarneros
- **Year:** 2023
- **Full Title:** Distribution and molecular evolution of the anti-CRISPR family AcrIF7
- **Journal / Venue:** *PLOS Biology*, 21(4): e3002072
- **DOI:** `10.1371/journal.pbio.3002072`
- **Direct URLs:** `https://doi.org/10.1371/journal.pbio.3002072` | `https://pmc.ncbi.nlm.nih.gov/articles/PMC10155984/`
- **Open License:** CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** IRDaM (*Introduction -> Results -> Discussion -> Methods -> Supporting information*)

**Verbatim Excerpt 1A (Source: Abstract; 73 words):**
> "Anti-clustered regularly interspaced short palindromic repeats (CRISPRs) are proteins capable of blocking CRISPR-Cas systems and typically their genes are located on mobile genetic elements. Since their discovery, numerous anti-CRISPR families have been identified. However, little is known about the distribution and sequence diversity of members within a family, nor how these traits influence the anti-CRISPR’s function and evolution. Here, we use AcrIF7 to explore the dissemination and molecular evolution of an anti-CRISPR family."

**Verbatim Excerpt 1B (Source: Discussion, final paragraph; 47 words):**
> "The fact that proteins in sc5 share 62% similarity with those of the subcluster 1 (Table A in S2 Data), and can therefore be easily detected as potential homologs through BLAST searches, prompts us to be cautious about how we infer anti-CRISPR functions from sequence homology information."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 1A* executes a textbook 4-sentence **Swales CARS funnel inside an Abstract**: Sentence 1 defines the object and biological context (Move 1), Sentence 2 summarizes recent accumulation of knowledge (Move 1), Sentence 3 pivots sharply via `"However, little is known about..."` to identify a dual conceptual gap (Move 2, Step 1A), and Sentence 4 announces the present work using the high-agency active `"Here, we use..."` (Move 3, Step 1).
  - *Excerpt 1B* demonstrates **disciplined epistemic calibration in molecular biology**: rather than overclaiming function from sequence similarity alone, the authors anchor a quantitative observation (`62% similarity`), point directly to the supplementary data table (`Table A in S2 Data`), and model methodological caution (`"prompts us to be cautious about how we infer..."`). Notice also how the paper's Results section uses **declarative full-sentence subheadings** (e.g., *"Protein G2 of phage H70 is an active anti-CRISPR of the family AcrIF7"*) typical of *PLOS Biology* IRDaM prose.
- **Artico Teaching Purpose:** Primary exemplar in **Part VI (Lesson: CARS Funnel Compression & IRDaM Structure)** and **Part VII (Lesson: Distinguishing Homology/Correlation from Functional Proof)**. Interactive annotation task: color-code Moves 1-3 in Excerpt 1A and contrast declarative vs. topic subheadings.

---

#### Paper 2 (Medicine): Cluster-Randomized Clinical Trial (CONSORT Reporting & Non-Spin Null Primary Outcome)
- **Authors:** Neil A. Martinson, Bareng A. S. Nonyane, Leisha P. Genade, Rebecca H. Berhanu, Pren Naidoo, Zameer Brey, Anthony Kinghorn, Sipho Nyathi, Katherine Young, Harry Hausler, Lucy Connell, Keeren Lutchminarain, Khine Swe Swe-Han, Helena Vreede, Mohamed Said, Nina von Knorring, Lawrence H. Moulton, Limakatso Lebina
- **Year:** 2023 (published May 22, 2023)
- **Full Title:** Evaluating systematic targeted universal testing for tuberculosis in primary care clinics of South Africa: A cluster-randomized trial (The TUTT Trial)
- **Journal / Venue:** *PLOS Medicine*, 20(5): e1004237
- **DOI:** `10.1371/journal.pmed.1004237`
- **Direct URLs:** `https://doi.org/10.1371/journal.pmed.1004237` | `https://pmc.ncbi.nlm.nih.gov/articles/PMC10263318/`
- **Open License:** CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Classic Clinical IMRaD (*Structured Abstract with Trial Registration -> Introduction -> Methods -> Results -> Discussion*)

**Verbatim Excerpt 2A (Source: Results, subsection "Primary comparison: Contemporaneous TUTT versus control clinics"; 60 words):**
> "The unadjusted intention to treat between-arm difference in TB diagnoses by either or both Ultra and liquid culture per month was −1.96 (95% CI −7.22, 3.30). The incidence rate ratio (IRR), comparing the 2 arms, using Pearson regression to adjust for province and stratification by the number of TB patients diagnosed, was 1.14 (95% CI 0.94, 1.38, p = 0.46)."

**Verbatim Excerpt 2B (Source: Discussion, opening paragraph; 54 words):**
> "We did not meet our stated goal of diagnosing an additional 25% more adults with laboratory-confirmed pulmonary TB by augmenting symptom-directed TB testing in clinics with systematic universal TB testing of individuals at high risk of TB disease. The primary contemporaneous between-arm comparison was a nonsignificant 14% increase in TB diagnoses in intervention clinics."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 2A* is a gold-standard illustration of **SAMPL & CONSORT quantitative reporting**: the authors report the **unadjusted intention-to-treat absolute difference** (`-1.96` per clinic month, `95% CI -7.22, 3.30`) *before* the **adjusted relative measure** (`IRR 1.14`, `95% CI 0.94, 1.38`), explicitly name the regression adjustment variables (`province and stratification by the number of TB patients diagnosed`), and report an **exact *p*-value** (`p = 0.46`, not `p = NS`).
  - *Excerpt 2B* is one of the clearest published models of **anti-spin Discussion openings** (countering Boutron et al. 2010): although their prespecified difference-in-differences secondary analysis showed a 17% year-on-year relative increase (`p < 0.001`), the authors refuse to bury the primary failure. Sentence 1 leads bluntly with `"We did not meet our stated goal of diagnosing an additional 25% more adults..."`, modeling Hopkins & Dudley-Evans Move 2 (Statement of Results) with complete transparency.
- **Artico Teaching Purpose:** Cornerstone exemplar in **Part VI (Structured Clinical Abstracts, CONSORT Methods, Discussion Openings)** and **Part VII (ASA/Amrhein CI Interpretation & Anti-Spin Null Reporting)**. Interactive exercise: show learners a "spun" rewrite that leads with the secondary DiD result and have them restore the honest primary-first hierarchy of Excerpt 2B.

---

### 8.2 Physics & Chemistry

#### Paper 3 (Physics): Experimental Quantum Optics & Thermodynamics
- **Authors:** F. H. B. Somhorst, R. van der Meer, M. Correa Anguita, R. Schadow, H. J. Snijders, M. de Goede, B. Kassenberg, P. Venderbosch, C. Taballione, J. P. Epping, H. H. van den Vlekkert, J. Timmerhuis, J. F. F. Bulmer, J. Lugani, I. A. Walmsley, P. W. H. Pinkse, J. Eisert, N. Walk, J. J. Renema
- **Year:** 2023
- **Full Title:** Quantum simulation of thermodynamics in an integrated quantum photonic processor
- **Journal / Venue:** *Nature Communications*, 14: 3895
- **DOI:** `10.1038/s41467-023-38413-9`
- **Direct URLs:** `https://doi.org/10.1038/s41467-023-38413-9` | `https://pmc.ncbi.nlm.nih.gov/articles/PMC10314952/`
- **Open License:** CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** IRDaM (*Introduction -> Results -> Discussion -> Methods -> Supplementary information*)

**Verbatim Excerpt 3A (Source: Abstract; 64 words):**
> "One of the core questions of quantum physics is how to reconcile the unitary evolution of quantum states, which is information-preserving and time-reversible, with evolution following the second law of thermodynamics, which, in general, is neither. The resolution to this paradox is to recognize that global unitary evolution of a multi-partite quantum state causes the state of local subsystems to evolve towards maximum-entropy states."

**Verbatim Excerpt 3B (Source: Results, subsection "Certification"; 58 words):**
> "Crucially, time evolution preserves the purity of a quantum system; the system only appears to be equilibrated when considering the local dynamics. Therefore, in the ideal case, it should be possible to undo the time evolution after applying U. This leads to the evolution U†U = I, meaning that a revival of the initial, non-Gaussian state is observed."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 3A* showcases classic **physics paradox-resolution framing**: instead of opening with an engineering motivation or literature count, the authors open with a deep conceptual tension (`unitary, time-reversible evolution` vs. `second law of thermodynamics`), immediately clarifying both terms via parallel relative clauses (`"which is information-preserving and time-reversible"` vs. `"which, in general, is neither"`).
  - *Excerpt 3B* illustrates **mechanistic deductive prose and seamless equation integration**: the logical connective chain (`"Crucially..."` -> `"Therefore, in the ideal case..."` -> `"This leads to..."` -> `", meaning that..."`) translates an algebraic identity (`U†U = I`) immediately into an observable experimental signature (`"a revival of the initial, non-Gaussian state"`). Notice also the precision qualifier `"in the ideal case"`, cleanly distinguishing theoretical expectation from noisy experimental reality.
- **Artico Teaching Purpose:** Exemplar in **Part VI (Conceptual Paradox Introductions in Physics)** and **Part VII (Translating Equations into Experimental Consequences & Mechanistic Chains)**.

---

#### Paper 4 (Chemistry): Electrocatalysis & Surface Microenvironment Engineering
- **Authors:** Gaurav Ashish Kamat, José A. Zamora Zeledón, G. T. Kasun Kalhara Gunasooriya, Samuel M. Dull, Joseph T. Perryman, Jens K. Nørskov, Michaela Burke Stevens, Thomas F. Jaramillo
- **Year:** 2022
- **Full Title:** Acid anion electrolyte effects on platinum for oxygen and hydrogen electrocatalysis
- **Journal / Venue:** *Communications Chemistry*, 5(1): 20
- **DOI:** `10.1038/s42004-022-00635-1`
- **Direct URL:** `https://www.nature.com/articles/s42004-022-00635-1` (`https://doi.org/10.1038/s42004-022-00635-1`)
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** IRDaM (*Abstract -> Introduction -> Results -> Discussion -> Methods -> Data availability*)

**Verbatim Excerpt 4A (Source: Abstract; 55 words):**
> "Platinum is an important material with applications in oxygen and hydrogen electrocatalysis. To better understand how its activity can be modulated through electrolyte effects in the double layer microenvironment, herein we investigate the effects of different acid anions on platinum for the oxygen reduction/evolution reaction (ORR/OER) and hydrogen evolution/oxidation reaction (HER/HOR) in pH 1 electrolytes."

**Verbatim Excerpt 4B (Source: Methods; 47 words):**
> "We prepared 0.1 M (pH 1) electrolyte solutions for three strong acids using new stock solutions of the highest purity commercially available: perchloric (99.999% trace metals basis, GFS Chemicals – Veritas Double Distilled), nitric (99.999% trace metals basis, Sigma-Aldrich), and sulfuric (99.999% trace metals basis, Alfa Aesar)."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 4A* exhibits signature **chemistry register markers**: the formal locative adverb `"herein we investigate"` (ubiquitous in *JACS*, *Angewandte*, and *Communications Chemistry*), controlled acronym introduction on first use (`ORR/OER`, `HER/HOR`), and immediate specification of the experimental regime (`in pH 1 electrolytes`).
  - *Excerpt 4B* is a textbook benchmark for **reproducibility in experimental chemistry Methods**: it uses clean active voice (`"We prepared..."`) rather than stiff passive voice, pairs concentration and pH (`0.1 M (pH 1)`), and lists exact reagent purity grades and commercial vendors (`99.999% trace metals basis` + manufacturer) because trace organic or metallic impurities alter Pt electrocatalysis by orders of magnitude. (Later in the same Methods section, the authors also explicitly report a failed initial strategy with vapor-deposited Pt thin films that delaminated, modeling candid experimental troubleshooting.)
- **Artico Teaching Purpose:** Exemplar in **Part VI (Reproducible Experimental Methods & Active Voice in Lab Sciences)** and **Part VII (Specifying Experimental Regimes and Boundary Assumptions)**.

---

### 8.3 Mathematics

#### Paper 5 (Pure Mathematics - Analysis & Optimal Transport): Flagship Proof Architecture
- **Authors:** Fabio Cavalletti, Emanuel Milman
- **Year:** 2021
- **Full Title:** The globalization theorem for the Curvature-Dimension condition
- **Journal / Venue:** *Inventiones mathematicae*, 226(1): 1-137
- **DOI:** `10.1007/s00222-021-01040-6`
- **Direct URL:** `https://link.springer.com/article/10.1007/s00222-021-01040-6` (`https://doi.org/10.1007/s00222-021-01040-6`)
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Multi-Part Theorem-Proof Monograph (*Abstract -> 1. Introduction -> Part I: Temporal theory -> Part II: Disintegration theory -> Part III: Putting it all together -> 13. Final results*)

**Verbatim Excerpt 5A (Source: Section 1 "Introduction", paragraph 2; 39 words):**
> "Being a differential and Hilbertian condition, it was for many years unclear how to extend the Bakry–Émery definition beyond the smooth Riemannian setting, as interest in (measured) Gromov-Hausdorff limits of Riemannian manifolds and other non-Hilbertian singular spaces steadily grew."

**Verbatim Excerpt 5B (Source: Section 13 "Final results", paragraph 1; 42 words):**
> "In this final section, we combine the results obtained in Parts I, II and the previous section, establishing at last the Main Theorem 1.1 and the globalization theorem for the $\mathsf{CD}(K,N)$ condition. We also treat the case of an infinitesimally Hilbertian space."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 5A* demonstrates how pure mathematicians execute **Swales Move 2 (Establishing a Niche) as an intrinsic mathematical obstruction** rather than an empirical data gap: the opening participial clause (`"Being a differential and Hilbertian condition..."`) pinpoints the exact structural barrier that prevented generalization for decades, motivating why a fundamentally new synthetic framework was required.
  - *Excerpt 5B* exemplifies **Halmos-style macro-signposting in long technical proofs**: at page ~120 of a 137-page paper, the authors orient the reader explicitly (`"In this final section, we combine the results obtained in Parts I, II and the previous section, establishing at last the Main Theorem 1.1..."`). Notice the hallmark mathematical convention: the Main Theorem was already stated as **Theorem 1.1** in Section 1 so readers knew the destination from page 1, and every section opens with a crisp roadmap sentence.
- **Artico Teaching Purpose:** Exemplar in **Part VI (Non-IMRaD Structure: Theorem-Proof Architecture & Long-Document Signposting)** and **Part VII (Integrating Technical Notation Smoothly into Narrative Prose)**.

---

#### Paper 6 (Pure & Computational Mathematics - Algebraic Topology): Intuition-Before-Formalism & Counterexamples
- **Authors:** Håvard Bakke Bjerkevik
- **Year:** 2021
- **Full Title:** On the Stability of Interval Decomposable Persistence Modules
- **Journal / Venue:** *Discrete & Computational Geometry*, 66(1): 92-121
- **DOI:** `10.1007/s00454-021-00298-0`
- **Direct URL:** `https://link.springer.com/article/10.1007/s00454-021-00298-0` (`https://doi.org/10.1007/s00454-021-00298-0`)
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Definition-Theorem-Proof-Counterexample (*1. Introduction -> 2. Persistence Modules, Interleavings, and Matchings -> 3. Zigzag Modules -> 4. Higher-Dimensional Stability -> 5. Counterexamples to a General Algebraic Stability Theorem -> 6. Relation to Complexity*)

**Verbatim Excerpt 6A (Source: Section 4 "Higher-Dimensional Stability", paragraph 2; 75 words):**
> "Theorem 4.3 is the most technically challenging application of our proof method, and the proof demonstrates very well exactly when our method works and when it fails. The lesson to take home is that the method gives a bound $d_{\mathrm{B}}\le c d_{\mathrm{I}}$ with some $c$ that increases with the freedom we have in defining the intervals we consider. One needs $2n$ coordinates to define an $n$-dimensional (hyper)rectangle, which gives the constant $2n-1$ in the theorem."

**Verbatim Excerpt 6B (Source: Section 5 "Counterexamples to a General Algebraic Stability Theorem", paragraph 1; 66 words):**
> "Theorem 4.3 gives an upper bound of $2n-1$ on $d_{\mathrm{B}}/d_{\mathrm{I}}$ for rectangle decomposable modules, which increases with the dimension. An obvious question is whether it is possible to improve this, or if the constant $2n-1$ in Theorem 4.3 is optimal. We know that $d_{\mathrm{B}}(M,N) \ge d_{\mathrm{I}}(M,N)$ for any $M$ and $N$ whenever the bottleneck distance is defined, so for $n = 1$, the constant is optimal."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 6A* is a masterclass in **Halmos's reader-empathy principle**: before unleashing dense algebraic proof machinery, a **single author** uses the inclusive mathematical **"we"** (`"our proof method"`, `"the freedom we have"`) to deliver a crystal-clear intuitive summary (`"The lesson to take home is..."`), explicitly explaining *both* where the proof technique succeeds and where it breaks down.
  - *Excerpt 6B* demonstrates the **sharpness / counterexample move** unique to mathematics and theoretical CS: having proven an upper bound (`2n - 1`), the author pivots via an explicit motivating question (`"An obvious question is whether it is possible to improve this, or if the constant 2n - 1 in Theorem 4.3 is optimal."`), verifies the trivial base case (`n = 1`), and sets up a constructive counterexample proving optimality for `n = 2`. Notice also textbook Higham-compliant equation grammar: every inline formula sits seamlessly inside an English clause with zero dangling symbols.
- **Artico Teaching Purpose:** Exemplar in **Part VI (Single-Author Mathematical "We" & Counterexample Sections)** and **Part VII (Intuition-First Mathematical Exposition & Inline Equation Grammar)**.

---

### 8.4 Computer Science & AI

#### Paper 7 (AI / Foundation Models & Systems): Problem-Approach-Evaluation-Ethics Structure
- **Authors:** Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, Guillaume Lample
- **Year:** 2023 (posted February 27, 2023)
- **Full Title:** LLaMA: Open and Efficient Foundation Language Models
- **Journal / Venue:** *arXiv preprint*, arXiv:2302.13971
- **DOI:** `10.48550/arXiv.2302.13971`
- **Direct URLs:** `https://arxiv.org/abs/2302.13971` | `https://arxiv.org/html/2302.13971`
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** CS/AI Architecture-Evaluation (*1. Introduction -> 2. Approach -> 3. Main results -> 4. Instruction Finetuning -> 5. Bias, Toxicity and Misinformation -> 6. Carbon footprint -> 7. Related work -> 8. Conclusion*)

**Verbatim Excerpt 7A (Source: Section 1 "Introduction", paragraph 2; 46 words):**
> "The objective of the scaling laws from Hoffmann et al. (2022) is to determine how to best scale the dataset and model sizes for a particular training compute budget. However, this objective disregards the inference budget, which becomes critical when serving a language model at scale."

**Verbatim Excerpt 7B (Source: Section 5 "Bias, Toxicity and Misinformation", paragraph 1; 60 words):**
> "To understand the potential harm of LLaMA-65B, we evaluate on different benchmarks that measure toxic content production and stereotypes detection. While we have selected some of the standard benchmarks that are used by the language model community to indicate some of the issues with these models, these evaluations are not sufficient to fully understand the risks associated with these models."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 7A* is one of the cleanest **CARS Move 2 reframing pivots** in modern CS/AI literature: rather than claiming Hoffmann et al. (2022) were wrong, the authors accurately state the prior paper's optimization objective (`training compute budget`) and pivot on a single practical deployment constraint (`inference budget, which becomes critical when serving a language model at scale`).
  - *Excerpt 7B* illustrates the **modern AI Broader Impact / Evaluation-Limitations move**: even while reporting standard benchmark suites (`RealToxicityPrompts`, `CrowS-Pairs`, `WinoGender`, `TruthfulQA`), the authors explicitly refuse benchmark overclaiming (`"these evaluations are not sufficient to fully understand the risks associated with these models"`). Note also the **disciplinary placement of Related Work as Section 7** (just before Conclusion), allowing the authors to compare architectural and data choices against prior models after readers already know what LLaMA is.
- **Artico Teaching Purpose:** Exemplar in **Part VI (CS/AI Manuscript Structure, End-Placed Related Work, Collegial Niche Reframing)** and **Part VII (Measurement Validity & Honest Benchmark Limitations)**.

---

#### Paper 8 (AI / Scientific Machine Learning): *Nature* Summary Paragraph & Quantitative Failure Boundaries
- **Authors:** John Jumper, Richard Evans, Alexander Pritzel, Tim Green, Michael Figurnov, Olaf Ronneberger, Kathryn Tunyasuvunakool, Russ Bates, Augustin Žídek, Anna Potapenko, Alex Bridgland, Clemens Meyer, Simon A. A. Kohl, Andrew J. Ballard, Andrew Cowie, Bernardino Romera-Paredes, Stanislav Nikolov, Rishub Jain, Jonas Adler, Trevor Back, Stig Petersen, David Reiman, Ellen Clancy, Michal Zielinski, Martin Steinegger, Michalina Pacholska, Tamas Berghammer, Sebastian Bodenstein, David Silver, Oriol Vinyals, Andrew W. Senior, Koray Kavukcuoglu, Pushmeet Kohli, Demis Hassabis
- **Year:** 2021
- **Full Title:** Highly accurate protein structure prediction with AlphaFold
- **Journal / Venue:** *Nature*, 596(7873): 583-589
- **DOI:** `10.1038/s41586-021-03819-2`
- **Direct URLs:** `https://doi.org/10.1038/s41586-021-03819-2` | `https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/`
- **Open License:** CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Hybrid *Nature* IRDaM + CS Architecture (*Summary Paragraph -> Main -> The AlphaFold network -> Evoformer -> End-to-end structure prediction -> Training -> Interpreting the neural network -> MSA depth and cross-chain contacts -> Related work -> Discussion -> Methods*)

**Verbatim Excerpt 8A (Source: Abstract / *Nature* Summary Paragraph, sentences 7-8; 65 words):**
> "Here we provide the first computational method that can regularly predict protein structures with atomic accuracy even in cases in which no similar structure is known. We validated an entirely redesigned version of our neural network-based model, AlphaFold, in the challenging 14th Critical Assessment of protein Structure Prediction (CASP14)<sup>15</sup>, demonstrating accuracy competitive with experimental structures in a majority of cases and greatly outperforming other methods."

**Verbatim Excerpt 8B (Source: Section "MSA depth and cross-chain contacts", opening sentences; 74 words):**
> "Although AlphaFold has a high accuracy across the vast majority of deposited PDB structures, we note that there are still factors that affect accuracy or limit the applicability of the model. The model uses MSAs and the accuracy decreases substantially when the median alignment depth is less than around 30 sequences (see Fig. 5a for details). We observe a threshold effect where improvements in MSA depth over around 100 sequences lead to small gains."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 8A* showcases **Slot 4 & Slot 5 of the *Nature* Summary Paragraph** in its most iconic modern form: after establishing the 50-year protein folding problem in sentences 1-6, Sentence 7 triggers the canonical *Nature* turn (`"Here we provide..."`), immediately followed by external blind-benchmark validation (`CASP14`) rather than uncalibrated hype. Note the disciplined qualification `"in a majority of cases"` (avoiding universal overclaiming).
  - *Excerpt 8B* demonstrates **exemplary quantitative boundary-condition reporting**: instead of vague qualitative hedging (*"performance can be lower on hard proteins"*), the authors pinpoint exact numerical regime boundaries (`median alignment depth < ~30 sequences` where accuracy degrades sharply; `> ~100 sequences` where marginal gains saturate) and tie them directly to a visual diagnostic (`Fig. 5a`).
- **Artico Teaching Purpose:** Flagship exemplar in **Part VI (*Nature* Summary Paragraph Formula & Hybrid AI-Science Structure)** and **Part VII (Replacing Vague Caveats with Quantitative Failure Thresholds; Stand-Alone Figure Legends using Fig. 2 & Fig. 4)**.

---

### 8.5 Engineering

#### Paper 9 (Civil & Structural Sensing Engineering): Field Validation & Operational Taxonomy
- **Authors:** Thomas J. Matarazzo, Dániel Kondor, Sebastiano Milardo, Soheil S. Eshkevari, Paolo Santi, Shamim N. Pakzad, Markus J. Buehler, Carlo Ratti
- **Year:** 2022
- **Full Title:** Crowdsourcing bridge dynamic monitoring with smartphone vehicle trips
- **Journal / Venue:** *Communications Engineering*, 1(1): 29
- **DOI:** `10.1038/s44172-022-00025-4`
- **Direct URL:** `https://www.nature.com/articles/s44172-022-00025-4` (`https://doi.org/10.1038/s44172-022-00025-4`)
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Engineering IRDaM (*Abstract -> Introduction -> Results and discussion -> Methods -> Data availability -> Code availability*)

**Verbatim Excerpt 9A (Source: Abstract, opening sentences; 61 words):**
> "Monitoring and managing the structural health of bridges requires expensive specialized sensor networks. In the past decade, researchers predicted that cheap ubiquitous mobile sensors would revolutionize infrastructure maintenance; yet extracting useful information in the field with sufficient precision remains challenging. Herein we report the accurate determination of critical physical properties, modal frequencies, of two real bridges from everyday vehicle trip data."

**Verbatim Excerpt 9B (Source: Methods, paragraph 2; 59 words):**
> "Controlled data is defined as a dataset for which analysts had complete control over all seven controllability dimensions. Uncontrolled data is defined as a dataset in which analysts had no control over any of the seven controllability dimensions. Partially controlled data are data that are neither controlled nor uncontrolled. Table 6 provides details on the controllability of each dataset."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 9A* models the classic **Engineering "Promise-vs.-Deployment Gap" (Move 1 -> Move 2 -> Move 3)**: Sentence 1 states the practical cost bottleneck (`expensive specialized sensor networks`), Sentence 2 pairs historical optimism with a sharp semicircular pivot (`"; yet extracting useful information in the field with sufficient precision remains challenging"`), and Sentence 3 anchors the engineering deliverable in real physical validation (`modal frequencies, of two real bridges` rather than simulations alone).
  - *Excerpt 9B* exemplifies **crisp operational definitions in Engineering Methods**: using simple present tense for formal definitional constructs (`is defined as`), parallel syntax across three mutually exclusive categories (`Controlled`, `Uncontrolled`, `Partially controlled`), and an explicit table pointer (`Table 6`), the authors eliminate ambiguity across heterogeneous field datasets (controlled researcher drives vs. uncontrolled Uber trips vs. Italian highway trips).
- **Artico Teaching Purpose:** Exemplar in **Part VI (Operational Definitions in Methods & Real-World Engineering Problem Framing)** and **Part VII (Distinguishing Lab/Controlled vs. Uncontrolled Field Evidence)**.

---

#### Paper 10 (Robotics & Mechanical Engineering): Design Decomposition & Failure-Mode Analysis
- **Authors:** Kai Junge, Catarina Pires, Josie Hughes
- **Year:** 2023
- **Full Title:** Lab2Field transfer of a robotic raspberry harvester enabled by a soft sensorized physical twin
- **Journal / Venue:** *Communications Engineering*, 2(1): 40
- **DOI:** `10.1038/s44172-023-00089-w`
- **Direct URL:** `https://www.nature.com/articles/s44172-023-00089-w` (`https://doi.org/10.1038/s44172-023-00089-w`)
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Engineering IRDaM (*Abstract -> Introduction -> Results -> Discussion -> Methods -> Data & Code availability*)

**Verbatim Excerpt 10A (Source: Abstract, opening 3 sentences; 77 words):**
> "Robotic fruit harvesting requires dexterity to handle delicate crops and development relying upon field testing possible only during the harvesting season. Here we focus on raspberry crops, and explore how the research methodology of harvesting robots can be accelerated through soft robotic technologies. We propose and demonstrate a physical twin of the harvesting environment: a sensorized physical simulator of a raspberry plant with tunable properties, used to train a robotic harvester in the laboratory regardless of season."

**Verbatim Excerpt 10B (Source: Results, final paragraph; 61 words):**
> "In one case, the raspberry is out of reach of the range of the robot arm. In another case, the raspberry is cluttered by other raspberries which are un-ripe. Both of the two example cases are not captured by the physical twin, as the physical twin was a single raspberry hanging vertically in an uncluttered space in range of the arm."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 10A* models **engineering solution definition via appositive colon specification**: after naming the seasonal testing bottleneck, Sentence 3 introduces a novel engineering concept (`physical twin`) and immediately defines it operationally after a colon (`": a sensorized physical simulator of a raspberry plant with tunable properties..."`), giving non-specialists instant conceptual clarity.
  - *Excerpt 10B* demonstrates **exemplary engineering failure-mode analysis (Swales & Feak Results Element 3: Noting Exceptions)**: rather than reporting only their headline 80% field harvesting success rate, the authors dissect the exact two failure modes (`out of reach`, `cluttered by un-ripe raspberries`) and trace them directly back to the exact simplifying assumption built into their laboratory simulator (`"a single raspberry hanging vertically in an uncluttered space"`). That causal link between *model assumption* and *field failure* is the pinnacle of honest technical writing.
- **Artico Teaching Purpose:** Exemplar in **Part VI (Defining Novel Artifacts Clearly; Results Failure-Mode Paragraphs)** and **Part VII (Tracing Field Failure Back to Model/Simulator Assumptions)**.

---

### 8.6 Psychology & Social Sciences

#### Paper 11 (Experimental & Cognitive Psychology): Preregistered Replication & Null-Result Rigor
- **Author:** Carolin Dudschig
- **Year:** 2022
- **Full Title:** Are control processes domain-general? A replication of 'To adapt or not to adapt? The question of domain-general cognitive control' (Kan et al. 2013)
- **Journal / Venue:** *Royal Society Open Science*, 9(7): 210550
- **DOI:** `10.1098/rsos.210550`
- **Direct URLs:** `https://doi.org/10.1098/rsos.210550` | `https://pmc.ncbi.nlm.nih.gov/articles/PMC9326271/`
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Multi-Experiment Psychology IMRaD (*Abstract -> Introduction -> Experiment 1 [Methods/Results/Discussion] -> Experiment 2 [Methods/Results/Discussion] -> General discussion -> Conclusion*)

**Verbatim Excerpt 11A (Source: Abstract, final 4 sentences; 64 words):**
> "The present paper presents two replication studies: (i) exact replication: identical sentence-reading task intermixed with stimulus-based Stroop task and (ii) conceptual replication: identical sentence-reading task intermixed with response-based Stroop task. Power calculations were based on the original paper. Both experiments were pre-registered. Despite the experiments being closely designed according to the original study, there was no evidence supporting the hypothesis regarding cross-domain conflict adaptation."

**Verbatim Excerpt 11B (Source: General discussion, paragraph 1; 60 words):**
> "Across all these analyses, no converging evidence in favour of the cross-domain CSE could be found in the RT data and the ER data, except for an effect in the ER data for the subset analyses within Experiment 2 only. It must be noted that the ER effect was not evident in the combined analysis of Experiments 1 and 2."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 11A* showcases **post-replication-crisis open-science rhetoric in psychology**: crisp parenthetical enumeration `(i) exact replication... and (ii) conceptual replication...`, explicit disclosure of statistical power and preregistration (`"Power calculations were based on the original paper. Both experiments were pre-registered."`), and an unmistakable, un-hedged null conclusion (`"there was no evidence supporting the hypothesis..."`) framed without disparaging the original authors.
  - *Excerpt 11B* is a textbook defense against **Boutron subgroup spin**: when an exploratory "cherry-picked" subset analysis yielded an isolated significant error-rate (`ER`) effect in Experiment 2 only, the author reports it transparently (`"except for an effect in the ER data for the subset analyses within Experiment 2 only"`) and immediately neutralizes false inference by testing convergence across RT, ER, and the pooled Experiments 1+2 analysis.
- **Artico Teaching Purpose:** Exemplar in **Part VI (Interrogative-Compound Titles; Multi-Experiment Psychology Structure)** and **Part VII (Reporting Null Replications & Handling Exploratory Subgroup Findings Without Spin)**.

---

#### Paper 12 (Sociology & Labor Economics): Cross-National Quantitative Social Science
- **Authors:** Andrew M. Penner, Trond Petersen, Are Skeie Hermansen, Anthony Rainey, István Boza, Marta M. Elvira, Olivier Godechot, Martin Hällsten, Lasse Folke Henriksen, Feng Hou, Aleksandra Kanjuo Mrčela, Joe King, Naomi Kodama, Tali Kristal, Alena Křížková, Zoltán Lippényi, Silvia Maja Melzer, Eunmi Mun, Paula Apascaritei, Dustin Avent-Holt, Nina Bandelj, Gergely Hajdu, Jiwook Jung, Andreja Poje, Halil Sabanci, Mirna Safi, Matthew Soener, Donald Tomaskovic-Devey, Zaibu Tufail
- **Year:** 2023 (published online 24 November 2022; Vol. 7, Issue 2, February 2023)
- **Full Title:** Within-job gender pay inequality in 15 countries
- **Journal / Venue:** *Nature Human Behaviour*, 7(2): 184-189
- **DOI:** `10.1038/s41562-022-01470-z`
- **Direct URLs:** `https://doi.org/10.1038/s41562-022-01470-z` | `https://pmc.ncbi.nlm.nih.gov/articles/PMC9957724/`
- **Open License:** CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Social-Science IRDaM / Theoretical-Empirical-Policy Hybrid (*Abstract -> Main -> Results -> Discussion [including dedicated Limitations] -> Methods*)

**Verbatim Excerpt 12A (Source: Abstract, sentences 2-3; 79 words):**
> "Data that can identify women and men who do the same work for the same employer are rare, and research informing this crucial aspect of gender differences in pay is several decades old and from a limited number of countries. Here, using recent linked employer–employee data from 15 countries, we show that the processes sorting people into different jobs account for substantially less of the gender pay differences than was previously believed and that within-job pay differences remain consequential."

**Verbatim Excerpt 12B (Source: Discussion, subsection "Limitations"; 63 words):**
> "Large-scale comparative analyses contain numerous challenges around data harmonization and ensuring that analytic decisions that are appropriate in some contexts are not problematic in others. Although we sought to ensure that the analyses conducted in each country are comparable, factors like parental leave policies, the availability and prevalence of part-time work, and the relevance of occupations and firms differ across our 15 countries."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 12A* demonstrates **empirical-data niche construction in quantitative social science**: rather than claiming prior researchers erred conceptually, the authors ground Move 2 in **data availability and temporal/geographic scope** (`"rare"`, `"several decades old"`, `"limited number of countries"`), then deploy the classic *Nature* Move 3 pivot (`"Here, using recent linked employer-employee data from 15 countries, we show..."`) to revise field consensus constructively.
  - *Excerpt 12B* models **balanced comparative-data Limitations prose**: it names exact institutional confounders (`parental leave policies`, `part-time work`, `relevance of occupations and firms`), avoids self-sabotage by following immediately (in the next sentence of the article) with a pointer to Supplementary robustness checks altering variable, model, and sample definitions, and keeps causal claims strictly aligned with observational fixed-effects decomposition (`account for`, `differences`, rather than unsupported causal verbs).
- **Artico Teaching Purpose:** Exemplar in **Part VI (Data-Gap Niche Construction & Non-Defensive Limitations Subsections)** and **Part VII (Observational Verb Discipline & Sensitivity/Robustness Signposting in Social Sciences)**.

---

### 8.7 Humanities & Philosophy

#### Paper 13 (Analytic Philosophy - Epistemology): Thesis-Argument-Objection-Reply Architecture
- **Authors:** Carolina Flores, Elise Woodard
- **Year:** 2023
- **Full Title:** Epistemic norms on evidence-gathering
- **Journal / Venue:** *Philosophical Studies*, 180(9): 2547-2571
- **DOI:** `10.1007/s11098-023-01978-8`
- **Direct URL:** `https://link.springer.com/article/10.1007/s11098-023-01978-8` (`https://doi.org/10.1007/s11098-023-01978-8`)
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Analytic Philosophy Thesis-Argument-Objection-Reply (*Abstract -> 1. Resistance to epistemic norms on evidence-gathering -> 2. Room for epistemic norms -> 3. Epistemic practices and epistemic norms -> 4. Objections and replies -> 5. The zetetic & the epistemic -> 6. Conclusion*)

**Verbatim Excerpt 13A (Source: Abstract, opening 5 sentences; 77 words):**
> "In this paper, we argue that there are epistemic norms on evidence-gathering and consider consequences for how to understand epistemic normativity. Though the view that there are such norms seems intuitive, it has found surprisingly little defense. Rather, many philosophers have argued that norms on evidence-gathering can only be practical or moral. On a prominent evidentialist version of this position, epistemic norms only apply to responding to the evidence one already has. Here we challenge the orthodoxy."

**Verbatim Excerpt 13B (Source: Section 4 "Objections and replies", opening paragraph; 86 words):**
> "In this section, we consider three objections to our argument for epistemic norms on evidence-gathering. The first objection grants that we criticize agents for their evidence-gathering but claims that we can understand such criticism by appealing to violations of norms on responding to evidence. The second argues that we can instead account for our practices of criticism and accountability surrounding evidence-gathering by appealing only to occupational, instrumental, or moral norms. The third objection worries that our account overgenerates epistemic norms. We argue that each objection fails."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 13A* is an ideal model of **analytic philosophy's direct argumentative stance**: Sentence 1 states the exact thesis explicitly in first person (`"In this paper, we argue that..."`) with zero suspense; Sentences 2-4 reconstruct the rival orthodox position charitably and accurately (Move 2: counter-claiming an orthodoxy); Sentence 5 executes a punchy 5-word Move 3 pivot (`"Here we challenge the orthodoxy."`). Notice the complete absence of empirical data jargon: evidence in philosophy consists of conceptual distinctions, normative practices, and logical entailment.
  - *Excerpt 13B* illustrates the **Objections and Replies structural engine** (completely absent from standard STEM IMRaD): the authors explicitly signpost three numbered objections (`The first objection... The second... The third objection...`), **steel-man** each objection in its strongest philosophical form (even granting premises where warranted), and preview their thesis verdict up front (`"We argue that each objection fails."`) before engaging each reply sequentially.
- **Artico Teaching Purpose:** Primary exemplar in **Part VI (Non-IMRaD Structure: Thesis-Evidence-Counterargument-Objection-Reply; Steel-Manning Rivals & Signposting)** and **Part VIII (Disciplinary Contrast: Epistemic Stance in Philosophy vs. STEM)**.

---

#### Paper 14 (Humanities / Literary & Cultural Studies): Interpretive Voice & Interdisciplinary Humanities
- **Author:** Nina Beguš
- **Year:** 2024
- **Full Title:** Experimental narratives: A comparison of human crowdsourced storytelling and AI storytelling
- **Journal / Venue:** *Humanities and Social Sciences Communications*, 11(1): 1392
- **DOI:** `10.1057/s41599-024-03868-8`
- **Direct URL:** `https://www.nature.com/articles/s41599-024-03868-8` (`https://doi.org/10.1057/s41599-024-03868-8`)
- **Open License:** CC BY 4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Manuscript Structure:** Humanities / Digital-Humanities Thematic Essay (*Abstract -> Introduction -> Goals -> The Pygmalion myth -> Experiment -> Textual analysis of human-written texts and GPT-generated texts -> Conclusion -> Notes*)

**Verbatim Excerpt 14A (Source: Introduction, paragraph 3; 67 words):**
> "Bringing humanities inquiry to analyzing generative AI became an imperative in the 2020s. The role of fiction in AI, in particular, needs more extensive research. Both technologists and users of AI products have inherited scripts from fiction that inform them of different ways of conceptualizing AI. Although fiction is often many steps removed from the actual technology, it remains a powerful influence in the discourse around AI."

**Verbatim Excerpt 14B (Source: Section "Textual analysis of human-written texts and GPT-generated texts", paragraph 1; 48 words):**
> "In the following, I analyze outputs of the human behavioral and GPT computational experiments with respect to themes, gender and sexuality, race and ethnicity, cultural and fictional influences, and narrative skill. Every section begins with a literary baseline as based on the works from the Pygmalion myth paradigm."

- **Rhetorical & Linguistic Analysis:**
  - *Excerpt 14A* illustrates **humanistic cultural-critical niche-building (Swales Move 2, Step 2: Positive Justification)**: rather than pointing to a statistical variance gap, the author frames an interpretive and cultural imperative (`"inherited scripts from fiction that inform them of different ways of conceptualizing AI"`), then bridges a subtle concession (`"Although fiction is often many steps removed from the actual technology..."`) into a strong humanistic claim about discourse and cultural imaginary.
  - *Excerpt 14B* highlights two hallmark **Humanities conventions**: (1) unapologetic **first-person singular `"I"`** by a solo author (`"In the following, I analyze..."`), contrasting sharply with Bakke Bjerkevik's solo-authored mathematics `"we"` in Paper 6; and (2) **literary-canonical anchoring** (`"Every section begins with a literary baseline as based on the works from the Pygmalion myth paradigm"`, citing Ovid's *Metamorphoses*, Shaw's *Pygmalion*, and Henry James's *Watch and Ward*) combined with explanatory discursive endnotes.
- **Artico Teaching Purpose:** Exemplar in **Part VI (Thematic Humanities Architecture & Positive Niche Justification)** and **Part VIII (Contrast Lab: Solo `"I"` in Humanities vs. Solo `"We"` in Mathematics vs. Team `"We"` in STEM)**.

---

### 8.8 Comparative 7-Discipline Matrix

Synthesizing empirical discourse analysis (Hyland 2005, *Discourse Studies* 7(2):173-192, DOI `10.1177/1461445605050365`; Swales 2004; Swales & Feak 2012) with our 14 live-verified CC BY 4.0 papers:

| Dimension | 1. Biology & Medicine | 2. Physics & Chemistry | 3. Mathematics | 4. Computer Science & AI | 5. Engineering | 6. Psychology & Social Sciences | 7. Humanities & Philosophy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Evidence Type** | Experimental assays, clinical RCTs, genomic/cohort data, imaging | Physical measurements, spectroscopy/voltammograms, quantum state tomography, DFT/simulations | Deductive proofs from axioms, lemmas, explicit constructions, sharpness counterexamples | System benchmarks, ablations, complexity bounds, scaling curves, error/safety audits | Field prototypes, physical/digital twins, sensor telemetry, reliability/lifecycle simulations | Preregistered lab experiments, administrative microdata, surveys, causal econometrics | Close textual/archival reading, conceptual distinctions, thought experiments, logical entailment |
| **Dominant Manuscript Architecture** | **IMRaD** (clinical Medicine) or **IRDaM** (Biology: *Nature*, *PLOS Biol*, *eLife*) | **IRDaM** (*Nature Comm*, *Comm Chem*) or IMRaD; Chemistry often merges *Results & Discussion* | **Definition-Theorem-Proof-Example** (Main Theorem previewed in Sec. 1; multi-part proofs) | **Problem-Approach-Architecture-Evaluation-Limitations** (*Related Work* often near the end in AI/ML) | **Problem-Design-Fabrication/Methods-Validation-Failure Modes** (IRDaM or IMRaD) | **Multi-Experiment IMRaD** (Psychology) or **Theoretical-Empirical-Policy** (Econ/Soc) | **Thesis-Argument-Objection-Reply** (Philosophy) or **Thematic Interpretive Essay** (Humanities) |
| **Voice & Pronouns** | Active team `"we"` in Intro/Discussion/modern Methods; passive for standard bench/clinical routines | Active `"we"` for experimental choices & derivations (`herein we investigate`); passive for instrumentation | **Inclusive `"we"` even for solo authors** (inviting the reader along the proof; never `"I"`) | Strongly active `"we"` throughout (*"We train..."*, *"We evaluate..."*); crisp, direct prose | Active `"we"` for design/methodology (`"We propose and demonstrate..."`); passive for hardware specs | Active `"we"` (team) or `"I"` (solo replications/theory); APA explicitly encourages active voice | **First-person singular `"I"`** standard for solo authors (`"I analyze..."`, `"I argue..."`); team `"we"` if co-authored |
| **Hedging & Epistemic Calibration** | High calibration on clinical generalizability & homology (`suggests`, `prompts us to be cautious`); zero spin on primary endpoints | Precision via uncertainty bars (`± 0.2 dB`), detection limits (`< 5 μM`), and regime qualifiers (`in the ideal case`) | **Binary deductive certainty** inside proofs (never hedge a proven theorem!); hedging reserved strictly for open conjectures | Sharp boundary conditions (`< 30 sequences`), candid benchmark-validity caveats (`not sufficient to fully understand risks`) | Quantitative tolerance bands, field-vs.-lab reality gaps, explicit failure-mode dissection | Explicit power, preregistration, effect sizes + 95% CIs, robustness/harmonization caveats | Interpretive nuance (`plausibly`, `on plausible accounts`) paired with bold, explicit thesis verdicts (`each objection fails`) |
| **Citation Style & Integration** | Numbered Vancouver/superscript (Medicine/Nature) or Author-Year; predominantly **non-integral** (author in parentheses/number) | Numbered superscript or bracketed `[1]`; overwhelmingly **non-integral** | Bracketed numbers `[15, 16]` or alphanumeric `[LV09]`; mix of integral (naming classic theorems: *Bakry-Émery*, *Hopf-Rinow*) and non-integral | Author-Year (ACL/NeurIPS) or numbered `[1]` (IEEE/Nature); dense comparative baseline citations | Numbered superscript or IEEE `[1]`; predominantly **non-integral** tied to performance benchmarks | Author-Year (APA/Chicago) or numbered (*NHB*); mix of integral (for replicated/foundational studies) and non-integral | Author-Year (Philosophy/Chicago) or MLA/Footnotes; heavily **integral** with direct engagement & block quotations (e.g., Kelly 2003) |
| **Terminology, Notation & Visuals** | Gene/species italics, MeSH terms, CONSORT flow diagrams, forest plots, multi-panel figures with dense legends | SI units, chemical equations/oxidation states, Dirac ket notation, voltammograms, spectra | Strict formal definitions before use, displayed punctuated equations, QED box (`□`), few/conceptual diagrams | Architecture block diagrams, hyperparameter & ablation tables, pseudocode algorithms, scaling log-log plots | CAD/hardware schematics, sensor layouts, signal spectra, field-test video/photos, reliability curves | Regression decomposition tables, causal DAGs, scatter/trajectory plots with 95% CI ribbons | Minimal tables (except Digital Humanities); numbered premise-conclusion displays; discursive footnotes/endnotes |
| **Signature Cross-Disciplinary Failure Modes** | Overclaiming causation in observational cohorts; burying null primary endpoints (Boutron spin); undefined error bars | Omitting reagent purity/calibration tolerances; leaving equation variables undefined or unpunctuated | Starting with 10 pages of dry lemmas before motivating the Main Theorem; hedging proven theorems; using `"I"` | Omitting ablations or failure cases; equating benchmark score gains with real-world safety/generalization | Reporting only idealized lab simulations without documenting uncontrolled field failure modes | Dichotomania (`p < 0.05` pass/fail); "marginally significant" spin; causal policy claims from correlational regressions | Straw-manning rival views instead of steel-manning; hiding the thesis until the conclusion ("mystery-novel structure") |

---

### 8.9 UI and Curriculum Architecture Recommendations for Artico's Disciplinary Corpus Engine

To make Parts VI, VII, and VIII deeply interactive rather than static reading pages, Artico UI engineers should store every verified CC BY 4.0 excerpt in a structured JSON schema supporting span-level rhetorical annotation, interactive drills, and automatic Creative Commons attribution rendering:

```json
{
  "excerptId": "med-martinson-2023-disc-01",
  "discipline": "biology_medicine",
  "subdiscipline": "clinical_medicine_rct",
  "paper": {
    "authors": "Martinson et al.",
    "year": 2023,
    "title": "Evaluating systematic targeted universal testing for tuberculosis in primary care clinics of South Africa: A cluster-randomized trial (The TUTT Trial)",
    "venue": "PLOS Medicine, 20(5): e1004237",
    "doi": "10.1371/journal.pmed.1004237",
    "url": "https://doi.org/10.1371/journal.pmed.1004237",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "section": "Discussion (Opening paragraph)",
  "manuscriptType": "IMRaD_CONSORT",
  "verbatimText": "We did not meet our stated goal of diagnosing an additional 25% more adults with laboratory-confirmed pulmonary TB by augmenting symptom-directed TB testing in clinics with systematic universal TB testing of individuals at high risk of TB disease. The primary contemporaneous between-arm comparison was a nonsignificant 14% increase in TB diagnoses in intervention clinics.",
  "annotations": [
    {
      "start": 0,
      "end": 68,
      "tag": "discussion_direct_verdict",
      "label": "Anti-Spin Opening (Move 2: Statement of Results)",
      "note": "Leads immediately with the missed prespecified primary target (+25%) rather than burying it beneath a favorable secondary analysis."
    },
    {
      "start": 244,
      "end": 374,
      "tag": "primary_endpoint_anchor",
      "label": "Primary ITT Estimate Foregrounded",
      "note": "Quantifies the exact observed between-arm magnitude (+14%) before pivoting to contextual secondary findings."
    }
  ],
  "articoLessonRefs": ["part6-discussion", "part7-anti-spin", "part8-medicine"]
}
```

**Engineering & Legal Compliance Checklist for Artico:**
1. **Immutable Verbatim Layer:** Keep `verbatimText` read-only in CMS/content repos with a CI check ensuring no accidental editorial edits creep into published quotes.
2. **Mandatory CC BY 4.0 Attribution Pill:** Every rendered excerpt card must automatically display: `Authors (Year), Journal | DOI link | Licensed under CC BY 4.0` (linking to `https://creativecommons.org/licenses/by/4.0/`).
3. **Interactive "Compare Across Disciplines" Drawer:** Let learners select any rhetorical function (e.g., *Establishing a Niche*, *Reporting Limitations/Failure Modes*, *First-Person Agency*) and view side-by-side verified cards from 2-3 contrasting disciplines (e.g., Philosophy vs. Physics vs. Medicine).

---

## Verified Reference Bibliography (Parts VI & VII)

1. Amrhein, V., Greenland, S., & McShane, B. (2019). Scientists rise up against statistical significance. *Nature*, 567(7748), 305-307. DOI: `https://doi.org/10.1038/d41586-019-00857-9`
2. Boutron, I., Dutton, S., Ravaud, P., & Altman, D. G. (2010). Reporting and interpretation of randomized controlled trials with statistically nonsignificant results for primary outcomes. *JAMA*, 303(20), 2058-2064. DOI: `https://doi.org/10.1001/jama.2010.651`
3. Boutron, I., & Ravaud, P. (2018). Misrepresentation and distortion of research in biomedical literature. *Proceedings of the National Academy of Sciences*, 115(11), 2613-2619. DOI: `https://doi.org/10.1073/pnas.1710755115`
4. Chiu, K., Grundy, Q., & Bero, L. (2017). 'Spin' in published biomedical literature: A methodological systematic review. *PLOS Biology*, 15(9), e2002173. DOI: `https://doi.org/10.1371/journal.pbio.2002173`
5. EQUATOR Network (Enhancing the QUAlity and Transparency Of health Research). Reporting guidelines registry: `https://www.equator-network.org/`
6. Gigerenzer, G., Gaissmaier, W., Kurz-Milcke, E., Schwartz, L. M., & Woloshin, S. (2007). Helping doctors and patients make sense of health statistics. *Psychological Science in the Public Interest*, 8(2), 53-96. DOI: `https://doi.org/10.1111/j.1539-6053.2008.00033.x`
7. Haber, N. A., Wieten, S. E., Rohrer, J. M., Arah, O. A., et al. (2022). Causal and associational language in observational health research: A systematic evaluation. *American Journal of Epidemiology*, 191(12), 2084-2097. DOI: `https://doi.org/10.1093/aje/kwac137`
8. Halmos, P. R. (1970). How to write mathematics. *L'Enseignement Mathématique*, 16(2), 123-152.
9. Hernán, M. A. (2018). The C-word: Scientific euphemisms do not improve causal inference from observational data. *American Journal of Public Health*, 108(5), 616-619. DOI: `https://doi.org/10.2105/ajph.2018.304337`
10. Higham, N. J. (2020). *Handbook of Writing for the Mathematical Sciences* (3rd ed.). SIAM. DOI: `https://doi.org/10.1137/1.9781611976106`
11. Hopewell, S., Chan, A.-W., Collins, G. S., Hróbjartsson, A., et al. (2025). CONSORT 2025 statement: Updated guideline for reporting randomised trials. *BMJ*, 389, e081123. DOI: `https://doi.org/10.1136/bmj-2024-081123`
12. Hopkins, A., & Dudley-Evans, T. (1988). A genre-based investigation of the discussion sections in articles and dissertations. *English for Specific Purposes*, 7(2), 113-121. DOI: `https://doi.org/10.1016/0889-4906(88)90029-4`
13. Hyland, K. (2005). Stance and engagement: A model of interaction in academic discourse. *Discourse Studies*, 7(2), 173-192. DOI: `https://doi.org/10.1177/1461445605050365`
14. International Committee of Medical Journal Editors (ICMJE). *Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work in Medical Journals*: `https://www.icmje.org/recommendations/`
15. Jamali, H. R., & Nikzad, M. (2011). Article title type and its relation with the number of downloads and citations. *Scientometrics*, 88(2), 653-661. DOI: `https://doi.org/10.1007/s11192-011-0412-z`
16. Lang, T. A., & Altman, D. G. (2015 [epub 2014]). Basic statistical reporting for articles published in biomedical journals: The "Statistical Analyses and Methods in the Published Literature" or the SAMPL Guidelines. *International Journal of Nursing Studies*, 52(1), 5-9. DOI: `https://doi.org/10.1016/j.ijnurstu.2014.09.006`
17. Mensh, B., & Kording, K. (2017). Ten simple rules for structuring papers. *PLOS Computational Biology*, 13(9), e1005619. DOI: `https://doi.org/10.1371/journal.pcbi.1005619`
18. *Nature* Editorial Guidelines. *How to construct a Nature summary paragraph*: `https://www.nature.com/documents/nature-summary-paragraph.pdf` and Formatting Guide: `https://www.nature.com/nature/for-authors/formatting-guide`
19. Olsson-Collentine, A., van Assen, M. A. L. M., & Hartgerink, C. H. J. (2019). The prevalence of marginally significant results in psychology over time. *Psychological Science*, 30(4), 576-586. DOI: `https://doi.org/10.1177/0956797619830326`
20. Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., et al. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. *PLOS Medicine*, 18(3), e1003583. DOI: `https://doi.org/10.1371/journal.pmed.1003583`
21. Percie du Sert, N., Hurst, V., Ahluwalia, A., Alam, S., et al. (2020). The ARRIVE guidelines 2.0: Updated guidelines for reporting animal research. *PLOS Biology*, 18(7), e3000410. DOI: `https://doi.org/10.1371/journal.pbio.3000410`
22. Rougier, N. P., Droettboom, M., & Bourne, P. E. (2014). Ten simple rules for better figures. *PLOS Computational Biology*, 10(9), e1003833. DOI: `https://doi.org/10.1371/journal.pcbi.1003833`
23. Schulz, K. F., Altman, D. G., & Moher, D., for the CONSORT Group. (2010). CONSORT 2010 statement: Updated guidelines for reporting parallel group randomised trials. *BMC Medicine*, 8, 18. DOI: `https://doi.org/10.1186/1741-7015-8-18`
24. Soler, V. (2007). Writing titles in science: An exploratory study. *English for Specific Purposes*, 26(1), 90-102. DOI: `https://doi.org/10.1016/j.esp.2006.08.001`
25. Sollaci, L. B., & Pereira, M. G. (2004). The introduction, methods, results, and discussion (IMRAD) structure: A fifty-year survey. *Journal of the Medical Library Association*, 92(3), 364-367. PMID: 15243643; PMCID: PMC442179.
26. Swales, J. M. (1990). *Genre Analysis: English in Academic and Research Settings*. Cambridge University Press.
27. Swales, J. M. (2004). *Research Genres: Explorations and Applications*. Cambridge University Press. DOI: `https://doi.org/10.1017/CBO9781139524827`
28. Swales, J. M., & Feak, C. B. (2012). *Academic Writing for Graduate Students: Essential Tasks and Skills* (3rd ed.). University of Michigan Press. ISBN: `978-0472034758`.
29. von Elm, E., Altman, D. G., Egger, M., Pocock, S. J., Gøtzsche, P. C., & Vandenbroucke, J. P. (2007). The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement: Guidelines for reporting observational studies. *Bulletin of the World Health Organization*, 85(11), 867-872. DOI: `https://doi.org/10.2471/blt.07.045120`
30. Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on *p*-values: Context, process, and purpose. *The American Statistician*, 70(2), 129-133. DOI: `https://doi.org/10.1080/00031305.2016.1154108`
31. Wasserstein, R. L., Schirm, A. L., & Lazar, N. A. (2019). Moving to a world beyond "p < 0.05". *The American Statistician*, 73(sup1), 1-19. DOI: `https://doi.org/10.1080/00031305.2019.1583913`
32. Yang, R., & Allison, D. (2003). Research articles in applied linguistics: Moving from results to conclusions. *English for Specific Purposes*, 22(4), 365-385. DOI: `https://doi.org/10.1016/s0889-4906(02)00026-1`
