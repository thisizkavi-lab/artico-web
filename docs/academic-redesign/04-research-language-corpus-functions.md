# Stream 4 Research Dossier: Systematic Academic Language Resource, Corpus Foundations, and the 14-Function Rhetorical Matrix

**Document:** `04-research-language-corpus-functions.md`  
**Course:** Artico Academic & Research Writing Course (Requirement #5: Systematic Academic Language Resource)  
**Scope:** Corpus-grounded theoretical foundations in English for Academic Purposes (EAP); General American English academic register localization; a comprehensive 14-Function Academic Language Matrix organized by communicative and intellectual purpose; a two-dimensional Reporting Verb Stance Spectrum; high-value academic collocations and high-stakes confusable pairs; and actionable data schema and interactive UI specifications for Artico curriculum authors and frontend engineers.  
**Verification Date:** November 26, 2026  
**Evidence & Verification Policy:** Every cited monograph, journal article, DOI, ISBN, corpus statistic, and official URL in this dossier has been live-verified against Crossref, OpenAlex, and official institutional pages. Real published excerpts used to anchor corpus usage are drawn exclusively from Open Access Creative Commons Attribution 4.0 (CC BY 4.0) articles verified directly via PLOS JATS XML manuscripts, with exact DOIs, authors, years, journals, and licenses recorded. Clearly labeled `[Instructional Example - General American English]` sentences are provided alongside verified corpus exemplars to model clean contemporary General American academic usage.

---

## Executive Synthesis

International researchers, graduate students, and early-career scientists rarely fail peer review because they lack rare vocabulary. They struggle because academic writing runs on **functional phraseology, epistemic calibration, and conventionalized collocations** that signal disciplinary membership and scientific judgment. When curricula teach academic English either as isolated single-word flashcards or as generic "useful phrases" memorized alphabetically, writers produce prose that sounds stilted, miscalibrated, or accidentally over-claimed: writing *"prove"* for observational correlations, stacking double hedges (*"may possibly suggest"*), using *"demonstrate"* when a cited source merely speculated, or forcing *"furthermore"* to bridge a logical contrast.

This research dossier provides the scholarly foundation and complete functional architecture for **Requirement #5 (Systematic Academic Language Resource)** in Artico's Academic & Research Writing course:

1. **Grounded in Five Converging Pillars of EAP and Corpus Linguistics:** The architecture synthesizes John Morley's *Academic Phrasebank* (University of Manchester; Swalesian move-based, non-content-bearing rhetorical frames and empirical phrasal-reuse boundaries from Davis & Morley, 2015), Ken Hyland's interpersonal metadiscourse and lexical-bundle taxonomy (Hyland, 1998, 1999, 2005, 2008a, 2008b), corpus vocabulary research moving from Averil Coxhead's (2000) Academic Word List (AWL) to Dee Gardner and Mark Davies's (2014) COCA-based Academic Vocabulary List (AVL) alongside Hyland and Tse's (2007) disciplinary-specificity critique, Kirsten Ackermann and Yu-Hua Chen's (2013) Academic Collocation List (ACL), and the reporting-verb stance frameworks of Thompson and Ye (1991), Hyland (1999), Charles (2006), and Swales and Feak (2012).
2. **Organized by 14 Intellectual and Communicative Functions, Never Alphabetically:** Rather than dumping disconnected synonyms, Artico indexes academic language across the 14 recurrent cognitive moves of empirical and theoretical scholarship, from establishing significance and carving a research gap to justifying methods, calibrating epistemic uncertainty, acknowledging limitations transparently, contesting prior work constructively, and articulating implications. Every function offers 6 to 8 contemporary General American English alternatives banded by **claim strength / stance**, paired with exact grammatical complementation rules, disciplinary and US/UK register notes, contextual examples, and explicit **"When NOT to Use / Formulaic Trap"** diagnostics.
3. **Engineered as an Active Decision System, Not a Copy-Paste Phrasebook:** Dedicated modules on the **Reporting Verb Stance Spectrum** and **High-Value Academic Collocations & Confusable Pairs** (including ASA-aligned statistical vs. practical significance conventions from Wasserstein & Lazar, 2016, and Amrhein, Greenland, & McShane, 2019) give curriculum authors and UI engineers a structured JSON/TypeScript blueprint for interactive stance-calibration drills, inline editor lookups, and formulaic-trap repair exercises.

---

## 1. Verified EAP & Corpus Linguistics Foundations

### 1.1 John Morley's *Academic Phrasebank* and Legitimate Phrasal Intertextuality

**Official Resource (Live-Verified HTTP 200):**  
- Homepage: `https://www.phrasebank.manchester.ac.uk/` (The University of Manchester; created by Dr. John Morley)  
- Theoretical & Methodological Rationale: `https://www.phrasebank.manchester.ac.uk/about-academic-phrasebank/`

The University of Manchester's *Academic Phrasebank* is the foundational modern prototype for function-driven academic language resources. Rather than treating vocabulary as isolated lemmas, Morley grounds the Phrasebank in three explicit scholarly traditions documented on its official rationale page:

1. **Swalesian Genre Analysis and Rhetorical Moves (Swales, 1981, 1990, 2004):** John Swales defined a rhetorical **move** as a bounded segment of text serving a specific communicative purpose within a research genre (most famously the CARS model for introductions: *Establishing a Territory*, *Establishing a Niche*, *Occupying the Niche*; Swales, 1990). Morley observed that each move is realized through recurrent, partially prefabricated phraseological frames, and organized the Phrasebank into six IMRaD-aligned macro-sections (*Introducing work*, *Referring to sources*, *Describing methods*, *Reporting results*, *Discussing findings*, *Writing conclusions*) plus eight cross-cutting *General Functions* (*Being cautious*, *Being critical*, *Classifying and listing*, *Defining terms*, *Comparing and contrasting*, *Explaining causality*, *Giving examples*, *Signalling transition*).
2. **Psycholinguistic Formulaicity (Bolinger, 1976; Pawley & Syder, 1983; Wray, 2002):** Psycholinguistic and corpus research confirms that fluent academic prose is not generated word by word from abstract syntactic rules alone; it relies heavily on **formulaic sequences** (Wray, 2002, DOI `10.1017/cbo9780511519772`) stored, retrieved, and adapted as semi-fixed constructions that satisfy what Pawley and Syder (1983) termed "nativelike selection" and "nativelike fluency."
3. **Corpus-Driven Phraseology (Sinclair, 1991):** Drawing on Sinclair's idiom principle, Morley originally harvested authentic frames from a corpus of 100 postgraduate dissertations completed at the University of Manchester and expanded them with published cross-disciplinary research articles. Each candidate frame was **sifted** of domain-specific nouns and evaluated against four inclusion tests: (a) serves a useful communicative purpose, (b) contains collocational or formulaic structure, (c) uses generic rather than discipline-bound content words, and (d) sounds natural to expert academic readers.

#### Empirical Boundary Between Rhetorical Scaffolding and Plagiarism (Davis & Morley, 2013, 2015)

A frequent anxiety among graduate writers and university instructors is whether reusing non-content-bearing rhetorical frames constitutes plagiarism or "patchwriting." **Mary Davis and John Morley (2015)** empirically tested this boundary in *"Phrasal intertextuality: The responses of academics from different disciplines to students' re-use of phrases"* (*Journal of Second Language Writing*, 28, 20-35; DOI `10.1016/j.jslw.2015.02.004`; building on Davis & Morley, 2013). Surveying 45 academics across two British universities and conducting follow-up interviews, they established four operational criteria for **acceptable phrasal reuse**:

| Acceptability Criterion (Davis & Morley, 2013, 2015) | Acceptable Rhetorical Frame (Safe to Adapt) | Unacceptable Patchwriting / Plagiarism |
|---|---|---|
| **1. Non-original construction** | Conventionalized genre frame (*"Little is known about the mechanisms underlying..."*) | Distinctive authorial phrasing or vivid bespoke metaphor lifted from one paper |
| **2. Viewpoint neutrality** | Content-neutral relational shell (*"These findings are consistent with prior work showing..."*) | Carrying another writer's proprietary argument or evaluative interpretation verbatim |
| **3. Length ceiling (~9 words)** | Compact frames up to ~9 words; empirical acceptability drops sharply beyond 9 consecutive copied words | Long verbatim sentence templates (15+ words) with only 2-3 swapped nouns |
| **4. Generic content ceiling (~4 words)** | Up to ~4 generic non-domain words (*study, evidence, findings, mechanism*) | Domain-specific analytical sequences copied intact without quotation marks |

**Artico Design Upgrade over Traditional Phrasebanks:** While Morley's Phrasebank is indispensable, three structural gaps emerge when learners use static lists directly: (1) frames within a heading are **not ordered by epistemic strength**, tempting writers to treat *"This proves that..."* and *"This suggests that..."* as interchangeable synonyms; (2) **grammatical complementation constraints** (e.g., whether a verb takes a *that*-clause, noun phrase, gerund, or *to*-infinitive) are left implicit; and (3) Manchester's Phrasebank defaults to **British academic English** (*whilst*, *towards*, *analyse*, *centred*, single-quote punctuation outside periods). Artico resolves all three by building a **stance-calibrated, grammar-annotated, General American English** resource with explicit anti-pattern warnings.

---

### 1.2 Ken Hyland: Metadiscourse, Stance & Engagement, and Lexical Bundles

While Swales and Morley map structural moves, **Ken Hyland** provides the interactional and corpus-statistical engine explaining *why* particular language choices persuade peer reviewers and *how* those choices diverge across disciplines.

#### Interpersonal Metadiscourse (Hyland, 2005a) and Stance & Engagement (Hyland, 2005b)

In ***Metadiscourse: Exploring Interaction in Writing*** (2005, Continuum/Bloomsbury; ISBN `978-0826476104` / `978-0826476111`) and his companion *Discourse Studies* framework paper *"Stance and engagement: a model of interaction in academic discourse"* (2005, *Discourse Studies*, 7(2), 173-192; DOI `10.1177/1461445605050365`), Hyland refutes the myth that scientific prose is purely impersonal reporting. Academic writing is a **socially negotiated argument** managed through two complementary metadiscourse dimensions:

- **Interactive Metadiscourse (Organizing Text for Reader Processing):**
  1. **Transitions:** Logical relations between clauses (*however, consequently, whereas, in contrast*).
  2. **Frame markers:** Explicit discourse stages, sequences, and goal announcements (*first, to address this gap, our objective is to*).
  3. **Endophoric markers:** Internal cross-references (*as shown in Figure 2, noted above, in Section 3*).
  4. **Evidentials:** Attribution to external literature (*according to X, Smith et al. (2022) report*).
  5. **Code glosses:** Reformulations, definitions, and exemplifications (*namely, that is, specifically, such as*).
- **Interactional Metadiscourse (Projecting Epistemic Stance and Engaging Peers):**
  6. **Hedges:** Withholding total commitment to open dialogic space and match evidence strength (*may, likely, appear to, suggest, largely*; elaborated in depth in Hyland, 1998, *Hedging in Scientific Research Articles*, John Benjamins, DOI `10.1075/pbns.54`).
  7. **Boosters:** Expressing warranted confidence and narrowing alternative interpretations (*demonstrate, establish, clearly, consistently*).
  8. **Attitude markers:** Encoding scholarly significance, surprise, or obligation (*notably, unexpectedly, essential, compelling*).
  9. **Self-mentions:** Explicit authorial responsibility (*we, our*; *I, my* in single-authored Humanities/Social Sciences).
  10. **Engagement markers:** Pulling the peer reader into shared reasoning (*note that, consider, one might expect*).

#### Lexical Bundles and Disciplinary Variation (Hyland, 2008a, 2008b; Biber, Conrad, & Cortes, 2004; Simpson-Vlach & Ellis, 2010)

Building on **Biber, Conrad, and Cortes's (2004)** corpus definition of **lexical bundles** (*"If you look at ...: Lexical Bundles in University Teaching and Textbooks"*, *Applied Linguistics*, 25(3), 371-405; DOI `10.1093/applin/25.3.371`) as statistically frequent, structurally incomplete multi-word building blocks (e.g., *as a result of*, *it should be noted*), Hyland investigated 4-word lexical bundles across a **3.5-million-word corpus** spanning research articles, doctoral dissertations, and Master's theses in four disciplines (Electrical Engineering, Biology, Business Studies, and Applied Linguistics):

- **Hyland (2008a):** *"As can be seen: Lexical bundles and disciplinary variation"*, *English for Specific Purposes*, 27(1), 4-21 (DOI `10.1016/j.esp.2007.06.001`).
- **Hyland (2008b):** *"Academic clusters: text patterning in published and postgraduate writing"*, *International Journal of Applied Linguistics*, 18(1), 41-62 (DOI `10.1111/j.1473-4192.2008.00178.x`).

Hyland (2008a) classified academic lexical bundles into three functional families that map directly onto Artico's 14-Function Matrix:

| Hyland (2008a) Bundle Family | Core Function | Representative Subcategories & Bundles | Disciplinary Distribution Pattern |
|---|---|---|---|
| **1. Research-oriented** | Structures real-world objects, procedures, time, and quantification | Location (*at the beginning of*), procedure (*the use of the, was carried out by*), quantification (*the magnitude of the, a wide range of*), description (*the structure of the*) | **Dominant in STEM / hard sciences** (e.g., Electrical Engineering, Biology), where empirical procedures and physical parameters anchor credibility |
| **2. Text-oriented** | Organizes discourse flow, inference, contrast, and interpretive framing | Transition (*on the other hand, in contrast to the*), resultative (*as a result of, it was found that*), structuring (*as shown in Figure, in the present study*), framing (*in the context of, on the basis of, with respect to the*) | **Heavy in Social Sciences & Humanities** (e.g., Applied Linguistics, Business Studies), where discursive persuasion and conceptual framing carry the argument |
| **3. Participant-oriented** | Encodes authorial epistemic stance and reader engagement | Stance (*are likely to be, it is possible that, may be due to*), engagement (*it should be noted, as can be seen*) | **Highest in soft sciences & interpretive Discussion sections**, where writers negotiate contested claims with skeptical peers |

In parallel, **Simpson-Vlach and Ellis (2010)** created the **Academic Formulas List (AFL)** (*"An Academic Formulas List: New Methods in Phraseology Research"*, *Applied Linguistics*, 31(4), 487-512; DOI `10.1093/applin/amp058`), demonstrating that combining **raw frequency** with **Mutual Information (MI)** and **expert instructor teachability ratings** separates truly high-value pedagogical formulas (*in terms of, on the other hand, it is likely that, can be used to*) from statistically frequent but pedagogically useless fragments (*of the, in the*). Hyland (2008b) further demonstrated a developmental trajectory: Master's students overuse clunky research-oriented and textbook-style passive clusters, whereas published scholars deploy more concise, disciplined framing and stance bundles tailored to their journal community.

---

### 1.3 From AWL (Coxhead, 2000) to AVL (Gardner & Davies, 2014) and Disciplinary Specificity

Understanding the evolution of corpus-derived academic word lists prevents Artico from making the classic curriculum mistake of stuffing single-word flashcards into an academic writing course.

| Feature | Academic Word List (AWL) - Coxhead (2000) | Academic Vocabulary List (AVL) - Gardner & Davies (2014) | Pedagogical Implication for Artico |
|---|---|---|---|
| **Verified Citation & DOI** | Coxhead, A. (2000). "A New Academic Word List." *TESOL Quarterly*, 34(2), 213-238. DOI: `10.2307/3587951` | Gardner, D., & Davies, M. (2014). "A New Academic Vocabulary List." *Applied Linguistics*, 35(3), 305-327. DOI: `10.1093/applin/amt015`; official portal: `https://www.academicvocabulary.info/` | Cite both historically; prioritize AVL lemma-level precision for contemporary General American English |
| **Source Corpus** | ~3.5 million running words across 4 macro-disciplines (Arts, Commerce, Law, Science; 28 subject areas; largely New Zealand/international academic texts) | **120-million-word** academic subcorpus of the Corpus of Contemporary American English (**COCA**) across 9 disciplines (education, humanities, history, social science, philosophy/religion, law/political science, science/technology, medicine, business/finance) | AVL directly reflects contemporary **General American English** academic usage at 34x the corpus scale |
| **Unit of Counting** | **570 word families** (10 sublists), excluding West's (1953) 2,000-word General Service List (GSL) | **~3,000 lemmas** (grouped by part of speech), identified via academic-to-non-academic ratio (>= 1.5x), range, and Juilland's *D* dispersion without excluding high-frequency GSL words | **Critical upgrade:** Word families conflate divergent meanings and parts of speech (*react* vs. *reactionary*; *constitute* vs. *constituency*), and excluding the GSL omitted core academic words like *study, system, result, suggest, develop, account*. Lemmas capture real grammatical behavior |
| **Academic Text Coverage** | ~**10.0%** of tokens in academic prose (vs. ~1.4% in fiction) | ~**14.0%** of tokens across both COCA academic and BNC academic corpora | AVL delivers substantially higher authentic coverage across modern US and international journals |

**The Hyland & Tse (2007) Disciplinary-Specificity Critique:** In *"Is There an 'Academic Vocabulary'?"* (*TESOL Quarterly*, 41(2), 235-253; DOI `10.1002/j.1545-7249.2007.tb00058.x`), Ken Hyland and Polly Tse tested Coxhead's AWL against a 3.3-million-word multi-disciplinary corpus and demonstrated that "core academic words" frequently split into **field-specific meanings, preferred parts of speech, and restricted collocations**. For example, *consist* behaves differently in materials science vs. sociology; *analyze* predominates as a verb in social sciences while *analysis* dominates as a nominalization in engineering; *significant* denotes a statistical probability test in quantitative sciences but broad interpretive importance in humanities. **Design Rule for Artico:** Never teach AWL/AVL vocabulary as isolated dictionary definitions. Every academic lemma in Artico must be anchored to (1) a communicative function, (2) its real collocates, and (3) its disciplinary register boundaries.

---

### 1.4 Ackermann & Chen (2013): The Academic Collocation List (ACL)

Single words rarely fail advanced writers on their own; **word partnerships** do. A researcher knows both *"experiment"* and *"make"*, yet *"make an experiment"* immediately flags non-expert prose in place of *"conduct/perform an experiment."*

- **Verified Citation:** Ackermann, K., & Chen, Y.-H. (2013). "Developing the Academic Collocation List (ACL) - A corpus-driven and expert-judged approach." *Journal of English for Academic Purposes*, 12(4), 235-247. DOI: `10.1016/j.jeap.2013.08.002`.
- **Methodology & Scale:** Extracted from the written curricular component (**>25 million words** of textbooks and research articles across four major academic divisions) of the **Pearson International Corpus of Academic English (PICAE)**. Ackermann and Chen combined computational extraction (frequency, Mutual Information, and *t*-score thresholds plus cross-disciplinary dispersion) with **manual vetting by EAP experts and lexicographers** to filter out opaque proper nouns, fragmented grammatical strings, and overly narrow jargon.
- **Output:** **2,468 cross-disciplinary lexical collocations** in the peer-reviewed JEAP publication (released as 2,469 entries in the subsequent Pearson downloadable distribution), dominated by high-utility structural pairs: **adjective + noun** (*empirical evidence, statistical significance, significant correlation, theoretical framework*), **verb + noun** (*address a gap, conduct research, draw a conclusion, yield results*), **adverb + adjective** (*statistically significant, closely related, largely consistent*), and **verb + adverb** (*differ significantly, vary widely*).

**Design Rule for Artico:** Pair every functional frame in the 14-Function Matrix with explicit collocational slot constraints (Section 2) and provide a dedicated **Collocation & Confusable Pairs Reference** (Section 4) so learners internalize native-like verb-noun and modifier-noun partnerships rather than translating L1 light verbs (*make, do, give, get, big*) into academic English.

---

### 1.5 Reporting Verb Taxonomies: Thompson & Ye (1991), Hyland (1999), Charles (2006), and Swales & Feak (2012)

Reporting verbs are the primary grammatical lever through which academic writers evaluate prior literature without writing clunky opinion statements like *"I think Smith is wrong."* Four verified scholarly models converge in Artico's Reporting Verb Stance Spectrum (Section 3):

1. **Thompson & Ye (1991)** (*"Evaluation in the Reporting Verbs Used in Academic Papers"*, *Applied Linguistics*, 12(4), 365-382; DOI `10.1093/applin/12.4.365`): Distinguished **writer** (citing author) from **author** (cited source) and established the core **evaluative truth-commitment axis**:
   - **Factive:** Writer endorses the cited proposition as true/valid (*demonstrate, establish, confirm, point out, acknowledge*).
   - **Non-factive:** Writer withholds truth judgment, reporting neutrally (*state, report, examine, suggest, propose*).
   - **Counter-factive:** Writer signals that the cited claim is flawed, unsupported, or mistaken (*fail to, overlook, misinterpret, claim* [when deployed skeptically]).
2. **Hyland (1999)** (*"Academic attribution: citation and the construction of disciplinary knowledge"*, *Applied Linguistics*, 20(3), 341-367; DOI `10.1093/applin/20.3.341`): Added the **denotative process taxonomy**, classifying what activity the cited author actually performed:
   - **Research acts (real-world experimental/analytical activities):** Procedures (*analyze, measure, assay, calculate, test*) and findings (*observe, discover, find, show, confirm*).
   - **Cognition acts (mental/interpretive states):** (*assume, believe, conceptualize, suspect, view*).
   - **Discourse acts (verbal/argumentative expressions):** (*argue, claim, contend, hypothesize, propose, report, state, suggest*).
   Hyland demonstrated stark disciplinary preferences: hard sciences favor research-act reporting verbs and non-integral citations (foregrounding empirical findings over human authors), whereas humanities and social sciences deploy far higher rates of discourse-act and cognition-act verbs in integral citations.
3. **Charles (2006a, 2006b)** (*English for Specific Purposes*, 25(3), 310-331, DOI `10.1016/j.esp.2005.05.003`; *Applied Linguistics*, 27(3), 492-518, DOI `10.1093/applin/aml021`): Analyzed phraseological patterns of reporting clauses (`Author + V + that` vs. `it + passive V + that`) across doctoral theses in Politics/International Relations vs. Materials Science, confirming that verb choice interacts tightly with grammatical subject choice (human subject vs. inanimate "study/results" subject vs. anticipatory *it*).
4. **Swales & Feak (2012)** (*Academic Writing for Graduate Students: Essential Tasks and Skills*, 3rd ed., University of Michigan Press; ISBN `978-0472034758`): Synthesized these insights into a directly teachable pedagogical model organized around **claim strength bands** (**Weak/Tentative**, **Neutral**, **Strong/Assertive**), **syntactic complementation** (`that`-clause vs. noun phrase), **integral vs. non-integral citations**, and **tense-based rhetorical distance** (past tense for bounded past procedures/findings; present perfect for accumulated trends; present tense for live, currently accepted claims).

---

### 1.6 General American English Localization Policy for Artico

Because many classic EAP materials (including the University of Manchester's *Academic Phrasebank* and British IELTS handbooks) encode UK conventions, Artico explicitly standardizes its primary frames on **contemporary General American academic English** (aligned with APA 7th, Chicago 17th/18th, IEEE, AMA, and US-edited STEM journals) while flagging UK/Commonwealth equivalents where international writers publish in British or European venues:

- **Spelling:** `-ize` (*analyze, hypothesize, characterize, generalize, optimize*), `-or` (*behavior, color, favor*), `-er` (*center, meter*), single-`l` inflections (*modeling, labeled, focused*), *judgment*, *program*, *acknowledgment*.
- **Lexical Register:** Prefer *while* over *whilst*; *toward* over *towards*; *among* over *amongst*; *gray* over *grey*; *in contrast* / *by contrast* over archaic *contrariwise*; *period* punctuation inside double quotation marks (`"..."`), with single quotes reserved for nested quotations or linguistic glosses.
- **Clausal Style & Concision:** Contemporary US peer-reviewed journals (e.g., *Science*, *PNAS*, *PLOS*, *APA journals*, *IEEE*) actively favor **direct active voice with clear subjects** (*"We analyzed..."*, *"These results indicate..."*) over Victorian-style passive inflation (*"It may be asserted by the present authors that..."*). At the same time, Artico explicitly notes where passive constructions remain functional (e.g., Methods prose foregrounding experimental reagents/instruments over researchers, or tactful critique avoiding personal confrontation).

---

## 2. The 14-Function Academic Language Matrix

The matrix below organizes academic language strictly by **intellectual and communicative function** in the sequence a writer moves through a research argument. Every function supplies:
1. Core intellectual goal, manuscript locations, and Swales/Hyland alignment;
2. **7 to 8 General American English frames** stratified by **claim strength / stance**;
3. Grammatical complementation and collocation constraints;
4. Register, disciplinary (STEM vs. Social Sciences vs. Humanities), and US vs. UK notes;
5. A clearly labeled `[Instructional Example - General American English]` (plus live-verified CC BY 4.0 published exemplars where directly illustrative);
6. **"When NOT to Use / Common Misuse & Formulaic Trap"** with defective drafts and calibrated repairs.

---

### Function 1: Establishing the Importance of a Subject

**Core Intellectual Goal:** Orient the reader to the research territory, justify why the topic merits scholarly, clinical, technological, or societal attention *right now*, and define the scale or stakes of the phenomenon without sounding grandiose or promotional.  
**Typical Manuscript Locations:** Opening paragraph of the Introduction (Swales CARS Move 1: *Establishing a Territory*); opening sentence of the Abstract; first paragraph of a Grant Specific Aims page.  
**Hyland Alignment:** Attitude markers (*critical, central, pressing*) + Research-oriented quantification bundles (*a growing body of, a major driver of*).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Descriptive** | `[Topic] plays a central role in [broader system/process].` | `play + a central/pivotal/key role + in + NP / V-ing` |
| 2 | **Neutral / Descriptive** | `[Topic] has attracted considerable attention in recent years because [reason].` | Present perfect (`has attracted/received`) + `attention/interest` + causal `because`-clause |
| 3 | **Calibrated / Scoped** | `Understanding [phenomenon] is increasingly relevant to [specific domain or population].` | Gerund subject (`Understanding X`) + singular verb `is` + `relevant to + NP` |
| 4 | **Calibrated / Scoped** | `[Topic] represents a persistent challenge for [field/practitioners], particularly in [context].` | `represent + a persistent/recurring/complex challenge + for + NP` |
| 5 | **Strong / High-Stakes (Data-Backed)** | `[Phenomenon] is a leading driver of [measurable outcome], accounting for [quantified share].` | Present simple + participial clause `accounting for + [statistic/metric]` |
| 6 | **Strong / Theoretical** | `A rigorous account of [phenomenon] is essential to advancing [theoretical or applied goal].` | `essential/fundamental + to + V-ing` (note: preposition `to` takes gerund, not bare infinitive) |
| 7 | **Contrastive / Urgency-Framing** | `As [contextual shift accelerates], the need for [capability/framework] has become acute.` | Temporal `As`-clause + present perfect `has become + Adj` (`acute, urgent, pressing`) |

#### Exact Grammatical Pattern & Collocation Notes
- **Tense discipline:** Use **present simple** for enduring structural truths (*"plays a central role"*, *"is a leading driver"*) and **present perfect** (*"has attracted"*, *"has emerged as"*, *"has become"*) for developments unfolding from the recent past into the present. Do **not** use simple past (*"attracted attention in recent years"*) with *"in recent years"*.
- **Collocation lock:** Pair *attention/interest* with `attract, draw, receive, garner` (not *catch* or *get*); pair *challenge* with `pose, present, represent` (not *make* or *do*); pair *role* with `play` (not *act* or *do*).
- **Preposition trap:** *"Essential to understanding"* and *"central to explaining"* require the **gerund** (`V-ing`) after the preposition `to`, whereas *"essential to understand"* uses an infinitive complement in extraposed `It is essential to understand...`.

#### Register & Disciplinary Notes
- **STEM & Biomedical Sciences:** Reviewers expect **quantified centrality** immediately (incidence rates, economic burden, computational bottleneck, energy efficiency). Abstract adjectives (*"very important"*, *"fascinating"*) are routinely cut by editors.
- **Social Sciences:** Centrality often anchors on **policy stakes, demographic shifts, or institutional trade-offs** (*"has reshaped labor markets across..."*).
- **Humanities:** Avoid breathless crisis framing; establish importance through **historiographical, textual, or conceptual stakes** (*"occupies a pivotal place in debates over..."*).
- **US vs. UK Awareness:** General American prefers *toward*, *in recent years*, and concise nominal heads (*"public health burden"*); British manuscripts more frequently use *towards* and *whilst*.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Antimicrobial resistance represents a persistent challenge for inpatient care, accounting for an estimated 1.27 million deaths globally each year and complicating routine surgical prophylaxis."*
- **Diagnostic Note:** Notice how the claim of importance is anchored immediately by a concrete epidemiological scope rather than an empty intensifier.

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - "Since the Dawn of Time" Throat-Clearing:**
  - *Defective:* `"Since ancient times, humans have always been interested in sleep, which is a very important part of life."`
  - *Why it fails:* Signals novice essay padding, wastes the highest-attention sentence of the paper, and asserts a trivial truism that no peer reviewer disputes.
  - *Calibrated repair:* `"Chronic sleep restriction impairs prefrontal executive function and is associated with elevated cardiometabolic risk across working-age adults."`
- **Trap 2 - Unsubstantiated Promotional Hyperbole:**
  - *Defective:* `"This revolutionary problem is arguably the most critical issue facing modern science today."`
  - *Why it fails:* Violates academic restraint; *"arguably"* paired with *"most critical"* creates an awkward hedge-booster clash, and *"today"* is redundant with *"modern."*
- **Trap 3 - Overusing "More and More":**
  - *Defective:* `"More and more researchers are studying microplastics."`
  - *Calibrated repair:* `"A growing body of research has examined the ecological fate of microplastics."`

---

### Function 2: Describing Existing Knowledge & Consensus

**Core Intellectual Goal:** Synthesize what the scholarly community already knows, cluster prior studies thematically (rather than listing author-by-author summaries), and distinguish settled consensus from emerging or provisional findings.  
**Typical Manuscript Locations:** Literature Review; Introduction (Swales CARS Move 1, Step 3: *Reviewing items of previous research*); Discussion (anchoring new results against established background).  
**Hyland Alignment:** Evidentials (*previous studies, prior work*) + Research-oriented topic bundles + Factive/neutral reporting verbs.

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Strong / Settled Consensus** | `It is well established that [proposition] [citations].` | Extraposed `It is + well established/widely documented + that-clause` (present simple) |
| 2 | **Strong / Converging Evidence** | `A substantial body of evidence demonstrates that [proposition] [citations].` | Collective singular subject (`body of evidence`) + singular verb `demonstrates/shows` |
| 3 | **Neutral / Thematic Synthesis** | `Prior studies have consistently shown that [finding] [citations].` | Present perfect (`have consistently shown/found/documented`) + `that-clause` |
| 4 | **Neutral / Scope Mapping** | `Existing research on [topic] has focused primarily on [aspect A] and [aspect B] [citations].` | `focus + primarily/largely + on + NP` (present perfect for ongoing research stream) |
| 5 | **Calibrated / Emerging Consensus** | `Growing evidence indicates that [mechanism/relationship] [citations].` | Uncountable `evidence` (never plural *"evidences"*) + singular verb `indicates/suggests` |
| 6 | **Calibrated / Bounded Consensus** | `Within [specific subfield/context], scholars generally agree that [claim] [citations].` | Scope frame (`Within X`) + `generally/broadly agree + that-clause` |
| 7 | **Neutral / Foundational Attribution** | `Building on [Author]'s ([Year]) framework, subsequent work has characterized [phenomenon] as [category].` | Participial opening (`Building on...`) + `characterize + NP + as + NP/Adj` |

#### Exact Grammatical Pattern & Collocation Notes
- **Countability traps:** `evidence`, `research`, `literature`, `knowledge`, and `feedback` are **uncountable** in General American academic English. Never write *"several evidences"*, *"previous researches"*, or *"many literatures."* Use *"multiple lines of evidence"*, *"prior studies"*, or *"a large body of literature."*
- **Non-integral vs. integral citation syntax:** To describe **consensus**, use **non-integral citations** (parenthetical or numbered citations at the end of a synthesized claim: *"...across clinical cohorts [4-7]."*). Reserve **integral citations** (*"Chen et al. (2021) demonstrated..."*) for landmark turning points, contested theories, or specific methods you will directly compare or critique.
- **Tense signaling:** Present perfect (*"have documented"*) signals cumulative activity up to now; present simple (*"is well established"*) signals accepted current knowledge; past simple (*"Smith (2018) observed"*) narrows the statement to a single bounded study.

#### Register & Disciplinary Notes
- **STEM:** Heavily favors non-integral clustered citations and present-tense factual synthesis (*"Lateral inhibition modulates edge contrast [11, 12]."*).
- **Social Sciences:** Frequently specifies **populations and methodological designs** inside consensus summaries (*"Longitudinal cohort studies have consistently linked..."*).
- **Humanities:** Often frames consensus as an **interpretive convention** rather than settled fact (*"Critics have largely read this passage as..."*).

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Prior longitudinal studies have consistently documented a positive association between early phonemic awareness and fourth-grade reading comprehension across alphabetic orthographies (Ehri et al., 2001; Melby-Lervag et al., 2012)."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS Biology*, 2023; Yang & Naya, DOI `10.1371/journal.pbio.3002145`, CC BY 4.0): *"The item-location associative memory isolated from a particular spatial context (e.g., the map image with 0° orientation) in the PRC is consistent with previous literature suggesting its involvement in semantic memory [25,26,41–44] as well as the allocentric representations of semantic memory [4,5]."* (Note how clustered non-integral citations efficiently establish shared disciplinary background.)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - The "Laundry List" Literature Review:**
  - *Defective:* `"Smith (2018) studied X and found A. Jones (2019) studied X and found B. Lee (2020) also studied X and found A."`
  - *Why it fails:* Lists individual studies chronologically instead of synthesizing themes; hides consensus and wastes words.
  - *Calibrated repair:* `"Multiple studies have confirmed A (Smith, 2018; Lee, 2020), although Jones (2019) reported B under low-resource conditions."`
- **Trap 2 - Claiming "Well Established" on One Citation:**
  - *Defective:* `"It is widely agreed that algorithm Z outperforms all baselines (Park, 2023)."`
  - *Why it fails:* Citing a single paper after *"widely agreed"* or *"a substantial body of evidence"* is an immediate credibility red flag for peer reviewers.
- **Trap 3 - "As Everyone Knows" / "Obviously":**
  - *Defective:* `"As we all know, climate change affects crop yields."`
  - *Why it fails:* Informal conversational filler that substitutes assertion for citation.

---

### Function 3: Identifying a Research Gap or Unresolved Problem

**Core Intellectual Goal:** Pivot from established territory to a specific, well-defined deficit in current knowledge, methodology, population coverage, or theory, motivating why the current study is necessary.  
**Typical Manuscript Locations:** Second-to-last paragraph of the Introduction (Swales CARS Move 2: *Establishing a Niche*); Rationale section of Grant Proposals.  
**Hyland Alignment:** Adversative transitions (*however, yet, despite*) + Negative/quasi-negative quantifiers (*little, few, rarely, remains unclear*).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Knowledge Deficit** | `However, little is known about [specific mechanism, interaction, or population].` | Sentence-initial `However,` + `little is known about + NP / wh-clause` |
| 2 | **Neutral / Unresolved Question** | `Despite these advances, it remains unclear whether [condition A] or [condition B].` | Concessive `Despite + NP` + `it remains unclear + whether/how/why-clause` |
| 3 | **Calibrated / Empirical Scarcity** | `Relatively few studies have examined [phenomenon] under [specific condition].` | `Relatively few + plural noun` + present perfect `have examined/investigated/evaluated` |
| 4 | **Calibrated / Methodological Gap** | `Most prior evaluations have relied on [limitation, e.g., cross-sectional self-reports], leaving [critical dimension] unaddressed.` | Main clause + participial result clause `leaving + NP + unaddressed/untested/unresolved` |
| 5 | **Contrastive / Conflicting Evidence** | `Existing findings regarding [variable] remain mixed, with some studies reporting [X] and others finding [Y].` | `remain mixed/inconsistent/inconclusive` + `with + NP + V-ing` |
| 6 | **Strong / Direct Counter-Claim** | `Current models fail to account for [key empirical feature], limiting their predictive accuracy in [regime].` | `fail to + account for/capture/explain` + participial consequence |
| 7 | **Strong / Conceptual Blind Spot** | `What has been largely overlooked in this literature is [specific factor or interaction].` | Pseudo-cleft (`What has been overlooked... is + NP/that-clause`) for focal emphasis |

#### Exact Grammatical Pattern & Collocation Notes
- **Punctuation with `however` (CRITICAL General American copyediting rule):** `However` is a **conjunctive adverb**, NOT a coordinating conjunction. Joining two independent clauses with a comma before `however` (`"X has been shown, however, little is known..."`) is a comma splice. Use either a **period** (`"...shown. However, little is known..."`) or a **semicolon** (`"...shown; however, little is known..."`).
- **Preposition governance:** Write `little is known about X` (standard General American), NOT *"little is known on X"* (a frequent L2/European preposition calque). Write `despite X` (no `of`) or `in spite of X` (three words).
- **`Few` vs. `a few`; `little` vs. `a little`:** In gap statements, you MUST use bare **`few`** (*"Few studies have tested..."* = almost none, signaling a gap) and bare **`little`** (*"Little is known..."*), NEVER *"a few studies"* or *"a little is known"* (which carry a positive nuance meaning "some" and accidentally erase your gap!).

#### Register & Disciplinary Notes
- **STEM:** Gaps are typically **mechanistic, parametric, or methodological** (*"has not been validated at physiological temperatures"*, *"scales quadratically with sequence length"*).
- **Social Sciences:** Gaps often target **population generalizability, causal identification, or boundary contexts** (*"most evidence derives from WEIRD undergraduate samples"*).
- **Humanities:** Beware overly mechanical "gap-filling" metaphors ("there is a gap in the literature on Shakespeare"); Humanities scholars prefer **interpretive tension, neglected archival connections, or theoretical reassessment** (*"prevailing readings underplay the role of..."*).

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Although randomized trials have established the short-term efficacy of cognitive behavioral therapy for insomnia, relatively few studies have evaluated whether these gains persist beyond 12 months in adults with comorbid chronic pain."*
- **Live-Verified CC BY 4.0 Corpus Exemplar (with Editorial Teaching Note):** In *PLOS ONE* (2023; Noreen & Dritschel, DOI `10.1371/journal.pone.0289676`, CC BY 4.0), the authors bridge directly from niche to purpose: *"In order to address this gap, it is important to gain a better understanding of the processes underpinning effective problem-solving and how they might be affected by depression."* (Contrast this with `10.1371/journal.pone.0282697`, where even a published paper slipped into a comma splice before *however*: `"...cystic fibrosis [3], however, little is known on the agreement..."` - a high-value authentic copyediting diagnostic for Artico learners showing both the semicolon rule and `known about` vs. `known on`.)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - The "No One Has Ever Studied This" Claim:**
  - *Defective:* `"No previous study has ever investigated the relationship between social media and adolescent sleep."`
  - *Why it fails:* Almost certainly false and invites instant reviewer rejection with five counter-citations. Unless you conducted an exhaustive systematic review, qualify the exact dimension that is missing.
  - *Calibrated repair:* `"To our knowledge, no prior study has combined objective actigraphy with passive smartphone telemetry to separate pre-bedtime screen exposure from nocturnal notification disruptions."`
- **Trap 2 - The "Gap Because Nobody Did It in My City/Species" Fallacy:**
  - *Defective:* `"While X has been studied in Germany and Japan, no study has been conducted in City Y."`
  - *Why it fails:* Geographic or sample novelty alone is not an intellectual gap unless you state *why* Context Y theoretically or practically alters the mechanism.
- **Trap 3 - Positive Quantifier Slip:**
  - *Defective:* `"However, a few studies have examined this mechanism."` -> Undermines the gap. Replace with `"Few studies..."` or `"Only a handful of studies..."`.

---

### Function 4: Introducing a Research Question, Aim, or Scope

**Core Intellectual Goal:** Transition cleanly from the research gap into a precise, testable statement of what the present study asks, does, measures, and deliberately excludes (Swales CARS Move 3: *Occupying the Niche*).  
**Typical Manuscript Locations:** Final paragraph of the Introduction; Abstract (immediately after background/gap); opening of Methods (operationalizing scope).  
**Hyland Alignment:** Frame markers (*the present study, here we, to address this gap*) + Self-mentions (*we examine, our goal*).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Direct Objective** | `To address this gap, the present study examines [specific relationship/question].` | Purpose infinitive (`To address this gap,`) + present simple `examines/investigates/evaluates` |
| 2 | **Neutral / Active Authorial (Modern STEM/SocSci)** | `Here, we investigate whether [factor X] modulates [outcome Y] across [context].` | `Here, we + investigate/test/assess + whether-clause` (high-frequency in *Nature/Science/PLOS*) |
| 3 | **Neutral / Explicit Research Question** | `Specifically, this study addresses two research questions: (1) [RQ1]; and (2) [RQ2].` | `address + a research question` (collocation) + parallel interrogative structure |
| 4 | **Calibrated / Exploratory Scope** | `Rather than attempting an exhaustive survey, this paper focuses specifically on [bounded domain].` | Contrastive boundary (`Rather than + V-ing`) + `focus specifically on + NP` |
| 5 | **Strong / Solution & Contribution Framing** | `In this work, we introduce [method/framework] to overcome [specific limitation] and evaluate its performance on [benchmark].` | `introduce/propose/develop + NP + to overcome/resolve + NP` (dominant in CS/Engineering) |
| 6 | **Neutral / Past-Tense Study Report** | `The primary objective of this study was to determine whether [intervention] reduces [outcome] relative to [control].` | Past tense `was to determine/assess/quantify` (standard in clinical medicine & APA empirical reports) |
| 7 | **Strong / Thesis-Driven (Humanities/Theory)** | `I argue that [core thesis], demonstrating how [evidence/texts] reconfigure [conceptual claim].` | First-person singular `I argue that...` + participial elaboration |

#### Exact Grammatical Pattern & Collocation Notes
- **Present vs. Past tense in Move 3 (Crucial distinction):**
  - Use **present simple** when referring to the **document itself** (*"This paper examines..."*, *"Section 3 analyzes..."*, *"Here, we evaluate..."*).
  - Use **past simple** when referring to the **completed research investigation** (*"The aim of this study was to investigate..."*, *"We conducted a double-blind trial to test..."*).
  - **Avoid future tense** (*"This paper will discuss..."*) in completed empirical research articles; reserve *will* for grant proposals, dissertation prospectuses, or brief end-of-Introduction roadmaps (*"In Section 2, we outline..."* is still tighter than *"will outline"* in US journals).
- **Collocation lock:** `pose / formulate / address` a research question; `pursue / achieve` an objective; `test` a hypothesis; `define / delimit` the scope. Do NOT write *"answer a gap"* or *"solve a research question"* (*address/bridge/close* a gap; *answer/address* a question; *solve* a problem).
- **`Whether` vs. `if`:** In formal General American academic prose, prefer **`whether`** over **`if`** for indirect research questions (*"to determine whether the effect persists"*, NOT *"to determine if the effect persists"*), because *if* introduces conditional ambiguity.

#### Register & Disciplinary Notes
- **Biomedical & Clinical Sciences:** Frequently use past tense (`"The aim of this cohort study was to evaluate..."`) and pre-specified primary vs. secondary endpoints aligned with CONSORT/STROBE.
- **Physics, Biology, CS & AI:** Strongly prefer active first-person plural (`"Here, we develop..."`, `"In this paper, we present..."`) and often preview the headline finding in the final paragraph of the Introduction.
- **Social Sciences (APA 7th):** APA 7th explicitly endorses first-person pronouns (*"we examined"*, *"I analyzed"*) over third-person self-reference (*"the researchers examined"*).
- **Humanities:** Typically announces an **interpretive argument** (`"This essay contends that..."`, `"I trace how..."`) rather than a "research aim" or "objective."

#### Contextual Examples
- `[Instructional Example - General American English]`: *"To address this gap, we conducted a 24-month longitudinal study to determine whether sustained urban tree-canopy expansion reduces neighborhood heat-related emergency visits, focusing specifically on low-income census tracts."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS ONE*, 2023; Noreen & Dritschel, DOI `10.1371/journal.pone.0289676`, CC BY 4.0): *"The aim of this study was to investigate whether future episodic stimulation, in terms of thinking about the potential consequences of a problem being resolved or unresolved aids intrapersonal problem-solving in depression."*

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Promising What the Method Cannot Deliver:**
  - *Defective:* `"The purpose of this cross-sectional survey is to prove that remote work causes higher employee burnout."`
  - *Why it fails:* Overpromises causal proof from a correlational design; reviewers will reject on validity mismatch.
  - *Calibrated repair:* `"This cross-sectional study examines the association between remote-work intensity and self-reported burnout, controlling for workload and caregiving responsibilities."`
- **Trap 2 - Vague Topic-Announcement Filler:**
  - *Defective:* `"In this paper, I am going to talk about renewable energy storage."`
  - *Why it fails:* Conversational (`going to talk about`) and gives a broad topic instead of an analytical question, method, or scope.
- **Trap 3 - "This Paper Studies" Anthropomorphism:**
  - *Defective:* `"This paper interviewed 40 nurses and collected blood samples."`
  - *Why it fails:* A paper can *examine, argue, review, or present* findings, but a paper cannot physically *interview* patients or *collect* blood; the **authors** (`We`) did those actions.

---

### Function 5: Formulating Hypotheses & Predictions

**Core Intellectual Goal:** Translate a theoretical mechanism or research question into an explicit, falsifiable expectation before presenting empirical results, clearly distinguishing *a priori* directional hypotheses from exploratory expectations.  
**Typical Manuscript Locations:** End of the Introduction (immediately after aims); Theory / Hypotheses subsection (Social Sciences, Economics, Management); beginning of specific Results subsections (Experimental Biology, Neuroscience, Computational Modeling).  
**Hyland Alignment:** Hedges (`expected to, would, should`) + Discourse-act reporting verbs (`hypothesize, predict, posit`) + Research-oriented conditional frames.

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Standard Directional Hypothesis** | `We hypothesized that [intervention/factor X] would [increase/reduce] [outcome Y] relative to [baseline].` | Past `hypothesized` + backshifted modal `would + base verb` (reporting pre-study prediction) |
| 2 | **Neutral / Mechanistic Derivation** | `Based on [Theory/Prior finding], we predicted that [variable A] would mediate the effect of [B] on [C].` | Participial grounding (`Based on...`) + `predicted that + S + would + V` |
| 3 | **Calibrated / Competing-Hypotheses Framing** | `Under [Model A], [observable pattern 1] should emerge; alternatively, if [Mechanism B] dominates, we expect [pattern 2].` | Conditional `Under X` / `if`-clause + deontic-epistemic `should` / present `expect` |
| 4 | **Calibrated / Exploratory Expectation** | `Given prior observational evidence, we anticipated a modest positive association between [X] and [Y], though we did not pre-specify a directional threshold.` | Transparently separates exploratory expectation (`anticipated`) from confirmatory hypothesis |
| 5 | **Strong / Formal Pre-Registered Hypothesis** | `Hypothesis 1 (H1): [Factor X] is positively associated with [Outcome Y], and this relationship is stronger when [Moderator Z] is high.` | Present simple formal proposition (standard in APA Psychology, Management, Political Science) |
| 6 | **Neutral / Null vs. Alternative Formulation** | `To distinguish between these possibilities, we tested the null hypothesis that [parameter equals zero / groups do not differ].` | `test + the null hypothesis + that-clause` (never *"prove the null hypothesis"*) |
| 7 | **Calibrated / Conditional Model Prediction** | `If [assumption holds], then [system/metric] is expected to scale linearly with [input parameter].` | Conditional `If..., then...` + passive `is expected to + V` |

#### Exact Grammatical Pattern & Collocation Notes
- **Tense & sequence-of-tenses discipline:**
  - When recounting what you predicted *before* collecting data, use **past tense + `would`**: *"We hypothesized that higher salinity **would** suppress germination."* (Do NOT write *"We hypothesized that salinity will suppress..."* unless you are writing an unexecuted research proposal.)
  - When stating a formal numbered hypothesis (`H1`, `H2`) as a timeless theoretical proposition, use **present simple**: *"H1: Algorithmic transparency increases user trust."*
- **Collocation lock:** `formulate / advance / propose / test / evaluate / falsify` a hypothesis; `support / corroborate / reject / fail to reject` a hypothesis; `yield / generate / derive` a prediction. **NEVER** write *"prove a hypothesis"* or *"accept the null hypothesis"* (statistically, failing to reject the null does not prove zero effect).
- **Preposition governance:** `hypothesize that [clause]` (not *"hypothesize about that"*); `consistent with Hypothesis 1`; `contrary to our initial prediction`.

#### Register & Disciplinary Notes
- **Experimental Psychology, Economics, Management, & Clinical Trials:** Increasingly distinguish **confirmatory (preregistered) hypotheses** from **exploratory analyses** (following Open Science / OSF norms). Never present a post-hoc pattern discovered during data analysis as a pre-study hypothesis (HARKing: Hypothesizing After the Results are Known).
- **Molecular Biology, Ecology, & Computational Neuroscience:** Often weave hypotheses iteratively into each Results subsection (*"To test whether X drives Y, we next..."*).
- **Qualitative Social Sciences & Humanities:** Typically **avoid** the word *hypothesis* altogether, using *guiding research questions*, *working propositions*, or *analytical expectations* instead.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Based on resource-depletion models of cognitive control, we hypothesized that back-to-back video meetings would impair subsequent divergent-thinking scores relative to audio-only calls, and that 10-minute transition breaks would attenuate this decline."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS Computational Biology*, 2023; Morán, Lihoreau, Pérez-Escudero, & Gautrais, DOI `10.1371/journal.pcbi.1010558`, CC BY 4.0): *"We hypothesized that looping movements characteristic of bee exploratory flights combined with perceptual masking effects by which the probability of finding given flowers is affected by the presence of others, would result in strikingly different predictions for flower discovery rates than the typical diffusive random walk movements."*

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Unfalsifiable or Circular "Hypotheses":**
  - *Defective:* `"We hypothesized that stress would have some kind of significant impact on student outcomes."`
  - *Why it fails:* Specifies neither direction, nor measurable outcome, nor comparison baseline; cannot be cleanly falsified.
  - *Calibrated repair:* `"We hypothesized that acute pre-exam cortisol elevation would predict lower working-memory recall accuracy on the delayed retrieval task."`
- **Trap 2 - "We Proved Our Hypothesis":**
  - *Defective:* `"Our data proved our hypothesis that X causes Y."`
  - *Why it fails:* Empirical evidence *supports*, *is consistent with*, or *fails to falsify* a hypothesis; formal *proof* belongs to deductive mathematics and logic.
- **Trap 3 - Hidden HARKing Language:**
  - *Defective:* Writing `"We hypothesized that subgroup C would show a nonlinear U-shaped interaction"` when that pattern emerged only after exploratory slicing.
  - *Calibrated repair:* `"In exploratory post-hoc analyses, we observed an unanticipated nonlinear pattern in subgroup C, which warrants confirmatory testing in an independent cohort."`

---

### Function 6: Comparing Competing Explanations or Studies

**Core Intellectual Goal:** Place two or more studies, theories, models, or empirical accounts side by side to map points of convergence, divergence, and explanatory tradeoff without caricaturing either position.  
**Typical Manuscript Locations:** Literature Review; Introduction (setting up a theoretical tension); Discussion (reconciling current findings with conflicting prior accounts).  
**Hyland Alignment:** Interactive transitions (*whereas, by contrast, similarly*) + Text-oriented framing bundles (*in contrast to, relative to, compared with*).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Parallel Comparison** | `Both [Account A] and [Account B] predict [shared outcome], but they diverge on [specific mechanism].` | Correlative `Both X and Y` + adversative `but` + `diverge/differ + on/in + NP` |
| 2 | **Neutral / Direct Contrastive Pivot** | `Whereas [Study A] attributed [phenomenon] to [factor X], [Study B] linked it primarily to [factor Y].` | Subordinating conjunction `Whereas` + balanced clauses (`attribute X to Y` vs. `link X to Y`) |
| 3 | **Neutral / Convergence Across Studies** | `Consistent with [Author] ([Year]), our results indicate that [shared pattern]; however, we also observe [distinction].` | Participial/adjectival opener `Consistent with` / `In line with` + semicolon + `however,` |
| 4 | **Calibrated / Explanatory Tradeoff** | `While [Model A] captures [property 1] more parsimoniously, [Model B] provides a better fit under [condition 2].` | Concessive `While` (US standard; avoid *whilst*) + comparative adverbs (`more parsimoniously`, `better fit`) |
| 5 | **Contrastive / Methodological Reconciliation** | `This discrepancy likely reflects differences in [sampling frame, measurement scale, or experimental protocol] rather than a genuine contradiction.` | Anaphoric shell noun `This discrepancy/divergence` + `reflect + differences in + NP` + `rather than` |
| 6 | **Contrastive / Direct Empirical Divergence** | `In contrast to earlier reports of [X] [citations], [recent study / our cohort] found no reliable difference in [Y].` | Prepositional opener `In contrast to + NP` (always compare like with like!) |
| 7 | **Strong / Adjudicating Competing Theories** | `Taken together, these competing accounts cannot both hold under [regime Z]; [evidence] favors [Explanation A] over [Explanation B].` | Evaluative `favor + NP + over + NP` (clear, measured adjudication without overclaiming) |

#### Exact Grammatical Pattern & Collocation Notes
- **`Compare with` vs. `compare to`:** In General American academic style, use **`compare with`** when systematically examining similarities and differences between comparable entities (*"We compared our estimator with three state-of-the-art baselines"*), and **`compare to`** when likening two fundamentally different things metaphorically (*"He compared neural pruning to sculpting"*).
- **Parallel comparison trap (CRITICAL):** Never compare an *author* to a *finding* or a *method* to a *value*:
  - *Defective:* `"Unlike Smith (2020), our response times decreased by 18%."` (Compares a person to response times!)
  - *Corrected:* `"Unlike Smith (2020), who observed slower responses, we found that response times decreased by 18%."` OR `"In contrast to Smith's (2020) findings, response times in our cohort decreased by 18%."`
- **`Whereas` / `while` comma & sentence-fragment rules:** `Whereas` is a **subordinating conjunction**; it must attach to a main clause in the same sentence (`"Whereas X increases, Y declines."`). Never punctuate `"Whereas X increases."` as a standalone sentence.
- **Collocation lock:** `reconcile` conflicting findings; `resolve` a discrepancy; `outperform` a baseline; `align / accord` with prior work; `depart / diverge` from earlier estimates.

#### Register & Disciplinary Notes
- **STEM & Computational Fields:** Emphasize quantitative tradeoffs (accuracy vs. latency, sensitivity vs. specificity, parameter parsimony) and use `relative to`, `compared with`, and `whereas`.
- **Social Sciences:** Frequently reconcile conflicting empirical papers by comparing **sample demographics, operationalization of constructs, and estimation strategies** (OLS vs. IV vs. DiD).
- **Humanities:** Frame comparison as **historiographical or conceptual dialogue** (*"Where Foucault emphasizes X, Butler foregrounds Y..."*).
- **US vs. UK Awareness:** Use **while** in General American English (British manuscripts often use **whilst**, which looks archaic or overtly British in US journals); use **different from** rather than British **different to**.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Whereas earlier observational cohorts linked moderate caffeine intake to elevated systolic blood pressure, Mendelian randomization analyses have found no robust causal effect; this discrepancy likely reflects residual confounding by smoking status and socioeconomic factors in observational designs."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS Computational Biology*, 2023; Troscianko & Osorio, DOI `10.1371/journal.pcbi.1011117`, CC BY 4.0): *"Neural mechanisms have been proposed to account for some of the foregoing phenomena, for example Mach Bands can be attributed to lateral inhibition [11], brightness induction to spatial filtering in the primary visual cortex [12], and colour constancy to photoreceptor adaptation [13,14] or to cortical processing [15]–but these accounts are controversial, and some effects are not easily explained [7,8,16]."* (Note British spelling *colour* in this UK-authored paper; in General American English, render *color* and use clean semicolon/clause transitions.)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Using Additive Connectors (`Furthermore`, `Moreover`) for a Contrast:**
  - *Defective:* `"Smith (2020) found a strong positive effect. Furthermore, Chen (2022) reported a negative effect."`
  - *Why it fails:* `Furthermore` and `moreover` signal **same-direction additive reinforcement**, never contrast. This logical mismatch severely damages coherence.
  - *Calibrated repair:* `"Smith (2020) found a strong positive effect. By contrast, Chen (2022) reported a negative effect."`
- **Trap 2 - Using "On the Other Hand" Without a Prior "On the One Hand" (or Clear Two-Sided Tradeoff):**
  - *Defective:* Dropping `"On the other hand"` after three unrelated sentences when you only mean `"However"` or `"In contrast"`. Reserve `"On the one hand... on the other hand..."` for explicit balanced two-sided tradeoffs of the *same* entity.
- **Trap 3 - Dangling "Compared to" Modifier:**
  - *Defective:* `"Compared with traditional assays, we achieved a 40% reduction in runtime."` (Compares *we* to *traditional assays*.)
  - *Calibrated repair:* `"Compared with traditional assays, our pipeline reduced runtime by 40%."`

---

### Function 7: Describing and Justifying Methodological Choices

**Core Intellectual Goal:** Report *what* was done with enough procedural clarity to allow replication, while explicitly justifying *why* specific designs, instruments, sampling criteria, models, or controls were selected over plausible alternatives.  
**Typical Manuscript Locations:** Methods / Materials and Methods; Empirical Strategy (Economics); Experimental Setup (CS/Engineering); Research Design (Qualitative Social Sciences).  
**Hyland Alignment:** Research-oriented procedure bundles (*was used to, in order to, on the basis of*) + Purpose infinitives (`To control for...`, `To minimize...`).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Procedural Reporting (Active)** | `We recruited [N] participants from [setting] using [sampling strategy] and excluded [criterion].` | Past simple active (`recruited, administered, measured, excluded`) |
| 2 | **Neutral / Procedural Reporting (Passive - Object Focus)** | `Samples were centrifuged at [parameters], stored at -80 °C, and analyzed in triplicate.` | Past simple passive (`were centrifuged/filtered/quantified`) foregrounding specimen/protocol |
| 3 | **Calibrated / Rationale-First Justification** | `To minimize [bias/confounding/artifact], we implemented [specific control or design choice].` | Purpose infinitive front-loading (`To minimize/account for/mitigate + NP,`) + main action |
| 4 | **Calibrated / Comparative Selection Justification** | `We selected [Method A] over [Method B] because [Method A] accommodates [data property, e.g., non-normal residuals].` | `select/adopt/choose + X + over + Y + because-clause` |
| 5 | **Neutral / Standard Protocol Attribution** | `Following [Author] ([Year]), we operationalized [construct] as [concrete measure].` | Participial attribution (`Following X (Year),` / `Adapting the protocol of X,`) + `operationalize + NP + as + NP` |
| 6 | **Calibrated / Pragmatic Constraint Transparency** | `Because [practical or ethical constraint], we adopted a [quasi-experimental / stratified] design rather than [idealized design].` | Causal `Because`-clause + `rather than + NP` (preempts reviewer critique) |
| 7 | **Strong / Robustness & Validation Framing** | `To verify that our estimates were not driven by [modeling choice], we conducted sensitivity analyses using [alternative specification].` | `verify/confirm + that-clause` + `conduct + sensitivity/robustness analyses` |

#### Exact Grammatical Pattern & Collocation Notes
- **Past tense vs. Present tense in Methods:**
  - Report **completed actions you performed** in **past simple**: *"We trained the model," "Blood samples were drawn," "Participants completed a 20-item scale."*
  - State **permanent mathematical equations, software capabilities, or standing definitions** in **present simple**: *"Equation 2 defines the regularization penalty," "The Kruskal-Wallis test evaluates rank differences without assuming normality."*
- **Active vs. Passive voice (Modern General American rule):** Do **not** blindly force every Methods sentence into passive voice. Use **active voice** (`"We selected..."`, `"We estimated..."`) whenever describing **analytical decisions, rationales, and exclusions** (where agency matters for accountability), and use **passive voice** (`"Slides were stained..."`, `"Audio files were transcribed..."`) for routine standardized laboratory or processing steps where the object matters more than the technician.
- **Collocation lock:** `conduct / perform` an experiment or analysis (NOT *make* or *do*); `administer` a survey or drug; `apply` a filter or correction; `control / adjust for` confounders; `fit` a regression model; `compute / estimate` a parameter; `operationalize` a construct.

#### Register & Disciplinary Notes
- **Clinical Medicine & Epidemiology (CONSORT / STROBE):** Require explicit justification of sample size (power calculation), eligibility criteria, blinding, randomization sequence, and handling of missing data (*"Multiple imputation by chained equations was used to address missing covariate data"*).
- **Computer Science & Machine Learning:** Require hyperparameter ranges, hardware budgets, random seeds, dataset splits, and explicit baseline parity (*"To ensure a fair comparison, all baselines were tuned using an identical validation budget"*).
- **Qualitative Social Sciences:** Replace experimental control language with **positionality, purposive sampling, saturation criteria, and coding trustworthiness** (*"We used purposive maximum-variation sampling until thematic saturation was reached after 26 interviews"*).

#### Contextual Examples
- `[Instructional Example - General American English]`: *"We selected a linear mixed-effects model over repeated-measures ANOVA because our longitudinal dataset contained unbalanced observation intervals and participant-level missingness; to verify robustness, we re-estimated all primary models using multiple imputation."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS Computational Biology*, 2023; Morán et al., DOI `10.1371/journal.pcbi.1010558`, CC BY 4.0): *"To account for flower depletion, we ran a simulation in which bees will ignore any flower that has already visited in a previous exploration flight."* (Note the clean rationale-first `To account for...` opening, paired with an authentic copyediting catch: *"already been visited"* and *"would ignore"* in strict General American editing.)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Describing Procedure Without Rationale ("Cookbook Methods"):**
  - *Defective:* `"We set the learning rate to 0.001, dropped 14 observations, and used Spearman correlation."`
  - *Why it fails:* Leaves reviewers guessing whether exclusions were arbitrary (p-hacking) and why nonparametric tests were chosen.
  - *Calibrated repair:* `"We excluded 14 observations that failed pre-registered attention checks and used Spearman's rank correlation because response latencies exhibited strong right skew (Shapiro-Wilk p < 0.001)."`
