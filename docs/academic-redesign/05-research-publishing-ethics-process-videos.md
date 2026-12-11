# Artico Academic & Research Writing Redesign: Research Dossier 05
## Parts IX & X (Academic Publishing, Peer Review, Ethics, Responsible AI, Writing Process & Revision) + Curated Live-Verified YouTube Video Lecture Registry

**Document ID:** `05-research-publishing-ethics-process-videos`
**Target Course Parts:** Part IX (Academic Publishing, Peer Review, Ethics & Responsible AI), Part X (The Writing Process, Revision & Scholarly Craft), and Cross-Course Curated Video Lecture Registry (Parts I through X)
**Verification Audit:** Every DOI, bibliographic record, reporting guideline version, publisher AI policy URL, empirical statistic, Open Access verbatim excerpt (25-80 words), and YouTube lecture (`videoId`, exact `title`, `channel`, embeddability, and official chapter timestamp bounds) in this dossier was live-verified against Crossref, OpenAlex, Europe PMC, NCBI PMC BioC Open Access JSON, arXiv API, official standards/publisher webpages, YouTube oEmbed (`200 OK`), and YouTube `ytInitialPlayerResponse` / `chapterRenderer` player metadata.

---

## Executive Synthesis for Curriculum Authors & UI Engineers

Parts IX and X close the loop between **writing a manuscript** and **surviving scholarly evaluation and publication** in the 2024-2026 research ecosystem. Traditional EAP courses either stop at the five-paragraph essay or give outdated publishing folklore (pre-2020 OA advice, pre-2024 reporting guidelines, or panicked 2023-era "AI is banned everywhere" claims). This dossier equips Artico with current, empirically anchored, field-tested standards:

1. **Publishing & Peer Review Mechanics (Part IX, Units 1-5):** Moves learners from naive venue picking to systematic scope matching, indexing verification (MEDLINE/PubMed, Web of Science, Scopus, DOAJ), predatory-journal screening (**Think. Check. Submit.**), preprint and Open Access license literacy (**CC BY 4.0** vs. **CC BY-NC-ND 4.0**), FAIR data/code availability statements (**Wilkinson et al., 2016**), five-move cover letters, peer-review models including **Registered Reports** (**Chambers & Tzavella, 2022**), and constructive point-by-point rebuttal architecture (**Noble, 2017**).
2. **Reporting Standards, Authorship & 2024-2026 Ethics (Part IX, Units 6-7):** Integrates live-verified reporting guidelines (**CONSORT 2025**, **PRISMA 2020**, **STROBE**, **ARRIVE 2.0**, **TRIPOD+AI 2024**, **CARE**), **ICMJE** 4 cumulative authorship criteria, **CRediT** 14 contributor roles (**ANSI/NISO Z39.104-2022**), **COPE** 10 Core Practices, US ORI research misconduct definitions (FFP), and the **October 2024 WMA Declaration of Helsinki** revision (including the shift from "human subjects" to "human participants" and provisions for identifiable human data, AI/big-data contexts, and contextual vulnerability).
3. **Responsible AI Policies & Empirical AI-Writing Diagnostics (Part IX, Units 8-9):** Synthesizes current live policies from **ICMJE**, **Nature Portfolio / Springer Nature** (Green/Amber/Red risk-assessment framework), **Science / AAAS**, **Elsevier** (standardized declaration template, three-tier figure/image rules, private vs. public tool rule), **IEEE**, **APA**, and **NIH (`NOT-OD-23-149`)**. Pairs policy literacy with empirical diagnostics on LLM excess style vocabulary (**Kobak et al., 2025**, *Science Advances*; **Liang et al., 2025**, *Nature Human Behaviour*) and citation fabrication (**Walters & Wilder, 2023**, *Scientific Reports*; **Chelli et al., 2024**, *JMIR*).
4. **Cognitive Process, 4-Pass Revision & Scholarly Tooling (Part X):** Grounds drafting and revision in cognitive writing science (**Flower & Hayes, 1981**; **Sommers, 1980**; **Kellogg, 2008**), operationalized into a **4-Pass Revision Protocol** (Structural/Reverse Outlining -> Paragraph/Cohesion -> Sentence/Clarity [Gopen-Swan + Sainani] -> Copyediting/Citation/Data-Integrity) plus modern collaborative workflows (**figure-led drafting**, Zotero/BibTeX, Word Styles vs. LaTeX/Overleaf vs. **Quarto** reproducible manuscripts).
5. **12 Live-Verified Timestamped YouTube Lecture Anchors:** Twelve high-value, embeddable (`playableInEmbed: true`) lecture segments from world-leading academic writing educators and STM publishers, strictly framed with `beforeWatching` diagnostic prompts and `afterWatching` analytical/revision tasks so videos sharpen rather than replace close textual work.

---

# PART IX: Academic Publishing, Peer Review, Ethics & Responsible AI

## 1.1 Journal Selection & the Scholarly Publishing Ecosystem

A large fraction of desk rejections stem not from weak science, but from **venue mismatch**: submitting a narrow methodological increment to a broad-interest flagship journal, sending a single-center descriptive cohort study to a journal prioritizing mechanistic or multi-center validation, or misreading article-type constraints.

### Four-Step Scope & Editorial Fit Audit
Before formatting a manuscript, authors should execute a 20-minute venue audit:
1. **Reference-List Overlap Heuristic:** Inspect the 25-40 papers already cited in the manuscript's Introduction and Discussion. The 2-4 journals appearing most frequently in the bibliography represent the active discourse community already reading and citing this exact problem.
2. **Aims & Scope + 12-Month TOC Check:** Read the journal's *Aims & Scope* statement and scan the last 3-4 issues (or 12 months of published articles). Confirm that the journal actually publishes your **study design** (e.g., qualitative interview study, scoping review, computational benchmark, negative/null replication) and **article category** (Original Research, Brief Report, Methods, Registered Report).
3. **Editorial Board & Handling-Editor Audit:** Verify that active, recognizable researchers in your subfield sit on the editorial board and are visibly affiliated with accredited institutions. Look for a named handling editor whose methodological expertise overlaps your paper.
4. **Turnaround, Acceptance & Word/Figure Architecture:** Check published median time-to-first-decision, word limits, table/figure caps, open-access mandates from your funder, and whether the journal participates in a publisher transfer/cascade network.

### Major Indexing & Archiving Services (What Each Verifies)
Learners frequently confuse "discoverability in Google Scholar" (automated web crawling with minimal quality vetting) with **curated bibliographic indexing**:

| Index / Registry | Scope & Curatorial Gatekeeping | Official URL | What Indexing Signals to Authors |
| :--- | :--- | :--- | :--- |
| **MEDLINE / PubMed** | US National Library of Medicine (NLM); MEDLINE applies rigorous Literature Selection Technical Review Committee (LSTRC) vetting of scientific quality, editorial independence, and ethics. (Note: PubMed also indexes PMC articles from non-MEDLINE journals.) | `https://pubmed.ncbi.nlm.nih.gov/` | High biomedical/clinical credibility; MEDLINE status is stricter than general PubMed/PMC presence. |
| **Web of Science (Core Collection)** | Clarivate; multi-stage editorial selection across 28 criteria (24 quality criteria + 4 impact criteria) covering SCIE, SSCI, AHCI, and ESCI. Publishes Journal Citation Reports (JCR) / Journal Impact Factor (JIF). | `https://mjl.clarivate.com/` | Verified editorial standards, peer-review documentation, and international citation tracking. |
| **Scopus** | Elsevier; curated abstract and citation database vetted by the independent Content Selection & Advisory Board (CSAB) with ongoing re-evaluation/discontinuation audits. Produces CiteScore. | `https://www.scopus.com/` | Broad STEM, social science, and humanities coverage with active predatory-journal de-indexing. |
| **DOAJ (Directory of Open Access Journals)** | Community-curated, independent registry of peer-reviewed, fully Open Access journals meeting strict transparency, licensing, and editorial-governance criteria. | `https://doaj.org/` | Gold-standard verification that an Open Access journal is legitimate and non-predatory. |
| **CLOCKSS / Portico / PKP PN** | Dark digital preservation archives. | `https://clockss.org/` / `https://www.portico.org/` | Guarantees permanent long-term preservation of the scholarly record even if a publisher ceases operations. |

### Avoiding Predatory & Deceptive Venues: Think. Check. Submit.
**Think. Check. Submit.** (`https://thinkchecksubmit.org/`) is a cross-industry initiative backed by organizations including COPE, DOAJ, ALPSP, OASPA, and INASP. Rather than relying on brittle static "blacklists" (which quickly go stale or raise legal disputes), Artico should teach learners to run the **Think. Check. Submit.** procedural audit across seven questions:

1. **Community Recognition:** Do you or your colleagues know the journal, read its papers, and find its recent articles easily in mainstream indexes?
2. **Publisher Transparency:** Is the publisher clearly identified with verifiable contact details (physical address, working email, phone) and transparent governance?
3. **Peer Review Clarity:** Does the journal explicitly state the exact type of peer review used (e.g., single-anonymized, double-anonymized, open), independent external review, and typical timelines?
4. **Indexing & Digital Archiving:** Are articles actually listed in the databases the journal claims (verify directly inside DOAJ, MEDLINE, Scopus, or Master Journal List, never trust logos on a journal's homepage) and preserved in CLOCKSS/Portico?
5. **Fee Transparency:** Are Article Processing Charges (APCs), submission fees, color charges, and waiver policies stated unambiguously *before* submission?
6. **Author Guidelines & Editorial Board:** Are ethics policies (IRB/IACUC, plagiarism, data sharing, retractions) explicit, and do listed editorial board members confirm their affiliation on their institutional profiles?
7. **Industry Membership:** Is the publisher a verified member of **COPE** (`https://publicationethics.org/`), **OASPA**, or listed in **DOAJ**?

**Concrete Red Flags for Classroom Case Drills:**
- Unsolicited spam email flattering an unrelated past paper ("Greetings of the day! We were deeply impressed by your eminent research...") and inviting submission within 7-10 days.
- Promises of "guaranteed acceptance" or "peer review completed in 48-72 hours."
- Fabricated or misleading journal metrics ("Global Impact Factor", "Universal Impact Factor", "Index Copernicus Value") masquerading as Clarivate's JIF.
- Journal title hijacking (mimicking an established title by changing one word or preposition, e.g., *International Journal of ...* or cloned websites of legitimate journals).
- Hidden APC invoices arriving only *after* acceptance with punitive withdrawal fees.

---

## 1.2 Preprints, Open Access Models, Creative Commons Licensing & APCs/Waivers

### Preprints in the 2024-2026 Scholarly Ecosystem
A **preprint** is a complete manuscript version posted publicly on a recognized repository **prior to (or concurrent with) formal journal peer review**, receiving a citable, persistent DOI and timestamp.

| Preprint Server | Primary Disciplines | Official URL | Key Screening / Operational Notes |
| :--- | :--- | :--- | :--- |
| **arXiv** | Physics, Mathematics, CS, Quantitative Biology/Finance, Statistics, Electrical Engineering | `https://arxiv.org/` | Moderation for topicality and scholarly format; norm in CS/physics/math for priority and early feedback. |
| **bioRxiv** | Life Sciences & Basic Biology | `https://www.biorxiv.org/` | Operated by Cold Spring Harbor Laboratory (CSHL); basic plagiarism/biosecurity screening; direct transfer (B2J) to 200+ journals. |
| **medRxiv** | Clinical Medicine, Epidemiology, Public Health | `https://www.medrxiv.org/` | Operated by CSHL, Yale, and BMJ; stricter clinical-harm screening; requires ethics/IRB statements and clinical trial registration IDs; prominently banners non-peer-reviewed status. |
| **SSRN** | Economics, Law, Business, Social Sciences, Humanities | `https://www.ssrn.com/` | Owned by Elsevier; widely used for working papers and journal-affiliated preprint tracks (e.g., *Preprints with The Lancet*). |
| **OSF Preprints** | Cross-disciplinary (+ community branded servers like PsyArXiv, SocArXiv, EdArXiv, EarthArXiv) | `https://osf.io/preprints` | Operated by Center for Open Science; integrates seamlessly with preregistrations, data, and code repositories. |

**Curriculum Rules on Preprints:**
- **Journal Compatibility:** Virtually all major STM publishers (Nature Portfolio, *Science*/AAAS, Elsevier, Springer, Wiley, PLOS, eLife, BMJ, JAMA, Lancet) permit posting a non-peer-reviewed preprint prior to submission (check exact journal rules via **Open Policy Finder**, formerly Sherpa Romeo, `https://openpolicyfinder.jisc.ac.uk/`). Posting a preprint does **not** constitute duplicate publication, provided authors disclose the preprint DOI in the cover letter and link the final published Version of Record (VoR) back to the preprint.
- **Responsible Citation:** When citing a preprint in your own paper, explicitly signal its non-peer-reviewed status (e.g., "...as reported in a non-peer-reviewed preprint by ...") and verify whether a peer-reviewed VoR has since replaced it before final proofs.

### Open Access (OA) Models Matrix
Authors and funders distinguish five OA pathways based on **who pays**, **which manuscript version is open**, **when access begins**, and **which license governs reuse**:

| OA Model | Reader Cost | Author Fee (APC) | Version & Timing | Typical Venue / Example |
| :--- | :--- | :--- | :--- | :--- |
| **Diamond (Platinum) OA** | Free | **$0 (Zero APC)**; funded by universities, societies, funders, or library consortia | Immediate Version of Record (VoR) with open license | *Journal of Writing Research* (`jowr.org`), *Journal of Machine Learning Research* (`JMLR`), *SciPost*, *Glossa* |
| **Gold OA** | Free | Paid per article via APC (or covered by institutional agreement / waiver) | Immediate VoR with open license (usually CC BY 4.0) | *PLOS* journals, *Nature Communications*, *Scientific Reports*, *Science Advances*, *BMC*, *eLife* |
| **Green OA** | Free (repository copy) | **$0** (published in a subscription journal, self-archived) | Author Accepted Manuscript (AAM / postprint) deposited in institutional or funder repository (e.g., PMC, arXiv), immediately (zero-embargo funder mandates) or after 6-12 month embargo | Subscription journals with self-archiving rights (or Rights Retention Strategy under Plan S / NIH Public Access Policy) |
| **Hybrid OA** | Free (for OA articles only); paywalled for others | High APC paid per article in an otherwise subscription-based journal | Immediate VoR for that specific article | Traditional subscription journals (*BMJ*, *Nature*, *Nature Human Behaviour*, *The Lancet*, Elsevier/Wiley/Springer subscription titles) |
| **Bronze OA** | Free to read on publisher website | Variable / promotional | Publisher-hosted free-to-read copy **without** an explicit Creative Commons reuse license (publisher can re-paywall at any time) | Promotional free-access articles or delayed-access archives |

### Creative Commons Licensing: CC BY 4.0 vs. CC BY-NC-ND 4.0
When publishing Open Access, authors frequently click through license selection without understanding the downstream legal consequences for teaching, translation, text-and-data mining (TDM), and funder compliance:

- **CC BY 4.0 (Attribution 4.0 International)** (`https://creativecommons.org/licenses/by/4.0/`):
  - **Permits:** Copying, redistributing, remixing, transforming, translating, text-and-data mining, figure reuse in textbooks/courses, and commercial use, provided appropriate credit, a link to the license, and an indication of any changes are given.
  - **Why it is the Open Science gold standard:** Required by major public and philanthropic funders (cOAlition S / Plan S, Wellcome Trust, UKRI, Gates Foundation, Horizon Europe) and used by *PLOS*, *BMJ* OA, *Science Advances*, and *Nature Communications*. Enables legal excerpting in educational platforms like Artico with clean attribution.
- **CC BY-NC-ND 4.0 (Attribution-NonCommercial-NoDerivatives 4.0 International)** (`https://creativecommons.org/licenses/by-nc-nd/4.0/`):
  - **Restrictions:** Prohibits both **commercial reuse** (NC - which legally complicates inclusion in paid textbooks, commercial clinical decision-support tools, or paid educational platforms) and **distributing modified/adapted versions** (ND - blocking translations, figure adaptations, or excerpting into derivative corpora without paying the publisher for separate permission).
  - **Curriculum Caution:** Many Hybrid OA publishers default to or offer CC BY-NC-ND at checkout; authors funded by CC BY-mandating grants who accidentally click CC BY-NC-ND risk grant non-compliance and expensive post-publication license corrections.

### APCs, Institutional Agreements & Waivers
- **Never pay an APC before formal editorial acceptance.** Legitimate journals decouple editorial decision-making from payment processing; editors do not know whether an author requested a waiver.
- **Check institutional "Read & Publish" / Transformative Agreements first:** University libraries increasingly cover 100% of Gold/Hybrid APCs with major publishers (Springer Nature, Elsevier, Wiley, ACS, Cambridge, Oxford) for affiliated corresponding authors.
- **LMIC Waivers & Research4Life:** Major publishers and OA venues (PLOS, BMC, Springer Nature, Elsevier, BMJ, Wiley) grant automatic 100% APC waivers or 50% discounts to corresponding authors based in eligible low- and middle-income countries mapped to **Research4Life** Group A and Group B lists (`https://www.research4life.org/`), alongside discretionary financial-hardship waivers for unfunded authors.

---

## 1.3 The Submission Package: Cover Letters, Graphical Abstracts & FAIR Data/Code Statements

### Cover Letter Rhetorical Architecture (5 Obligatory Moves)
An academic cover letter is **not** a formality and **not** a copy-pasted abstract. Its primary audience is the **handling editor making the desk-reject vs. send-to-review decision** in 60-90 seconds.

| Move | Rhetorical Function | Concrete Execution | Common Pitfall to Avoid |
| :--- | :--- | :--- | :--- |
| **1. Formal Framing & Metadata** | Orient the editor immediately | Date, Editor-in-Chief / Handling Editor by name, exact manuscript title, article type (e.g., Original Research Article), word/figure count. | Addressing "Dear Sir/Madam" or leaving the *previous* rejected journal's name in the salutation! |
| **2. Core Contribution & Significance (The Pitch)** | Answer "What did you discover and why does it change how the field thinks or acts?" in 2-4 crisp sentences | Synthesize the gap, key finding (with concrete effect/scale), and broader significance in plain, energetic prose. | Copy-pasting the abstract verbatim or inflating claims ("groundbreaking", "paradigm-shifting", "for the first time ever"). |
| **3. Explicit Journal & Readership Fit** | Prove you selected *this* journal deliberately | Connect your study directly to the journal's Aims & Scope and cite 1-2 recent articles published in that journal that your study extends, resolves, or challenges. | Generic flattery ("We believe your prestigious, high-impact journal is the ideal venue..."). |
| **4. Mandatory Compliance & Ethics Disclosures** | Confirm submission eligibility and transparency | State clearly: (a) original work, not published or under consideration elsewhere (disclose preprint DOI if posted); (b) all authors meet authorship criteria and approve submission; (c) ethics approval (IRB/IACUC ID) and competing-interest status; (d) generative AI disclosure (required in cover letters by ICMJE and *Science*/AAAS). | Omitting preprint disclosure or related companion manuscripts under review. |
| **5. Suggested & Excluded Reviewers** | Help the editor assemble fair, qualified referees | Suggest 3-5 geographically/institutionally diverse experts (with institutional emails and 1-line rationale of expertise; no recent co-authors, mentors, or institutional colleagues). List excluded reviewers sparingly (0-2 max) with objective, non-personal grounds (e.g., direct competing interest). | Suggesting close collaborators, famous Nobel laureates who will decline, or excluding half the subfield. |

### Graphical Abstracts
Increasingly required or strongly encouraged by Cell Press, Elsevier, ACS, Nature Portfolio, and *BMJ*/*JAMA* visual abstracts, a **graphical abstract** is a single-panel conceptual summary designed for rapid Table-of-Contents and social-media scanning:
- **Design Discipline:** Enforce a clear directional flow (left-to-right or top-to-bottom: *Context/Population -> Intervention/Method -> Key Outcome*). Keep text to ultra-concise labels (avoid full sentences); use no more than 3-4 visual elements; avoid recycling a cluttered multi-panel Results figure.
- **Accessibility & Specs:** Check publisher colorblind-safe palette rules, minimum font sizes (legible at thumbnail scale), DPI (typically 300-600 dpi TIFF/PNG/EPS), and aspect ratio before drafting.

### Data & Code Availability Statements + FAIR Principles
Journals across STEM and social sciences now reject vague statements like *"Data are available from the corresponding author upon reasonable request"* (empirical audits show such requests fail over 80% of the time within a few years). Compliant statements specify:
1. **Persistent Repository + Identifier (DOI / Accession Number):** e.g., Zenodo (`10.5281/zenodo.xxxxxx`), Dryad, OSF, Figshare, NCBI GEO/SRA, GitHub *archived via Zenodo* (note: a bare mutable GitHub URL is not archival!).
2. **Access Conditions & Privacy Safeguards:** For de-identified human participant data that cannot be shared openly due to IRB/GDPR/HIPAA restrictions, specify the exact **controlled-access repository** (e.g., dbGaP, EGA, institutional Data Access Committee contact, and application criteria).
3. **Software / Code Environment:** Exact versioned analysis scripts, software versions, container/environment files (`requirements.txt`, `renv.lock`, `Dockerfile`), and open-source license (MIT, Apache 2.0, GPL-3.0).

This architecture implements the **FAIR Guiding Principles** (**Findable, Accessible, Interoperable, Reusable**), formally codified by **Wilkinson et al. (2016)** (*Scientific Data* 3:160018, DOI: `10.1038/sdata.2016.18`, CC BY 4.0):
- **Findable:** Globally unique, persistent identifier (DOI/accession); rich machine-readable metadata; registered/indexed in a searchable resource.
- **Accessible:** Retrievable by identifier via standardized, open, free communication protocol (e.g., HTTP/S), with metadata remaining accessible even when sensitive underlying data are restricted.
- **Interoperable:** Formal, shared knowledge representation and standardized domain vocabularies/ontologies (e.g., CSV/JSON/NetCDF/HDF5 rather than proprietary `.sav`/`.xlsx` macros).
- **Reusable:** Rich provenance metadata, clear data-usage license (e.g., CC0 or CC BY 4.0), and adherence to domain-relevant community standards.

> **Verified Open Access Excerpt (CC BY 4.0)**
> "Distinct from peer initiatives that focus on the human scholar, the FAIR Principles put specific emphasis on enhancing the ability of machines to automatically find and use the data, in addition to supporting its reuse by individuals."
> - Source: Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J., Appleton, G., et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018. DOI: `https://doi.org/10.1038/sdata.2016.18` (PMC4792175, CC BY 4.0).

---

## 1.4 Peer Review Models & Editorial Decisions

### Taxonomy of Peer Review Models

| Peer Review Model | Who Knows Whom? | Strengths | Known Vulnerabilities / Author Actions |
| :--- | :--- | :--- | :--- |
| **Single-Anonymized (Single-Blind)** | Reviewers know author identities; authors do not know reviewer identities. | Default across most biomedical/STEM journals; allows reviewers to check continuity with authors' prior work. | Prestige, institutional, gender, and geographic biases; occasional competitor delay. |
| **Double-Anonymized (Double-Blind)** | Neither authors nor reviewers know each other's identities during review. | Standard across humanities, social sciences, management, and major CS conferences (NeurIPS, ACL); mitigates status bias. | Authors must **sanitize** self-citations ("As we showed previously" -> third-person), acknowledgments, funding numbers, document metadata, and GitHub URLs (use Anonymous GitHub / anonymized OSF links). |
| **Open / Transparent Peer Review** | Varies: (a) **Transparent Peer Review** publishes anonymized (or optionally signed) peer-review reports and author rebuttals alongside the published article (*Nature Communications*, *BMJ*, *PLOS*, *EMBO*); (b) **Signed Open Review** reveals both identities. | Increases accountability, improves review tone, and turns reviews into reusable pedagogical corpora for learners. | Early-career reviewers may soften necessary critiques if forced to sign against powerful senior authors. |
| **Post-Publication / Publish-Review-Curate** | Preprint posted first, then formally peer-reviewed with public assessments (*eLife* Reviewed Preprints, *F1000Research*, *Peer Community In*). | Eliminates lengthy review bottlenecks before dissemination; decouples evaluation from binary journal prestige. | Requires readers to inspect public peer reviews and version history rather than relying on a journal masthead alone. |
| **Registered Reports (Two-Stage Peer Review)** | **Stage 1:** Peer review of Introduction, Methods, statistical power, and analysis plan *before* data collection/analysis -> **In-Principle Acceptance (IPA)**. **Stage 2:** Peer review verifies protocol compliance and sound interpretation regardless of whether results are statistically significant or null. | Directly neutralizes **publication bias**, **p-hacking**, and **HARKing** (Hypothesizing After the Results are Known); over 300+ participating journals indexed via Center for Open Science (`https://www.cos.io/initiatives/registered-reports`). | Requires front-loaded design discipline; well-documented in **Chambers & Tzavella (2022 [online 2021])**, *Nature Human Behaviour* 6:29-42, DOI `10.1038/s41562-021-01193-7`. |

### Editorial Decision Taxonomy & Strategic Response

1. **Desk Reject (Editorial Rejection without External Review):** Decision made by editors within days (often 30-70% of submissions at selective journals). Usually signals scope mismatch, insufficient conceptual advance for that tier, fatal methodological flaw, or incomplete compliance (missing ethics approval or reporting checklist). *Action:* Do not treat as a verdict on scientific worth; fix obvious framing/structural flaws and re-target a better-aligned journal promptly.
2. **Reject (Post-Review):** Reviewers identified fundamental methodological flaws, unaddressed confounds, or insufficient novelty. *Action:* Read every critique dispassionately; never resubmit unchanged to another journal (specialists sit on multiple editorial boards and will recognize an unrevised manuscript immediately).
3. **Reject & Resubmit (De Novo Resubmission):** The journal sees promise, but the required new experiments, data collection, or conceptual restructuring exceed standard revision timelines. Treated as a fresh submission if returned, often sent back to the same referees. *Action:* Only resubmit if you can genuinely satisfy the core experimental/analytical demand.
4. **Major Revision:** Reviewers see publishable value but require substantive re-analysis, additional controls/validation, tightened claims, or major structural rewriting. Almost always undergoes a second round of external peer review. *Action:* Treat as a strong positive signal; execute every feasible improvement and construct a forensic, self-contained point-by-point response letter.
5. **Minor Revision:** Small clarifications, typographical fixes, minor figure improvements, or nuance adjustments. Frequently checked directly by the handling editor without external re-review. *Action:* Turn around quickly and cleanly without introducing unrequested new claims.
6. **Accept (In Principle / Final):** Moves to copyediting, typesetting, licensing/APC clearance, and galley proofs. *Action:* Audit proofs line-by-line (especially equations, numbers, author name spellings, ORCIDs, affiliations, and figure legends).

---

## 1.5 Responding to Reviewer Comments & Managing Rejection

### Point-by-Point Response Letter Architecture
Grounded in **William Stafford Noble's (2017)** landmark Open Access guide *"Ten simple rules for writing a response to reviewers"* (*PLOS Computational Biology* 13(10):e1005730, DOI: `10.1371/journal.pcbi.1005730`, CC BY 4.0), an effective rebuttal document is engineered for **zero cognitive friction** for a busy volunteer reviewer returning to your manuscript two months later.

**Noble's (2017) Verified Ten Rules:**
1. **Provide an overview, then quote the full set of reviews** (begin with a high-level summary of major new experiments, analyses, and structural edits).
2. **Be polite and respectful of all reviewers** (even when a critique feels harsh or off-base).
3. **Accept the blame** (if a reviewer misunderstood your method or claim, treat it as diagnostic evidence that your prose was ambiguous).
4. **Make the response self-contained** (quote revised text verbatim inside the response letter so the reviewer does not have to hunt across PDFs).
5. **Respond to every point raised by the reviewer** (split multi-part paragraphs into numbered sub-items R1.1, R1.2, R1.3 so nothing is inadvertently skipped).
6. **Use typography to help the reviewer navigate your response** (e.g., italicized or shaded reviewer comments vs. regular/blue author responses vs. indented quoted manuscript excerpts).
7. **Begin each response with a direct answer to the point raised** (avoid burying your actual action under three paragraphs of defensive throat-clearing).
8. **When possible, do what the reviewer asks** (run the sensitivity analysis, clarify the limitation, update the figure; pick battles only where a requested change would compromise scientific validity).
9. **Be clear about what changed relative to the previous version** (cite exact revised section, page, and line numbers, explicitly specifying whether line numbers refer to the clean or tracked-changes manuscript).
10. **If necessary, write the response twice** (draft the emotional/defensive version privately if needed, delete it after 24-48 hours, and write the calm, evidence-driven version for submission).

> **Verified Open Access Excerpt (CC BY 4.0)**
> "When you make changes to the text or to figures, quote the changes directly in the response. If possible, you can refer to the specific line number where the changes were applied, though you should be sure to specify whether you refer to the line numbers from the original or the revised manuscript."
> - Source: Noble, W. S. (2017). Ten simple rules for writing a response to reviewers. *PLOS Computational Biology*, 13(10), e1005730. DOI: `https://doi.org/10.1371/journal.pcbi.1005730` (PMC5638205, CC BY 4.0).

### Four-Part Micro-Template for Every Comment Block
```text
[Comment R1.3] (Verbatim Reviewer Quote, italicized or shaded)
"The authors did not control for age stratification in Model 2, which could confound the observed association."

[Direct Reply]
We thank the reviewer for identifying this potential confound. We have now re-estimated Model 2 with age-stratified fixed effects (5-year bands) and confirmed that the primary effect remains statistically robust (adjusted OR = 1.42, 95% CI [1.18, 1.71], p < 0.001, compared with 1.46 in the unstratified model).

[Location in Revised Manuscript]
Methods (Section 2.4, p. 8, lines 182-189), Results (Section 3.2, p. 12, lines 274-281), and Supplementary Table S3.

[Verbatim Manuscript Revision]
"To evaluate potential residual confounding by age, we re-estimated Model 2 using 5-year age-stratified fixed effects (Supplementary Table S3). The primary association remained virtually unchanged (adjusted OR = 1.42, 95% CI [1.18, 1.71], p < 0.001)."
```

### Handling Incorrect, Unfair, or Contradictory Critiques Constructively
- **When a Reviewer Misread Something Already in the Paper:** Never write *"As the reviewer would have seen if they had read page 6..."* Instead write: *"We appreciate the reviewer raising this point and recognize that our original explanation on page 6 was not sufficiently prominent. To make this immediately clear, we have expanded Section 2.2 (p. 6, lines 140-148) to state..."*
- **When a Reviewer Is Scientifically Wrong (Politely Declining a Request):** Lead with appreciation, state the methodological/empirical evidence concisely (citing peer-reviewed literature or an auxiliary diagnostic check included in the response letter), and clarify the text so future readers will not share the same doubt.
- **When Reviewer 1 and Reviewer 2 Contradict Each Other:** Acknowledge both perspectives explicitly, state your evidence-based decision clearly in the response to both reviewers, and add a brief note to the **handling editor** in the cover letter explaining how you resolved the trade-off.
- **When You Suspect Bad Faith, Bias, or Hostile Conduct:** Never insult or accuse the reviewer inside the shared response letter. Address only the scientific substance in the rebuttal, and communicate procedural or conflict-of-interest concerns calmly and privately to the Editor-in-Chief in a separate confidential note.

### Managing Rejection & Journal Transfer
- **Cascading / Portable Peer Review:** Many publisher families (Nature Portfolio, Springer Nature, Elsevier, Wiley, BMJ, PLOS) offer direct transfer to a sister journal along with existing reviewer reports, saving months of re-review. Accept a transfer only if the sister journal meets your scope, indexing, and APC/waiver constraints (never accept an unvetted transfer blindly).
- **When to Appeal a Rejection:** Appeals succeed rarely (~5-15% depending on journal) and should be filed **only** when you can document a demonstrable factual error in the decision or reviewer's reading, clear procedural failure, or newly completed data that definitively overturn the sole basis for rejection. Never appeal on grounds of "importance" or bruised pride.

---

## 1.6 Live-Verified Reporting Guidelines Registry (EQUATOR Network)

The **EQUATOR Network** (**E**nhancing the **QUA**lity and **T**ransparency **O**f health **R**esearch; `https://www.equator-network.org/`) serves as the authoritative global umbrella indexing over 600 study-design-specific reporting guidelines. Submitting a health or life-science manuscript without the corresponding completed reporting checklist (mapping every checklist item to exact page/line numbers) is now a routine trigger for immediate technical return or desk rejection.

### Master Live-Verified Reporting Guidelines Table (Current 2024-2026 Versions)

| Guideline | Target Study Design | Current Official Version & Citation (Live-Verified) | Item Architecture | Key Modern Features / Updates | Official Hub URL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CONSORT 2025** | Randomised Controlled Trials (RCTs) | Hopewell, S., Chan, A.-W., Collins, G. S., Hrobjartsson, A., et al. (2025). CONSORT 2025 statement: updated guideline for reporting randomised trials. *BMJ*, 389, e081123. DOI: `10.1136/bmj-2024-081123` (CC BY 4.0). Co-published in *PLOS Medicine* 22(4):e1004587 (`10.1371/journal.pmed.1004587`), *JAMA*, *The Lancet*, *Nature Medicine*. | **30-item checklist** + participant flow diagram + expanded checklist | **Supersedes CONSORT 2010** (7 new items, 3 revised, 1 deleted). Adds dedicated **Open Science section** (trial registration [Item 2], protocol & statistical analysis plan access [Item 3], de-identified participant-level data sharing [Item 4], funding & conflicts of interest [Item 5]), expanded harms assessment/analysis (Items 7, 15, 21a, 23a, 27), outcomes measurement, intervention delivery (Item 24), and PPI input. | `https://www.consort-spirit.org/` |
| **PRISMA 2020** | Systematic Reviews & Meta-Analyses | Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., et al. (2021). The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. *BMJ*, 372, n71. DOI: `10.1136/bmj.n71` (CC BY 4.0). | **27-item checklist** + expanded checklist + **Abstract checklist** + revised flow diagrams | Replaces PRISMA 2009; separates original vs. updated review flow diagrams; strengthens reporting of search strategies across all databases, automation tools used in screening, certainty of evidence (e.g., GRADE), protocol registration (e.g., PROSPERO), and data/code availability. | `https://www.prisma-statement.org/` |
| **STROBE** | Observational Studies in Epidemiology (cohort, case-control, cross-sectional) | von Elm, E., Altman, D. G., Egger, M., Pocock, S. J., et al. (2007). The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) Statement: Guidelines for Reporting Observational Studies. *PLoS Medicine*, 4(10), e296. DOI: `10.1371/journal.pmed.0040296` (CC BY). | **22-item checklist** (18 items common to all designs + 4 design-specific items: 6, 12, 14, 15) | Enforces clear specification of eligibility, exposure/outcome definitions, bias mitigation, handling of missing data, sensitivity analyses, and cautious non-causal interpretation of observational associations. | `https://www.strobe-statement.org/` |
| **ARRIVE 2.0** | Animal Research (In Vivo Experiments) | Percie du Sert, N., Hurst, V., Ahluwalia, A., Alam, S., et al. (2020). The ARRIVE guidelines 2.0: Updated guidelines for reporting animal research. *PLoS Biology*, 18(7), e3000410. DOI: `10.1371/journal.pbio.3000410` (CC0 / Public Domain). | **21 items** split into two prioritized sets: **ARRIVE Essential 10** + **Recommended Set (11 items)** | Replaces ARRIVE 2010; Essential 10 establishes the non-negotiable minimum (study design, sample size, inclusion/exclusion, randomization, blinding, outcome measures, statistical methods, experimental animals, experimental procedures, results) required for reviewers to evaluate reliability. | `https://arriveguidelines.org/` |
| **TRIPOD+AI** | Clinical Prediction Models (Regression OR Machine Learning / AI) | Collins, G. S., Moons, K. G. M., Dhiman, P., Riley, R. D., et al. (2024). TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ*, 385, e078378. DOI: `10.1136/bmj-2023-078378` (CC BY 4.0). | **27 main items** + TRIPOD+AI for Abstracts checklist | **Replaces TRIPOD 2015**; harmonizes classical regression and ML/AI prediction modeling; embeds **fairness and health equity** across 12 items (3c, 5a, 7, 8a, 8b, 9c, 12f, 14, 20b, 23a, 25, 26); adds dedicated **Open Science** items (protocols, registration, data/code sharing) and **Patient and Public Involvement (PPI)**. | `https://www.tripod-statement.org/` |
| **CARE** | Clinical Case Reports | Gagnier, J. J., Kienle, G., Altman, D. G., Moher, D., et al. (2014 [online 2013]). The CARE guidelines: consensus-based clinical case report guideline development. *Journal of Clinical Epidemiology*, 67(1), 46-51. DOI: `10.1016/j.jclinepi.2013.08.003`. E&E: Riley, D. S., et al. (2017), *J. Clin. Epidemiol.*, 89, 218-235, DOI: `10.1016/j.jclinepi.2017.04.026`. | **13-item checklist** | Standardizes clinical timeline presentation, diagnostic reasoning, therapeutic intervention details, follow-up/adverse events, patient perspective, and explicit written **informed consent** for publication. | `https://www.care-statement.org/` |

> **Verified Open Access Excerpt - CONSORT 2025 (CC BY 4.0)**
> "The CONSORT 2025 statement comprises a 30-item checklist and provides a minimum set of items to be included in a report of a randomised trial (table 1) and a diagram for documenting the flow of participants through a trial (fig 1). We strongly recommend the CONSORT 2025 statement be used alongside the CONSORT 2025 explanation and elaboration document. The CONSORT 2025 statement supersedes the CONSORT 2010 statement, which should no longer be used."
> - Source: Hopewell, S., Chan, A.-W., Collins, G. S., Hrobjartsson, A., et al. (2025). CONSORT 2025 statement: updated guideline for reporting randomised trials. *BMJ*, 389, e081123. DOI: `https://doi.org/10.1136/bmj-2024-081123` (PMC11995449, CC BY 4.0).

> **Verified Open Access Excerpt - TRIPOD+AI (CC BY 4.0)**
> "Fairness in this context means that prediction models are designed and used in a way that does not adversely discriminate against any particular group of individuals and does not create or exacerbate (and ideally mitigates or reduces) existing inequalities in healthcare provision or patient outcomes."
> - Source: Collins, G. S., Moons, K. G. M., Dhiman, P., Riley, R. D., et al. (2024). TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ*, 385, e078378. DOI: `https://doi.org/10.1136/bmj-2023-078378` (PMC11019967, CC BY 4.0).

*(Pedagogical note for non-biomedical tracks: mention parallel domain checklists indexed or modeled on EQUATOR, such as **APA JARS** [Journal Article Reporting Standards for Quantitative, Qualitative, and Mixed Methods in psychology/social sciences], **SRQR / COREQ** for qualitative research, and **NeurIPS / ACL Reproducibility Checklists** for ML/NLP.)*

---

## 1.7 Authorship, Contributor Roles & Publication Ethics

### ICMJE Four Cumulative Authorship Criteria
The **International Committee of Medical Journal Editors (ICMJE)** (*Defining the Role of Authors and Contributors*; official URL: `https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html`) sets the cross-disciplinary benchmark for authorship. **ALL FOUR criteria must be satisfied simultaneously (cumulative AND logic)**:

1. **Substantial contributions** to the conception or design of the work; OR the acquisition, analysis, or interpretation of data for the work; **AND**
2. **Drafting the work** or reviewing it critically for important intellectual content; **AND**
3. **Final approval** of the version to be published; **AND**
4. **Agreement to be accountable** for all aspects of the work in ensuring that questions related to the accuracy or integrity of any part of the work are appropriately investigated and resolved.

**Critical Operational Clarifications from Live ICMJE Recommendations:**
- **Non-Author Contributors (Acknowledgments):** Activities that *alone* (without meeting the other criteria) do **not** confer authorship include: acquisition of funding, general supervision of a research group, general administrative support, and writing assistance, technical editing, language editing, or proofreading. Such individuals must be named in **Acknowledgments** with their specific contributions and **written permission**.
- **Anti-Exclusion Principle:** Criteria 2-4 must never be weaponized to deny authorship to someone who fulfilled Criterion 1 (for example, failing to invite a junior researcher or local field investigator to review the draft).
- **Equity / Anti-Helicopter Research Provision:** ICMJE explicitly warns editors against excluding local researchers from low- and middle-income countries (LMICs) when study data originate from LMICs; omission of local investigators should prompt editorial questioning and may result in rejection.

### CRediT (Contributor Roles Taxonomy) - ANSI/NISO Z39.104-2022
**CRediT** (`https://credit.niso.org/`; ANSI/NISO standard: `https://www.niso.org/publications/z39104-2022-credit`) is a standardized, machine-readable taxonomy of **14 contributor roles** adopted across Elsevier, Springer Nature, PLOS, Wiley, Cell Press, and MIT Press. **Important distinction:** CRediT *describes granular contributions* transparently (and allows specifying lead/equal/supporting degree), but does **not** replace ICMJE authorship qualification rules.

| # | Official CRediT Role (Live-Verified) | Core Scope |
| :--- | :--- | :--- |
| 1 | **Conceptualization** | Ideas; formulation or evolution of overarching research goals and aims. |
| 2 | **Data curation** | Annotating (metadata), scrubbing, and maintaining research data and code for initial and later reuse. |
| 3 | **Formal analysis** | Applying statistical, mathematical, computational, or other formal techniques to analyze or synthesize data. |
| 4 | **Funding acquisition** | Acquiring financial support for the project leading to the publication. |
| 5 | **Investigation** | Conducting the research and investigation process (performing experiments or data/evidence collection). |
| 6 | **Methodology** | Development or design of methodology; creation of models. |
| 7 | **Project administration** | Management and coordination responsibility for research planning and execution. |
| 8 | **Resources** | Provision of study materials, reagents, patients, lab samples, animals, instrumentation, or computing resources. |
| 9 | **Software** | Programming, software development, algorithm implementation, and testing of supporting code. |
| 10 | **Supervision** | Oversight and leadership responsibility for planning/execution, including mentorship external to core team. |
| 11 | **Validation** | Verification of overall replication/reproducibility of results, experiments, and research outputs. |
| 12 | **Visualization** | Preparation, creation, and presentation of published data visualizations/figures. |
| 13 | **Writing - original draft** | Preparation and creation of the initial manuscript draft (including substantive translation). |
| 14 | **Writing - review & editing** | Critical review, commentary, or revision by members of the original research group (pre- or post-publication). |

### COPE (Committee on Publication Ethics) 10 Core Practices
**COPE** (`https://publicationethics.org/core-practices`) defines **10 Core Practices** governing ethical journal governance, editorial workflow, and dispute resolution (providing flowcharts for editors confronting suspected misconduct):
1. **Allegations of misconduct**
2. **Authorship and contributorship** (combating gift/guest/ghost authorship and authorship-for-sale paper mills)
3. **Complaints and appeals**
4. **Conflicts of interest / Competing interests**
5. **Data and reproducibility**
6. **Ethical oversight**
7. **Intellectual property**
8. **Journal management**
9. **Peer review processes**
10. **Post-publication discussions and corrections** (corrigenda, errata, expressions of concern, retractions)

### Research Misconduct (FFP), Conflicts of Interest & Ethical Oversight (2024 Declaration of Helsinki)
- **Research Misconduct (FFP):** Under the US Office of Research Integrity (**ORI**, `https://ori.hhs.gov/definition-research-misconduct`, 42 CFR Part 93), research misconduct comprises:
  - **Fabrication:** Making up data or results and recording or reporting them.
  - **Falsification:** Manipulating research materials, equipment, or processes, or changing or omitting data or results (including inappropriate image splicing/duplication or selective outlier deletion) such that the research is not accurately represented.
  - **Plagiarism:** Appropriating another person's ideas, processes, results, or words without giving appropriate credit (distinct from honest error or differences of opinion).
  - **Related Publication Ethics Violations:** Text recycling / self-plagiarism (reusing substantial prose or data from one's own prior paper without disclosure/citation), duplicate or simultaneous submission, salami slicing (fragmenting one coherent study into redundant "least publishable units"), and undeclared conflicts of interest.
- **Conflicts of Interest (Competing Interests):** Financial (grants, equity, consulting fees, patents, industry-sponsored travel) and non-financial (personal relationships, institutional loyalties, intellectual advocacy) relationships that could reasonably be perceived as influencing judgment. Disclose broadly using standard instruments (e.g., ICMJE Disclosure Form at `https://www.icmje.org/disclosure-of-interest/`).
- **Ethical Approvals & the October 2024 Declaration of Helsinki:**
  - **Human Research:** Requires prospective review and approval by an Institutional Review Board (**IRB**) or Research Ethics Committee (REC) with protocol ID stated in Methods, plus documented informed consent (or explicit IRB waiver rationale for de-identified secondary data).
  - **Animal Research:** Requires Institutional Animal Care and Use Committee (**IACUC**) or national equivalent approval, compliance with the 3Rs (Replacement, Reduction, Refinement), and ARRIVE 2.0 reporting.
  - **WMA Declaration of Helsinki (October 2024 Revision):** Amended by the **75th WMA General Assembly in Helsinki, Finland (October 2024)**; official WMA page: `https://www.wma.net/policies-post/wma-declaration-of-helsinki/`; published in *JAMA*, DOI: `10.1001/jama.2024.21972`. Curriculum authors should teach four landmark 2024 updates:
    1. **Terminology Modernization:** Replaces "human subjects" with **"human participants"** throughout, recognizing autonomy and partnership, and strengthens consent phrasing to **"free and informed consent."**
    2. **Broadened Accountability:** Explicitly extends ethical obligations beyond individual physicians to **all researchers, research teams, and organizations** involved in medical research.
    3. **Identifiable Human Data, Material & AI/Big-Data Context:** Explicitly governs research using **identifiable human material or data**, aligning with modern digital consent, data governance, and AI/biobank contexts.
    4. **Contextual Vulnerability, Fair Inclusion & Sustainability:** Reframes vulnerability as **dynamic and contextual** rather than a static label, warning that blanket exclusion of vulnerable groups worsens inequities (mandating fair inclusion with tailored protections), alongside new provisions for **meaningful community engagement** and **environmental sustainability**.

---

## 1.8 Live-Verified Current Policies on Generative AI in Academic Writing (2024-2026)

Publisher policies evolved rapidly from chaotic early-2023 bans to a remarkably coherent **2024-2026 transparency, accountability, and confidentiality consensus**. Every policy below was verified live against official policy pages.

### Cross-Publisher Generative AI Policy Matrix

| Organization / Publisher | Official Live-Verified URL | Authorship | Manuscript Preparation & Disclosure | Figures / Images / Code | Peer Review & Confidentiality Rule |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ICMJE** (Section II.A.4 & Section V) | `https://www.icmje.org/recommendations/browse/artificial-intelligence/` | Strictly prohibited; cannot list or cite AI as author. | Must disclose AI tool and purpose at submission (cover letter + Acknowledgments for writing assistance, or Methods if used in research/analysis). Humans verify accuracy, copyright, attribution, and non-plagiarism. | Must disclose AI image creators; human authors bear full integrity and permission responsibility. | Editors, reviewers, and publishers **must not upload submitted manuscripts into AI systems where confidentiality cannot be assured** without authors' explicit permission. |
| **Nature Portfolio / Springer Nature** | `https://www.nature.com/nature-portfolio/editorial-policies/ai` | Strictly prohibited ("Human accountability is non-transferable"). | Uses a **3-tier Risk-Assessment Framework** (governed by risk level, not tool type): **Green (Permitted - Assistive):** language polishing, structuring, data cleaning (disclosure enhances trust); **Amber (Exercise Caution - Evaluative/Interpretive):** drafting explanatory summaries, extensive writing support, comparing literature/methods (permitted only with human oversight, verification, and disclosure); **Red (Not Permitted):** opaque/unverifiable outputs, unverified/fabricated citations or data, generating core reasoning without disclosure. | Prohibits creating photorealistic images (deepfakes) or delegating scientific integrity to AI; AI-generated visual content tightly restricted. | **Mandatory confidentiality:** Manuscripts, peer-review reports, and sensitive data **must not be shared with unsecured or public AI systems.** Reviewers must never delegate critical evaluation or recommendations to an LLM and must disclose any assistive AI use. |
| **Science / AAAS** | `https://www.science.org/content/page/science-journals-editorial-policies` | Strictly prohibited. | Shifted (Nov 2023 onward) from total ban to regulated disclosure: AI-assisted text/research permitted only if explicitly disclosed in **cover letter, Acknowledgments, and Methods**, specifying the **AI tool, version, and full prompt** used. Cited sources cannot be AI-authored. | AI-generated images, figures, and multimedia are **not permitted** without explicit prior editorial permission. | Reviewers are **strictly prohibited** from using generative AI tools to evaluate or process confidential manuscripts. |
| **Elsevier** | `https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals` | Strictly prohibited; cannot list or cite AI as author. | Permitted for readability, organization, and literature synthesis with human oversight. **Basic spelling/grammar checks and specialist disability-related assistive tech require no declaration.** Substantive structural/writing changes require a standardized published statement before References (template verbatim below); research-process AI belongs in Methods. Authors must verify tool ToS so inputs are not used to train models or restrict publication rights. | **3-Category Image Policy:** (1) *Explanatory images* (flowcharts/schematics) allowed with caption + article disclosure; (2) *Data visualizations* allowed only if reproducibly derived from underlying data and documented in Methods; (3) *Primary research images* (microscopy, blots, scans) strictly prohibited from AI creation or alteration. | Reviewers **must not upload** a submitted manuscript or any part of it into an AI tool. Reviewers may use only **verified private AI tools** (contractually non-retaining, non-training, e.g., enterprise/local models) solely to polish their *own* review prose, with disclosure. |
| **IEEE** (PSPB Operations Manual) | `https://journals.ieeeauthorcenter.ieee.org/become-an-ieee-journal-author/publishing-ethics/guidelines-and-policies/submission-and-peer-review-policies/` | Strictly prohibited. | Any AI-generated content (text, figures, images, code) **shall be disclosed in the Acknowledgments section**, naming the AI system, specific sections affected, and level of use. Routine grammar/editing is outside mandatory disclosure (though recommended). **Explicit operational warning:** *"If using an AI system for editing and grammar, exclude the reference section; otherwise, the tool may make unwanted changes."* | Disclose AI-generated figures, images, and code in Acknowledgments with scope/level detail. | Information/content from a manuscript under review **shall not be processed through a public platform** (directly or indirectly) for AI review generation; treated as a **breach of confidentiality**. |
| **APA** (Publications & Communications Board) | `https://www.apa.org/pubs/journals/resources/publishing-tips/policy-generative-ai` | Strictly prohibited. | Substantive use of generative AI in drafting, analysis, or content creation must be explicitly disclosed (typically in Methods) and formally cited using APA Style attribution for generative AI outputs. Authors remain fully responsible for verifying every claim and reference. | Must disclose and verify any AI-assisted visual/data outputs; no fabrication. | Editors and peer reviewers are **strictly prohibited** from entering unpublished manuscript materials into generative AI tools (confidentiality & participant privacy breach). |
| **NIH** (US Grant Peer Review) | `https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html` | N/A (funding review policy). | Released June 23, 2023 (*The Use of Generative Artificial Intelligence Technologies is Prohibited for the NIH Peer Review Process*). | N/A | **Complete prohibition** on NIH peer reviewers using NLPs, LLMs, or generative AI to analyze or formulate critiques of grant applications or R&D proposals due to breach of confidentiality. |

### Exact Verbatim Elsevier Author Disclosure Template (Live-Verified)
> **Title of section:** `Declaration of generative AI and AI-assisted technologies in the manuscript preparation process`
> **Statement:** `"During the preparation of this work, the author(s) used [NAME OF TOOL / SERVICE] in order to [REASON]. After using this tool/service, the author(s) reviewed and edited the content as needed and take(s) full responsibility for the content of the published article."`

### Four Immutable Consensus Rules for Artico Learners
1. **No AI Authorship:** LLMs lack legal, moral, and scientific agency; they can never be co-authors or cited as authoritative scholarly authors.
2. **Transparent Disclosure:** Whenever generative AI goes beyond mechanical spellcheck/grammar checks (e.g., restructuring paragraphs, translating, summarizing, generating code/explanatory schematics), disclose the **tool name, version, and exact role** in the section mandated by the target journal (Methods, Acknowledgments, or dedicated AI Declaration + Cover Letter).
3. **Non-Transferable Human Accountability:** Saying "ChatGPT wrote that paragraph" is not a defense against plagiarism, factual error, algorithmic bias, or fabricated citations. The human author owns 100% of every sentence, number, and reference.
4. **The Confidentiality Firewall:** Never paste unpublished peer-review manuscripts, grant proposals, proprietary datasets, or identifiable human participant records into public or model-training-enabled AI tools.

---

## 1.9 Detecting AI-Generated Academic Verbosity & Fabricated References (Empirical Studies)

Responsible academic writers must recognize two well-documented failure modes of LLM-assisted prose: **homogenized "excess style vocabulary" (empty prestige prose)** and **bibliographic hallucination**.

### Empirical Evidence on LLM Excess Vocabulary in Scientific Literature
1. **Kobak, D., Gonzalez-Marquez, R., Horvat, E.-A., & Lause, J. (2025).** *Delving into LLM-assisted writing in biomedical publications through excess vocabulary.* **Science Advances**, 11(27), eadt3813. DOI: `10.1126/sciadv.adt3813` (Open Access, CC BY 4.0, PMC12219543).
   - **Scale & Method:** Analyzed **15,103,888 English-language PubMed abstracts** (2010-2024), adapting epidemiological "excess mortality" counterfactual projections (extrapolating 2021-2022 baselines to 2024) so detection requires **zero black-box AI classifier training**.
   - **Core Discovery:** Identified **454 excess words** in 2024 (dwarfing the COVID-19 peak of 190 excess words in 2021). Crucially, whereas COVID-era excess vocabulary consisted almost entirely of **content nouns** (`masks`, `respiratory`, `remdesivir`), 2024 excess vocabulary consisted overwhelmingly of **style-affecting verbs, adjectives, and adverbs** (379 excess style words).
   - **Exact Measured Overuse Ratios (`r = observed / counterfactual`) & Frequency Gaps (`delta = observed - expected`):**
     - Rare/distinctive style spikes: **`delves` (`r = 28.0`)**, **`underscores` (`r = 13.8`)**, **`showcasing` (`r = 10.7`)** (alongside inflections and high-excess style words such as `intricate`, `notably`, `meticulously`, `pivotal`).
     - High-frequency style spikes: **`potential` (`delta = 0.052`)**, **`findings` (`delta = 0.041`)**, **`crucial` (`delta = 0.037`)**.
   - **Prevalence Lower Bound:** At least **13.5% of all 2024 PubMed abstracts** (approximately **200,000+ biomedical papers per year**) showed lexical fingerprints of LLM processing, with subgroup frequency gaps reaching **34%-50%** in specific computational/country/journal clusters (e.g., `delta = 0.34` in *Sensors* papers from South Korea; `delta = 0.41` in Chinese computational papers; `delta ~ 0.50` in deep-learning object-detection clusters).

> **Verified Open Access Excerpt - Kobak et al. (2025) (CC BY 4.0)**
> "Our analysis of the excess frequency of such LLM-preferred style words suggests that at least 13.5% of 2024 PubMed abstracts were processed with LLMs. With ~1.5 million papers being currently indexed in PubMed per year, this means that LLMs assist in writing at least 200,000 papers per year."
> - Source: Kobak, D., Gonzalez-Marquez, R., Horvat, E.-A., & Lause, J. (2025). Delving into LLM-assisted writing in biomedical publications through excess vocabulary. *Science Advances*, 11(27), eadt3813. DOI: `https://doi.org/10.1126/sciadv.adt3813` (PMC12219543, CC BY 4.0).

2. **Liang, W., Zhang, Y., Wu, Z., Lepp, H., Ji, W., Zhao, X., Cao, H., Liu, S., He, S., Huang, Z., Yang, D., Potts, C., Manning, C. D., & Zou, J. (2025).** *Quantifying large language model usage in scientific papers.* **Nature Human Behaviour**, 9(12), 2599-2609. DOI: `10.1038/s41562-025-02273-8` (expanded peer-reviewed version of `arXiv:2404.01268`, originally circulated as *"Mapping the Increasing Use of LLMs in Scientific Papers"*).
   - **Scale & Findings:** Analyzed **1,121,912 preprints and published papers** (January 2020 through September 2024) across arXiv, bioRxiv, and Nature Portfolio journals using a population-level distributional word-shift estimator. Estimated LLM modification rose fastest in **computer science (up to 22%)**, compared with lower rates in **mathematics and Nature Portfolio journals (up to 9%)**. Flagged signature LLM-favored style words including **`pivotal`**, **`intricate`**, **`showcasing`**, and **`realm`**.
3. **Liang, W., Izzo, Z., Zhang, Y., Lepp, H., et al. (2024).** *Monitoring AI-Modified Content at Scale: A Case Study on the Impact of ChatGPT on AI Conference Peer Reviews.* **Proceedings of the 41st International Conference on Machine Learning (ICML 2024)**, PMLR 235:29575-29620 (`arXiv:2403.07183`).
   - **Findings:** Estimated that **6.5% to 16.9%** of peer-review text submitted to major AI conferences (ICLR 2024, NeurIPS 2023, CoRL 2023, EMNLP 2023) was substantially modified by LLMs, with higher LLM prevalence among reviews reporting lower confidence or submitted close to deadlines.

### Empirical Evidence on Fabricated References & Citation Errors
1. **Walters, W. H., & Wilder, E. I. (2023).** *Fabrication and errors in the bibliographic citations generated by ChatGPT.* **Scientific Reports**, 13(1), 14045. DOI: `10.1038/s41598-023-41032-5` (Open Access, CC BY 4.0, PMC10484980).
   - **Design:** Audited **636 bibliographic citations** across 84 short literature reviews generated by GPT-3.5 and GPT-4 on 42 multidisciplinary topics.
   - **Fabrication Rates:** **55%** of GPT-3.5 citations (222 works; 73% of journal articles) and **18%** of GPT-4 citations (414 works; **70% of cited book chapters**) were **completely fabricated** (non-existent works combining plausible real authors, real journal names, and fictional titles/DOIs).
   - **Error Rates in Real Citations:** Even among verifiably *real* cited works, **43%** (GPT-3.5) and **24%** (GPT-4) contained **one or more substantive citation errors** (incorrect publication year, volume/issue/page numbers, journal title, or author names); roughly one-third of provided hyperlinks failed to resolve to the cited work.

> **Verified Open Access Excerpt - Walters & Wilder (2023) (CC BY 4.0)**
> "In terms of both fabricated citations and citation errors, GPT-4 is a major improvement over GPT-3.5. Within this set of documents, 55% of the GPT-3.5 citations but just 18% of the GPT-4 citations are fabricated. Likewise, 43% of the real GPT-3.5 citations but just 24% of the real GPT-4 citations include substantive citation errors. Our results are broadly consistent with previous research (Table 1)."
> - Source: Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports*, 13(1), 14045. DOI: `https://doi.org/10.1038/s41598-023-41032-5` (PMC10484980, CC BY 4.0).

2. **Chelli, M., Descamps, J., Lavoue, V., Trojani, C., et al. (2024).** *Hallucination Rates and Reference Accuracy of ChatGPT and Bard for Systematic Reviews: Comparative Analysis.* **Journal of Medical Internet Research**, 26, e53164. DOI: `10.2196/53164` (Open Access, CC BY 4.0, PMC11153973).
   - **Design & Findings:** Tested GPT-3.5, GPT-4, and Bard against 11 gold-standard systematic reviews (33 prompts, **471 references** analyzed). Reference hallucination rates reached **39.6%** (55/139) for GPT-3.5, **28.6%** (34/119) for GPT-4, and **91.4%** (95/104) for Bard (`P < .001`), while retrieval precision was only **9.4%**, **13.4%**, and **0%** respectively.

### Pedagogical Diagnostic: Why "AI-Slop" Harms Credibility (Even When Permitted)
Teach learners that relying uncritically on LLM prose degrades scholarly voice in three measurable ways:
1. **Empty-Prestige Lexical Inflation:** Words like `delve`, `intricate`, `meticulous`, `tapestry`, `underscores`, `pivotal`, `realm`, `testament`, `showcasing`, `comprehensive`, and `multifaceted` announce importance without specifying *mechanism, magnitude, or evidence*. Replacing *"delves into the intricate interplay"* with *"tests whether variable X mediates Y"* cuts clutter and restores disciplinary authority.
2. **Epistemic Flattening:** LLMs smooth away productive scholarly hedging, methodological caveats, and sharp theoretical contrasts into bland balanced templates ("While X offers significant promise, challenges remain...").
3. **Citation Contamination:** Even one fabricated DOI or misattributed study in a submitted manuscript can trigger immediate desk rejection or a formal research-integrity inquiry. **Golden Rule:** Never insert a citation without personally opening the primary source via its resolved DOI (`https://doi.org/...`) and confirming author names, year, sample/method, and claim accuracy.

---

# PART X: The Writing Process, Revision & Scholarly Craft

## 2.1 Cognitive Writing Process Research

Effective writing pedagogy treats drafting and revision not as personality traits ("good writers vs. bad writers") or linear clerical steps, but as **manageable cognitive workloads**. Three foundational empirical models anchor Part X:

### 1. Flower & Hayes (1981): Recursive Cognitive Process Theory
- **Verified Citation:** Flower, L., & Hayes, J. R. (1981). A Cognitive Process Theory of Writing. *College Composition and Communication*, 32(4), 365-387. DOI: `10.58680/ccc198115885` (legacy JSTOR DOI: `10.2307/356600`).
- **Core Model:** Using think-aloud protocol analysis, Flower and Hayes demolished the linear textbook "stage model" (Prewrite -> Write -> Rewrite). Writing instead consists of three interacting components:
  1. **The Task Environment** (rhetorical problem, audience, exigence, and the evolving text produced so far).
  2. **The Writer's Long-Term Memory** (domain knowledge, audience schemata, genre plans).
  3. **Writing Processes** orchestrated dynamically by an executive **Monitor**: **Planning** (generating ideas, organizing, goal-setting), **Translating** (turning non-linear thoughts into linear prose), and **Reviewing** (evaluating and revising).
- **Pedagogical Payoff:** Goal-setting and planning do **not** end when drafting starts; writing *generates* new discoveries that force writers to loop back and re-plan. Struggling writers assume backtracking means failure, whereas skilled researchers expect recursive cycles.

### 2. Nancy Sommers (1980): Novice vs. Experienced Revision Strategies
- **Verified Citation:** Sommers, N. (1980). Revision Strategies of Student Writers and Experienced Adult Writers. *College Composition and Communication*, 31(4), 378-388. DOI: `10.58680/ccc198015930` (legacy JSTOR DOI: `10.2307/356588`).
- **Core Empirical Finding:** Comparing 20 student writers and 20 experienced adult writers across multiple drafts, Sommers discovered fundamentally different mental models of revision:
  - **Student / Novice Writers** viewed revision as a **thesaurus and rule-policing exercise** ("scratching out", "rewording", "cleaning up", avoiding lexical repetition). Their edits stayed locked at the **word and phrase level** while leaving broken arguments untouched.
  - **Experienced Adult Writers** viewed revision as a **discovery of argument, architecture, and reader alignment** ("finding the form or shape of their argument"). They routinely deleted whole paragraphs, reordered entire sections, and evaluated drafts through the eyes of an imagined external reader detecting logical dissonance.
- **Pedagogical Payoff:** Explicitly explains *why* line-editing a structurally broken first draft is wasted labor and justifies Artico's strict **global-before-local** revision order.

### 3. Ronald T. Kellogg (2008): Working Memory & Knowledge-Crafting
- **Verified Citation:** Kellogg, R. T. (2008). Training writing skills: A cognitive developmental perspective. *Journal of Writing Research*, 1(1), 1-26. DOI: `10.17239/jowr-2008.01.01.1` (Diamond Open Access, CC BY-NC-ND).
- **Core Cognitive Mechanism:** Composing academic prose places extreme simultaneous demands on **working memory** (specifically the **central executive**, alongside the phonological loop for verbal phrasing and visuospatial sketchpad for conceptual/visual structure). Kellogg maps writing expertise across three developmental stages (extending Bereiter & Scardamalia):
  1. **Knowledge-Telling (Novice):** Retrieving topic facts from memory and writing them down in arrival order ("data dumping").
  2. **Knowledge-Transforming (Intermediate):** Interacting with the emerging text so writing actively reshapes the author's conceptual understanding.
  3. **Knowledge-Crafting (Expert):** Maintaining and coordinating **three simultaneous mental representations** in working memory: (a) what the author *intends* to mean, (b) what the *actual text* says on the page, and (c) how an *imagined reader* will interpret that text.
- **Pedagogical Payoff:** Trying to generate scientific claims, architect section transitions, optimize sentence rhythm, and format citations *in a single pass* saturates the central executive and triggers writer's block. **Separating drafting from multi-pass revision is a cognitive offloading strategy**, not mere tidiness.

---

## 2.2 The Iterative 4-Pass Revision Protocol

Artico translates Flower & Hayes, Sommers, Kellogg, Gopen & Swan, Sainani, and Mensh & Kording into a concrete, repeatable **4-Pass Revision Protocol**. Learners never jump to Pass 3 or Pass 4 until Pass 1 stabilizes.

### Pass 1: Structural & Argument Audit (Global Architecture)
- **Cognitive Goal:** Verify that the manuscript advances one unmistakable central contribution supported by an unbroken logical chain (Sommers's macro-revision; Mensh & Kording Rules 1, 3, 9, 10).
- **Core Technique - Reverse Outlining:**
  1. Print the draft (or open a clean side-panel/spreadsheet).
  2. Number every paragraph from `P1` to `Pn`.
  3. Beside each paragraph, write **two ultra-short margin notes** (max 15 words each):
     - **Claim (`WHAT`):** What single claim or piece of evidence does this paragraph actually contain?
     - **Function (`WORK`):** What job does it perform for the paper's central thesis (e.g., *establishes empirical gap*, *eliminates alternative explanation*, *presents control validation*)?
  4. **Diagnostic Tests on the Reverse Outline:**
     - *Two claims in one paragraph?* -> Split the paragraph.
     - *Two non-adjacent paragraphs making the same point?* -> Merge and relocate.
     - *Cannot explain a paragraph's `WORK`?* -> Cut or move to Supplementary Material.
     - *IMRaD Symmetry Check:* Does every question posed at the end of the Introduction have a matching Method, a matching Result, and an explicit answer in Paragraph 1 of the Discussion?
     - *Context-Content-Conclusion (C-C-C) Check* (Mensh & Kording, 2017): Does the paper, each section, and each paragraph move cleanly from orienting context -> specific data/content -> interpretive conclusion?

> **Verified Open Access Excerpt - Mensh & Kording (2017) (CC BY 4.0)**
> "Writing can be considered an optimization problem in which you simultaneously improve the story, the outline, and all the component sentences. In this context, it is important not to get too attached to one’s writing. In many cases, trashing entire paragraphs and rewriting is a faster way to produce good text than incremental editing."
> - Source: Mensh, B., & Kording, K. (2017). Ten simple rules for structuring papers. *PLOS Computational Biology*, 13(9), e1005619. DOI: `https://doi.org/10.1371/journal.pcbi.1005619` (PMC5619685, CC BY 4.0).

### Pass 2: Paragraph & Cohesion Audit (Inter-Sentence Flow)
- **Cognitive Goal:** Ensure readers glide from paragraph to paragraph and sentence to sentence without cognitive backtracking.
- **Concrete Diagnostics:**
  1. **Topic-Sentence Skeleton Test:** Extract *only* the first sentence of every paragraph in a section and read them back-to-back. If the extracted sentences do not read as a coherent mini-argument, the topic sentences are weak ("announcement sentences" like *"Next, we examined X"*) rather than claim-bearing transitions.
  2. **Given-Before-New Chaining:** Verify that each sentence opens with familiar/backward-linking context (**Topic Position**) connected to the previous sentence's ending, and closes with new information (**Stress Position**).
  3. **Anti-Zig-Zag & Parallelism Rule** (Mensh & Kording Rule 4): Avoid bouncing back and forth between Theme A -> Theme B -> Theme A -> Theme B inside a paragraph; express parallel comparisons in parallel grammatical structure.
  4. **Logical Signposting Precision:** Replace vague additive connectors (`Moreover`, `Furthermore`, `Additionally`, `In addition`) with semantically explicit logical relations: contrast (`However`, `By contrast`), concession (`Although`, `Nevertheless`), causation (`Consequently`, `Therefore`), or evidentiary qualification (`Specifically`, `Notably`).

### Pass 3: Sentence & Clarity Audit (Gopen-Swan + Sainani Diagnostics)
- **Cognitive Goal:** Maximize reader comprehension per word by aligning syntax with human parsing expectations (**Gopen & Swan, 1990**, *"The Science of Scientific Writing"*, *American Scientist*, 78(6), 550-558) and ruthless economy (**Kristin Sainani**, Stanford *Writing in the Sciences*).
- **Six Surgical Sentence Diagnostics:**
  1. **Subject-Verb Proximity (Gopen-Swan):** Never insert a 20-word modifying clause between the grammatical subject and its main verb; readers suspend syntactic parsing until the verb arrives.
  2. **Topic Position vs. Stress Position (Gopen-Swan):** Place *whose story the sentence is about* in the opening Topic Position and place the *single highest-priority takeaway* at the terminal Stress Position (before the period or semicolon). Never waste the Stress Position on dates, citations, or throwaway qualifiers (*"...as previously shown by Smith et al. in 2019."*).
  3. **Rescue Buried Verbs / De-Nominalization (Sainani + Sword):** Hunt for abstract nouns ending in `-tion`, `-ment`, `-ance`, `-ence`, `-ity` paired with weak helper verbs (`conduct an investigation of` -> `investigate`; `perform a comparison of` -> `compare`; `exhibit a reduction in` -> `decline`; `make a determination regarding` -> `determine`).
  4. **Cut Deadweight Clutter (Sainani):** Strip empty throat-clearing openers (`It is important to note that`, `It is interesting to observe that`, `In order to`, `Due to the fact that`, `A large number of`) and redundant pairs (`each and every`, `completely eliminate`, `past history`, `basic fundamentals`).
  5. **Purposeful Active vs. Strategic Passive Voice (Sainani + Gopen):** Default to active voice for clarity and agency (*"We stratified the cohort..."* rather than *"Stratification of the cohort was performed..."*); deploy passive voice **deliberately** only when the recipient/object belongs in the Topic Position to preserve cross-sentence cohesion or when the agent is genuinely irrelevant (e.g., standard reagent steps in Methods).
  6. **AI-Verbosity & Acronym Purge:** Flag unnecessary custom acronyms (define an acronym only if used 4+ times and standard in the field) and strip unsubstantiated LLM excess style markers (`delve`, `intricate`, `meticulous`, `pivotal`, `tapestry`, `underscores`, `realm`, `testament`).

### Pass 4: Copyediting, Citation & Data-Integrity Proofreading Pass
- **Cognitive Goal:** Eliminate mechanical, numerical, bibliographic, and compliance defects that erode reviewer trust.
- **Forensic 7-Point Verification Checklist:**
  1. **Numerical Consistency Audit:** Cross-verify *every* number (`N`, subgroup sums, percentages, means/SDs, medians/IQRs, effect sizes, 95% CIs, exact `p`-values) across Abstract, Results prose, Tables, and Figure captions. (Discrepancies between Abstract and Table 1 are a notorious trigger for skeptical peer review.)
  2. **1-to-1 Citation Reconciliation:** Confirm every in-text citation appears in the Reference list and every Reference entry is cited in the text.
  3. **Live DOI & Primary-Source Audit:** Click/resolve every DOI, verify author spellings/years/volumes/pages, and confirm that no secondary "telephone-game" misattributions or LLM-hallucinated references entered the bibliography.
  4. **Reporting Guideline Cross-Check:** Complete the exact EQUATOR checklist (e.g., CONSORT 2025, PRISMA 2020, STROBE, ARRIVE 2.0, TRIPOD+AI, CARE) with final revised page/line numbers.
  5. **Ethics, CRediT & AI Disclosure Check:** Confirm IRB/IACUC IDs, funding grant numbers, competing interests, all 14 CRediT roles mapped to co-authors, FAIR data/code repository DOIs, and target-journal AI declaration wording.
  6. **Format & Venue Specs:** Word counts (abstract + main text), reference limit, figure resolution (300-600 dpi), anonymized file metadata (for double-anonymized venues).
  7. **Defamiliarization Read-Aloud:** Read the manuscript **aloud** or change typeface/medium (e.g., print or switch to serif/sans-serif in PDF viewer) to defeat visual familiarity blindness and catch dropped words, homophones, and awkward cadence.

---

## 2.3 Managing Complex Manuscripts, Collaboration & Authoring Toolchains

### Figure-Led Drafting ("Writing from Figures First") in STEM & Empirical Fields
Most empirical papers fail when authors start typing the Introduction from a blank Word document before the empirical narrative is settled. Experienced research teams invert the sequence (**Mensh & Kording, 2017**, Rules 7 & 9):
1. **Finalize Core Data Panels & Tables First:** Assemble draft Figures 1-5 and Tables 1-2 representing the minimal visual proof of the central claim.
2. **Sequence & Stress-Test the Visual Arc:** Arrange figures on one slide deck or wall; write a **single declarative sentence** above each figure stating the exact scientific conclusion that figure proves (these become draft Results subsection headers or figure titles).
3. **Co-Author Alignment Gate:** Circulate the 1-page **Figure + Declarative-Header Skeleton** to the PI and key co-authors *before* drafting prose. Catching a missing control experiment or weak logic here saves weeks of wasted rewriting.
4. **Draft in Evidence-Outward Order:**
   - **Step A:** Draft **Methods** (often easiest to write accurately while lab notebooks/scripts are fresh) + **Results** (guided directly by the approved Figure skeleton).
   - **Step B:** Draft **Discussion** (Paragraph 1 answers the research question directly; middle paragraphs integrate literature, mechanisms, and honest limitations; closing states implications/next steps).
   - **Step C:** Draft **Introduction** (now calibrated precisely to set up the exact gap your finalized Results actually fill!).
   - **Step D:** Draft **Abstract** and **Title** last, ensuring 100% numerical and conceptual alignment.

### Co-Author Workflows & Version Control Hygiene
Multi-author manuscripts frequently derail through "version chaos" (`Paper_Final_v2_FINAL_JK_rev_ACTUALLYFINAL.docx`).
- **Clear Role Ownership:** Designate one **Manuscript Lead** (usually first author) who owns the master file and integrates comments, and lock a shared **Authorship & CRediT Agreement** early (before submission, ideally at outlining).
- **Linear Baton-Passing vs. Parallel Commenting:**
  - For Word/LibreOffice workflows: Use explicit version stamps (`YYYYMMDD_ShortSlug_v03_AuthorInitials.docx`), enforce **Track Changes** + margin comments (never silent inline edits), and give co-authors scoped review instructions (*"Please review Methods and Table 2 logic by Friday; please hold off on copyediting prose until Pass 3"*).
  - For Cloud/Git Workflows: Use Google Docs / Word Online for early brainstorming or **Overleaf + Git** for collaborative LaTeX/Markdown writing. Use `git diff --word-diff` for clean prose diffs and **`latexdiff`** (`latexdiff old.tex new.tex > diff.tex`) to auto-generate publication-grade tracked-changes PDFs for journal revisions!

### Reference Managers: Single Source of Truth
- **Zotero** (`https://www.zotero.org/`): Free, open-source, cross-platform; pairs seamlessly with Word, Google Docs, LibreOffice, LaTeX, and Quarto via **Better BibTeX** (`citation keys` like `kobak2025delving`); supports shared lab group libraries and 10,000+ CSL journal styles.
- **EndNote / Mendeley / Paperpile:** Common institutional alternatives (EndNote remains prevalent in clinical/systematic-review teams using Covidence/Rayyan deduplication).
- **Operational Rule:** Import references by **DOI/PMID** rather than PDF scraping alone, audit every imported record once (especially sentence-case vs. title-case titles, diacritics, and journal abbreviations), and **never** format a bibliography manually.

### Authoring Toolchain Comparison Matrix

| Authoring Stack | Ideal Disciplines & Use Cases | Strengths | Key Pitfalls & Hygiene Rules |
| :--- | :--- | :--- | :--- |
| **Microsoft Word (Semantic Styles + Zotero/EndNote)** | Clinical medicine, biology, social sciences, humanities, mixed-discipline co-author teams | Universal co-author accessibility; mature Track Changes; required `.docx` submission format at many medical/social-science journals. | Always use **Heading Styles**, auto-captions, and dynamic Cross-References rather than manual bolding/numbering; strip field codes only on a final copy if requested. |
| **LaTeX / Overleaf + BibTeX / biblatex** | CS, math, physics, engineering, economics, computational biology | Unmatched math/equation typesetting; official publisher `.cls` templates (IEEE, ACM, Springer, NeurIPS); automated `latexdiff` redlines; clean Git diffs. | Non-technical clinical/humanities co-authors struggle with raw `.tex`; set up Overleaf review mode or export Word copies selectively; validate `.bib` entries against Crossref DOIs. |
| **Quarto (`https://quarto.org/`) / RMarkdown / Jupyter** | Data science, biostatistics, epidemiology, ecology, quantitative social science, computational reproducibility | **Executable reproducible manuscripts:** R/Python/Julia code chunks compute statistics, tables, and figures directly inside the source `.qmd` file, eliminating manual copy-paste transcription errors; renders simultaneously to journal PDF (via LaTeX), `.docx`, and HTML! | Requires disciplined environment locking (`renv`, `uv`/`conda`, Docker) and separating slow model fitting from fast manuscript rendering (caching intermediate outputs). |

---

# SECTION 3: Curated Live-Verified YouTube Video Lecture Registry (12 Segments)

> **Pedagogical Design Mandate for Artico:** Video segments in Artico are **targeted multimodal anchors**, never passive substitutes for textual analysis or writing practice. Every embedded segment below is bounded to a focused **2.5 to 12.9 minute** instructional unit with live-verified timestamps, paired with a mandatory **`beforeWatching` diagnostic prompt** (activating prior mental models) and an **`afterWatching` applied textual/revision task** (forcing immediate transfer to real academic prose).

### Live Verification Methodology
Every single video below was verified programmatically on the live YouTube endpoints:
1. **YouTube oEmbed API** (`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json`): Confirmed HTTP **`200 OK`**, exact canonical `title`, and exact `author_name` (channel).
2. **YouTube Watch Page `ytInitialPlayerResponse`**: Confirmed `playabilityStatus.status == "OK"`, **`playableInEmbed == True`**, exact `lengthSeconds`, and verified English caption availability (`caps: ['en']`).
3. **Timestamp Grounding**: Every `startSec` and `endSec` is derived directly from YouTube's official embedded **`chapterRenderer`** millisecond chapter boundaries, creator-authored description chapters, or full runtime for short (<4.5 min) flagship clips. **Zero invented or approximate timestamps.**

### Master Overview Table (12 Live-Verified Segments)

| # | `videoId` | Speaker / Host | Channel | Segment (`startSec`-`endSec`) | Length | Primary Course Mapping | Verification Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `vtIzMaLkCaM` | Larry McEnerney (UChicago) | UChicago Social Sciences | `810`-`1255` (`13:30`-`20:55`) | 7m 25s | Part I / Part II (Rhetorical Value & Audience) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |
| 2 | `WP-FkUaOcOM` | Simon Peyton Jones (Microsoft Research) | Microsoft Research | `66`-`839` (`01:06`-`13:59`) | 12m 53s | Part III / Part X (Write Early & Single Central Idea) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |
| 3 | `xtVq0TLcUgs` | Joshua Schimel (UC Santa Barbara) | Bolin Centre | `1171`-`1778` (`19:31`-`29:38`) | 10m 07s | Part II / Part III (Story Structure & ABDC/OCAR Arc) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |
| 4 | `M7g_slUICII` | George D. Gopen (Duke Univ. Emeritus) | George David Gopen's Reader Expectation Approach | `0`-`266` (`00:00`-`04:26`) | 4m 26s | Part IV / Part X (Reader Expectation Theory) | Verified: oEmbed 200 OK, `playableInEmbed: true`, full clip |
| 5 | `dTjxPzSyyeg` | Dr. Kristin Lynn Sainani (Stanford) | Penn Science Policy and Diplomacy Group | `2101`-`2684` (`35:01`-`44:44`) | 9m 43s | Part IV / Part X (Verbs, Active/Passive & Noun Overuse) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |
| 6 | `VL-YNAb_uXo` | Steven Pinker (Harvard, at MIT) | MIT Department of Nuclear Science and Engineering | `2219`-`2887` (`36:59`-`48:07`) | 11m 08s | Part IV / Part X (Web-Chain-Tree & Curse of Knowledge) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |
| 7 | `nQsRvAVSVeM` | Helen Sword (Univ. of Auckland, at Harvard) | Harvard University | `759`-`1211` (`12:39`-`20:11`) | 7m 32s | Part IV / Part V (Three C's, Concreteness & Style) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |
| 8 | `aFwVf5a3pZM` | Larry McEnerney (UChicago) | UChicago Social Sciences | `1841`-`2051` (`30:41`-`34:11`) | 3m 30s | Part IV / Part VIII / Part X (Stress Position in Live Revision) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |
| 9 | `c_0XNLx7fBc` | Karen L. McKee (Scientist Emerita, USGS) | Scientific Writing with Karen L. McKee | `53`-`317` (`00:53`-`05:17`) | 4m 24s | Part IX (Cover Letter Moves & Pitfalls) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` + creator desc |
| 10 | `nIMx0ZBMPxg` | Dr. Michelle Trenkmann (*Nature Communications*) | Nature Portfolio | `0`-`153` (`00:00`-`02:33`) | 2m 33s | Part IX (Editorial Triage & Peer Review Orchestration) | Verified: oEmbed 200 OK, `playableInEmbed: true`, full clip |
| 11 | `njoJLVs_v-4` | Paul Cumine (Publisher, Elsevier) | Elsevier Researcher Academy | `133`-`488` (`02:13`-`08:08`) | 5m 55s | Part IX (Navigating All 5 Editorial Decisions) | Verified: oEmbed 200 OK, `playableInEmbed: true`, creator description chapters |
| 12 | `Xs9QCdbtRb8` | Paul Cumine (Publisher, Elsevier) | Elsevier Researcher Academy | `577`-`1083` (`09:37`-`18:03`) | 8m 26s | Part IX (Drafting Thorough, Constructive Rebuttals) | Verified: oEmbed 200 OK, `playableInEmbed: true`, official `chapterRenderer` |

---

### Detailed Structured Video Registry (Ready for Course JSON / CMS Ingestion)

#### Video 01: Rhetorical Value, Problems & Reading Communities
- **`videoId`:** `vtIzMaLkCaM`
- **`url`:** `https://www.youtube.com/watch?v=vtIzMaLkCaM&t=810s`
- **`embedUrl`:** `https://www.youtube.com/embed/vtIzMaLkCaM?start=810&end=1255`
- **`title`:** `LEADERSHIP LAB: The Craft of Writing Effectively`
- **`speaker`:** Larry McEnerney (Director, University of Chicago Writing Program)
- **`channel`:** `UChicago Social Sciences`
- **`totalDurationSec`:** `4911` (1h 21m 51s)
- **`startSec`:** `810` (`13:30`)
- **`endSec`:** `1255` (`20:55`)
- **`segmentDuration`:** `445s` (7m 25s)
- **`verifiedChaptersInSegment`:** `The Problem` (`810s`), `Value` (`855s`), `Reading` (`1040s`), `Important` (`1170s`), `Explanation` (`1235s`)
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part I (Foundations of Scholarly Rhetoric) & Part II (Formulating Research Problems)
- **`teachingPurpose`:** Dismantles the deeply ingrained "school writing" assumption (writing to prove you understand material to a teacher paid to read it) and replaces it with the real scholarly contract: peer-reviewed readers read selectively to find **value** in resolving a problem their community cares about.
- **`beforeWatching`:** Write a one-sentence answer to this question: *"When a busy journal reviewer opens your manuscript at 9:00 PM, what is the primary criterion determining whether they keep reading carefully or skim toward rejection: grammatical correctness, thoroughness of explanation, or perceived value to their community's problem?"*
- **`afterWatching`:** Open the draft Introduction of a paper you are writing (or an Artico sample draft). Highlight every sentence that merely *explains background facts you learned* in yellow, and every sentence that *frames a tension or gap valuable to your target readership* in green. Rewrite the opening paragraph so green overtakes yellow within the first three sentences.

---

#### Video 02: Writing Early as a Catalyst for Research Clarity & Central Contribution
- **`videoId`:** `WP-FkUaOcOM`
- **`url`:** `https://www.youtube.com/watch?v=WP-FkUaOcOM&t=66s`
- **`embedUrl`:** `https://www.youtube.com/embed/WP-FkUaOcOM?start=66&end=839`
- **`title`:** `How to Write a Great Research Paper`
- **`speaker`:** Simon Peyton Jones (Principal Researcher, Microsoft Research)
- **`channel`:** `Microsoft Research`
- **`totalDurationSec`:** `3778` (1h 02m 58s)
- **`startSec`:** `66` (`01:06`)
- **`endSec`:** `839` (`13:59`)
- **`segmentDuration`:** `773s` (12m 53s)
- **`verifiedChaptersInSegment`:** `Don't wait: write` (`66s`), `Tell a story` (`720s`) [ends cleanly at `839s` before `Nail your contributions to the mast`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part X (The Writing Process: Writing as Thinking) & Part III (Structuring a Single Contribution)
- **`teachingPurpose`:** Empirically reinforces Flower & Hayes (1981) and Kellogg's Knowledge-Transforming stage by demonstrating why waiting until "all research is done" to write guarantees weak papers: drafting early exposes hidden logical holes while there is still time to fix the study, and forces the paper around one transferable central idea.
- **`beforeWatching`:** Reflect on your last research project: at what percentage of project completion did you start writing prose (10%, 50%, 95%)? List two logical flaws or missing controls you discovered only *after* trying to write up the Results.
- **`afterWatching`:** Draft a **"Single-Contribution Specification Box"** (maximum 60 words) for your current research project: (1) One central idea you want a reader to remember a year later, (2) Two falsifiable pieces of evidence needed to support it, and (3) One gap in your current data/outline that drafting this box just exposed.

---

#### Video 03: Scientific Story Structure (ABDC / OCAR Narrative Arc)
- **`videoId`:** `xtVq0TLcUgs`
- **`url`:** `https://www.youtube.com/watch?v=xtVq0TLcUgs&t=1171s`
- **`embedUrl`:** `https://www.youtube.com/embed/xtVq0TLcUgs?start=1171&end=1778`
- **`title`:** `Joshua  Schimel - Writing Science`
- **`speaker`:** Joshua Schimel (Professor, UC Santa Barbara; author of *Writing Science*)
- **`channel`:** `Bolin Centre`
- **`totalDurationSec`:** `4201` (1h 10m 01s)
- **`startSec`:** `1171` (`19:31`)
- **`endSec`:** `1778` (`29:38`)
- **`segmentDuration`:** `607s` (10m 07s)
- **`verifiedChaptersInSegment`:** `story structure` (`1171s`), `ABDC structure` (`1616s`), `Resolution` (`1711s`) [ends cleanly at `1778s` before `Example`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part II (Argument Architecture) & Part III (IMRaD Narrative Flow)
- **`teachingPurpose`:** Demystifies why "story" in science does not mean fiction or hype, but rather cognitive narrative architecture (**Opening / Challenge / Action / Resolution** and **ABDC** structure) that binds IMRaD sections into a memorable, citable paper.
- **`beforeWatching`:** Examine the Abstract of a recent paper in your discipline. Can you clearly point to the sentence where the **Challenge (Knowledge Gap)** pivots into the **Action (Method/Test)** and then into the **Resolution (Takeaway)**? Note which move is weakest or missing.
- **`afterWatching`:** Map your own paper's Abstract (or an Artico specimen Abstract) onto four labeled rows (`Opening`, `Challenge`, `Action`, `Resolution`). Diagnose whether your current draft stalls in an oversized Opening or ends on a weak, non-committal Resolution (*"More research is needed"*), and rewrite the Resolution sentence to state what the field now knows differently.

---

#### Video 04: Reader Expectation Theory (How Structure Controls Meaning)
- **`videoId`:** `M7g_slUICII`
- **`url`:** `https://www.youtube.com/watch?v=M7g_slUICII`
- **`embedUrl`:** `https://www.youtube.com/embed/M7g_slUICII?start=0&end=266`
- **`title`:** `How Readers Decide What Your Writing Means`
- **`speaker`:** George D. Gopen (Professor Emeritus of the Practice of Rhetoric, Duke University; co-author of *"The Science of Scientific Writing"*)
- **`channel`:** `George David Gopen's Reader Expectation Approach`
- **`totalDurationSec`:** `266` (4m 26s)
- **`startSec`:** `0` (`00:00`)
- **`endSec`:** `266` (`04:26`)
- **`segmentDuration`:** `266s` (4m 26s)
- **`verifiedChaptersInSegment`:** Complete concise foundational overview (`0s`-`266s`)
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + ytInitialPlayerResponse`
- **`courseMapping`:** Part IV (Sentence Architecture & Cohesion) & Part X (Pass 3 Sentence Revision)
- **`teachingPurpose`:** Delivers the primary theoretical breakthrough of Gopen & Swan (1990) straight from its originator: readers do not merely decode word definitions; they use **structural locations** within sentences and paragraphs to decide what matters most and how clauses connect.
- **`beforeWatching`:** Read this grammatically correct sentence once quickly: *"Because of the heterogeneity in baseline biomarker levels across the three clinical recruitment sites, a statistically significant attenuation of the treatment effect was observed in Subgroup B."* Without re-reading, state: (a) whose story is this sentence about, and (b) what is its single main takeaway?
- **`afterWatching`:** Take two dense, grammatically "correct" sentences from your own draft and apply Gopen's structural test: circle the opening **Topic Position** (whose story?) and underline the closing **Stress Position** (highest-emphasis takeaway). Reorder one sentence so the main empirical finding lands cleanly in the Stress Position rather than buried mid-sentence.

---

#### Video 05: Rescuing Strong Verbs, Active vs. Passive Voice & Cutting Noun Overuse
- **`videoId`:** `dTjxPzSyyeg`
- **`url`:** `https://www.youtube.com/watch?v=dTjxPzSyyeg&t=2101s`
- **`embedUrl`:** `https://www.youtube.com/embed/dTjxPzSyyeg?start=2101&end=2684`
- **`title`:** `Online Writing by Dr. Kristin Lynn Sainani (PART 1) - SciComm Workshop Series 2020/2021`
- **`speaker`:** Dr. Kristin Lynn Sainani (Associate Professor of Epidemiology and Population Health, Stanford University; instructor of *Writing in the Sciences*)
- **`channel`:** `Penn Science Policy and Diplomacy Group`
- **`totalDurationSec`:** `3351` (55m 51s)
- **`startSec`:** `2101` (`35:01`)
- **`endSec`:** `2684` (`44:44`)
- **`segmentDuration`:** `583s` (9m 43s)
- **`verifiedChaptersInSegment`:** `Writing with verbs` (`2101s`), `Active vs passive voice` (`2228s`), `Using strong verbs` (`2353s`), `Avoiding noun overuse` (`2515s`) [ends cleanly at `2684s` before `Practice editing exercise`; optional companion segment on clutter runs `959s`-`1684s`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part IV (Sentence Craft & Clarity) & Part X (Pass 3 Sentence & Clarity Audit)
- **`teachingPurpose`:** Gives learners concrete, live sentence-editing demonstrations of Kristin Sainani's core Pass 3 heuristics: turning lifeless nominalizations ("buried verbs") back into energetic finite verbs, dismantling unnecessary passive constructions, and recognizing when passive voice *is* legitimately warranted.
- **`beforeWatching`:** Count every `-tion`, `-ment`, and `-ance` abstract noun and every form of `to be` (`is`, `was`, `were`, `been`) in a 150-word paragraph of your own manuscript. Record the two counts before watching.
- **`afterWatching`:** Revise that exact 150-word paragraph by converting at least three nominalizations back into active main verbs and cutting at least 15% of total word count without losing any technical precision. Keep one intentional passive verb *only* if you can justify it by Topic-Position cohesion or irrelevant agent.

---

#### Video 06: Web, Chain, Tree & the Cognitive Trap of the Curse of Knowledge
- **`videoId`:** `VL-YNAb_uXo`
- **`url`:** `https://www.youtube.com/watch?v=VL-YNAb_uXo&t=2219s`
- **`embedUrl`:** `https://www.youtube.com/embed/VL-YNAb_uXo?start=2219&end=2887`
- **`title`:** `Communicating Science and Technology in the 21st Century`
- **`speaker`:** Steven Pinker (Johnstone Family Professor of Psychology, Harvard University; author of *The Sense of Style*)
- **`channel`:** `MIT Department of Nuclear Science and Engineering`
- **`totalDurationSec`:** `4649` (1h 17m 29s)
- **`startSec`:** `2219` (`36:59`)
- **`endSec`:** `2887` (`48:07`)
- **`segmentDuration`:** `668s` (11m 08s)
- **`verifiedChaptersInSegment`:** `Web, chain, and tree` (`2219s`), `The curse of knowledge` (`2562s`) [ends cleanly at `2887s` before `Correct usage conventions`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part IV (Cognitive Clarity) & Part X (Audience Calibration & Revision Blindness)
- **`teachingPurpose`:** Explains *mechanistically* why brilliant researchers produce impenetrable prose: (1) writing forces a multi-dimensional **web** of ideas into a hierarchical **tree** of syntax along a one-dimensional **chain** of words, and (2) the **Curse of Knowledge** makes it cognitively impossible for experts to simulate what an informed non-specialist does *not* already know.
- **`beforeWatching`:** Identify three abbreviations, technical terms, or implicit methodological assumptions in your Methods or Introduction that you currently do not define because "everyone in my lab knows them."
- **`afterWatching`:** Rewrite a technical 5-sentence explanation for a smart scholar in an *adjacent* discipline (e.g., a biostatistician reading a molecular-biology paper, or a sociologist reading an economics paper). Trade drafts with a peer or run Artico's Curse-of-Knowledge diagnostic to spot every unexplained abbreviation, abstract noun chain, or unlinked conceptual leap.

---

#### Video 07: Empirical Academic Style, the Three C's & Concreteness
- **`videoId`:** `nQsRvAVSVeM`
- **`url`:** `https://www.youtube.com/watch?v=nQsRvAVSVeM&t=759s`
- **`embedUrl`:** `https://www.youtube.com/embed/nQsRvAVSVeM?start=759&end=1211`
- **`title`:** `Stylish Academic Writing | Helen Sword | Office of Faculty Development & Diversity`
- **`speaker`:** Helen Sword (Professor of Academic Practice, University of Auckland; author of *Stylish Academic Writing*)
- **`channel`:** `Harvard University`
- **`totalDurationSec`:** `1601` (26m 41s)
- **`startSec`:** `759` (`12:39`)
- **`endSec`:** `1211` (`20:11`)
- **`segmentDuration`:** `452s` (7m 32s)
- **`verifiedChaptersInSegment`:** `The three C's of style` (`759s`), `Concreteness in writing` (`904s`), `Storytelling and technique` (`1040s`) [ends cleanly at `1211s` before `Choices over conventions`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part IV (Academic Style Beyond Jargon) & Part V (Disciplinary Voice Across Fields)
- **`teachingPurpose`:** Counters the myth that rigorous peer-reviewed scholarship must be bloodless and abstract by showcasing Helen Sword's empirical corpus research across 1,000+ peer-reviewed articles, highlighting concreteness, human agency, and deliberate stylistic choices.
- **`beforeWatching`:** List two "unwritten rules" you were taught about academic writing (for example, "never use first-person pronouns" or "always sound detached and abstract"). Ask yourself whether top-cited papers in your *own* target journal actually obey those rules.
- **`afterWatching`:** Audit the opening paragraph of two highly cited articles from your target journal against Helen Sword's concreteness lens: do they anchor abstract theories to concrete agents, examples, or vivid verbs? Then revise one abstract paragraph of your own prose by anchoring its lead sentence to a concrete actor, dataset, or real-world phenomenon.

---

#### Video 08: Live Surgical Revision Using the Stress Position Beyond Insiders
- **`videoId`:** `aFwVf5a3pZM`
- **`url`:** `https://www.youtube.com/watch?v=aFwVf5a3pZM&t=1841s`
- **`embedUrl`:** `https://www.youtube.com/embed/aFwVf5a3pZM?start=1841&end=2051`
- **`title`:** `LEADERSHIP LAB: Writing Beyond the Academy 1.23.15`
- **`speaker`:** Larry McEnerney (University of Chicago Writing Program)
- **`channel`:** `UChicago Social Sciences`
- **`totalDurationSec`:** `4614` (1h 16m 54s)
- **`startSec`:** `1841` (`30:41`)
- **`endSec`:** `2051` (`34:11`)
- **`segmentDuration`:** `210s` (3m 30s)
- **`verifiedChaptersInSegment`:** `Stress position` (`1841s`) [ends cleanly at `2051s` before `Text differences`; companion chapter `Bad Habits` runs `879s`-`1181s`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part VIII (Interdisciplinary / Policy / Grant Writing) & Part X (Pass 3 High-Impact Revision)
- **`teachingPurpose`:** Provides a razor-sharp 3.5-minute live editing clinic demonstrating how shifting the key claim into the terminal **Stress Position** transforms flat, professorial prose into high-impact prose for grant panels, interdisciplinary editors, and decision-makers.
- **`beforeWatching`:** Pull the single most important concluding sentence from your Abstract or Grant Specific Aims page. Underline the final five words of that sentence: do those five words express your core claim, or a forgettable qualifier/prepositional phrase?
- **`afterWatching`:** Produce two alternative rewrites of that concluding sentence that place your strongest empirical finding or implication in the final five words. Compare both versions aloud and select the one with the crispest rhythmic landing.

---

#### Video 09: Journal Cover Letter Architecture & Common Pitfalls
- **`videoId`:** `c_0XNLx7fBc`
- **`url`:** `https://www.youtube.com/watch?v=c_0XNLx7fBc&t=53s`
- **`embedUrl`:** `https://www.youtube.com/embed/c_0XNLx7fBc?start=53&end=317`
- **`title`:** `How to Write a Cover Letter for a Journal Paper Submission`
- **`speaker`:** Karen L. McKee (Scientist Emerita, US Geological Survey; scientific writing educator)
- **`channel`:** `Scientific Writing with Karen L. McKee`
- **`totalDurationSec`:** `497` (8m 17s)
- **`startSec`:** `53` (`00:53`)
- **`endSec`:** `317` (`05:17`)
- **`segmentDuration`:** `264s` (4m 24s)
- **`verifiedChaptersInSegment`:** `Check journal requirements` (`53s`), `Example cover letter` (`75s`, includes creator sub-marker `A few "don'ts"` at `236s`) [ends cleanly at `317s` before `Response to journal questions`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer + creator desc`
- **`courseMapping`:** Part IX (The Submission Package: Cover Letters)
- **`teachingPurpose`:** Walks through a concrete, line-by-line specimen journal cover letter and explicitly flags high-frequency errors (copy-pasting the abstract, overselling significance, ignoring journal-specific disclosures) that irritate handling editors.
- **`beforeWatching`:** Before watching, check the *Instructions for Authors* of one target journal in your field and list three mandatory cover-letter disclosures it specifies (e.g., preprint status, competing interests, AI use, suggested/excluded reviewers).
- **`afterWatching`:** Draft a complete 300-to-400-word cover letter for your target journal using Artico's **5-Move Cover Letter Matrix** (Metadata -> 2-sentence Contribution Pitch -> Explicit Scope Fit citing 1-2 recent articles -> Compliance/Ethics/AI Disclosures -> Suggested Reviewers). Verify that zero sentences are copy-pasted from your Abstract.

---

#### Video 10: Inside Editorial Triage & Peer Review Orchestration
- **`videoId`:** `nIMx0ZBMPxg`
- **`url`:** `https://www.youtube.com/watch?v=nIMx0ZBMPxg`
- **`embedUrl`:** `https://www.youtube.com/embed/nIMx0ZBMPxg?start=0&end=153`
- **`title`:** `Guiding the peer review process at Nature Communications`
- **`speaker`:** Dr. Michelle Trenkmann (Editor, *Nature Communications*)
- **`channel`:** `Nature Portfolio`
- **`totalDurationSec`:** `153` (2m 33s)
- **`startSec`:** `0` (`00:00`)
- **`endSec`:** `153` (`02:33`)
- **`segmentDuration`:** `153s` (2m 33s)
- **`verifiedChaptersInSegment`:** Complete concise editorial walkthrough (`0s`-`153s`)
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + ytInitialPlayerResponse`
- **`courseMapping`:** Part IX (Peer Review Models & Editorial Workflow)
- **`teachingPurpose`:** Pulls back the curtain on the **human editor's role** in selecting balanced referees, synthesizing conflicting critiques, and mediating revisions at a flagship Open Access journal, correcting the novice misconception that peer review is an automated "vote count."
- **`beforeWatching`:** Predict: if Reviewer 1 recommends "Accept with Minor Revisions" and Reviewer 2 recommends "Reject," does a journal editor simply average their votes, reject automatically, or weigh specific technical arguments? Write down your assumption.
- **`afterWatching`:** Write a 100-word strategic note explaining how understanding the handling editor's mediating role changes the way you should write (a) your initial cover letter and (b) your response to an unreasonable or contradictory reviewer comment.

---

#### Video 11: Decoding All Five Editorial Decision Outcomes
- **`videoId`:** `njoJLVs_v-4`
- **`url`:** `https://www.youtube.com/watch?v=njoJLVs_v-4&t=133s`
- **`embedUrl`:** `https://www.youtube.com/embed/njoJLVs_v-4?start=133&end=488`
- **`title`:** `How to respond to reviewers' comments`
- **`speaker`:** Paul Cumine (Publisher, Elsevier)
- **`channel`:** `Elsevier Researcher Academy`
- **`totalDurationSec`:** `497` (8m 17s)
- **`startSec`:** `133` (`02:13`)
- **`endSec`:** `488` (`08:08`)
- **`segmentDuration`:** `355s` (5m 55s)
- **`verifiedChaptersInSegment`:** `Getting your paper back - Desk rejection` (`133s`), `Accept` (`262s`), `Minor revision` (`297s`), `Major revisions` (`350s`), `Reject` (`446s`) [ends cleanly at `488s` before `Outro`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + creator description chapters`
- **`courseMapping`:** Part IX (Editorial Decisions & Managing Rejection)
- **`teachingPurpose`:** Equips early-career researchers to interpret editorial decision letters accurately without catastrophizing "Major Revisions" or misreading "Desk Rejection," pairing each decision outcome with immediate next steps.
- **`beforeWatching`:** Rank these four outcomes by what you think is the typical probability of eventual acceptance at the same journal: *Desk Reject*, *Major Revision*, *Minor Revision*, *Reject & Resubmit*. Note your emotional gut reaction to receiving a "Major Revision" email.
- **`afterWatching`:** Construct a personal **"Decision-Day Triage Protocol"** (4-row table mapping Desk Reject, Reject, Major Revision, and Minor Revision to: *Cooling-off wait*, *Immediate diagnostic action*, and *Co-author coordination step*).

---

#### Video 12: Drafting Thorough, Professional Point-by-Point Reviewer Responses
- **`videoId`:** `Xs9QCdbtRb8`
- **`url`:** `https://www.youtube.com/watch?v=Xs9QCdbtRb8&t=577s`
- **`embedUrl`:** `https://www.youtube.com/embed/Xs9QCdbtRb8?start=577&end=1083`
- **`title`:** `Dealing with reviewers' comments`
- **`speaker`:** Paul Cumine (Publisher, Elsevier)
- **`channel`:** `Elsevier Researcher Academy`
- **`totalDurationSec`:** `1093` (18m 13s)
- **`startSec`:** `577` (`09:37`)
- **`endSec`:** `1083` (`18:03`)
- **`segmentDuration`:** `506s` (8m 26s)
- **`verifiedChaptersInSegment`:** `Responding to comments` (`577s`), `Professional conduct` (`717s`), `Drafting the response` (`847s`), `Being thorough and precise` (`909s`) [ends cleanly at `1083s` before `Conclusion`]
- **`verificationStatus`:** `VERIFIED_200_OK | playableInEmbed: true | en captions: yes | source: YouTube oEmbed + chapterRenderer`
- **`courseMapping`:** Part IX (Responding to Reviewer Comments & Constructive Rebuttals)
- **`teachingPurpose`:** Operationalizes Noble's (2017) principles from a publisher's viewpoint: maintaining professional tone under blunt critique, structuring unambiguous point-by-point responses, documenting exact manuscript locations, and handling disagreements with scientific evidence rather than defensiveness.
- **`beforeWatching`:** Read this hostile-sounding mock reviewer comment: *"The authors' statistical model completely ignores temporal autocorrelation, rendering the main conclusion in Figure 3 unconvincing."* Draft a 2-sentence gut-reaction reply before watching.
- **`afterWatching`:** Now discard your gut-reaction reply and rewrite it using the **4-Part Rebuttal Micro-Template** (Verbatim Comment -> Direct Upfront Answer [either reporting a newly run autocorrelation-adjusted model OR presenting evidence why autocorrelation does not bias the estimate] -> Exact Section/Line Reference -> Verbatim Quoted Manuscript Revision). Audit your tone for zero defensiveness.

---

# SECTION 4: Actionable Curriculum & Interactive UI Blueprints

To ensure Parts IX and X go far beyond passive reading inside Artico's interactive learning engine, curriculum authors and frontend engineers can implement five structured exercise archetypes directly backed by the verified frameworks above:

1. **Predatory Venue Triage Simulator (Part IX - Unit 1):**
   - *UI Pattern:* Interactive journal-profile card inspector (mock homepage snippet, unsolicited email invite, APC page, indexing badge claims, editorial board sample).
   - *Task:* Learner runs the 7-point **Think. Check. Submit.** audit, flags specific deception signals (fake metric, 48-hour review promise, missing DOAJ/CLOCKSS record), and renders a verdict (`Legitimate Diamond/Gold OA`, `Legitimate Hybrid`, `Deceptive / Predatory`) with evidence justification.
2. **EQUATOR & Authorship Compliance Checker (Part IX - Units 6-7):**
   - *UI Pattern:* Scenario + checklist mapper.
   - *Task:* Given 6 realistic study briefs (e.g., two-arm RCT -> **CONSORT 2025**; ML hospital readmission risk score -> **TRIPOD+AI 2024**; systematic review -> **PRISMA 2020**; cohort study -> **STROBE**; murine drug trial -> **ARRIVE 2.0**; rare clinical presentation -> **CARE**), learner selects the exact reporting guideline AND assigns **ICMJE Authorship vs. Acknowledgment** + **CRediT 14 roles** for a 5-person lab team (including a funding-only department chair and a language editor).
3. **AI-Policy Compliance & Excess-Vocabulary Auditor (Part IX - Units 8-9):**
   - *UI Pattern:* Split-pane manuscript excerpt + policy selector (`Nature Portfolio Green/Amber/Red`, `Elsevier`, `IEEE`, `Science/AAAS`, `ICMJE`, `NIH NOT-OD-23-149`).
   - *Task:* Part A asks learners to classify 6 real-world AI actions (e.g., pasting a peer-review manuscript into free ChatGPT -> **Red / Confidentiality Violation**; using LLM for readability polishing -> **Green / Disclose per publisher template**; citing an unverified ChatGPT reference -> **Red / Fabrication Risk**). Part B highlights LLM excess style markers (`delves into the intricate tapestry`, `underscores the pivotal realm`) from **Kobak et al. (2025)** and asks learners to rewrite them into concrete, mechanism-driven scholarly prose.
4. **Point-by-Point Rebuttal Builder (Part IX - Unit 5):**
   - *UI Pattern:* Structured 4-slot rebuttal card (`Verbatim Comment`, `Direct Upfront Answer`, `Exact Revised Location`, `Quoted Manuscript Text`) paired with a tone-linting check.
   - *Task:* Learners respond to three archetypes: (a) a valid methodological critique requiring new analysis, (b) a misunderstanding caused by ambiguous prose (requiring Noble's "Accept the blame" move), and (c) an erroneous or out-of-scope demand (requiring polite, evidence-based declination).
5. **Interactive 4-Pass Revision Workbench (Part X - Units 1-3):**
   - *UI Pattern:* Multi-tab progressive editor enforcing **Pass 1 -> Pass 2 -> Pass 3 -> Pass 4** locking:
     - **Tab 1 (Reverse Outline Drawer):** Side-by-side paragraph cards where learners type 15-word `Claim` + `Work` tags and drag-reorder or delete redundant paragraphs before sentence editing unlocks.
     - **Tab 2 (Cohesion Map):** Extracts first sentences automatically so learners inspect the topic-sentence skeleton and replace vague connectors (`Moreover`) with logical transitions.
     - **Tab 3 (Gopen-Swan + Sainani Highlighter):** Flags long subject-verb gaps, `-tion`/`-ment` nominalizations, deadweight phrases, and AI excess words; lets learners inspect Topic Position (blue) vs. Stress Position (amber).
     - **Tab 4 (Integrity Proofing Gate):** Interactive checklist reconciling mock Abstract numbers against a mismatched Table 1 (`N = 142` vs. `N = 138`) and catching one fabricated DOI!

---

## Complete Live-Verified Reference & Standards Registry

### Peer-Reviewed Papers & Standards (All DOIs Verified via Crossref / OpenAlex / Europe PMC)
1. Chambers, C. D., & Tzavella, L. (2022 [online 2021]). The past, present and future of Registered Reports. *Nature Human Behaviour*, 6, 29-42. `https://doi.org/10.1038/s41562-021-01193-7`
2. Chelli, M., Descamps, J., Lavoue, V., Trojani, C., Azar, M., Deckert, M., Raynier, J.-L., Clowez, G., Boileau, P., & Ruetsch-Chelli, C. (2024). Hallucination Rates and Reference Accuracy of ChatGPT and Bard for Systematic Reviews: Comparative Analysis. *Journal of Medical Internet Research*, 26, e53164. `https://doi.org/10.2196/53164` (CC BY 4.0, PMC11153973)
3. Collins, G. S., Moons, K. G. M., Dhiman, P., Riley, R. D., et al. (2024). TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ*, 385, e078378. `https://doi.org/10.1136/bmj-2023-078378` (CC BY 4.0, PMC11019967)
4. Flower, L., & Hayes, J. R. (1981). A Cognitive Process Theory of Writing. *College Composition and Communication*, 32(4), 365-387. `https://doi.org/10.58680/ccc198115885` (legacy JSTOR: `10.2307/356600`)
5. Gagnier, J. J., Kienle, G., Altman, D. G., Moher, D., Sox, H., Riley, D., & the CARE Group. (2014 [online 2013]). The CARE guidelines: consensus-based clinical case report guideline development. *Journal of Clinical Epidemiology*, 67(1), 46-51. `https://doi.org/10.1016/j.jclinepi.2013.08.003`
6. Gopen, G. D., & Swan, J. A. (1990). The Science of Scientific Writing. *American Scientist*, 78(6), 550-558.
7. Hopewell, S., Chan, A.-W., Collins, G. S., Hrobjartsson, A., et al. (2025). CONSORT 2025 statement: updated guideline for reporting randomised trials. *BMJ*, 389, e081123. `https://doi.org/10.1136/bmj-2024-081123` (CC BY 4.0, PMC11995449); co-published in *PLOS Medicine*, 22(4), e1004587, `https://doi.org/10.1371/journal.pmed.1004587` (CC BY 4.0, PMC11996237).
8. Kellogg, R. T. (2008). Training writing skills: A cognitive developmental perspective. *Journal of Writing Research*, 1(1), 1-26. `https://doi.org/10.17239/jowr-2008.01.01.1` (Diamond OA, CC BY-NC-ND)
9. Kobak, D., Gonzalez-Marquez, R., Horvat, E.-A., & Lause, J. (2025). Delving into LLM-assisted writing in biomedical publications through excess vocabulary. *Science Advances*, 11(27), eadt3813. `https://doi.org/10.1126/sciadv.adt3813` (CC BY 4.0, PMC12219543)
10. Liang, W., Izzo, Z., Zhang, Y., Lepp, H., et al. (2024). Monitoring AI-Modified Content at Scale: A Case Study on the Impact of ChatGPT on AI Conference Peer Reviews. *Proceedings of the 41st International Conference on Machine Learning (ICML 2024)*, PMLR 235:29575-29620 (`https://arxiv.org/abs/2403.07183`).
11. Liang, W., Zhang, Y., Wu, Z., Lepp, H., et al. (2025). Quantifying large language model usage in scientific papers. *Nature Human Behaviour*, 9(12), 2599-2609. `https://doi.org/10.1038/s41562-025-02273-8` (preprint: `https://arxiv.org/abs/2404.01268`)
12. Mensh, B., & Kording, K. (2017). Ten simple rules for structuring papers. *PLOS Computational Biology*, 13(9), e1005619. `https://doi.org/10.1371/journal.pcbi.1005619` (CC BY 4.0, PMC5619685)
13. Noble, W. S. (2017). Ten simple rules for writing a response to reviewers. *PLOS Computational Biology*, 13(10), e1005730. `https://doi.org/10.1371/journal.pcbi.1005730` (CC BY 4.0, PMC5638205)
14. Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., et al. (2021). The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. *BMJ*, 372, n71. `https://doi.org/10.1136/bmj.n71` (CC BY 4.0, PMC8005924)
15. Percie du Sert, N., Hurst, V., Ahluwalia, A., Alam, S., et al. (2020). The ARRIVE guidelines 2.0: Updated guidelines for reporting animal research. *PLOS Biology*, 18(7), e3000410. `https://doi.org/10.1371/journal.pbio.3000410` (CC0 / Public Domain, PMC7360023)
16. Riley, D. S., Barber, M. S., Kienle, G. S., Aronson, J. K., et al. (2017). CARE guidelines for case reports: explanation and elaboration document. *Journal of Clinical Epidemiology*, 89, 218-235. `https://doi.org/10.1016/j.jclinepi.2017.04.026`
17. Sommers, N. (1980). Revision Strategies of Student Writers and Experienced Adult Writers. *College Composition and Communication*, 31(4), 378-388. `https://doi.org/10.58680/ccc198015930` (legacy JSTOR: `10.2307/356588`)
18. von Elm, E., Altman, D. G., Egger, M., Pocock, S. J., Gotzsche, P. C., & Vandenbroucke, J. P. (2007). The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) Statement: Guidelines for Reporting Observational Studies. *PLOS Medicine*, 4(10), e296. `https://doi.org/10.1371/journal.pmed.0040296` (CC BY, PMC2020495)
19. Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports*, 13(1), 14045. `https://doi.org/10.1038/s41598-023-41032-5` (CC BY 4.0, PMC10484980)
20. Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J., Appleton, G., et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018. `https://doi.org/10.1038/sdata.2016.18` (CC BY 4.0, PMC4792175)
21. World Medical Association. (2025 [online Oct 2024]). World Medical Association Declaration of Helsinki: Ethical Principles for Medical Research Involving Human Participants. *JAMA*, 333(1), 71-74. `https://doi.org/10.1001/jama.2024.21972`

### Official Policy, Governance & Infrastructure URLs
- **Think. Check. Submit.:** `https://thinkchecksubmit.org/`
- **DOAJ:** `https://doaj.org/`
- **Research4Life:** `https://www.research4life.org/`
- **Creative Commons CC BY 4.0:** `https://creativecommons.org/licenses/by/4.0/`
- **Creative Commons CC BY-NC-ND 4.0:** `https://creativecommons.org/licenses/by-nc-nd/4.0/`
- **Center for Open Science - Registered Reports:** `https://www.cos.io/initiatives/registered-reports`
- **EQUATOR Network:** `https://www.equator-network.org/`
- **CONSORT-SPIRIT Official Hub:** `https://www.consort-spirit.org/`
- **PRISMA Statement:** `https://www.prisma-statement.org/`
- **STROBE Statement:** `https://www.strobe-statement.org/`
- **ARRIVE Guidelines:** `https://arriveguidelines.org/`
- **TRIPOD Statement:** `https://www.tripod-statement.org/`
- **CARE Case Report Guidelines:** `https://www.care-statement.org/`
- **ICMJE Recommendations (Authorship):** `https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html`
- **ICMJE Recommendations (AI in Publishing):** `https://www.icmje.org/recommendations/browse/artificial-intelligence/`
- **CRediT Official Hub:** `https://credit.niso.org/` (ANSI/NISO Z39.104-2022: `https://www.niso.org/publications/z39104-2022-credit`)
- **COPE Core Practices:** `https://publicationethics.org/core-practices`
- **US ORI Research Misconduct Definition:** `https://ori.hhs.gov/definition-research-misconduct`
- **WMA Declaration of Helsinki (2024 Revision):** `https://www.wma.net/policies-post/wma-declaration-of-helsinki/`
- **Nature Portfolio AI Editorial Policy:** `https://www.nature.com/nature-portfolio/editorial-policies/ai`
- **Science / AAAS Editorial Policies:** `https://www.science.org/content/page/science-journals-editorial-policies`
- **Elsevier Generative AI Policies for Journals:** `https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals`
- **IEEE Submission & Peer Review AI Policies:** `https://journals.ieeeauthorcenter.ieee.org/become-an-ieee-journal-author/publishing-ethics/guidelines-and-policies/submission-and-peer-review-policies/`
- **APA Publishing Policy on Generative AI:** `https://www.apa.org/pubs/journals/resources/publishing-tips/policy-generative-ai`
- **NIH Generative AI Peer Review Prohibition (`NOT-OD-23-149`):** `https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html`
- **Quarto Reproducible Publishing:** `https://quarto.org/`