- **Trap 2 - Informal Light Verbs (`do`, `make`, `use` repeated endlessly):**
  - *Defective:* `"We did three experiments and made a new survey to get data from users."`
  - *Calibrated repair:* `"We conducted three experiments and developed a validated 15-item instrument to collect user ratings."`
- **Trap 3 - Dangling Participles in Passive Methods Prose:**
  - *Defective:* `"After incubating for 2 hours, the absorbance was measured at 450 nm."` (Implies the *absorbance* incubated for 2 hours!)
  - *Calibrated repair:* `"After a 2-hour incubation, we measured absorbance at 450 nm."`

---

### Function 8: Reporting Empirical & Quantitative Findings

**Core Intellectual Goal:** Present observed patterns, effect magnitudes, directional differences, uncertainty intervals, and null results with precision, separating **what the data actually show** from speculative interpretation (which belongs to Function 9).  
**Typical Manuscript Locations:** Results section; Findings (Qualitative/Mixed Methods); Abstract (Results sentence).  
**Hyland Alignment:** Endophoric markers (`Table 2 summarizes`, `as shown in Figure 3`) + Research-oriented quantification bundles + Objective reporting verbs (`observed, exhibited, differed, remained`).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Visual-Integrated Result (Best Practice)** | `[Group A] exhibited a 24% lower [outcome] than [Group B] (mean difference = -4.2 units, 95% CI [-6.1, -2.3], p < 0.001; Fig. 2A).` | State the substantive finding as the grammatical subject; place `Fig. 2A` in parentheses |
| 2 | **Neutral / Regression or Association Reporting** | `[Predictor X] was positively associated with [Outcome Y] after adjusting for [covariates] (beta = 0.31, SE = 0.07, p < 0.001).` | Past passive `was positively/inversely associated with` + `after adjusting/controlling for + NP` |
| 3 | **Neutral / Null Finding (ASA-Aligned)** | `We found no clear evidence of a difference between [Condition A] and [Condition B] (d = 0.06, 95% CI [-0.14, 0.26], p = 0.55).` | `found no clear evidence of a difference` (avoids claiming "proved zero effect") |
| 4 | **Calibrated / Modest or Mixed Effect** | `Although [Treatment] produced a modest reduction in [Metric 1], its effect on [Metric 2] was small and imprecise (95% CI spanning zero).` | Concessive `Although` + explicit effect-size & precision adjectives (`modest, small, imprecise`) |
| 5 | **Strong / Robust & Consistent Pattern** | `Across all four benchmark datasets, [Model X] consistently outperformed [Baseline Y], reducing error by 11.4% to 18.7%.` | Scope opener (`Across all...`) + `consistently outperformed` + participial quantification (`reducing... by...`) |
| 6 | **Neutral / Subgroup or Interaction Result** | `The effect of [X] varied substantially by [Moderator Z] (interaction p = 0.004), with the largest gains concentrated among [Subgroup 1].` | `vary + substantially/markedly + by + NP` + `with + NP + concentrated among` |
| 7 | **Neutral / Qualitative Empirical Reporting** | `Three recurring themes emerged across the interviews: [Theme 1], [Theme 2], and [Theme 3]; participants repeatedly cited [pattern].` | Active reporting (`emerged, recurred, cited, described`) + illustrative participant quotes |

#### Exact Grammatical Pattern & Collocation Notes
- **Lead with the finding, NOT the table:** Weak drafts open with *"Table 2 shows the results of the regression analysis."* High-impact journals require leading with the empirical pattern and citing the table parenthetically: *"Higher baseline fitness predicted lower 5-year mortality (HR = 0.72, 95% CI [0.61, 0.85]; Table 2)."*
- **ASA-aligned statistical reporting (Wasserstein & Lazar, 2016, DOI `10.1080/00031305.2016.1154108`; Amrhein, Greenland, & McShane, 2019, DOI `10.1038/d41586-019-00857-9`):** Always pair *p*-values with **direction, magnitude (effect size), and uncertainty (95% CI or SE)**. Never report *"p < 0.05"* as a standalone finding, and never write *"p = 0.000"* (write `p < 0.001`).
- **Preposition precision for numbers:**
  - `increased BY 15%` (magnitude of change: 100 -> 115) vs. `increased TO 15%` (final level: 8% -> 15%).
  - `percentage points` vs. `percent`: Moving from 20% to 30% is a **10 percentage-point increase** (or a **50% relative increase**), NOT "a 10% increase."
  - `higher than` / `lower than` (never *"more high than"* or *"lower compared to"* when simple `lower than` works).
- **Tense rule:** Report **your empirical findings** in **past simple** (`"participants scored," "expression increased," "the model achieved"`). Refer to **tables and figures** in **present simple** (`"Figure 2 illustrates," "Table 1 summarizes"`).

#### Register & Disciplinary Notes
- **Biomedical, Psychological, & Economic Journals:** Strictly require **exact *p*-values** (to two or three decimal places, e.g., `p = 0.042`, `p = 0.38`) and confidence intervals; many journals (e.g., *NEJM*, *JAMA*, *Nature* portfolio) discourage or prohibit calling `p = 0.06` *"marginally significant"* or *"trending toward significance."*
- **Engineering & CS:** Report mean +/- standard deviation across multiple random seeds, runtime/memory overhead, and ablation deltas.
- **Qualitative Research:** Avoid pseudo-quantitative vagueness (*"many participants"*, *"most interviewees"*) when exact counts clarify transparency (*"19 of 24 participants described..."*), while keeping clear that qualitative prevalence is not population inference.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Patients assigned to the structured walking intervention achieved a 42-meter greater 6-minute walk distance at 12 weeks than usual-care controls (95% CI [26, 58] m, p < 0.001; Fig. 3), whereas resting heart rate did not differ meaningfully between groups (-1.1 bpm, 95% CI [-3.4, 1.2], p = 0.35)."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS Biology*, 2023; Yang & Naya, DOI `10.1371/journal.pbio.3002145`, CC BY 4.0): *"In contrast to the striking association effect in the medial temporal lobe (MTL), TE did not show a significantly positive co-location index (r = 0.16, P = 0.0754), which is consistent with previous lesion studies indicating preferential involvement of TE in the perceptual processing of visual objects relative to the MTL (PRC) [23]."*

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Conflating Statistical Significance with Practical Importance:**
  - *Defective:* `"The intervention had a highly significant effect on test scores (mean difference = 0.4 points on a 100-point scale, n = 48,000, p < 0.0001)."`
  - *Why it fails:* Huge sample sizes make trivially tiny effects yield tiny *p*-values; calling 0.4/100 points *"highly significant"* misleads readers.
  - *Calibrated repair:* `"Although the 0.4-point mean difference reached statistical significance owing to the large sample (95% CI [0.2, 0.6], p < 0.001), this magnitude falls well below the 5-point threshold considered educationally meaningful."`
- **Trap 2 - "Trending Toward Significance" Spin (`p = 0.07`):**
  - *Defective:* `"Mortality showed a strong trend toward significance (p = 0.084)."`
  - *Why it fails:* A *p*-value is a single probability under a model, not a moving object "trending" anywhere; reviewers flag this immediately as spin.
  - *Calibrated repair:* `"Mortality was numerically lower in the intervention arm (HR = 0.81, 95% CI [0.64, 1.03], p = 0.084), though the confidence interval remains compatible with no effect."`
- **Trap 3 - "Proving No Effect" from `p > 0.05`:**
  - *Defective:* `"Because p = 0.21, the drug had no effect on blood pressure."`
  - *Calibrated repair:* `"We did not detect a statistically reliable effect of the drug on blood pressure (mean change = -2.8 mmHg, 95% CI [-7.2, 1.6], p = 0.21); however, the wide interval does not exclude a clinically modest reduction."`

---

### Function 9: Interpreting Evidence & Linking Data to Claims

**Core Intellectual Goal:** Move up the inferential ladder from raw observation ("what happened in the sample") to explanatory meaning ("what mechanism or theoretical claim the data support"), making the logical warrant between data and conclusion transparent.  
**Typical Manuscript Locations:** Discussion section (opening and mechanism paragraphs); concluding sentences of Results subsections (in STEM journals that combine brief interpretation with data).  
**Hyland Alignment:** Resultative text-oriented bundles (*these findings suggest that, taken together*) + Calibrated boosters & hedges (`indicate, point to, are consistent with, demonstrate`).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Calibrated / Standard Inferential Link** | `These findings suggest that [mechanism/relationship] plays a role in [outcome].` | Demonstrative shell noun (`These findings/results`) + present simple `suggest/indicate + that-clause` |
| 2 | **Calibrated / Integrative Synthesis** | `Taken together, our results point to [underlying process] as a primary driver of [observed pattern].` | Participial integrator `Taken together,` + `point to + NP + as + NP` |
| 3 | **Calibrated / Model Compatibility** | `This pattern is consistent with the hypothesis that [theoretical mechanism].` | `is consistent/compatible with + the hypothesis/model/view + that-clause` |
| 4 | **Cautious / Candidate Mechanism** | `One plausible explanation for this effect is that [Factor A] alters [Intermediate Process B].` | `One plausible/likely explanation for X is that + clause` (explicitly leaves alternative accounts open) |
| 5 | **Contrastive / Ruling Out Alternatives** | `Because [Effect] persisted even after controlling for [Confounder], it is unlikely to be an artifact of [Alternative].` | Causal elimination (`Because..., it is unlikely to be...`) strengthening internal validity |
| 6 | **Strong / Direct Experimental Warrant** | `Our perturbation experiments demonstrate that [Factor X] is necessary, though not sufficient, for [Outcome Y].` | Factive booster `demonstrate that` reserved strictly for direct causal/manipulative evidence, paired with precision qualification |
| 7 | **Neutral / Bridging Data to Theory** | `In terms of [Theoretical Framework], these observations reflect [higher-order construct].` | Framing bundle `In terms of + NP` + interpretive verb `reflect/exemplify/instantiate` |

#### Exact Grammatical Pattern & Collocation Notes
- **Tense shift signal (Results -> Interpretation):** Notice the crucial English tense shift: **data** are reported in **past simple** (*"Response latency **dropped** by 18%"*), whereas **the interpretive inference** shifts to **present simple** (*"which **suggests** that priming **accelerates** lexical retrieval"*). This tense shift signals to the reader that you have stepped from a past sample observation to a generalizable scientific claim.
- **Demonstrative shell nouns (Anaphoric clarity):** Avoid bare `"This suggests that..."` when the preceding sentence contains multiple clauses or numbers! Pair `this/these` with a **specific shell noun** (`"This divergence suggests..."`, `"These convergent patterns indicate..."`, `"This nonlinear threshold implies..."`) so the referent is unmistakable.
- **Causal verb discipline:** Reserve causal verbs (`drive, induce, trigger, cause, determine`) for randomized experiments, interventional perturbations, or rigorous causal-identification designs (IV, RDD, natural experiments). For observational or correlational data, use `is associated with, predicts, tracks, correlates with, co-occurs with`.

#### Register & Disciplinary Notes
- **Experimental STEM (Biology, Physics, Chemistry):** Frequently use tight data-to-claim chains inside Results (`"Lowering bandwidth produces X, which suggests that..."`) and synthesize cross-experiment convergence in the Discussion (`"Taken together, our biochemical and genetic data establish..."`).
- **Social Sciences & Epidemiology:** Require explicit attention to **endogeneity, reverse causality, and omitted-variable bias** whenever moving from statistical association to behavioral or policy interpretation.
- **Humanities:** Interpretive links connect textual or archival particulars to broader arguments via verbs like `illuminates, underscores, complicates, reveals, registers`.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Taken together, the attenuation of the effect once baseline income is controlled indicates that neighborhood transit access operates largely through household mobility constraints rather than direct commuting fatigue."*
- **Live-Verified CC BY 4.0 Corpus Exemplar 1** (*PLOS Computational Biology*, 2023; Troscianko & Osorio, DOI `10.1371/journal.pcbi.1011117`, CC BY 4.0): *"Lowering the bandwidth, and thereby increasing the proportion of saturated channels, produces a more extreme crispening effect, which suggests that crispening is due to saturation rather than to loss of contrast sensitivity with increasing contrast between targets and the background (Fig 2), which is the usual interpretation of Fechner’s law [8]."*
- **Live-Verified CC BY 4.0 Corpus Exemplar 2** (*PLOS Biology*, 2023; Yang & Naya, DOI `10.1371/journal.pbio.3002145`, CC BY 4.0): *"Together, the comparison of the response patterns between the item-cue and choice-fixation periods suggests that the HPC and the PHC represent the co-locations of the item-cue stimuli in relation to a particular spatial context."*

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - The Causal Leap from Correlational Data:**
  - *Defective:* `"Daily step count was negatively correlated with depressive symptoms (r = -0.28, p < 0.001), proving that walking prevents depression."`
  - *Why it fails:* Ignores reverse causality (depressed individuals walk less) and confounders (physical health, employment).
  - *Calibrated repair:* `"Higher daily step counts were modestly associated with lower depressive symptoms (r = -0.28, p < 0.001), a pattern consistent with either a protective effect of physical activity or reduced behavioral activation among individuals experiencing depression."`
- **Trap 2 - Unanchored "This" ("This Proves / This Shows"):**
  - *Defective:* `"Model A reached 84% accuracy while Model B reached 81%, though Model B required half the memory. This shows our approach is superior."`
  - *Why it fails:* Ambiguous referent (`This`) and ignores the accuracy-memory tradeoff stated three words earlier.
- **Trap 3 - Repeating Results Word-for-Word Instead of Interpreting:**
  - *Defective:* Starting the Discussion with `"In our study, Group A had a mean of 14.2 and Group B had a mean of 11.8 (p = 0.01)."` -> That is Results repetition, not interpretation.

---

### Function 10: Expressing Uncertainty & Epistemic Calibration

**Core Intellectual Goal:** Calibrate the **exact degree of certainty** warranted by your evidence (neither over-claiming with unearned boosters nor dissolving the argument in mushy double hedges), signaling where uncertainty stems from data sparsity, model assumptions, or open mechanistic ambiguity.  
**Typical Manuscript Locations:** Discussion; Abstract (concluding interpretation); Literature Review (evaluating contested evidence); Policy/Clinical Recommendations.  
**Hyland Alignment:** Interactional hedges (Hyland, 1998, DOI `10.1075/pbns.54`; Hyland, 2005b, DOI `10.1177/1461445605050365`) across four grammatical classes: modal auxiliaries (`may, might, could`), epistemic lexical verbs (`suggest, appear, tend`), epistemic adjectives/adverbs (`likely, plausible, approximately, largely`), and epistemic nouns (`possibility, likelihood, indication`).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Strong-Calibrated / High Probability** | `These results strongly indicate that [X] is a major contributor to [Y], although direct causal confirmation awaits [test].` | Epistemic booster-hedge balance (`strongly indicate` + concessive `although`) |
| 2 | **Moderate / Standard Epistemic Hedge** | `[Factor X] appears to [influence/modulate] [Outcome Y], likely through [intermediate pathway].` | `appear/seem + to-infinitive` + concise adverbial hedge `likely` |
| 3 | **Moderate / Probabilistic Scope** | `Under current operating conditions, [Parameter X] is likely to remain sensitive to [Disturbance Y].` | Extraposed/personal `be likely/unlikely + to + V` (Hyland 2008a core participant-oriented bundle) |
| 4 | **Cautious / Competing Possibility** | `This divergence may reflect [Mechanism A]; alternatively, it could arise from [Measurement Factor B].` | Single modal hedge (`may` / `could`) per clause + `reflect / arise from / stem from` |
| 5 | **Cautious / Explicit Epistemic Restraint** | `Given the observational nature of these data, we cannot rule out [unmeasured confounder or reverse causality].` | Negative epistemic verb `cannot rule out / cannot exclude / cannot determine whether` |
| 6 | **Highly Tentative / Explicit Speculation** | `Although speculative, one possibility is that [untested mechanism] accounts for the residual variance.` | Explicit meta-label (`Although speculative,` / `Tentatively,`) signaling clearly that you stepped beyond direct data |
| 7 | **Neutral / Quantifying Epistemic Uncertainty** | `Because posterior intervals remain wide across [regime], the true magnitude of [effect] remains uncertain.` | Pinpoints the *source* of uncertainty (wide intervals, sparse observations) rather than vague timidity |

#### Exact Grammatical Pattern & Collocation Notes
- **The One-Hedge-Per-Clause Rule (Hyland, 1998 calibration):** A **single** well-chosen hedge calibrates precision cleanly (*"Noise exposure **may** elevate cortisol"* OR *"Noise exposure **appears to** elevate cortisol"*). Stacking two or three hedges in the same clause (*"Noise exposure **may possibly appear to perhaps** elevate..."*) collapses into evasive hedging and irritates reviewers.
- **Modal epistemic hierarchy in General American English:**
  - `will` (deductive/deterministic certainty) > `should` (strong theoretical expectation) > `is likely to` (probable, >50%) > `may` (genuine empirical plausibility; the workhorse modal of scientific English) > `might / could` (lower probability or hypothetical possibility).
- **Avoid `can` for epistemic probability in affirmative statements:** In formal academic prose, **`can`** signals *capability or theoretical possibility* (*"Algorithm X can process 10,000 sequences per second"*), whereas **`may`** signals *epistemic uncertainty* (*"Higher temperature may degrade the enzyme"*). Writing *"Higher temperature can be the reason"* sounds colloquial.
- **Collocation lock:** `rule out` an explanation; `warrant` caution; `remain` uncertain / tentative / open to debate; `plausible` explanation / mechanism (not *"possible explanation"* when you want to signal scientific merit).

#### Register & Disciplinary Notes
- **Biomedical & Climate Sciences:** Frequently adopt **calibrated probability lexicons** (e.g., IPCC likelihood scales: *virtually certain* >99%, *very likely* >90%, *likely* >66%, *about as likely as not* 33-66%) so qualitative hedging maps cleanly to quantitative uncertainty.
- **Mathematics, Formal CS, & Theoretical Physics:** Avoid hedging proven theorems (*"Theorem 1 suggests..."* is wrong; write *"Theorem 1 establishes..."*), reserving hedges strictly for empirical conjectures, numerical approximations, and real-world extrapolations.
- **Social Sciences & Humanities:** High frequency of participant-oriented hedges (Hyland, 2005b, 2008a) because phenomena are multi-causal and interpretive consensus is contested.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"The delayed recovery in older participants may reflect age-related declines in synaptic plasticity; however, given our non-randomized design, we cannot rule out differences in baseline sleep quality."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS Biology*, 2024; Wang et al., DOI `10.1371/journal.pbio.3002921`, CC BY 4.0): *"In planta, our results demonstrated that exogenous IAA and complex synthetic bacterial community induced primary root growth inhibition (RGI) was disrupted by some of the IAA degraders, suggesting an important role of IAA degraders in the rhizosphere for host plant growth and development."* (Notice the masterful two-tier calibration inside a single sentence: **factive booster** `demonstrated` for the direct controlled *in planta* observation, transitioning immediately to **calibrated hedge** `suggesting` for the broader ecological inference!)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Double and Triple Hedge Stacking ("Hedge Soup"):**
  - *Defective:* `"These preliminary findings could potentially suggest that sleep loss might possibly be somewhat linked to memory decline."` (Five stacked hedges!)
  - *Why it fails:* Signals lack of analytical nerve and makes the claim vacuous.
  - *Calibrated repair:* `"These preliminary findings suggest that sleep loss is associated with modest declines in memory consolidation."`
- **Trap 2 - Hedging a Concrete Methodological Fact:**
  - *Defective:* `"We possibly recruited 62 participants and it seems that we used a 5-point Likert scale."` (Never hedge your own actions or observed counts!)
- **Trap 3 - False Dichotomy Between "Prove" and "Maybe":**
  - Novice writers swing from `"This proves X"` to `"Maybe X happens"`. Avoid conversational `"maybe"` and `"probably"` in formal General American manuscripts when tighter academic frames (`may`, `likely`, `appears to`, `is consistent with`) calibrate more accurately.

---

### Function 11: Acknowledging Limitations Transparently

**Core Intellectual Goal:** Disclose genuine threats to internal validity, external validity, measurement precision, or scope candidly, explain **how** each limitation could bias the direction or magnitude of findings, and note concrete safeguards or mitigation checks already taken - building reviewer trust rather than undermining the paper.  
**Typical Manuscript Locations:** Dedicated `Limitations` subsection (or penultimate paragraph) of the Discussion; `Threats to Validity` section (Software Engineering, Empirical CS); Methodological Reflections (Qualitative Research).  
**Hyland Alignment:** Interactive frame markers (`several limitations warrant consideration`) + Interactional concessions (`although, nevertheless, while`) + Honest epistemic qualifiers.

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Framing a Limitations Section** | `Several limitations of this study warrant consideration when interpreting these findings.` | `warrant + consideration/caution/note` (clean, non-apologetic opener) |
| 2 | **Neutral / Design Constraint + Direction of Bias** | `First, because the study employed a cross-sectional design, we cannot establish temporal precedence or causal direction.` | Causal `because`-clause + explicit inferential limit (`cannot establish + NP`) |
| 3 | **Calibrated / Limitation + Concrete Mitigation** | `Although self-reported adherence is susceptible to recall bias, our primary estimates remained stable when restricted to pharmacy-verified refill records.` | Concessive `Although [weakness], [sensitivity check/mitigation]` (gold-standard peer-review move) |
| 4 | **Calibrated / Sample & Power Transparency** | `Our relatively modest sample size (n = [N]) limited statistical power to detect small subgroup interactions; null interaction tests should therefore be interpreted cautiously.` | Links exact parameter (`n = N`) -> consequence (`limited power`) -> interpretive guidance (`interpreted cautiously`) |
| 5 | **Calibrated / Measurement or Instrument Bound** | `[Proxy variable] captures [Dimension A] reliably, but does not directly measure [Dimension B], which may attenuate observed effect sizes.` | States exact bias direction (`attenuate` toward the null vs. `inflate` upward) |
| 6 | **Neutral / Scope & External Validity** | `Because recruitment was restricted to [single center / specific demographic / specific hardware], these results may not generalize directly to [broader setting].` | `be restricted to + NP` + `generalize + to + NP` (avoid awkward *"generalize onto"*) |
| 7 | **Strong / Transparent Boundary Defense (Post-Disclosure)** | `Despite these constraints, the convergence of findings across [multiple cohorts/methods] strengthens confidence in the primary conclusion.` | `Despite these constraints/limitations,` + specific evidentiary anchor (never empty reassurance!) |

#### Exact Grammatical Pattern & Collocation Notes
- **The 3-Part Anatomy of a High-Scoring Limitation Paragraph:** Top journal reviewers dislike bare apology checklists ("Our sample was small. Also, we used self-reports."). Effective limitation prose follows a disciplined **3-move syntax**:
  1. **Identify the specific constraint** (*"First, our follow-up period was limited to 6 months..."*)
  2. **Specify the exact methodological impact or bias direction** (*"...preventing us from assessing whether behavioral gains decay over longer horizons..."*)
  3. **State either a mitigation already performed OR the exact corrective design needed next** (*"...although trajectories between Months 3 and 6 remained flat, multi-year follow-up is needed to confirm durability."*).
- **Collocation lock:** `acknowledge / note / address / mitigate` a limitation; `warrant` caution; `susceptible / vulnerable / prone` to bias; `attenuate / inflate / confound` estimates; `preclude` causal inference; `limit` statistical power / generalizability.
- **Avoid redundant noun stacks:** Write `"several limitations"` (NOT `"several limitations and weaknesses of shortcomings"`).

#### Register & Disciplinary Notes
- **Medicine, Epidemiology, & Public Health:** Reporting guidelines (CONSORT, STROBE, PRISMA) explicitly require discussing **both direction and magnitude of any potential bias** (selection bias, information bias, residual confounding).
- **Computer Science & Empirical Software Engineering:** Often structure limitations into a formal **"Threats to Validity"** taxonomy (*Internal validity, External validity, Construct validity, Conclusion validity*).
- **Qualitative Research:** Frame limitations around **transferability, contextual specificity, and researcher reflexivity** rather than apologizing for lacking statistical generalizability (which is not the goal of qualitative inquiry).

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Several limitations warrant consideration. First, because our acoustic sensors were deployed exclusively in temperate urban corridors, our noise-attenuation parameters may not generalize directly to arid or high-humidity climates. Second, unmeasured variation in building facade materials could introduce residual noise, although leave-one-neighborhood-out cross-validation yielded stable error bounds."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS ONE*, 2023; Noreen & Dritschel, DOI `10.1371/journal.pone.0289676`, CC BY 4.0): *"A final limitation of the present study is that as our depressed sample consisted of only 45 participants, we were unable to run regression analyses to test the interaction between problem condition (baseline, resolved, unresolved) with depression and rumination scores due to insufficient power."* (Exemplifies transparent disclosure tying exact sample size to the specific statistical analysis it precluded.)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Self-Destructive Apology Prose:**
  - *Defective:* `"Unfortunately, our study has many fatal flaws and a very small dataset, so our results are probably not very reliable."`
  - *Why it fails:* Emotional adverb (`Unfortunately`), melodramatic self-sabotage (`fatal flaws`), and fails to tell the reader what *is* still valid.
- **Trap 2 - The "Humblebrag" Fake Limitation:**
  - *Defective:* `"One limitation of our study is that we collected such a massive and richly detailed dataset that analyzing every variable was challenging."`
  - *Why it fails:* Reviewers spot insincere "job-interview weaknesses" immediately and downgrade credibility.
- **Trap 3 - Burying a Fatal Confounder as a Throwaway Final Sentence:**
  - *Defective:* Claiming sweeping policy certainty for 10 pages, then slipping `"Of course, our data are correlational"` into the last sentence. Limitations must calibrate the strength of claims *throughout* the Abstract and Discussion.

---

### Function 12: Qualifying Claims & Defining Boundary Conditions

**Core Intellectual Goal:** Specify the exact **conditions, regimes, populations, scales, or assumptions** under which a claim holds - and explicitly delineate where it weakens, reverses, or ceases to apply. Precision of scope is what turns a fragile over-claim into an unassailable scholarly contribution.  
**Typical Manuscript Locations:** Results (interaction/moderator boundaries); Discussion (theoretical boundary conditions); Conclusions (scoping takeaways); Abstract (preventing over-generalization).  
**Hyland Alignment:** Text-oriented framing bundles (*in the context of, under conditions where, with respect to, at least within*) + Restrictive modifiers (`primarily, predominantly, contingent on, confined to`).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Conditional Scope Boundary** | `This relationship holds primarily under [Condition A] and weakens substantially when [Condition B] is present.` | `hold + under/across/for + NP` + parallel contrasting verb `weaken/attenuate/disappear` |
| 2 | **Calibrated / Contingency Framing** | `The effectiveness of [Intervention X] appears contingent on [contextual prerequisite Y].` | `be contingent on / depend on / hinge on + NP` |
| 3 | **Calibrated / Domain Restriction** | `At least within [bounded setting/population], [Claim X] provides a more accurate account than [Alternative Y].` | Scoping opener `At least within/for + NP,` (modestly protects the claim from out-of-domain counterexamples) |
| 4 | **Neutral / Necessary-vs-Sufficient Precision** | `While [Factor X] is necessary for [Outcome Y], it is not sufficient on its own without [Co-factor Z].` | Logical precision frame (`necessary for... not sufficient without...`) |
| 5 | **Contrastive / Explicit Negative Boundary** | `These findings apply to [Category A], rather than to [Category B], where [distinct dynamic] governs outcomes.` | `apply to X, rather than to Y` + non-restrictive `where`-clause explaining *why* |
| 6 | **Calibrated / Parameter Regime Bound** | `Our approximation remains accurate for [parameter range, e.g., Reynolds numbers < 10^3], beyond which [nonlinear effects] dominate.` | Quantitative boundary (`for/up to [threshold], beyond which...`) |
| 7 | **Strong / Moderated Claim Precision** | `Rather than exerting a uniform effect, [Variable X] improves [Outcome Y] exclusively among [Subgroup A] while leaving [Subgroup B] unchanged.` | `Rather than + V-ing,` + `exert a uniform effect` + `exclusively/predominantly among` |

#### Exact Grammatical Pattern & Collocation Notes
- **Restrictive `that` vs. Non-restrictive `which` (CRITICAL General American boundary syntax):**
  - Restrictive (defines the boundary - **no comma**, use **`that`**): *"This rule applies to models **that** assume Gaussian residuals."* (Only those specific models!)
  - Non-restrictive (adds parenthetical commentary - **comma**, use **`which`**): *"This rule applies to linear models, **which** assume Gaussian residuals."* (Implies *all* linear models do.)
  - Confusing restrictive and non-restrictive clauses accidentally changes the scientific scope of your claim!
- **Preposition governance:** `contingent on` (or `upon`); `confined to`; `restricted to`; `dependent on`; `bounded by`; `specific to`; `valid for / under`.
- **Avoiding quantifier absolutism:** Replace universal quantifiers (`all, always, never, every, universally`) with empirically accurate boundary quantifiers (`predominantly, across most tested conditions, within the observed range, in the absence of`).

#### Register & Disciplinary Notes
- **Physics, Engineering, & Applied Math:** Boundary conditions are formalized explicitly via **regime inequalities, asymptotic assumptions, and operating envelopes** (*"valid in the weak-coupling limit"*).
- **Management, Organizational Behavior, & Psychology:** Boundary conditions are explicitly prized as **theoretical contributions** (*moderators* specifying *when* and *for whom* a theory holds).
- **Biomedicine & Pharmacology:** Claims must explicitly separate **in vitro**, **animal model (murine/primate)**, and **human clinical** boundaries (*"in cultured human hepatocytes"* rather than over-claiming *"in humans"*).

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Rather than exerting a uniform productivity gain, generative coding assistants improved task completion speed primarily on boilerplate implementation tasks while yielding minimal time savings on unfamiliar systems-debugging problems."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS Computational Biology*, 2023; Morán et al., DOI `10.1371/journal.pcbi.1010558`, CC BY 4.0): *"This suggests that there is an optimal flower size and density at which collective foraging efficiency is optimized (although the effect of size on foraging efficiency will be compounded with the greater reward provided by bigger flowers on average)."* (Notice the clean parenthetical boundary qualification flagging a real-world ecological confounder right beside the model conclusion.)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Universalizing an Animal or Toy-Model Finding ("In Mice" Erasure):**
  - *Defective:* `"Compound Z reverses cognitive aging and restores spatial memory."` (Study tested 18 male C57BL/6 mice!)
  - *Why it fails:* Violates basic scientific boundary discipline and invites public misinterpretation.
  - *Calibrated repair:* `"In aged male C57BL/6 mice, Compound Z improved spatial memory performance on the Morris water maze; whether similar effects occur in female animals or human cohorts remains to be tested."`
- **Trap 2 - Unbounded "Only" Misplacement:**
  - *Defective:* `"The catalyst only works above 300 °C."` (Ambiguous: does it *only work* vs. *fail*, or work *only above 300 °C*?)
  - *Calibrated repair:* `"The catalyst operates effectively only at temperatures above 300 °C."` (Place `only` immediately before the boundary phrase it restricts.)
- **Trap 3 - Contradicting Your Own Qualification Two Sentences Later:**
  - *Defective:* Qualifying a result as restricted to urban hospitals in the Discussion, then declaring `"All clinics should adopt Protocol X"` in the Conclusion.

---

### Function 13: Challenging or Refining Previous Conclusions Constructively

**Core Intellectual Goal:** Dispute, qualify, or revise prior scholarly claims based on stronger evidence, tighter methodology, or conceptual analysis while preserving collegial tone, targeting **claims, assumptions, and methods** rather than attacking authors personally.  
**Typical Manuscript Locations:** Literature Review (critical positioning); Introduction (Swales CARS Move 2 counter-claiming); Discussion (reconciling contradictory new evidence against influential prior papers).  
**Hyland Alignment:** Counter-factive or distancing reporting verbs (`claim, assume, overlook`) + Concessive praise-then-critique structure (`Although X provided valuable insights, ...`) + Attitude restraint.

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Calibrated / Concession + Refinement (Collegial Gold Standard)** | `Although [Author] ([Year]) provided important foundational evidence for [X], their analysis did not account for [Factor Y].` | Concessive credit (`Although...`) + specific, testable methodological omission (`did not account for`) |
| 2 | **Calibrated / Reinterpretation** | `Our findings call for a refinement of [Model/View A]: rather than [prior interpretation], [observed pattern] appears driven by [Mechanism B].` | `call for a refinement/reassessment/revision of + NP` (constructive framing) |
| 3 | **Neutral / Empirical Contradiction** | `Contrary to earlier findings that [Claim X] [citations], we observed [Opposite Pattern Y] across [conditions].` | Prepositional opener `Contrary to + NP + that-clause` (strictly factual contrast) |
| 4 | **Contrastive / Exposing an Unexamined Assumption** | `This conventional account rests on the assumption that [Premise A], an assumption that breaks down when [Condition B].` | `rest on / rely on + the assumption + that-clause` + appositive evaluation (`an assumption that...`) |
| 5 | **Contrastive / Questioning Prior Inference** | `While [Author] ([Year]) interpreted [Result X] as evidence of [Claim Y], an equally plausible explanation is [Alternative Z].` | Non-factive `interpreted X as Y` + balanced counter-hypothesis |
| 6 | **Strong / Direct Evidence-Based Challenge** | `These results challenge the prevailing consensus that [Claim X] and cast doubt on [specific causal claim].` | `challenge + the view/consensus/assumption + that-clause`; `cast doubt on + NP` |
| 7 | **Strong / Methodological Critique (Impersonal)** | `Because prior estimates relied on [flawed proxy/small sample/unadjusted model], they likely overstated [magnitude of effect].` | Targets the *estimates/model* rather than the researchers personally; `overstate / underestimate / obscure` |

#### Exact Grammatical Pattern & Collocation Notes
- **Critique the *claim/method/assumption*, NEVER the *person*:**
  - *Personal (Avoid):* `"Smith (2019) completely misunderstood how temperature affects viscosity."`
  - *Scholarly (Target):* `"Smith's (2019) model assumes temperature-invariant viscosity, which underestimates drag at elevated operating temperatures."`
- **The Praise-Pivot-Evidence Sequence:** Peer reviewers (who are frequently the very authors whose work you are contesting!) respond far more constructively to **concessive critique**: acknowledge genuine merit first (`"While [Author] usefully demonstrated..."`), pivot cleanly (`"their design could not separate..."`), and let your new evidence carry the refutation.
- **Collocation lock:** `challenge / contest / call into question / cast doubt on` a claim; `overstate / understate / conflate / overlook` an effect or distinction; `rest on / hinge on` an assumption; `call for` a reassessment; `contrary to` (NEVER *"in contrary to"* or *"contrarily to"* in General American English).

#### Register & Disciplinary Notes
- **STEM:** Contradictions are framed impersonally around **data, boundary regimes, or experimental artifacts** (*"Contrary to prior in vitro reports, our in vivo measurements show..."*). Adjectives like *"wrong"*, *"flawed"*, or *"absurd"* are rare; prefer *"inconsistent with"*, *"insufficient to explain"*, *"confounded by"*.
- **Social Sciences & Economics:** Methodological critique is direct and standard (e.g., questioning identification assumptions, omitted variables, or instrument validity), yet still framed around **estimators and identification strategies** rather than author competence.
- **Humanities & Philosophy:** Explicit polemical counter-argument is more visible (`"I depart from [Author]'s reading in two respects..."`, `"[Author]'s account flattens the tension between..."`), while still requiring rigorous textual grounding.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Although earlier benchmark studies attributed the accuracy drop solely to domain shift, those evaluations relied on uncalibrated decision thresholds; once threshold calibration is matched, over half of the reported performance gap disappears."*
- **Live-Verified CC BY 4.0 Corpus Exemplar** (*PLOS ONE*, 2023; Noreen & Dritschel, DOI `10.1371/journal.pone.0289676`, CC BY 4.0): *"These findings are contrary to previous findings [1, 2] which found that generating resolved consequences enhanced problem-solving ability in depressed and dysphoric individuals and suggest that problem-solving deficits in depression may depend on the nature of the problem being resolved."* (Demonstrates direct empirical contrast paired immediately with a constructive boundary-condition reconciliation!)

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - Hostile or Dismissive Rhetoric:**
  - *Defective:* `"Previous researchers naively ignored basic confounders and completely failed to prove their ridiculous theory."`
  - *Why it fails:* Unprofessional, alienates peer reviewers (often the cited authors!), and makes your own objectivity look suspect.
- **Trap 2 - Straw-Manning via Sloppy Reporting Verbs:**
  - *Defective:* `"Jones (2020) claimed that diet has zero effect on inflammation."` (When Jones actually wrote *"In our 4-week trial, short-term dietary modification did not significantly alter CRP levels."*)
  - *Why it fails:* Misrepresenting a nuanced prior finding to make your own paper look revolutionary is a major scholarly integrity breach.
- **Trap 3 - Preposition Error ("In Contrary To"):**
  - *Defective:* `"In contrary to previous studies, we found..."` -> Non-standard. Use **`Contrary to previous studies,`** OR **`In contrast to previous studies,`**.

---

### Function 14: Establishing Theoretical, Practical, or Future Implications

**Core Intellectual Goal:** Close the research arc by showing **what changes** because of your findings - for theory, clinical/engineering practice, policy, or the next concrete wave of empirical investigation - while keeping every forward-looking claim strictly tethered to the evidence actually produced.  
**Typical Manuscript Locations:** Final paragraphs of the Discussion; Conclusion section; Abstract (final takeaway sentence); Broader Impacts / Policy Implications subsections.  
**Hyland Alignment:** Interactive frame markers (`in summary, looking ahead`) + Interactional attitude & engagement markers (`important implications, priority for future work`) + Calibrated modal recommendations (`should, could, may inform`).

#### Stance-Stratified General American English Alternatives

| # | Stance / Strength Band | Natural General American Frame | Grammatical Pattern & Key Collocates |
|---|---|---|---|
| 1 | **Neutral / Theoretical Contribution** | `Theoretically, these findings extend [Framework X] by demonstrating how [Mechanism A] operates under [Condition B].` | Domain adverb (`Theoretically, / Empirically, / Methodologically,`) + `extend/refine/advance + NP + by + V-ing` |
| 2 | **Calibrated / Applied or Clinical Implication** | `From a practical standpoint, our results suggest that [stakeholders/clinicians/engineers] could improve [outcome] by [actionable change].` | Framing bundle `From a practical/clinical/policy standpoint,` + hedged modal `could/may` |
| 3 | **Calibrated / Policy Relevance (Without Overreach)** | `If replicated in larger multisite cohorts, these findings could inform [guidelines, screening protocols, or resource allocation].` | Conditional guard (`If replicated / validated in...`) + `inform + guidelines/policy/design` (measured alternative to *"revolutionize"*) |
| 4 | **Neutral / Concrete Future Research Direction** | `Future research should test whether [observed mechanism] persists over [longer timescale / diverse population] using [specific method].` | `Future research/work should + test/examine/evaluate + whether-clause` + concrete methodological next step |
| 5 | **Calibrated / Open Question Generation** | `A key priority for future investigation is to disentangle [Factor A] from [Factor B] through [experimental/longitudinal design].` | `A key/pressing priority for future work is to + V` (far sharper than *"more research is needed"*) |
| 6 | **Strong / Methodological Utility** | `Beyond [specific topic], the analytical pipeline introduced here offers a scalable tool for investigating [broader class of problems].` | Broadening frame `Beyond [narrow scope],` + `offer/provide + a scalable/generalizable + tool/framework + for + V-ing` |
| 7 | **Strong / Crisp Concluding Synthesis** | `In summary, [core finding] underscores the need to account for [key variable] when designing [interventions/models/policies].` | Concise synthesis (`In summary,` - cleaner than *"In a nutshell"*) + `underscore/highlight + the need to + V` |

#### Exact Grammatical Pattern & Collocation Notes
- **Preposition governance:** `implications **for** theory/practice/policy` (NOT *"implications to"* or *"implications on"*); `inform policy` (transitive verb, NO preposition: NOT *"inform to policy"*); `extend a framework by + V-ing`; `pave the way for + NP` (use sparingly; avoid cliché overload).
- **Modal calibration in recommendations:**
  - Use **`should`** for direct methodological priorities aimed at fellow researchers (*"Future trials should incorporate objective biomarkers"*).
  - Use **`may / could inform`** for clinical, regulatory, or public-policy implications derived from a single study (*"These findings may inform workplace ventilation standards"*). Reserve prescriptive **`should`** for clinical/policy mandates only in systematic reviews, meta-analyses, or formal guideline statements!
- **Collocation lock:** `have / carry / hold` implications for; `inform` policy / clinical practice / system design; `extend / refine / challenge` theory; `warrant` further investigation; `bridge` theory and practice (use carefully with concrete specifics).

#### Register & Disciplinary Notes
- **Clinical Medicine & Public Health:** Editors strictly police **"spin"** in Conclusions (overstating clinical readiness from Phase II, observational, or preclinical studies). Always insert an explicit replication or trial-readiness bridge (*"Pending confirmation in randomized trials..."*).
- **Engineering & Computer Science:** Conclude with **system-level tradeoffs, open-source artifact utility, deployment bottlenecks, and concrete next benchmarks** rather than vague societal aspirations.
- **Social Sciences & Policy:** Distinguish **conceptual implications** (how scholars model a phenomenon) from **actionable institutional levers** (who can actually change what, at what cost).
- **Humanities:** Avoid forced "practical recommendations" or "future studies should collect more data"; close by articulating **how the argument reorients the broader critical conversation or raises new historical/theoretical stakes**.

#### Contextual Examples
- `[Instructional Example - General American English]`: *"Theoretically, these findings extend dual-process models of misinformation by showing that cognitive load selectively impairs source-credibility checking rather than factual recall. From a platform-design standpoint, introducing brief friction prompts prior to sharing may mitigate low-credibility amplification, though field experiments are needed to assess long-term user habituation."*
- **Diagnostic Note:** Notice how the example pairs a concrete theoretical extension, a carefully hedged applied implication (`may mitigate`), and a specific methodological next step (`field experiments to assess habituation`) rather than a generic ending.

#### When NOT to Use / Common Misuse & Formulaic Trap
- **Trap 1 - The Empty "More Research Is Needed" Cliché:**
  - *Defective:* `"In conclusion, more research is needed in the future to better understand this important topic."`
  - *Why it fails:* True of virtually every study ever written; conveys zero intellectual insight.
  - *Calibrated repair:* `"Future longitudinal studies should pair continuous glucose monitoring with ecological momentary assessment to determine whether postprandial glycemic variability predicts same-day affective fatigue."`
- **Trap 2 - Unwarranted Policy Leap in the Final Sentence:**
  - *Defective:* Concluding a 30-student university lab experiment with `"Governments worldwide must immediately overhaul national education policy based on these findings."`
  - *Why it fails:* Catastrophic scope inflation; undermines reviewer confidence in the entire manuscript.
- **Trap 3 - Colloquial Concluding Idioms:**
  - *Defective:* `"In a nutshell,"`, `"At the end of the day,"`, `"All in all,"`, `"To wrap things up,"`.
  - *Calibrated repair:* `"In summary,"`, `"Taken together,"`, `"Collectively, these findings indicate..."`.

---

## 3. The Reporting Verb Stance Spectrum

Reporting verbs are not decorative synonyms meant to "avoid repeating *said*." As demonstrated by **Thompson and Ye (1991)** (`10.1093/applin/12.4.365`), **Hyland (1999)** (`10.1093/applin/20.3.341`), **Charles (2006a, 2006b)** (`10.1016/j.esp.2005.05.003`; `10.1093/applin/aml021`), and **Swales and Feak (2012)** (ISBN `978-0472034758`), every reporting verb simultaneously communicates two signals:
1. **Denotative Process (Hyland, 1999):** *What kind of act* the cited author performed - a **Research act** (physical/analytical procedure or empirical finding), a **Cognition act** (mental belief or conceptualization), or a **Discourse act** (verbal argument or textual claim).
2. **Evaluative Stance / Factivity (Thompson & Ye, 1991; Swales & Feak, 2012):** *What the citing writer believes* about the validity of the cited proposition - **Endorsement (Factive)**, **Neutral Reporting (Non-factive)**, **Tentative Attribution (Source-Hedged)**, or **Distancing / Critique (Skeptical or Counter-factive)**.

### 3.1 Two-Dimensional Reporting Verb Matrix

| Authorial Stance Toward Cited Claim | Research Acts (Empirical / Procedural) | Cognition Acts (Mental / Conceptual) | Discourse Acts (Verbal / Argumentative) | Signal Sent to Peer Reviewers |
|---|---|---|---|---|
| **1. Endorsement (Factive / Strong)** | `demonstrate, establish, confirm, verify, reveal, uncover, document, show` *(Note: `prove` reserved for formal math/logic)* | `recognize, identify, discern` | `point out, highlight, underscore, clarify, acknowledge` | "I accept this finding or premise as valid and am building my argument upon it." |
| **2. Neutral / Objective (Non-factive)** | `examine, investigate, analyze, evaluate, measure, observe, find, test, compare, assess, track` | `consider, conceptualize, classify, define, categorize` | `report, state, describe, note, outline, summarize, discuss, explain, review` | "Here is what the prior study did or stated; I am reserving evaluative judgment for now." |
| **3. Tentative / Source-Hedged (Weak / Non-factive)** | `indicate, point to` | `suspect, infer, anticipate, envision` | `suggest, propose, hypothesize, posit, imply, raise the possibility` | "The cited author offered a provisional explanation or indirect inference rather than settled proof." |
| **4. Assertive-but-Unendorsed (Non-factive Argumentative)** | *(rare in research acts)* | `maintain, hold (the view)` | `argue, contend, assert, insist, advocate, maintain` | "The cited author pushed this claim forcefully, though it remains an argument rather than an established fact." |
| **5. Distancing / Skeptical (Counter-factive / Critical)** | `fail to detect, fail to control for, overlook, conflate` | `assume, presume, overestimate, underestimate, misinterpret` | `claim, speculate, conjecture, allege, assert without evidence` | "I distance myself from this claim or signal a specific evidentiary or logical weakness." |

### 3.2 Stance-Shift Diagnostic: How One Verb Rewrites Scientific Judgment

Consider how swapping **only the reporting verb** transforms the writer's epistemological commitment toward the exact same cited study:

| Sentence Variant | Reporting Verb Category | Implied Stance of the Citing Writer | Appropriate Context / Misuse Risk |
|---|---|---|---|
| *"Lopez et al. (2022) **proved** that sleep fragmentation drives amyloid accumulation."* | Deductive Factive (Extreme) | Claims absolute, airtight causal certainty. | **High risk:** Inappropriate for nearly all empirical biomedical/social research; triggers immediate reviewer pushback unless citing a mathematical theorem. |
| *"Lopez et al. (2022) **demonstrated** that sleep fragmentation accelerates amyloid deposition in transgenic mice."* | Endorsement / Factive (Research Act) | Endorses the controlled experimental finding as solid, reliable evidence. | **Appropriate** when Lopez et al. performed a well-controlled interventional experiment. **Misuse** if Lopez et al. only ran a cross-sectional correlation or proposed a theory. |
| *"Lopez et al. (2022) **reported** an association between sleep fragmentation and amyloid burden."* | Neutral / Non-factive (Discourse Act) | Objective reporting; leaves causal judgment open. | **Gold-standard default** for neutral literature synthesis and observational studies. |
| *"Lopez et al. (2022) **suggested** that chronic sleep disruption may accelerate amyloid deposition."* | Tentative / Source-Hedged (Discourse Act) | Accurately mirrors cautious or mechanistic speculation in the source paper. | **Appropriate** when citing Discussion-section hypotheses or indirect inferences. |
| *"Lopez et al. (2022) **argued** that sleep architecture should be prioritized over total sleep duration."* | Assertive-Unendorsed (Discourse Act) | Frames the cited text as a reasoned scholarly position open to debate. | **Appropriate** for theoretical debates, reviews, and Humanities/Social Science positions. |
| *"Lopez et al. (2022) **claimed** that a 10-minute nap eliminates sleep-deprivation deficits."* | Distancing / Skeptical (Discourse Act) | Signals doubt; prepares the reader for an imminent rebuttal (`"However, subsequent replications..."`). | **Trap:** Many L2 writers use `claim` as a neutral synonym for `state` and accidentally sound hostile or skeptical toward studies they meant to praise! |
| *"Lopez et al. (2022) **speculated** that circadian misalignment could mediate this link."* | Highly Tentative / Distancing | Marks the idea as untested conjecture lacking direct empirical verification. | **Appropriate** only when the source itself lacked direct data for that point; unfair if the source tested it empirically. |

### 3.3 Grammatical Complementation Blueprint for Reporting Verbs

Even when learners pick the right stance, **verb complementation errors** are among the top grammatical breakdowns in L2 research manuscripts:

| Syntactic Pattern | Valid Reporting Verbs | Common Ungrammatical Error (Avoid) | Calibrated General American Correction |
|---|---|---|---|
| **`V + that-clause`** | `demonstrate, show, establish, confirm, report, find, observe, state, note, argue, contend, claim, suggest, propose, hypothesize, assume, speculate` | *"Smith (2021) **discussed that** noise impairs recall."* / *"Smith **described that**..."* | *"Smith (2021) **argued/reported that** noise impairs recall."* OR *"Smith **discussed** the impact of noise on recall."* |
| **`V + NP` (Direct Object only; NO `that`-clause)** | `examine, investigate, analyze, explore, evaluate, assess, measure, discuss, describe, outline, review, challenge, critique, overlook` | *"Chen (2020) **investigated about** urban heat."* / *"Chen **discussed about**..."* | *"Chen (2020) **investigated** urban heat."* / *"Chen **discussed** urban heat."* (Transitive verbs take NO `about`!) |
| **`V + NP + as + NP/Adj`** | `characterize, classify, define, describe, interpret, identify, conceptualize, view, treat, portray, dismiss` | *"Kim (2019) **defined** resilience **is** a dynamic trait."* | *"Kim (2019) **defined** resilience **as** a dynamic trait."* |
| **`V + NP + to + V` (Object + Infinitive)** | `show, find, observe, assume, consider, believe` *(frequently passive: `X was found to...`)* | *"Patel (2021) **suggested** clinicians **to adopt** Protocol B."* | *"Patel (2021) **recommended that** clinicians **adopt** Protocol B."* OR *"Patel **suggested adopting** Protocol B."* |
| **`explain` / `propose` / `report` + human recipient** | `explain [NP/that-clause] to [NP]` | *"The authors **explained us that**..."* / *"They **proposed us** a model."* | *"The authors **explained that**..."* / *"They **proposed** a model."* |

### 3.4 Tense Calibration with Reporting Verbs (General American Style Guides)

Following Swales and Feak (2012) and modern General American disciplinary norms:

- **Past Simple (`Smith et al. (2021) found / measured / tested`):** Required by **APA 7th** and standard across **Biomedical/STEM** manuscripts when recounting what a specific past study *did* or *observed* in its sample.
- **Present Perfect (`Prior studies have consistently shown / Recent work has demonstrated`):** Signals an **active, cumulative research stream** extending up to the present moment; ideal for thematic syntheses in Introductions.
- **Present Simple (`Smith (2021) argues / contends / demonstrates`):** Standard in **Humanities (MLA/Chicago)**, **Philosophy**, and **Theoretical Social Sciences** (the "literary/citational present") to treat published arguments as continuously active in scholarly dialogue; also used in STEM for **subordinate clauses stating enduring natural laws** (*"Smith (2021) showed that cortisol **suppresses** hippocampal neurogenesis"*).

---

## 4. High-Value Academic Collocations & Confusable Pairs

Grounded in **Ackermann and Chen's (2013) Academic Collocation List (ACL)** (`10.1016/j.jeap.2013.08.002`) and **Gardner and Davies's (2014) Academic Vocabulary List (AVL)** (`10.1093/applin/amt015`), the two reference tables below target the highest-frequency lexical partnerships and precision traps observed across STEM, Social Science, and Humanities manuscripts.

### 4.1 High-Leverage Cross-Disciplinary Academic Collocation Matrix

| Functional Cluster | High-Value Academic Collocation (ACL / AVL Grounded) | Non-Idiom / L1 Calque Trap (Avoid) | Natural General American Usage Example |
|---|---|---|---|
| **Research Design & Execution** | `conduct / perform` an experiment, study, trial, analysis | *"make an experiment"*, *"do a trial"* | *"We conducted a double-blind crossover trial across three clinics."* |
| **Research Design & Execution** | `employ / adopt / utilize` a methodology, framework, approach | *"use a method"* (fine occasionally, but over-repeated); *"take a methodology"* | *"We adopted a difference-in-differences identification strategy."* |
| **Research Design & Execution** | `control / adjust for` confounders, covariates, baseline differences | *"control confounders"* (missing `for` in statistical adjustment) | *"All regression models adjusted for age, sex, and baseline BMI."* |
| **Research Design & Execution** | `administer` a questionnaire, survey, intervention, dose | *"give a survey"*, *"apply a questionnaire"* | *"Trained interviewers administered the 12-item instrument."* |
| **Research Design & Execution** | `recruit / enroll` participants, patients, respondents | *"collect participants"*, *"gather patients"* | *"We recruited 312 community-dwelling adults through primary-care registries."* |
| **Questions, Gaps & Hypotheses** | `pose / raise / formulate` a research question | *"make a question"*, *"do a question"* | *"These anomalies raise a fundamental question about sensor drift."* |
| **Questions, Gaps & Hypotheses** | `address / bridge / fill` a research gap | *"answer a gap"*, *"solve a gap"* | *"This longitudinal analysis addresses a key gap in adolescent sleep research."* |
| **Questions, Gaps & Hypotheses** | `formulate / test / evaluate / falsify` a hypothesis | *"prove a hypothesis"*, *"verify a null hypothesis"* | *"We tested the hypothesis that canopy cover lowers nighttime land surface temperature."* |
| **Data, Evidence & Variance** | `yield / produce / generate` results, estimates, insights | *"give results"*, *"make findings"* | *"Sensitivity analyses yielded virtually identical parameter estimates."* |
| **Data, Evidence & Variance** | `account for` variance, a proportion, an anomaly, a phenomenon | *"explain for variance"*, *"take into account for"* | *"Socioeconomic indicators accounted for 38% of the variance in reading scores."* |
| **Data, Evidence & Variance** | `exert` an effect, an influence, selective pressure | *"make an effect"*, *"give an influence"* | *"Chronic inflammation exerts a measurable effect on vascular stiffness."* |
| **Data, Evidence & Variance** | `exhibit / display` a pattern, trend, correlation, bias | *"have a trend"* (weak), *"show up a bias"* | *"Both cohorts exhibited a steep nonlinear decline after age 65."* |
| **Inference & Argumentation** | `draw` a conclusion, a distinction, an inference | *"make a conclusion"*, *"get a conclusion"* | *"One cannot draw causal conclusions from cross-sectional survey waves."* |
| **Inference & Argumentation** | `lend` support to / `bolster` a hypothesis or account | *"give support for a theory"* (less idiomatic) | *"Our neuroimaging results lend support to dual-route models of reading."* |
| **Inference & Argumentation** | `cast` doubt on / `call into question` an assumption | *"throw doubt to"*, *"put doubt on"* | *"Recent archival discoveries cast doubt on the standard chronology."* |
| **Inference & Argumentation** | `elucidate / clarify` a mechanism, pathway, relationship | *"clear up a mechanism"* (colloquial) | *"Single-cell sequencing helped elucidate the transcriptional cascade."* |
| **Limitations, Risk & Calibration** | `warrant` caution, consideration, further investigation | *"deserve caution"*, *"need consideration"* | *"These preliminary subgroup differences warrant cautious interpretation."* |
| **Limitations, Risk & Calibration** | `mitigate / minimize / attenuate` bias, risk, confounding | *"reduce down bias"*, *"avoid away risk"* | *"Propensity-score weighting mitigated baseline imbalance across treatment arms."* |
| **Limitations, Risk & Calibration** | `preclude` causal inference, generalization, firm conclusions | *"stop causal inference"*, *"forbid generalization"* | *"Attrition exceeding 35% precludes firm conclusions about 5-year durability."* |
| **Adverb + Adj / Verb Modifiers** | `statistically significant`, `clinically meaningful`, `largely consistent`, `closely aligned`, `sharply contrasted`, `markedly reduced`, `widely documented` | *"very significant"*, *"strongly similar"*, *"deeply consistent"*, *"highly reduced"* | *"Post-intervention symptom scores were markedly reduced relative to waitlist controls."* |

### 4.2 High-Stakes Academic Confusable Pairs & Scientific False Friends

| Confusable Pair / Group | Exact Semantic & Scientific Distinction | Defective Usage (Avoid) | Calibrated General American Usage |
|---|---|---|---|
| **`significant` vs. `substantial / notable / meaningful / pronounced`** | Following the **ASA Statement on *p*-Values** (Wasserstein & Lazar, 2016, `10.1080/00031305.2016.1154108`) and **Amrhein, Greenland, & McShane (2019)** (`10.1038/d41586-019-00857-9`), reserve **`significant`** in quantitative research strictly for formal statistical hypothesis testing (`statistically significant`) paired with effect size and CI. Use **`substantial, notable, pronounced, meaningful, clinically important`** for real-world magnitude. | *"The catalyst produced a significant 28% cost reduction."* (No statistical test was run!) | *"The catalyst produced a **substantial** 28% cost reduction."* / *"The 1.4-point change was **statistically significant** (p = 0.02) but not **clinically meaningful**."* |
| **`affect` vs. `effect`** | **`affect`** (verb, 95% of academic uses) = influence or alter; as a noun, restricted to psychology/psychiatry (emotional expression, e.g., *"blunted affect"*). **`effect`** (noun, 95% of uses) = outcome or result; as a formal verb = bring about or implement (*"to effect institutional reform"*). | *"Temperature strongly **effected** reaction velocity, producing a measurable **affect** on yield."* | *"Temperature strongly **affected** reaction velocity, producing a measurable **effect** on yield."* |
| **`comprise` vs. `consist of` vs. `constitute`** | **The whole *comprises* the parts** (NO `of`, avoid *"is comprised of"* in formal General American copyediting). **The whole *consists of* the parts.** **The parts *constitute* (or *compose*) the whole.** | *"The dataset **is comprised of** 14 hospital sites."* / *"Four domains **comprise** the index."* | *"The dataset **comprises** 14 hospital sites."* / *"The dataset **consists of** 14 hospital sites."* / *"Four domains **constitute** the index."* |
| **`corroborate` vs. `validate` vs. `replicate` vs. `reproduce`** | **`corroborate`** = independent converging evidence supports a finding using different data or methods. **`validate`** = verify that an instrument, assay, or model measures or predicts what it claims against a ground-truth standard. **`replicate`** = run a *new* independent study/data collection to test whether the finding holds. **`reproduce`** (computational/NASEM standard) = regenerate the *same* results using the *original* data and code. | *"We **replicated** the author's GitHub script on their original CSV file and **validated** their theory."* | *"We **reproduced** the original figures using the authors' code and dataset, and **replicated** the primary effect in an independent cohort."* |
| **`infer` vs. `imply`** | The **speaker, author, or data *imply*** (suggest indirectly). The **listener, reader, or analyst *infers*** (derives a conclusion from evidence). | *"These regression coefficients **infer** that education mediates earnings."* | *"These regression coefficients **imply** that education mediates earnings; however, one cannot **infer** direct causality without an instrument."* |
| **`association / correlation` vs. `causation / effect`** | **`associated with / correlated with / predicts`** describe statistical co-variation without assuming intervention direction. **`causes / drives / induces / increases`** assert counterfactual causal impact. | *"High screen time **causes** poor sleep in our cross-sectional survey."* | *"Higher evening screen time was **associated with** shorter sleep duration in our cross-sectional survey."* |
| **`accuracy` vs. `precision` vs. `validity` vs. `reliability`** | **`accuracy`** = closeness to true value (low bias); **`precision`** = tightness/repeatability of repeated estimates (low variance/narrow CI); **`validity`** = whether a measure captures the intended construct; **`reliability`** = consistency/stability of a measurement across raters or time. | *"The scale had high **validity** because Cronbach's alpha was 0.91."* (Alpha measures internal consistency *reliability*, NOT validity!) | *"The instrument demonstrated high internal-consistency **reliability** (alpha = 0.91) and strong convergent **validity** against clinical diagnosis."* |
| **`generalizable` vs. `transferable` vs. `representative`** | **`representative`** describes a *sample* matching a target population; **`generalizable`** describes *quantitative inferences* extending beyond the sample; **`transferable`** is the qualitative-research counterpart (contextual applicability judged by the reader via thick description). | *"Our 12-person qualitative interview study is **generalizable** to all US teachers."* | *"Through detailed contextual description, these qualitative insights may be **transferable** to comparable under-resourced urban districts."* |
| **`fewer` vs. `less`** | **`fewer`** modifies countable plural nouns (*fewer participants, fewer errors, fewer trials*); **`less`** modifies uncountable mass nouns, durations, and continuous measurements (*less variance, less bias, less than 5 mg*). | *"The intervention group experienced **less** adverse events and **fewer** toxicity."* | *"The intervention group experienced **fewer** adverse events and **less** systemic toxicity."* |
| **`that` vs. `which` (General American English)** | **`that`** introduces **restrictive** (essential, scope-defining) relative clauses with **no comma**; **`which`** introduces **non-restrictive** (parenthetical, non-defining) clauses set off by **commas**. | *"Sensors, **that** failed calibration, were discarded."* / *"The algorithm **which** we proposed in Section 2 outperformed baselines."* | *"Sensors **that** failed calibration were discarded."* / *"The algorithm, **which** we proposed in Section 2, outperformed baselines."* |
| **`compare with` vs. `compare to`** | **`compare with`** = analytical side-by-side examination of similarities and differences (default in empirical science); **`compare to`** = figurative likening of dissimilar entities. | *"We **compared** our neural decoder **to** linear ridge regression on five metrics."* | *"We **compared** our neural decoder **with** linear ridge regression across five metrics."* |
| **`data are` vs. `data is`** | Historically plural (`datum` -> `data are`), still strictly enforced by APA 7th, *Nature*, *Science*, *JAMA*, and most US scientific copyeditors; singular mass-noun `data is` is increasingly accepted in CS/data science and general journalism. | Mixing both in one paragraph (*"The data **is** clean, and these data **were** normalized."*). | Default to plural **`data are / these data show`** across General American academic manuscripts for maximum journal compliance, and maintain 100% consistency. |
| **`furthermore / moreover` vs. `however / nevertheless / conversely`** | **`furthermore / moreover / in addition`** add a parallel argument moving in the **exact same logical direction**; **`however / nevertheless / conversely / by contrast`** signal **opposition, concession, or directional reversal**. | *"Model A achieved high precision. **Furthermore**, its recall fell below 40%."* | *"Model A achieved high precision. **However**, its recall fell below 40%."* |
| **Irregular Latin/Greek Academic Plurals** | Singular -> Plural: `criterion -> criteria`, `phenomenon -> phenomena`, `analysis -> analyses`, `hypothesis -> hypotheses`, `thesis -> theses`, `appendix -> appendices`, `stimulus -> stimuli`, `medium -> media`, `stratum -> strata`. | *"This **criteria** is strict."* / *"A novel **phenomena** was observed."* / *"Several **hypothesis** were tested."* | *"This **criterion** is strict."* / *"A novel **phenomenon** was observed."* / *"Several **hypotheses** were tested."* |

---

## 5. Curriculum Authoring & Interactive UI Architecture Specification

To ensure Requirement #5 operates as a **living cognitive tool** inside Artico's Academic & Research Writing course - rather than a static wall of prose or a copy-paste cheat sheet - this section specifies the structured data model, UI interactions, and active-practice drills for curriculum authors and frontend engineers.

### 5.1 Dual-Mode Product Placement

1. **Embedded Contextual Drawers (In-Lesson Integration):** Every writing unit in Artico (e.g., *Drafting a CARS Introduction*, *Writing Defensible Methods*, *Calibrating Discussion Claims*) links directly to its corresponding 2-3 function IDs from the 14-Function Matrix so learners consult stance-calibrated frames *while* solving a real rhetorical task.
2. **Standalone Searchable "Academic Language Studio" (Reference Explorer):** A dedicated course-level reference workspace organized around three tabs:
   - **Tab 1: 14 Rhetorical Functions** (ordered by manuscript/intellectual arc, filterable by `Manuscript Section`, `Claim Strength / Stance`, and `Discipline`: STEM / Social Sciences / Humanities).
   - **Tab 2: Reporting Verb Stance Lab** (interactive 2D matrix + live sentence previewer that updates a sentence's stance badge and reviewer-risk warning as the learner clicks different verbs).
   - **Tab 3: Collocations & Confusable Pairs** (searchable instant-audit dictionary highlighting L1 light-verb traps and ASA-aligned precision boundaries).

### 5.2 Structured TypeScript Data Schema (Frontend & Content Authoring Blueprint)

```typescript
export type StanceBand =
  | "neutral_descriptive"
  | "calibrated_cautious"
  | "strong_assertive"
  | "contrastive_critical"
  | "tentative_speculative";

export type ManuscriptSection =
  | "abstract"
  | "introduction"
  | "literature_review"
  | "methods"
  | "results"
  | "discussion"
  | "limitations"
  | "conclusion";

export type DisciplineTag = "stem" | "social_sciences" | "humanities" | "all";

export interface ExpressionFrame {
  id: string;
  stanceBand: StanceBand;
  strengthLevel: 1 | 2 | 3 | 4 | 5; // 1 = highly tentative, 3 = neutral/calibrated, 5 = strong/factive
  frameTemplate: string; // e.g., "To address this gap, the present study examines [NP]."
  grammaticalPattern: string; // e.g., "Purpose infinitive + present simple + direct object"
  keyCollocates: string[]; // e.g., ["address a gap", "examine", "evaluate"]
  tenseNote: string;
  disciplineFit: DisciplineTag[];
  usVsUkNote?: string;
  exampleSentence: string;
}

export interface FormulaicTrap {
  id: string;
  trapLabel: string; // e.g., "Double-Hedge Stacking"
  defectiveDraft: string;
  whyItFails: string;
  calibratedRevision: string;
}

export interface CorpusExemplar {
  doi: string;
  url: string;
  citationShort: string; // e.g., "Noreen & Dritschel (2023), PLOS ONE"
  license: "CC BY 4.0";
  section: ManuscriptSection;
  verbatimExcerpt: string; // verified 25-75 words
  rhetoricalAnnotation: string;
}

export interface AcademicLanguageFunction {
  id: string; // "fn-01" .. "fn-14"
  order: number; // 1..14 (strictly intellectual sequence, NEVER alphabetical)
  title: string;
  coreIntellectualGoal: string;
  manuscriptLocations: ManuscriptSection[];
  swalesOrHylandAlignment: string;
  frames: ExpressionFrame[]; // 6-8 frames stratified across StanceBand
  grammarAndCollocationNotes: string[];
  disciplinaryNotes: {
    stem: string;
    socialSciences: string;
    humanities: string;
    usVsUk?: string;
  };
  instructionalExample: string;
  corpusExemplars?: CorpusExemplar[];
  formulaicTraps: FormulaicTrap[]; // 2-3 concrete anti-patterns per function
}

export interface ReportingVerbEntry {
  verb: string;
  denotativeClass: "research_act" | "cognition_act" | "discourse_act";
  stancePolarity:
    | "factive_endorsement"
    | "neutral_nonfactive"
    | "tentative_hedged"
    | "assertive_unendorsed"
    | "distancing_counterfactive";
  strengthScore: 1 | 2 | 3 | 4 | 5;
  validComplements: Array<
    "that_clause" | "direct_np" | "np_as_np" | "passive_to_inf" | "gerund"
  >;
  forbiddenPattern?: string; // e.g., "NEVER 'discuss that' or 'discuss about'"
  misuseWarning: string;
  exampleSentence: string;
}
```

### 5.3 Five Active Anti-Phrasebook Interactive Drills

To prevent passive copying and build genuine writer judgment, Artico should deploy five reusable exercise engines powered directly by the schema above:

1. **The Epistemic Calibration Dial (Functions 8, 9, 10, 12):** Show a concise study design card (e.g., *"Cross-sectional survey, n = 420, r = 0.24, p = 0.002, unadjusted for income"*) alongside a 5-point Stance Slider (`1: Speculative` -> `5: Proven/Factive`). The learner selects the matching frame and explains why Band 5 (`proves/demonstrates`) fails internal validity while Band 1 (`may possibly hint`) under-reports the observed association.
2. **Reporting Verb Stance Swap (Section 3):** Display a short 2-sentence literature-review passage where the source paper only hypothesized a mechanism in its Discussion. Highlight a misused verb (`"Kim (2021) demonstrated that..."`) and ask the learner to swap in an accurate verb (`hypothesized / proposed / suggested`) while adjusting syntactic complementation (`that`-clause vs. `NP`) if needed.
3. **Formulaic Trap Repair Lab (All 14 Functions):** Present realistic broken manuscript excerpts containing embedded traps from this dossier (comma splice with `however`, additive `furthermore` for a contrast, `"a few studies"` erasing a research gap, `"is comprised of"`, `"trending toward significance"`, `"in contrary to"`, double-hedge soup). Learners highlight the defect and choose or author the calibrated General American repair.
4. **Collocation & Confusable Pair Audit (Section 4):** Show a 120-word Methods/Results paragraph seeded with 6 L1 light-verb or confusable-pair errors (`make an experiment`, `significant cost savings` without a stats test, `effected`, `less errors`, `data is` mixed with `data were`, `replicated` for computational code re-run). Learners click and fix each highlighted slot to unlock the corpus explanation card.
5. **Academic Integrity Reuse Guardrail (Davis & Morley, 2015 Integration):** Embed a subtle info popover inside the Academic Language Studio summarizing Davis and Morley's (2015) empirical rule: *reusing short, content-neutral rhetorical shells (up to ~9 words and <= 4 generic words) is standard scholarly practice; copying another paper's original analytical phrasing, metaphors, or substantive argument is plagiarism*.

---

## 6. Verified Scholarly Bibliography & Live-Verified Corpus Exemplar Manifest

### 6.1 Peer-Reviewed EAP, Corpus Linguistics, & Statistical Reporting References (All Live-Verified)

1. **Ackermann, K., & Chen, Y.-H.** (2013). Developing the Academic Collocation List (ACL) - A corpus-driven and expert-judged approach. *Journal of English for Academic Purposes*, 12(4), 235-247. DOI: `https://doi.org/10.1016/j.jeap.2013.08.002`
2. **Amrhein, V., Greenland, S., & McShane, B.** (2019). Scientists rise up against statistical significance. *Nature*, 567(7748), 305-307. DOI: `https://doi.org/10.1038/d41586-019-00857-9`
3. **Biber, D., Conrad, S., & Cortes, V.** (2004). If you look at ...: Lexical bundles in university teaching and textbooks. *Applied Linguistics*, 25(3), 371-405. DOI: `https://doi.org/10.1093/applin/25.3.371`
4. **Charles, M.** (2006a). Phraseological patterns in reporting clauses used in citation: A corpus-based study of theses in two disciplines. *English for Specific Purposes*, 25(3), 310-331. DOI: `https://doi.org/10.1016/j.esp.2005.05.003`
5. **Charles, M.** (2006b). The construction of stance in reporting clauses: A cross-disciplinary study of theses. *Applied Linguistics*, 27(3), 492-518. DOI: `https://doi.org/10.1093/applin/aml021`
6. **Coxhead, A.** (2000). A New Academic Word List. *TESOL Quarterly*, 34(2), 213-238. DOI: `https://doi.org/10.2307/3587951`
7. **Davis, M., & Morley, J.** (2015). Phrasal intertextuality: The responses of academics from different disciplines to students' re-use of phrases. *Journal of Second Language Writing*, 28, 20-35. DOI: `https://doi.org/10.1016/j.jslw.2015.02.004`
8. **Gardner, D., & Davies, M.** (2014). A New Academic Vocabulary List. *Applied Linguistics*, 35(3), 305-327. DOI: `https://doi.org/10.1093/applin/amt015` (Official AVL portal, live-verified HTTP 200: `https://www.academicvocabulary.info/`)
9. **Hyland, K.** (1998). *Hedging in Scientific Research Articles*. Pragmatics & Beyond New Series (Vol. 54). Amsterdam: John Benjamins. DOI: `https://doi.org/10.1075/pbns.54`
10. **Hyland, K.** (1999). Academic attribution: Citation and the construction of disciplinary knowledge. *Applied Linguistics*, 20(3), 341-367. DOI: `https://doi.org/10.1093/applin/20.3.341`
11. **Hyland, K.** (2005a). *Metadiscourse: Exploring Interaction in Writing*. London & New York: Continuum (Bloomsbury Academic). ISBN: `978-0826476104` (hardcover) / `978-0826476111` (paperback).
12. **Hyland, K.** (2005b). Stance and engagement: A model of interaction in academic discourse. *Discourse Studies*, 7(2), 173-192. DOI: `https://doi.org/10.1177/1461445605050365`
13. **Hyland, K.** (2008a). As can be seen: Lexical bundles and disciplinary variation. *English for Specific Purposes*, 27(1), 4-21. DOI: `https://doi.org/10.1016/j.esp.2007.06.001`
14. **Hyland, K.** (2008b). Academic clusters: Text patterning in published and postgraduate writing. *International Journal of Applied Linguistics*, 18(1), 41-62. DOI: `https://doi.org/10.1111/j.1473-4192.2008.00178.x`
15. **Hyland, K., & Tse, P.** (2007). Is there an "academic vocabulary"? *TESOL Quarterly*, 41(2), 235-253. DOI: `https://doi.org/10.1002/j.1545-7249.2007.tb00058.x`
16. **Morley, J.** (2023). *Academic Phrasebank*. The University of Manchester. Official URLs (live-verified HTTP 200): `https://www.phrasebank.manchester.ac.uk/` and `https://www.phrasebank.manchester.ac.uk/about-academic-phrasebank/`
17. **Simpson-Vlach, R., & Ellis, N. C.** (2010). An Academic Formulas List: New methods in phraseology research. *Applied Linguistics*, 31(4), 487-512. DOI: `https://doi.org/10.1093/applin/amp058`
18. **Swales, J. M.** (1990). *Genre Analysis: English in Academic and Research Settings*. Cambridge: Cambridge University Press.
19. **Swales, J. M.** (2004). *Research Genres: Explorations and Applications*. Cambridge: Cambridge University Press. DOI: `https://doi.org/10.1017/cbo9781139524827`
20. **Swales, J. M., & Feak, C. B.** (2012). *Academic Writing for Graduate Students: Essential Tasks and Skills* (3rd ed.). Ann Arbor, MI: University of Michigan Press. ISBN: `978-0472034758`.
21. **Thompson, G., & Ye, Y.** (1991). Evaluation in the reporting verbs used in academic papers. *Applied Linguistics*, 12(4), 365-382. DOI: `https://doi.org/10.1093/applin/12.4.365`
22. **Wasserstein, R. L., & Lazar, N. A.** (2016). The ASA Statement on *p*-Values: Context, process, and purpose. *The American Statistician*, 70(2), 129-133. DOI: `https://doi.org/10.1080/00031305.2016.1154108`
23. **Wray, A.** (2002). *Formulaic Language and the Lexicon*. Cambridge: Cambridge University Press. DOI: `https://doi.org/10.1017/cbo9780511519772`

### 6.2 Live-Verified Open-Access (CC BY 4.0) Published Corpus Exemplars

All published prose excerpts quoted in Section 2 were retrieved verbatim from live PLOS JATS XML manuscripts on November 26, 2026 and confirmed under Creative Commons Attribution 4.0 International (`http://creativecommons.org/licenses/by/4.0/`):

| Exemplar Citation | Article Title | Journal & Year | Verified DOI & URL | License | Matrix Functions Illustrated |
|---|---|---|---|---|---|
| **Noreen, S., & Dritschel, B.** (2023) | Thinking about the consequences: The detrimental role of future thinking on intrapersonal problem-solving in depression | *PLOS ONE* (2023) | `10.1371/journal.pone.0289676` (`https://doi.org/10.1371/journal.pone.0289676`) | CC BY 4.0 | Fn 3 (Gap bridge), Fn 4 (Study aim), Fn 11 (Power limitation), Fn 13 (Constructive challenge to prior work) |
| **Yang, C., & Naya, Y.** (2023) | Sequential involvements of the perirhinal cortex and hippocampus in the recall of item-location associative memory in macaques | *PLOS Biology* (2023) | `10.1371/journal.pbio.3002145` (`https://doi.org/10.1371/journal.pbio.3002145`) | CC BY 4.0 | Fn 2 (Existing consensus), Fn 8 (Null quantitative finding), Fn 9 (Data-to-claim interpretation) |
| **Troscianko, J., & Osorio, D.** (2023) | A model of colour appearance based on efficient coding of natural images | *PLOS Computational Biology* (2023) | `10.1371/journal.pcbi.1011117` (`https://doi.org/10.1371/journal.pcbi.1011117`) | CC BY 4.0 | Fn 6 (Comparing competing mechanistic explanations), Fn 9 (Interpreting causal mechanism vs. traditional account) |
| **Morán, A., Lihoreau, M., Pérez-Escudero, A., & Gautrais, J.** (2023) | Modeling bee movement shows how a perceptual masking effect can influence flower discovery | *PLOS Computational Biology* (2023) | `10.1371/journal.pcbi.1010558` (`https://doi.org/10.1371/journal.pcbi.1010558`) | CC BY 4.0 | Fn 5 (Formulating directional model hypotheses), Fn 7 (Rationale-first simulation justification), Fn 12 (Boundary/confounder qualification) |
| **Wang, L., et al.** (2024) | Systematic characterization of plant-associated bacteria that can degrade indole-3-acetic acid | *PLOS Biology* (2024) | `10.1371/journal.pbio.3002921` (`https://doi.org/10.1371/journal.pbio.3002921`) | CC BY 4.0 | Fn 10 (Two-tier stance calibration: factive `demonstrated` paired with hedged `suggesting`) |
| **Kronberger, C., et al.** (2023) | Functional capacity testing in patients with pulmonary hypertension (PH) using the one-minute sit-to-stand test (1-min STST) | *PLOS ONE* (2023) | `10.1371/journal.pone.0282697` (`https://doi.org/10.1371/journal.pone.0282697`) | CC BY 4.0 | Fn 3 (Authentic published editorial diagnostic: comma splice before `however` and `known on` vs. General American `known about`) |
